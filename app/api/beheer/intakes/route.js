import { sendKeurFitMail } from "../../../../lib/keurfit-mail";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getAdminAuth, getAdminDb } from "../../../../lib/firebase-admin";
import { validDate, validTime, isFutureSlot, slotId } from "../../../../lib/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "no-store, private" };

const respond = (data, status = 200) =>
  NextResponse.json(data, { status, headers });

const referencePattern =
  /^KF-(?:[0-9a-f-]{36}|[0-9]{8}-[0-9a-f]{12}|[2-9A-HJ-NP-Z]{6}|[0-9]{6})$/i;

const BASE_URL = "https://api.mollie.com/v2";

const nowIso = () => new Date().toISOString();

const siteUrl = () =>
  (process.env.NEXT_PUBLIC_SITE_URL || "https://keurfit.nl").replace(/\/$/, "");

async function authorize(request) {
  const authorization =
    request.headers.get("authorization") || "";

  if (!authorization.startsWith("Bearer ")) {
    return {
      authorized: false,
      status: 401,
      error: "Niet ingelogd.",
    };
  }

  const token = authorization.slice(7).trim();
  const adminUid = process.env.ADMIN_UID;
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!token) {
    return {
      authorized: false,
      status: 401,
      error: "Ongeldige sessie.",
    };
  }

  if (!adminUid || !adminEmail) {
    return {
      authorized: false,
      status: 503,
      error: "Beheer is niet beschikbaar.",
    };
  }

  try {
    const decoded = await getAdminAuth().verifyIdToken(token, true);

    if (
      decoded.uid !== adminUid ||
      decoded.email?.toLowerCase() !== adminEmail.toLowerCase() ||
      decoded.email_verified !== true
    ) {
      return {
        authorized: false,
        status: 403,
        error: "Geen toegang.",
      };
    }

    return {
      authorized: true,
      uid: decoded.uid,
    };
  } catch (error) {
    if (
      error.code?.startsWith("auth/") ||
      error.code === "app/invalid-credential"
    ) {
      return {
        authorized: false,
        status: 401,
        error: "Sessie ongeldig of verlopen.",
      };
    }

    throw error;
  }
}

// ========================================
// MOLLIE
// ========================================

async function mollie(path, options = {}) {
  const key = process.env.MOLLIE_API_KEY;

  if (!key || !/^live_[a-zA-Z0-9]+$/.test(key)) {
    throw new Error(
      "MOLLIE_API_KEY moet een geldige Mollie live-API-sleutel zijn."
    );
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      `Mollie: ${data.detail || data.title || `HTTP ${response.status}`}`
    );
  }

  return data;
}

// ========================================
// SMTP
// ========================================

