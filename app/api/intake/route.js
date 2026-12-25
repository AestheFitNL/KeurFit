import { sendKeurFitMail } from "../../../lib/keurfit-mail";
import { NextResponse } from "next/server";
import { randomInt } from "node:crypto";
import nodemailer from "nodemailer";

import { getAdminDb } from "../../../lib/firebase-admin";
import {
  validDate,
  validTime,
  isFutureSlot,
  slotId,
} from "../../../lib/booking";

export const runtime = "nodejs";

const headers = {
  "Cache-Control": "no-store",
};

const allowedTypes = new Set([
  "algemeen",
  "medicatie",
  "anders",
]);

const typeLabels = {
  algemeen: "Algemene medische beoordeling",
  medicatie: "Beoordeling medicijngebruik",
  anders: "Andere CBR-beoordeling",
};

const clean = (value, max) =>
  typeof value === "string"
    ? value.trim().slice(0, max)
    : "";

function reply(data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers,
  });
}

function makeReference() {
  return `KF-${randomInt(100000, 1000000)}`;
}

function formatDate(date) {
  const parsed = new Date(`${date}T12:00:00Z`);

  return new Intl.DateTimeFormat("nl-NL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getTransporter() {
  const port = Number(process.env.SMTP_PORT || 465);

  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASSWORD
  ) {
    throw new Error("SMTP-configuratie ontbreekt.");
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });
}

// ========================================
// CENTRALE KEURFIT MAILOPMAAK
// ========================================

function emailLayout(content, previewText = "") {
  const styledContent = content.replace(
    /\bstyle="([^"]*)"/gi,
    (_, style) =>
      `style="${style
        .replace(/#17324d/gi, "#012824")
        .replace(/#253044|#334155/gi, "#173b33")
        .replace(/#475569|#64748b/gi, "#48635a")
        .replace(/#eef5f8|#f1f5f9/gi, "#faf7ef")
        .replace(/#3b7895/gi, "#d7a338")
        .replace(/#e9edf2/gi, "#e5dac4")}"`
  );

  return `
    <div style="
      display:none;
      font-size:1px;
      line-height:1px;
      max-height:0;
      max-width:0;
      opacity:0;
      overflow:hidden;
    ">
      ${escapeHtml(previewText)}
    </div>

    <div style="
      padding:28px 24px;
      color:#173b33;
      line-height:1.75;
    ">
      ${styledContent}
    </div>
  `;
}

function detailRow(label, value, last = false) {
  return `
    <tr>
      <td style="
        padding:13px 0;
        vertical-align:top;
        color:#64748b;
        font-size:13px;
        ${last ? "" : "border-bottom:1px solid #e9edf2;"}
      ">
        ${escapeHtml(label)}
      </td>

      <td align="right" style="
        padding:13px 0;
        vertical-align:top;
        color:#253044;
        font-size:14px;
        font-weight:600;
        ${last ? "" : "border-bottom:1px solid #e9edf2;"}
      ">
        ${escapeHtml(value)}
      </td>
    </tr>
  `;
}

// ========================================
// ONTVANGSTBEVESTIGING VOOR CLIËNT
// ========================================

