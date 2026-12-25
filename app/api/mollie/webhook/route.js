import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { sendKeurFitMail } from "../../../../lib/keurfit-mail";
import { getAdminDb } from "../../../../lib/firebase-admin";

import {
  validDate,
  validTime,
  isFutureSlot,
} from "../../../../lib/booking";

import {
  createOrGetInvoice,
  generateInvoicePdf,
  getInvoiceFilename,
} from "../../../../lib/invoice";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MOLLIE_API = "https://api.mollie.com/v2";
const ZOOM_API = "https://api.zoom.us/v2";

const PAYMENT_AMOUNT = "49.00";
const PAYMENT_CURRENCY = "EUR";
const MEETING_DURATION = 15;
const TIMEZONE = "Europe/Amsterdam";

const nowIso = () => new Date().toISOString();

function response(message, status = 200) {
  return new NextResponse(message, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(date) {
  const parsed = new Date(`${date}T12:00:00Z`);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("nl-NL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

// ========================================
// MOLLIE BETALING CONTROLEREN
// ========================================

async function getMolliePayment(id) {
  const key = process.env.MOLLIE_API_KEY;

  if (!key || !/^live_[a-zA-Z0-9]+$/.test(key)) {
    throw new Error(
      "MOLLIE_API_KEY moet een geldige Mollie live-API-sleutel zijn."
    );
  }

  const result = await fetch(
    `${MOLLIE_API}/payments/${encodeURIComponent(id)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${key}`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    }
  );

  if (!result.ok) {
    throw new Error(
      `Mollie API-fout: ${result.status}`
    );
  }

  return result.json();
}

// ========================================
// ZOOM TOEGANG
// ========================================

async function getZoomAccessToken() {
  const accountId = process.env.ZOOM_ACCOUNT_ID;
  const clientId = process.env.ZOOM_CLIENT_ID;
  const clientSecret = process.env.ZOOM_CLIENT_SECRET;

  if (!accountId || !clientId || !clientSecret) {
    throw new Error(
      "Zoom-accountgegevens ontbreken in Vercel."
    );
  }

  const credentials = Buffer.from(
    `${clientId}:${clientSecret}`
  ).toString("base64");

  const body = new URLSearchParams({
    grant_type: "account_credentials",
    account_id: accountId,
  });

  const result = await fetch(
    "https://zoom.us/oauth/token",
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type":
          "application/x-www-form-urlencoded",
      },
      body: body.toString(),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    }
  );

  const data = await result.json().catch(() => ({}));

  if (!result.ok || !data.access_token) {
    console.error("Zoom token error:", {
      status: result.status,
      code: data.code,
    });

    throw new Error(
      "Zoom-toegang mislukt. Controleer de OAuth-app en scopes."
    );
  }

  return data.access_token;
}

// ========================================
// ZOOM AFSPRAAK AANMAKEN
// ========================================

async function createZoomMeeting(intake, reference) {
  const userId = process.env.ZOOM_USER_ID;

  if (!userId) {
    throw new Error(
      "ZOOM_USER_ID ontbreekt in Vercel."
    );
  }

  if (
    !validDate(intake.appointmentDate) ||
    !validTime(intake.appointmentTime) ||
    !isFutureSlot(
      intake.appointmentDate,
      intake.appointmentTime
    )
  ) {
    throw new Error(
      "De afspraakdatum of het tijdstip is ongeldig of verstreken."
    );
  }

  const token = await getZoomAccessToken();

  const meeting = {
    topic: `KeurFit online CBR-keuring ${reference}`,
    type: 2,
    start_time:
      `${intake.appointmentDate}T` +
      `${intake.appointmentTime}:00`,
    duration: MEETING_DURATION,
    timezone: TIMEZONE,
    agenda: "Online afspraak KeurFit",

    settings: {
      host_video: true,
      participant_video: true,
      join_before_host: false,
      waiting_room: true,
      mute_upon_entry: true,
      meeting_authentication: false,
      auto_recording: "none",
    },
  };

  const result = await fetch(
    `${ZOOM_API}/users/${encodeURIComponent(userId)}/meetings`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(meeting),
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    }
  );

  const data = await result.json().catch(() => ({}));

  if (
    !result.ok ||
    !data.id ||
    !data.join_url
  ) {
    console.error("Zoom meeting error:", {
      status: result.status,
      code: data.code,
    });

    throw new Error(
      `Zoom-meeting aanmaken mislukt (${result.status}).`
    );
  }

  return {
    id: String(data.id),
    joinUrl: data.join_url,
    startTime: data.start_time || "",
    duration: data.duration || MEETING_DURATION,
  };
}