function transporter() {
  const port = Number(process.env.SMTP_PORT || 465);

  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASSWORD
  ) {
    throw new Error("SMTP-instellingen ontbreken.");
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

const escapeHtml = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// ========================================
// BETAALLINK VERSTUREN
// ========================================

async function emailPaymentLink(intake, reference, url) {
  if (!/^https:\/\//i.test(url)) {
    throw new Error("Ongeldige betaallink.");
  }

  const name = intake.firstName || "cliënt";
  const date = intake.appointmentDate || "-";
  const time = intake.appointmentTime || "-";

  const text =
    `Beste ${name},\n\n` +
    `Je aanvraag bij KeurFit is beoordeeld. ` +
    `Je kunt de online CBR-keuring van € 49,00 inclusief btw ` +
    `betalen via deze persoonlijke Mollie-betaallink:\n\n` +
    `${url}\n\n` +
    `Aanvraagnummer: ${reference}\n` +
    `Gewenste afspraak: ${date} om ${time} uur\n\n` +
    `Je afspraak is pas definitief na betaling en bevestiging ` +
    `door KeurFit.\n\n` +
    `KeurFit is onderdeel van AestheFit.\n` +
    `Daarom kan bij je betaling via Mollie en bij je online afspraak via Zoom de naam AestheFit worden weergegeven. Dit hoort bij je afspraak met KeurFit.\n\n` +
    `Met vriendelijke groet,\n` +
    `KeurFit\n` +
    `info@keurfit.nl`;

  const html = `
    <!doctype html>
    <html lang="nl">

      <head>
        <meta charset="utf-8">
      </head>

      <body style="
        margin:0;
        background:#f5f7f5;
        font-family:Arial,sans-serif;
        color:#23372f
      ">

        <div style="
          max-width:560px;
          margin:32px auto;
          background:#fff;
          border:1px solid #e1e9e3;
          border-radius:16px;
          overflow:hidden
        ">

          <div style="
            background:#183a30;
            padding:24px;
            color:white;
            font-size:23px;
            font-weight:bold
          ">
            KeurFit
          </div>

          <div style="padding:28px">

            <h2 style="margin-top:0">
              Je aanvraag is goedgekeurd
            </h2>

            <p>
              Beste ${escapeHtml(name)},
            </p>

            <p>
              Je kunt de online CBR-keuring nu veilig
              betalen via Mollie.
            </p>

            <p style="
              font-size:25px;
              font-weight:bold
            ">
              € 49,00

              <span style="
                font-size:13px;
                font-weight:normal
              ">
                inclusief btw
              </span>
            </p>

            <p style="margin:28px 0">
              <a
                href="${escapeHtml(url)}"
                style="
                  background:#d9aa47;
                  color:#012824;
                  padding:15px 24px;
                  text-decoration:none;
                  border-radius:9px;
                  font-weight:bold
                "
              >
                Betaal veilig via Mollie
              </a>
            </p>

            <p>
              Of kopieer deze link:<br>

              <a href="${escapeHtml(url)}">
                ${escapeHtml(url)}
              </a>
            </p>

            <div style="
              margin:24px 0;
              padding:17px 20px;
              background:#f1f5f1;
              border-radius:10px
            ">

              <p style="
                font-size:14px;
                font-weight:bold;
                color:#183a30;
                margin:0 0 8px
              ">
                KeurFit is onderdeel van AestheFit
              </p>

              <p style="
                font-size:13px;
                line-height:1.7;
                color:#53665c;
                margin:0
              ">
                Daarom kan bij je betaling via Mollie
                en bij je online afspraak via Zoom
                de naam AestheFit worden weergegeven.
                Dit hoort bij je afspraak met KeurFit.
              </p>

            </div>

            <hr style="
              border:0;
              border-top:1px solid #e1e9e3
            ">

            <p>
              <strong>Aanvraagnummer:</strong>

              ${escapeHtml(reference)}

              <br>

              <strong>Gewenste afspraak:</strong>

              ${escapeHtml(date)}
              om ${escapeHtml(time)} uur
            </p>

            <p style="
              font-size:13px;
              color:#60736a
            ">
              Je afspraak is pas definitief na betaling
              en bevestiging door KeurFit.
            </p>

            <p>
              Met vriendelijke groet,<br>
              KeurFit
            </p>

          </div>

        </div>

      </body>

    </html>
  `;

  await sendKeurFitMail(transporter(), {
    from: `"KeurFit" <${process.env.SMTP_USER}>`,
    to: intake.email,
    replyTo: "info@keurfit.nl",
    subject: `KeurFit | Betaallink € 49,00 | ${reference}`,
    text,
    html,
  });
}

// ========================================
// INTAKEAANVRAGEN OPHALEN
// ========================================

export async function GET(request) {
  try {
    const auth = await authorize(request);

    if (!auth.authorized) {
      return respond(
        { error: auth.error },
        auth.status
      );
    }

    const snapshot = await getAdminDb()
      .collection("intakeRequests")
      .orderBy("createdAt", "desc")
      .limit(50)
      .get();

    return respond({
      requests: snapshot.docs.map((doc) => {
        const d = doc.data();

        return {
          reference: doc.id,
          firstName: d.firstName || "",
          lastName: d.lastName || "",
          dateOfBirth: d.dateOfBirth || "",
          email: d.email || "",
          phone: d.phone || "",
          assessmentType: d.assessmentType || "",
          zorgdomeinCodes: d.zorgdomeinCodes || "",
          appointmentDate: d.appointmentDate || "",
          appointmentTime: d.appointmentTime || "",
          status: d.status || "nieuw",
          createdAt: d.createdAt || "",
          notificationSent: d.notificationSent === true,
          patientEmailSent: d.patientEmailSent === true,
          cancelledAt: d.cancelledAt || "",
          slotReleased: d.slotReleased === true,
          paymentId: d.paymentId || "",
          paymentUrl: d.paymentUrl || "",
          paymentEmailSent: d.paymentEmailSent === true,
          paymentEmailSentAt: d.paymentEmailSentAt || "",
          paidAt: d.paidAt || "",
          paymentStatus: d.paymentStatus || "",
        };
      }),
    });

  } catch (error) {
    console.error("Beheer GET error:", error);

    return respond(
      {
        error: "Aanvragen konden niet worden geladen.",
      },
      500
    );
  }
}

// ========================================
// AANVRAAG ANNULEREN
// ========================================

async function cancelRequest(db, ref, reference, uid) {
  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);

    if (!snap.exists) {
      return {
        error: "Aanvraag niet gevonden.",
        statusCode: 404,
      };
    }

    const intake = snap.data();

    if (intake.status === "geannuleerd") {
      return {
        error: "Deze aanvraag is al geannuleerd.",
        statusCode: 409,
      };
    }

    if (
      intake.status === "betaald" ||
      intake.status === "bevestigd" ||
      intake.paidAt
    ) {
      return {
        error:
          "Deze aanvraag is betaald. Handel een eventuele terugbetaling eerst handmatig af.",
        statusCode: 409,
      };
    }

    if (
      intake.paymentId &&
      !["canceled", "expired", "failed"].includes(
        intake.paymentStatus
      )
    ) {
      return {
        error:
          "Er is een Mollie-betaling actief. Annuleer deze eerst in Mollie en controleer de status voordat je het tijdslot vrijgeeft.",
        statusCode: 409,
      };
    }

    const date = intake.appointmentDate;
    const time = intake.appointmentTime;

    const valid =
      validDate(date) && validTime(time);

    const slotRef = valid
      ? db
          .collection("bookingSlots")
          .doc(slotId(date, time))
      : null;

    const slotSnap = slotRef
      ? await tx.get(slotRef)
      : null;

    const now = nowIso();

    let released = false;

    if (
      valid &&
      isFutureSlot(date, time) &&
      slotSnap?.exists
    ) {
      const slot = slotSnap.data();

      if (
        slot.status === "booked" &&
        slot.reference === reference &&
        slot.date === date &&
        slot.time === time
      ) {
        tx.update(slotRef, {
          status: "available",
          reference: null,
          updatedAt: now,
        });

        released = true;
      }
    }

    tx.update(ref, {
      status: "geannuleerd",
      cancelledAt: now,
      cancelledBy: uid,
      updatedAt: now,
      slotReleased: released,
    });

    return {
      success: true,
      reference,
      status: "geannuleerd",
      slotReleased: released,
    };
  });
}