function buildPatientEmail({
  firstName,
  lastName,
  reference,
  appointmentDate,
  appointmentTime,
  assessmentType,
}) {
  const fullName = `${firstName} ${lastName}`;

  const formattedDate = formatDate(
    appointmentDate
  );

  const assessmentLabel =
    typeLabels[assessmentType] || "CBR-beoordeling";

  const content = `
    <h1 style="
      font-size:25px;
      line-height:1.3;
      color:#17324d;
      margin:0 0 20px 0;
    ">
      Uw aanvraag is ontvangen
    </h1>

    <p style="
      font-size:15px;
      line-height:1.8;
      margin:0 0 16px 0;
      color:#334155;
    ">
      Beste ${escapeHtml(firstName)},
    </p>

    <p style="
      font-size:15px;
      line-height:1.8;
      margin:0 0 22px 0;
      color:#334155;
    ">
      Bedankt voor uw aanvraag bij KeurFit.
      Wij hebben uw aanvraag voor een
      CBR-rijbewijskeuring goed ontvangen.
    </p>

    <table
      role="presentation"
      cellpadding="0"
      cellspacing="0"
      border="0"
      width="100%"
      style="
        background-color:#eef5f8;
        border-left:4px solid #3b7895;
        border-radius:4px;
      "
    >
      <tr>
        <td style="padding:18px 20px;">

          <p style="
            font-size:14px;
            font-weight:700;
            color:#17324d;
            margin:0 0 8px 0;
          ">
            Uw afspraak is nog niet definitief bevestigd
          </p>

          <p style="
            font-size:13px;
            line-height:1.7;
            color:#475569;
            margin:0;
          ">
            Wij beoordelen uw aanvraag.
            U ontvangt bericht wanneer uw afspraak
            definitief is bevestigd of als wij
            aanvullende informatie nodig hebben.
          </p>

        </td>
      </tr>
    </table>

    <h2 style="
      font-size:17px;
      color:#17324d;
      margin:30px 0 14px 0;
    ">
      Gegevens van uw aanvraag
    </h2>

    <table
      role="presentation"
      cellpadding="0"
      cellspacing="0"
      border="0"
      width="100%"
    >
      ${detailRow("Aanvraagnummer", reference)}

      ${detailRow("Naam", fullName)}

      ${detailRow("Gewenste datum", formattedDate)}

      ${detailRow(
        "Gewenst tijdstip",
        `${appointmentTime} uur`
      )}

      ${detailRow(
        "Beoordeling",
        assessmentLabel,
        true
      )}
    </table>

    <p style="
      font-size:14px;
      line-height:1.8;
      color:#475569;
      margin:26px 0 0 0;
    ">
      Bewaar uw aanvraagnummer voor eventuele
      vragen over uw aanvraag.
    </p>

    <div style="
      margin:24px 0 0 0;
      padding:17px 20px;
      background-color:#f1f5f9;
      border-radius:8px;
    ">

      <p style="
        font-size:14px;
        font-weight:700;
        color:#17324d;
        margin:0 0 8px 0;
      ">
        KeurFit is onderdeel van AestheFit
      </p>

      <p style="
        font-size:13px;
        line-height:1.7;
        color:#475569;
        margin:0;
      ">
        KeurFit verzorgt de medische keuringen
        en beoordelingen binnen AestheFit.
        Daarom kan bij uw betaling via Mollie
        en bij uw online afspraak via Zoom
        de naam AestheFit worden weergegeven.
        Dit hoort bij uw afspraak met KeurFit.
      </p>

    </div>

    <p style="
      font-size:14px;
      line-height:1.8;
      color:#334155;
      margin:28px 0 0 0;
    ">
      Met vriendelijke groet,<br>
      <strong>Team KeurFit</strong>
    </p>
  `;

  const html = emailLayout(
    content,
    `Uw KeurFit-aanvraag ${reference} is ontvangen. Uw afspraak is nog niet definitief bevestigd.`
  );

  const text = [
    `Beste ${firstName},`,
    "",
    "Bedankt voor uw aanvraag bij KeurFit.",
    "",
    "Wij hebben uw aanvraag voor een CBR-rijbewijskeuring goed ontvangen.",
    "",
    "GEGEVENS VAN UW AANVRAAG",
    "",
    `Aanvraagnummer: ${reference}`,
    `Naam: ${fullName}`,
    `Gewenste datum: ${formattedDate}`,
    `Gewenst tijdstip: ${appointmentTime} uur`,
    `Type beoordeling: ${assessmentLabel}`,
    "",
    "BELANGRIJK",
    "",
    "Uw aanvraag is ontvangen, maar uw afspraak is nog niet definitief bevestigd.",
    "",
    "Wij beoordelen uw aanvraag en nemen contact met u op als aanvullende informatie nodig is.",
    "",
    "Bewaar uw aanvraagnummer voor eventuele vragen.",
    "",
    "KEURFIT EN AESTHEFIT",
    "",
    "KeurFit is onderdeel van AestheFit. Daarom kan bij uw betaling via Mollie en bij uw online afspraak via Zoom de naam AestheFit worden weergegeven. Dit hoort bij uw afspraak met KeurFit.",
    "",
    "Heeft u vragen? Neem dan contact op via info@keurfit.nl.",
    "",
    "Met vriendelijke groet,",
    "",
    "Team KeurFit",
    "www.keurfit.nl",
    "",
    "Dit is een automatisch verzonden bericht.",
  ].join("\n");

  return { html, text };
}

// ========================================
// INTERNE MELDING NAAR KEURFIT
// ========================================