// ========================================
// E-MAILVERBINDING
// ========================================

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const port = Number(process.env.SMTP_PORT || 465);

  if (!host || !user || !password) {
    throw new Error(
      "SMTP-instellingen ontbreken in Vercel."
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465,

    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,

    auth: {
      user,
      pass: password,
    },
  });
}

// ========================================
// BEVESTIGINGSMAIL MET PDF-FACTUUR
// ========================================

async function sendConfirmationEmail(
  intake,
  reference,
  meeting,
  invoice,
  invoicePdf
) {
  const firstName = intake.firstName || "cliënt";

  const appointmentDate = formatDate(
    intake.appointmentDate
  );

  const appointmentTime = intake.appointmentTime;

  const invoiceNumber = invoice.invoiceNumber;

  const text = [
    `Beste ${firstName},`,
    "",
    "Je betaling is ontvangen en je online afspraak bij KeurFit is bevestigd.",
    "",
    `Aanvraagnummer: ${reference}`,
    `Datum: ${appointmentDate}`,
    `Tijd: ${appointmentTime} uur`,
    "Duur: 15 minuten",
    "Betaald: € 49,00 inclusief btw",
    "",
    "JOUW FACTUUR",
    "",
    `Factuurnummer: ${invoiceNumber}`,
    "Je factuur is als PDF-bestand toegevoegd aan deze e-mail.",
    "Bewaar deze factuur voor je eigen administratie.",
    "",
    "Deelnemen aan je Zoom-afspraak:",
    meeting.joinUrl,
    "",
    "Open de link enkele minuten voor aanvang.",
    "Je wordt mogelijk eerst in de wachtruimte geplaatst.",
    "",
    "Houd een geldig identiteitsbewijs bij de hand.",
    "",
    "KEURFIT EN AESTHEFIT",
    "",
    "KeurFit is onderdeel van AestheFit.",
    "Daarom kan bij je betaling via Mollie en bij je online afspraak via Zoom de naam AestheFit worden weergegeven.",
    "Dit hoort bij je afspraak met KeurFit.",
    "",
    "Met vriendelijke groet,",
    "KeurFit",
    "info@keurfit.nl",
  ].join("\n");

  const html = `
    <!doctype html>
    <html lang="nl">
      <head>
        <meta charset="utf-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1">
      </head>

      <body style="
        margin:0;
        padding:24px 12px;
        background:#f5f7f5;
        font-family:Arial,Helvetica,sans-serif;
        color:#23372f;
      ">
        <div style="
          max-width:580px;
          margin:0 auto;
          background:#ffffff;
          border:1px solid #e1e9e3;
          border-radius:16px;
          overflow:hidden;
        ">
          <div style="
            background:#183a30;
            color:#ffffff;
            padding:26px;
            font-size:25px;
            font-weight:bold;
          ">
            KeurFit
          </div>

          <div style="padding:30px">
            <h1 style="
              margin:0 0 18px;
              font-size:23px;
              color:#183a30;
            ">
              Je online afspraak is bevestigd
            </h1>

            <p>
              Beste ${escapeHtml(firstName)},
            </p>

            <p>
              Je betaling van
              <strong>€ 49,00</strong>
              is ontvangen.
              Je online afspraak bij KeurFit
              is definitief bevestigd.
            </p>

            <div style="
              margin:24px 0;
              padding:20px;
              background:#f1f5f1;
              border-radius:12px;
            ">
              <p>
                <strong>Aanvraagnummer:</strong><br>
                ${escapeHtml(reference)}
              </p>

              <p>
                <strong>Datum:</strong><br>
                ${escapeHtml(appointmentDate)}
              </p>

              <p>
                <strong>Tijd:</strong><br>
                ${escapeHtml(appointmentTime)} uur
              </p>

              <p>
                <strong>Duur:</strong><br>
                15 minuten
              </p>

              <p style="margin-bottom:0">
                <strong>Locatie:</strong><br>
                Online via Zoom
              </p>
            </div>

            <div style="
              margin:24px 0;
              padding:20px;
              background:#f1f5f1;
              border:1px solid #dce5df;
              border-radius:12px;
            ">
              <h2 style="
                font-size:18px;
                color:#183a30;
                margin:0 0 12px;
              ">
                Jouw factuur
              </h2>

              <p style="margin:0 0 10px">
                <strong>Factuurnummer:</strong><br>
                ${escapeHtml(invoiceNumber)}
              </p>

              <p style="margin:0 0 10px">
                <strong>Betaald bedrag:</strong><br>
                € 49,00 inclusief btw
              </p>

              <p style="
                font-size:13px;
                line-height:1.7;
                color:#53665c;
                margin:12px 0 0;
              ">
                Je factuur is als PDF-bestand toegevoegd
                aan deze e-mail. Bewaar deze voor je
                eigen administratie.
              </p>
            </div>

            <h2 style="
              font-size:19px;
              color:#183a30;
            ">
              Deelnemen aan je afspraak
            </h2>

            <p>
              Klik enkele minuten voor aanvang
              op onderstaande knop.
            </p>

            <p style="margin:30px 0">
              <a
                href="${escapeHtml(meeting.joinUrl)}"
                style="
                  display:inline-block;
                  padding:16px 25px;
                  background:#183a30;
                  color:#ffffff;
                  text-decoration:none;
                  border-radius:9px;
                  font-weight:bold;
                "
              >
                Deelnemen via Zoom
              </a>
            </p>

            <p style="
              font-size:13px;
              overflow-wrap:anywhere;
            ">
              Werkt de knop niet?
              Gebruik dan deze link:<br>

              <a href="${escapeHtml(meeting.joinUrl)}">
                ${escapeHtml(meeting.joinUrl)}
              </a>
            </p>

            <hr style="
              border:0;
              border-top:1px solid #e1e9e3;
              margin:28px 0;
            ">

            <div style="
              margin:24px 0;
              padding:18px 20px;
              background:#f1f5f1;
              border-radius:10px;
            ">
              <p style="
                font-size:14px;
                font-weight:bold;
                color:#183a30;
                margin:0 0 8px;
              ">
                KeurFit is onderdeel van AestheFit
              </p>

              <p style="
                font-size:13px;
                line-height:1.7;
                color:#53665c;
                margin:0;
              ">
                Daarom kan bij je betaling via Mollie en bij je
                online afspraak via Zoom de naam AestheFit
                worden weergegeven. Dit hoort bij je afspraak
                met KeurFit.
              </p>
            </div>

            <h2 style="
              font-size:18px;
              color:#183a30;
            ">
              Voorbereiding
            </h2>

            <ul style="
              padding-left:20px;
              line-height:1.8;
            ">
              <li>
                Zorg voor een rustige omgeving.
              </li>

              <li>
                Controleer je camera en microfoon.
              </li>

              <li>
                Houd een geldig identiteitsbewijs
                bij de hand.
              </li>

              <li>
                Zorg dat je op tijd aanwezig bent.
              </li>
            </ul>

            <p style="
              margin-top:28px;
              font-size:13px;
              color:#64766b;
            ">
              Bewaar deze e-mail voor je afspraak.
              Deel je persoonlijke Zoom-link
              niet met anderen.
            </p>

            <p>
              Met vriendelijke groet,<br>
              <strong>KeurFit</strong>
            </p>
          </div>
        </div>
      </body>
    </html>
  `;

  const adminEmail =
    process.env.INTAKE_NOTIFICATION_EMAIL ||
    process.env.ADMIN_EMAIL;

  await sendKeurFitMail(getTransporter(), {
    from: `"KeurFit" <${process.env.SMTP_USER}>`,

    to: intake.email,

    ...(adminEmail &&
    adminEmail.toLowerCase() !== intake.email.toLowerCase()
      ? { bcc: adminEmail }
      : {}),

    replyTo: "info@keurfit.nl",

    subject:
      `KeurFit | Afspraak bevestigd | ${reference}`,

    text,
    html,

    attachments: [
      {
        filename: getInvoiceFilename(invoice),
        content: invoicePdf,
        contentType: "application/pdf",
      },
    ],
  });
}