// ========================================
// GOEDKEUREN OF BETAALLINK OPNIEUW MAILEN
// ========================================

async function approveOrResend(
  db,
  ref,
  reference,
  uid,
  action
) {
  const snap = await ref.get();

  if (!snap.exists) {
    return {
      error: "Aanvraag niet gevonden.",
      statusCode: 404,
    };
  }

  const intake = snap.data();

  if (
    intake.status === "geannuleerd" ||
    intake.status === "betaald" ||
    intake.status === "bevestigd"
  ) {
    return {
      error:
        "Deze aanvraag kan niet opnieuw worden goedgekeurd.",
      statusCode: 409,
    };
  }

  if (
    !intake.email ||
    !/^\S+@\S+\.\S+$/.test(intake.email)
  ) {
    return {
      error: "Geen geldig e-mailadres beschikbaar.",
      statusCode: 400,
    };
  }

  if (
    !validDate(intake.appointmentDate) ||
    !validTime(intake.appointmentTime) ||
    !isFutureSlot(
      intake.appointmentDate,
      intake.appointmentTime
    )
  ) {
    return {
      error:
        "De gewenste afspraak ligt niet meer in de toekomst.",
      statusCode: 409,
    };
  }

  const slot = await db
    .collection("bookingSlots")
    .doc(
      slotId(
        intake.appointmentDate,
        intake.appointmentTime
      )
    )
    .get();

  if (
    !slot.exists ||
    slot.data().status !== "booked" ||
    slot.data().reference !== reference
  ) {
    return {
      error:
        "Het gereserveerde tijdslot hoort niet meer bij deze aanvraag.",
      statusCode: 409,
    };
  }

  let paymentId = intake.paymentId || "";

  let paymentUrl = intake.paymentUrl || "";

  if (!paymentId) {
    if (action === "resend") {
      return {
        error:
          "Er bestaat nog geen betaallink. Keur de aanvraag eerst goed.",
        statusCode: 409,
      };
    }

    const claim = await db.runTransaction(
      async (tx) => {
        const currentSnap = await tx.get(ref);

        if (!currentSnap.exists) {
          return {
            error: "Aanvraag niet gevonden.",
            statusCode: 404,
          };
        }

        const current = currentSnap.data();

        if (current.paymentId) {
          return {
            existing: true,
            paymentId: current.paymentId,
            paymentUrl: current.paymentUrl || "",
          };
        }

        if (current.status !== "nieuw") {
          return {
            error:
              "Deze aanvraag is al in behandeling. Vernieuw de pagina.",
            statusCode: 409,
          };
        }

        const lease = current.paymentCreationStartedAt
          ? Date.parse(current.paymentCreationStartedAt)
          : 0;

        if (
          lease &&
          Date.now() - lease < 120000
        ) {
          return {
            error:
              "De betaallink wordt al aangemaakt. Probeer over twee minuten opnieuw.",
            statusCode: 409,
          };
        }

        tx.update(ref, {
          paymentCreationStartedAt: nowIso(),
          paymentCreationBy: uid,
          updatedAt: nowIso(),
        });

        return { claimed: true };
      }
    );

    if (claim.error) {
      return claim;
    }

    if (claim.existing) {
      paymentId = claim.paymentId;

      paymentUrl = claim.paymentUrl;

    } else {
      let payment;

      try {
        payment = await mollie("/payments", {
          method: "POST",

          body: JSON.stringify({
            amount: {
              currency: "EUR",
              value: "49.00",
            },

            description:
              `KeurFit online CBR-keuring ${reference}`,

            redirectUrl:
              `${siteUrl()}/?betaling=terug&referentie=` +
              encodeURIComponent(reference),

            webhookUrl:
              `${siteUrl()}/api/mollie/webhook`,

            metadata: {
              reference,
            },
          }),
        });

      } catch (error) {
        console.error(
          "Mollie payment creation error:",
          error
        );

        return {
          error:
            "Mollie kon niet worden bereikt. Controleer Mollie voordat je opnieuw probeert; er kan al een betaling zijn aangemaakt.",
          statusCode: 502,
        };
      }

      if (
        !payment.id ||
        !payment._links?.checkout?.href
      ) {
        return {
          error:
            "Mollie gaf geen geldige betaallink terug.",
          statusCode: 502,
        };
      }

      paymentId = payment.id;

      paymentUrl = payment._links.checkout.href;

      await ref.update({
        paymentId,
        paymentUrl,
        paymentStatus: payment.status || "open",
        status: "wacht_op_betaling",
        paymentAmount: "49.00",
        paymentCurrency: "EUR",
        paymentCreatedAt: nowIso(),
        paymentEmailSent: false,
        updatedAt: nowIso(),
      });
    }
  }

  const payment = await mollie(
    `/payments/${encodeURIComponent(paymentId)}`
  );

  if (
    payment.metadata?.reference !== reference ||
    payment.amount?.currency !== "EUR" ||
    payment.amount?.value !== "49.00"
  ) {
    return {
      error:
        "Mollie-betaling komt niet overeen met de aanvraag.",
      statusCode: 409,
    };
  }

  if (
    payment.status !== "open" &&
    payment.status !== "pending"
  ) {
    return {
      error:
        `Deze betaling heeft status '${payment.status}'. ` +
        "Maak niet zomaar een nieuwe betaling aan.",
      statusCode: 409,
    };
  }

  paymentUrl =
    payment._links?.checkout?.href ||
    paymentUrl;

  if (!paymentUrl) {
    return {
      error:
        "Mollie heeft geen betaallink beschikbaar.",
      statusCode: 502,
    };
  }

  const latest = await ref.get();

  if (
    latest.data()?.status === "geannuleerd" ||
    latest.data()?.paidAt
  ) {
    return {
      error: "De aanvraag is inmiddels gewijzigd.",
      statusCode: 409,
    };
  }

  try {
    await emailPaymentLink(
      latest.data(),
      reference,
      paymentUrl
    );

  } catch (error) {
    console.error(
      "Payment email failed:",
      error
    );

    return {
      error:
        "De betaling is aangemaakt, maar de e-mail kon niet worden verstuurd. Gebruik 'Betaallink opnieuw mailen' nadat je SMTP hebt gecontroleerd.",
      statusCode: 502,
    };
  }

  await db.runTransaction(async (tx) => {
    const latestSnap = await tx.get(ref);

    if (!latestSnap.exists) {
      return;
    }

    const current = latestSnap.data();

    if (
      current.status === "geannuleerd" ||
      current.status === "betaald" ||
      current.status === "bevestigd" ||
      current.paidAt
    ) {
      return;
    }

    tx.update(ref, {
      status: "wacht_op_betaling",
      paymentId,
      paymentUrl,
      paymentStatus: payment.status,
      paymentEmailSent: true,
      paymentEmailSentAt: nowIso(),
      updatedAt: nowIso(),
    });
  });

  return {
    success: true,
    reference,
    status: "wacht_op_betaling",
    paymentEmailSent: true,

    message:
      action === "resend"
        ? "De bestaande betaallink is opnieuw naar de cliënt gemaild."
        : "Aanvraag goedgekeurd. De betaallink van € 49,00 is naar de cliënt gemaild.",
  };
}