function buildAdminEmail({
  reference,
  firstName,
  lastName,
  email,
  phone,
  appointmentDate,
  appointmentTime,
}) {
  const fullName = `${firstName} ${lastName}`;

  const content = `
    <h1 style="
      font-size:23px;
      color:#17324d;
      margin:0 0 18px 0;
    ">
      Nieuwe intakeaanvraag
    </h1>

    <p style="
      font-size:15px;
      line-height:1.7;
      color:#334155;
    ">
      Er is een nieuwe aanvraag ontvangen via keurfit.nl.
    </p>

    <table
      role="presentation"
      cellpadding="0"
      cellspacing="0"
      border="0"
      width="100%"
    >
      ${detailRow("Aanvraagnummer", reference)}

      ${detailRow("Naam", fullName)}

      ${detailRow("E-mailadres", email)}

      ${detailRow("Telefoonnummer", phone)}

      ${detailRow(
        "Gewenste datum",
        formatDate(appointmentDate)
      )}

      ${detailRow(
        "Gewenste tijd",
        `${appointmentTime} uur`,
        true
      )}
    </table>

    <p style="
      font-size:14px;
      line-height:1.8;
      color:#475569;
      margin:24px 0 0 0;
    ">
      De afspraak is nog niet definitief bevestigd.
    </p>

    <p style="
      font-size:14px;
      line-height:1.8;
      color:#475569;
      margin:12px 0 0 0;
    ">
      De volledige aanvraag is beschikbaar
      in de beveiligde beheeromgeving.
    </p>
  `;

  const html = emailLayout(
    content,
    `Nieuwe intakeaanvraag bij KeurFit: ${reference}`
  );

  const text = [
    "Er is een nieuwe aanvraag ontvangen.",
    "",
    `Aanvraagnummer: ${reference}`,
    `Naam: ${fullName}`,
    `E-mail: ${email}`,
    `Telefoon: ${phone}`,
    `Gewenste datum: ${appointmentDate}`,
    `Gewenst tijdstip: ${appointmentTime}`,
    "",
    "De afspraak is nog niet definitief bevestigd.",
    "",
    "De volledige aanvraag staat in de beveiligde beheeromgeving.",
  ].join("\n");

  return { html, text };
}

// ========================================
// AFSPRAAK REGISTREREN
// ========================================

async function createBooking(db, details) {
  const {
    firstName,
    lastName,
    dateOfBirth,
    email,
    phone,
    assessmentType,
    zorgdomeinCodes,
    appointmentDate,
    appointmentTime,
  } = details;

  const slotRef = db
    .collection("bookingSlots")
    .doc(
      slotId(
        appointmentDate,
        appointmentTime
      )
    );

  for (let attempt = 0; attempt < 10; attempt++) {
    const reference = makeReference();

    const intakeRef = db
      .collection("intakeRequests")
      .doc(reference);

    try {
      await db.runTransaction(async (transaction) => {
        const slot = await transaction.get(slotRef);

        const existingIntake =
          await transaction.get(intakeRef);

        if (existingIntake.exists) {
          const error = new Error(
            "Aanvraagnummer bestaat al."
          );

          error.code = "reference-exists";

          throw error;
        }

        if (
          !slot.exists ||
          slot.data().status !== "available" ||
          slot.data().date !== appointmentDate ||
          slot.data().time !== appointmentTime ||
          !isFutureSlot(
            appointmentDate,
            appointmentTime
          )
        ) {
          const error = new Error(
            "Tijdslot is niet meer beschikbaar."
          );

          error.code = "slot-unavailable";

          throw error;
        }

        const now = new Date().toISOString();

        transaction.update(slotRef, {
          status: "booked",
          reference,
          updatedAt: now,
        });

        transaction.create(intakeRef, {
          reference,
          firstName,
          lastName,
          dateOfBirth,
          email,
          phone,
          assessmentType,
          zorgdomeinCodes,
          appointmentDate,
          appointmentTime,
          accepted: true,
          status: "nieuw",
          createdAt: now,
          notificationSent: false,
          patientEmailSent: false,
        });
      });

      return {
        reference,
        intakeRef,
      };

    } catch (error) {
      if (error.code === "reference-exists") {
        continue;
      }

      throw error;
    }
  }

  const error = new Error(
    "Kon geen uniek aanvraagnummer maken."
  );

  error.code = "reference-generation-failed";

  throw error;
}

// ========================================
// INTAKEAANVRAAG VERWERKEN
// ========================================