// ========================================
// FACTUUR LOS VERSTUREN BIJ HERSTEL
// ========================================

async function sendInvoiceEmail(
  intake,
  invoice,
  invoicePdf
) {
  const firstName = intake.firstName || "cliënt";

  const text = [
    `Beste ${firstName},`,
    "",
    "Bijgevoegd ontvang je de factuur van je online CBR-rijbewijskeuring bij KeurFit.",
    "",
    `Factuurnummer: ${invoice.invoiceNumber}`,
    "Betaald bedrag: € 49,00 inclusief btw",
    "",
    "Bewaar deze factuur voor je administratie.",
    "",
    "Met vriendelijke groet,",
    "KeurFit",
    "Onderdeel van AestheFit",
    "info@keurfit.nl",
  ].join("\n");

  const html = `
    <!doctype html>
    <html lang="nl">
      <body style="
        margin:0;
        padding:24px 12px;
        background:#f5f7f5;
        font-family:Arial,Helvetica,sans-serif;
        color:#23372f;
      ">
        <div style="
          max-width:580px;
          margin:0 auto;
          background:#ffffff;
          border:1px solid #e1e9e3;
          border-radius:16px;
          overflow:hidden;
        ">
          <div style="
            background:#183a30;
            color:#ffffff;
            padding:26px;
            font-size:25px;
            font-weight:bold;
          ">
            KeurFit
          </div>

          <div style="padding:30px">
            <h1 style="
              color:#183a30;
              font-size:23px;
            ">
              Jouw factuur
            </h1>

            <p>
              Beste ${escapeHtml(firstName)},
            </p>

            <p>
              Bijgevoegd ontvang je de factuur van
              je online CBR-rijbewijskeuring.
            </p>

            <div style="
              padding:20px;
              margin:24px 0;
              background:#f1f5f1;
              border-radius:12px;
            ">
              <p>
                <strong>Factuurnummer:</strong><br>
                ${escapeHtml(invoice.invoiceNumber)}
              </p>

              <p>
                <strong>Betaald bedrag:</strong><br>
                € 49,00 inclusief btw
              </p>
            </div>

            <p>
              Bewaar de bijgevoegde PDF-factuur
              voor je administratie.
            </p>

            <p>
              Met vriendelijke groet,<br>
              <strong>KeurFit</strong><br>
              Onderdeel van AestheFit
            </p>
          </div>
        </div>
      </body>
    </html>
  `;

  const adminEmail =
    process.env.INTAKE_NOTIFICATION_EMAIL ||
    process.env.ADMIN_EMAIL;

  await getTransporter().sendMail({
    from: `"KeurFit" <${process.env.SMTP_USER}>`,

    to: intake.email,

    ...(adminEmail &&
    adminEmail.toLowerCase() !== intake.email.toLowerCase()
      ? { bcc: adminEmail }
      : {}),

    replyTo: "info@keurfit.nl",

    subject:
      `KeurFit | Factuur ${invoice.invoiceNumber}`,

    text,
    html,

    attachments: [
      {
        filename: getInvoiceFilename(invoice),
        content: invoicePdf,
        contentType: "application/pdf",
      },
    ],
  });
}