// ========================================
// BEHEERACTIES VERWERKEN
// ========================================

export async function PATCH(request) {
  try {
    const auth = await authorize(request);

    if (!auth.authorized) {
      return respond(
        { error: auth.error },
        auth.status
      );
    }

    let body;

    try {
      body = await request.json();

    } catch {
      return respond(
        { error: "Ongeldige aanvraag." },
        400
      );
    }

    const reference = body?.reference;

    const action = body?.action;

    if (
      typeof reference !== "string" ||
      !referencePattern.test(reference) ||
      !["cancel", "approve", "resend"].includes(action)
    ) {
      return respond(
        {
          error:
            "Ongeldig aanvraagnummer of actie.",
        },
        400
      );
    }

    const db = getAdminDb();

    const ref = db
      .collection("intakeRequests")
      .doc(reference);

    const result =
      action === "cancel"
        ? await cancelRequest(
            db,
            ref,
            reference,
            auth.uid
          )
        : await approveOrResend(
            db,
            ref,
            reference,
            auth.uid,
            action
          );

    if (result.error) {
      return respond(
        { error: result.error },
        result.statusCode || 400
      );
    }

    if (action === "cancel") {
      return respond({
        ...result,

        message: result.slotReleased
          ? "De aanvraag is geannuleerd en het tijdslot is opnieuw beschikbaar."
          : "De aanvraag is geannuleerd. Er is geen tijdslot vrijgegeven.",
      });
    }

    return respond(result);

  } catch (error) {
    console.error(
      "Beheer PATCH error:",
      error
    );

    return respond(
      {
        error:
          "De actie is niet gelukt. Controleer de aanvraag en probeer het zo nodig opnieuw.",
      },
      500
    );
  }
}