export async function POST(request) {
  if (process.env.INTAKE_ENABLED !== "true") {
    return reply(
      {
        error: "De intake is nog niet geopend.",
      },
      503
    );
  }

  try {
    const contentType =
      request.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      return reply(
        {
          error: "Ongeldig aanvraagformaat.",
        },
        415
      );
    }

    const raw = await request.text();

    if (raw.length > 12000) {
      return reply(
        {
          error: "De aanvraag is te groot.",
        },
        413
      );
    }

    let body;

    try {
      body = JSON.parse(raw);

    } catch {
      return reply(
        {
          error: "Ongeldige aanvraaggegevens.",
        },
        400
      );
    }

    const firstName = clean(body.firstName, 100);

    const lastName = clean(body.lastName, 100);

    const dateOfBirth = clean(
      body.dateOfBirth,
      10
    );

    const email = clean(
      body.email,
      254
    ).toLowerCase();

    const phone = clean(body.phone, 40);

    const assessmentType = clean(
      body.assessmentType,
      30
    );

    const zorgdomeinCodes = clean(
      body.zorgdomeinCodes,
      1000
    );

    const appointmentDate = clean(
      body.appointmentDate,
      10
    );

    const appointmentTime = clean(
      body.appointmentTime,
      5
    );

    const validBirth =
      validDate(dateOfBirth) &&
      dateOfBirth <=
        new Date().toISOString().slice(0, 10);

    if (
      !firstName ||
      !lastName ||
      !validBirth ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^[+0-9()\s-]{6,40}$/.test(phone) ||
      !allowedTypes.has(assessmentType) ||
      !zorgdomeinCodes ||
      body.accepted !== true ||
      !validDate(appointmentDate) ||
      !validTime(appointmentTime) ||
      !isFutureSlot(
        appointmentDate,
        appointmentTime
      )
    ) {
      return reply(
        {
          error:
            "Controleer de ingevulde gegevens en het tijdslot.",
        },
        400
      );
    }

    const db = getAdminDb();

    let booking;

    try {
      booking = await createBooking(db, {
        firstName,
        lastName,
        dateOfBirth,
        email,
        phone,
        assessmentType,
        zorgdomeinCodes,
        appointmentDate,
        appointmentTime,
      });

    } catch (error) {
      if (error.code === "slot-unavailable") {
        return reply(
          {
            error:
              "Dit tijdstip is net geboekt. Kies een ander tijdstip.",
          },
          409
        );
      }

      throw error;
    }

    const { reference, intakeRef } = booking;

    let transporter = null;

    try {
      transporter = getTransporter();

    } catch (error) {
      console.error(
        "SMTP setup failed:",
        error.message
      );
    }

    if (transporter) {
      const sender = {
        name: "KeurFit",
        address: process.env.SMTP_USER,
      };

      const replyTo = "info@keurfit.nl";

      // ========================================
      // ONTVANGSTBEVESTIGING NAAR CLIËNT
      // ========================================

      try {
        const patientEmail = buildPatientEmail({
          firstName,
          lastName,
          reference,
          appointmentDate,
          appointmentTime,
          assessmentType,
        });

        await sendKeurFitMail(transporter, {
          from: sender,

          to: email,

          replyTo,

          subject:
            `KeurFit | Uw keuringsaanvraag ${reference}`,

          text: patientEmail.text,

          html: patientEmail.html,
        });

        await intakeRef.update({
          patientEmailSent: true,

          patientEmailSentAt:
            new Date().toISOString(),
        });

      } catch (error) {
        console.error(
          "Patient confirmation email failed:",
          {
            reference,
            message: error.message,
          }
        );
      }

      // ========================================
      // INTERNE MELDING NAAR KEURFIT
      // ========================================

      try {
        if (!process.env.INTAKE_NOTIFICATION_EMAIL) {
          throw new Error(
            "Notification email ontbreekt."
          );
        }

        const adminEmail = buildAdminEmail({
          reference,
          firstName,
          lastName,
          email,
          phone,
          appointmentDate,
          appointmentTime,
        });

        await sendKeurFitMail(transporter, {
          from: sender,

          to: process.env.INTAKE_NOTIFICATION_EMAIL,

          replyTo,

          subject:
            `KeurFit | Nieuwe aanvraag ${reference}`,

          text: adminEmail.text,

          html: adminEmail.html,
        });

        await intakeRef.update({
          notificationSent: true,

          notificationSentAt:
            new Date().toISOString(),
        });

      } catch (error) {
        console.error(
          "Admin notification failed:",
          {
            reference,
            message: error.message,
          }
        );
      }
    }

    return reply(
      {
        success: true,
        reference,

        message:
          "Uw aanvraag is ontvangen. Uw afspraak is nog niet definitief bevestigd.",
      },
      201
    );

  } catch (error) {
    console.error(
      "Intake processing failed:",
      error.message
    );

    return reply(
      {
        error:
          "Er is iets misgegaan. Probeer het later opnieuw.",
      },
      500
    );
  }
}