// ========================================
// BETAALDE AFSPRAAK VERWERKEN
// ========================================

async function processPaidBooking(
  db,
  intakeRef,
  reference,
  payment
) {
  const claim = await db.runTransaction(
    async (tx) => {
      const snap = await tx.get(intakeRef);

      if (!snap.exists) {
        return { result: "missing" };
      }

      const intake = snap.data();

      if (intake.paymentId !== payment.id) {
        return { result: "mismatch" };
      }

      // Een geannuleerde aanvraag nooit opnieuw
      // activeren na een betaling.

      if (intake.status === "geannuleerd") {
        tx.update(intakeRef, {
          paymentStatus: "paid",
          paidAt:
            intake.paidAt ||
            payment.paidAt ||
            nowIso(),
          paymentRequiresReview: true,
          updatedAt: nowIso(),
        });

        return {
          result: "cancelled",
          intake,
        };
      }

      // Volledig afgeronde aanvragen niet opnieuw
      // verwerken of opnieuw mailen.

      if (
        intake.status === "bevestigd" &&
        intake.zoomConfirmationEmailSent === true &&
        intake.invoiceId &&
        intake.invoiceEmailSent === true
      ) {
        return { result: "completed" };
      }

      // Oude bevestigde aanvragen zonder factuur
      // niet automatisch met terugwerkende kracht
      // factureren.

      if (
        intake.status === "bevestigd" &&
        intake.zoomConfirmationEmailSent === true &&
        !intake.invoiceId &&
        !intake.invoiceProcessingStartedAt
      ) {
        return { result: "legacy" };
      }

      // Voorkom gelijktijdige verwerking van
      // dezelfde betaling.

      const leaseUntil =
        Date.parse(
          intake.zoomProcessingUntil || ""
        ) || 0;

      if (leaseUntil > Date.now()) {
        return { result: "busy" };
      }

      const now = nowIso();

      tx.update(intakeRef, {
        status:
          intake.status === "bevestigd"
            ? "bevestigd"
            : "betaald",

        paymentStatus: "paid",

        paidAt:
          intake.paidAt ||
          payment.paidAt ||
          now,

        invoiceProcessingStartedAt:
          intake.invoiceProcessingStartedAt ||
          now,

        zoomProcessingUntil: new Date(
          Date.now() + 120000
        ).toISOString(),

        updatedAt: now,
      });

      return {
        result: "claimed",
        intake,
      };
    }
  );

  if (
    claim.result === "missing" ||
    claim.result === "mismatch" ||
    claim.result === "completed" ||
    claim.result === "legacy"
  ) {
    return;
  }

  // Een ontvangen betaling bij een geannuleerde
  // aanvraag wel administratief registreren.
  // Geen nieuwe Zoom-afspraak of bevestigingsmail.

  if (claim.result === "cancelled") {
    await createOrGetInvoice(
      db,
      claim.intake,
      reference,
      payment
    );

    await intakeRef.update({
      invoiceRequiresReview: true,
      updatedAt: nowIso(),
    });

    return;
  }

  if (claim.result === "busy") {
    throw new Error(
      "Betaling wordt al verwerkt. Later opnieuw proberen."
    );
  }

  const intake = claim.intake;

  let processingStage = "invoice";

  try {
    // ========================================
    // 1. FACTUUR AANMAKEN OF OPHALEN
    // ========================================

    const invoice = await createOrGetInvoice(
      db,
      intake,
      reference,
      payment
    );

    // createOrGetInvoice gebruikt een
    // Firestore-transactie.
    //
    // Dezelfde Mollie-betaling krijgt daardoor
    // niet opnieuw een nieuw factuurnummer.

    await intakeRef.update({
      invoiceId: payment.id,
      invoiceNumber: invoice.invoiceNumber,
      invoiceCreatedAt: invoice.createdAt,
      invoiceLastErrorAt: null,
      updatedAt: nowIso(),
    });

    // ========================================
    // 2. ZOOM AFSPRAAK AANMAKEN
    // ========================================

    processingStage = "zoom";

    let meeting = {
      id: intake.zoomMeetingId || "",
      joinUrl: intake.zoomJoinUrl || "",
    };

    if (
      !intake.zoomConfirmationEmailSent &&
      (!meeting.id || !meeting.joinUrl)
    ) {
      meeting = await createZoomMeeting(
        intake,
        reference
      );

      // Sla de Zoom-afspraak direct op.
      // Een volgende webhook kan deze hergebruiken.

      await intakeRef.update({
        zoomMeetingId: meeting.id,
        zoomJoinUrl: meeting.joinUrl,
        zoomCreatedAt: nowIso(),
        updatedAt: nowIso(),
      });
    }

    // ========================================
    // 3. PDF GENEREREN
    // ========================================

    processingStage = "pdf";

    let invoicePdf = null;

    if (
      !intake.zoomConfirmationEmailSent ||
      !intake.invoiceEmailSent
    ) {
      invoicePdf = await generateInvoicePdf(
        invoice
      );

      if (
        !Buffer.isBuffer(invoicePdf) ||
        invoicePdf.length === 0
      ) {
        throw new Error(
          "Er kon geen geldige PDF-factuur worden gegenereerd."
        );
      }
    }

    // ========================================
    // 4. BEVESTIGINGSMAIL MET FACTUUR
    // ========================================

    processingStage = "email";

    if (!intake.zoomConfirmationEmailSent) {
      await sendConfirmationEmail(
        intake,
        reference,
        meeting,
        invoice,
        invoicePdf
      );

      const sentAt = nowIso();

      await intakeRef.update({
        status: "bevestigd",

        paymentStatus: "paid",

        zoomConfirmationEmailSent: true,

        zoomConfirmationEmailSentAt: sentAt,

        invoiceEmailSent: true,

        invoiceEmailSentAt: sentAt,

        updatedAt: sentAt,
      });
    } else if (!intake.invoiceEmailSent) {
      // Herstelmogelijkheid als de afspraak
      // al bevestigd is maar de factuurmail
      // nog niet is verzonden.

      await sendInvoiceEmail(
        intake,
        invoice,
        invoicePdf
      );

      await intakeRef.update({
        invoiceEmailSent: true,
        invoiceEmailSentAt: nowIso(),
        updatedAt: nowIso(),
      });
    }

    // ========================================
    // 5. VERWERKING AFRONDEN
    // ========================================

    processingStage = "finalize";

    await intakeRef.update({
      status: "bevestigd",
      paymentStatus: "paid",

      invoiceId: payment.id,
      invoiceNumber: invoice.invoiceNumber,

      zoomProcessingUntil: null,

      zoomLastErrorAt: null,
      invoiceLastErrorAt: null,
      invoiceEmailLastErrorAt: null,

      processingLastErrorStage: null,

      updatedAt: nowIso(),
    });
  } catch (error) {
    // Log geen cliëntgegevens, e-mailadressen,
    // factuurinhoud of persoonlijke Zoom-links.

    console.error(
      "KeurFit payment processing failed:",
      {
        stage: processingStage,
        errorType: error?.name || "Error",
      }
    );

    const failedAt = nowIso();

    const update = {
      zoomProcessingUntil: null,
      processingLastErrorStage: processingStage,
      updatedAt: failedAt,
    };

    if (
      processingStage === "invoice" ||
      processingStage === "pdf"
    ) {
      update.invoiceLastErrorAt = failedAt;
    }

    if (processingStage === "zoom") {
      update.zoomLastErrorAt = failedAt;
    }

    if (processingStage === "email") {
      update.invoiceEmailLastErrorAt = failedAt;
    }

    await intakeRef.update(update);

    // Geef Mollie een foutstatus zodat een
    // mislukte verwerking opnieuw kan worden
    // aangeboden.

    throw error;
  }
}

// ========================================
// MOLLIE WEBHOOK
// ========================================

export async function POST(request) {
  try {
    const raw = await request.text();

    if (raw.length > 4096) {
      return response("Bad request", 400);
    }

    const paymentId =
      new URLSearchParams(raw).get("id");

    if (
      !paymentId ||
      !/^tr_[a-zA-Z0-9]+$/.test(paymentId)
    ) {
      return response("Bad request", 400);
    }

    // Haal de echte betaalstatus op bij Mollie.
    // Vertrouw nooit alleen op het webhookverzoek.

    const payment = await getMolliePayment(
      paymentId
    );

    const reference = payment.metadata?.reference;

    if (
      typeof reference !== "string" ||
      !/^KF-[0-9]{6}$/.test(reference)
    ) {
      return response("OK");
    }

    if (
      payment.id !== paymentId ||
      payment.amount?.currency !== PAYMENT_CURRENCY ||
      payment.amount?.value !== PAYMENT_AMOUNT
    ) {
      console.error(
        "KeurFit payment verification mismatch"
      );

      return response("OK");
    }

    const db = getAdminDb();

    const intakeRef = db
      .collection("intakeRequests")
      .doc(reference);

    // ========================================
    // BETALING SUCCESVOL
    // ========================================

    if (payment.status === "paid") {
      await processPaidBooking(
        db,
        intakeRef,
        reference,
        payment
      );

      return response("OK");
    }

    // ========================================
    // OVERIGE BETAALSTATUSSEN
    // ========================================

    await db.runTransaction(async (tx) => {
      const snap = await tx.get(intakeRef);

      if (!snap.exists) {
        return;
      }

      const intake = snap.data();

      if (intake.paymentId !== payment.id) {
        return;
      }

      // Een reeds betaalde of bevestigde
      // aanvraag nooit terugzetten.

      if (
        intake.paidAt ||
        intake.status === "betaald" ||
        intake.status === "bevestigd"
      ) {
        return;
      }

      tx.update(intakeRef, {
        paymentStatus: payment.status,
        updatedAt: nowIso(),
      });
    });

    return response("OK");
  } catch (error) {
    console.error(
      "KeurFit Mollie webhook error:",
      {
        errorType: error?.name || "Error",
      }
    );

    return response(
      "Temporary processing error",
      500
    );
  }
}
