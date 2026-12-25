import { NextResponse } from "next/server";
import { randomUUID, timingSafeEqual } from "node:crypto";
import nodemailer from "nodemailer";
import { getAdminDb } from "../../../../lib/firebase-admin";
import { sendKeurFitMail } from "../../../../lib/keurfit-mail";
import {
  validDate,
  validTime,
  isFutureSlot,
} from "../../../../lib/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const TIMEZONE = "Europe/Amsterdam";
const checkedNow = () => new Date().toISOString();

function result(data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

function authorized(request) {
  const secret = process.env.CRON_SECRET;

  if (!secret || secret.length < 16) {
    return false;
  }

  const actual = Buffer.from(
    request.headers.get("authorization") || ""
  );

  const expected = Buffer.from(
    `Bearer ${secret}`
  );

  return (
    actual.length === expected.length &&
    timingSafeEqual(actual, expected)
  );
}

function tomorrowNL() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: TIMEZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(new Date())
      .map(({ type, value }) => [type, value])
  );

  const tomorrow = new Date(
    Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day) + 1,
      12
    )
  );

  return tomorrow.toISOString().slice(0, 10);
}

function formatDate(date) {
  return new Intl.DateTimeFormat("nl-NL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validEmail(value) {
  return (
    typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/.test(value)
  );
}

function validZoomLink(value) {
  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      (
        url.hostname === "zoom.us" ||
        url.hostname.endsWith(".zoom.us")
      )
    );
  } catch {
    return false;
  }
}

/* CONTROLEREN OF EEN AFSPRAAK IN AANMERKING KOMT */

function eligible(data, date) {
  return (
    !!data &&
    data.status === "bevestigd" &&
    data.paymentStatus === "paid" &&
    data.zoomConfirmationEmailSent === true &&
    !data.cancelledAt &&
    data.paymentRequiresReview !== true &&
    data.paymentMode !== "test" &&
    data.isTest !== true &&
    data.appointmentDate === date &&
    validDate(data.appointmentDate) &&
    validTime(data.appointmentTime) &&
    isFutureSlot(
      data.appointmentDate,
      data.appointmentTime
    ) &&
    validEmail(data.email) &&
    validZoomLink(data.zoomJoinUrl) &&
    !data.appointmentReminderSentAt &&
    !data.appointmentReminderState
  );
}

/* E-MAILVERBINDING */

function makeTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const port = Number(process.env.SMTP_PORT || 465);

  if (!host || !user || !password) {
    throw new Error("SMTP configuration missing");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465,

    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,

    auth: {
      user,
      pass: password,
    },
  });
}

/* HERINNERINGSMAIL */

async function sendReminder(
  transporter,
  data,
  test = false
) {
  const prettyDate = formatDate(
    data.appointmentDate
  );

  const time = data.appointmentTime;
  const name = data.firstName || "cliënt";
  const link = test ? "" : data.zoomJoinUrl;

  const text = [
    test
      ? "VOORBEELD – er is geen echte afspraak."
      : "",

    `Beste ${name},`,
    "",
    "Hierbij een herinnering aan je afspraak bij KeurFit.",
    `Datum: ${prettyDate}`,
    `Tijd: ${time} uur (Nederlandse tijd)`,
    "Duur: 15 minuten",
    "",

    test
      ? "In een echte herinnering staat hier je persoonlijke Zoom-link."
      : `Deelnemen via Zoom: ${link}`,

    "",
    "Open de link enkele minuten vóór aanvang.",
    "Houd een geldig identiteitsbewijs bij de hand.",
    "Vragen? Mail naar info@keurfit.nl.",
    "",
    "KeurFit is onderdeel van AestheFit.",
    "Bij Zoom kan daarom de naam AestheFit worden weergegeven.",
    "",
    "Met vriendelijke groet,",
    "KeurFit",
  ].join("\n");

  const html = `
    <div style="
      background:#f8f6f0;
      padding:24px 12px;
      font-family:Arial,sans-serif;
      color:#173a30;
    ">
      <div style="
        max-width:560px;
        margin:auto;
        background:#fff;
        border:1px solid #e4dccb;
        border-radius:14px;
        overflow:hidden;
      ">

        <div style="
          background:#0b3129;
          padding:24px;
          color:#dea22d;
          font-size:26px;
          font-weight:bold;
          letter-spacing:2px;
        ">
          KeurFit
        </div>

        <div style="
          padding:26px;
          line-height:1.75;
        ">

          ${
            test
              ? '<p style="color:#80551c;font-weight:bold">TEST – geen echte afspraak</p>'
              : ""
          }

          <h1 style="
            font-size:23px;
            margin:0 0 16px;
            color:#0b3129;
          ">
            Herinnering aan je afspraak
          </h1>

          <p>Beste ${escapeHtml(name)},</p>

          <p>
            Hierbij een herinnering aan je
            afspraak bij KeurFit.
          </p>

          <div style="
            background:#faf7ef;
            border:1px solid #e4dccb;
            border-radius:10px;
            padding:18px;
            margin:20px 0;
          ">
            <strong>Datum:</strong>
            ${escapeHtml(prettyDate)}<br>

            <strong>Tijd:</strong>
            ${escapeHtml(time)} uur
            (Nederlandse tijd)<br>

            <strong>Duur:</strong>
            15 minuten
          </div>

          ${
            test
              ? `
                <p>
                  In een echte herinnering staat
                  hier je persoonlijke Zoom-link.
                </p>
              `
              : `
                <p>
                  <a
                    href="${escapeHtml(link)}"
                    style="
                      display:inline-block;
                      background:#dea22d;
                      color:#082e26;
                      padding:13px 22px;
                      border-radius:8px;
                      font-weight:bold;
                      text-decoration:none;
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

                  <a href="${escapeHtml(link)}">
                    ${escapeHtml(link)}
                  </a>
                </p>
              `
          }

          <p>
            Open de link enkele minuten vóór
            aanvang. Houd een geldig
            identiteitsbewijs bij de hand.
          </p>

          <p>
            KeurFit is onderdeel van AestheFit.
            Daarom kan bij Zoom de naam
            AestheFit worden weergegeven.
          </p>

          <p>
            Vragen? Mail naar
            <a href="mailto:info@keurfit.nl">
              info@keurfit.nl
            </a>.
          </p>

          <p>
            Met vriendelijke groet,<br>
            <strong>KeurFit</strong>
          </p>

        </div>
      </div>
    </div>
  `;

  const info = await sendKeurFitMail(transporter, {
    from: `"KeurFit" <${process.env.SMTP_USER}>`,
    to: data.email,
    replyTo: "info@keurfit.nl",

    subject: test
      ? "KeurFit | TEST afspraakherinnering"
      : "KeurFit | Herinnering aan je afspraak",

    text,
    html,
  });

  if (
    !Array.isArray(info.accepted) ||
    !info.accepted.length
  ) {
    throw new Error(
      "SMTP acceptance could not be verified"
    );
  }
}

/* VERWERKEN VAN EEN HERINNERING */

async function processOne(
  db,
  ref,
  date,
  transporter
) {
  const claimId = randomUUID();

  const claim = await db.runTransaction(
    async (tx) => {
      const snap = await tx.get(ref);

      if (
        !snap.exists ||
        !eligible(snap.data(), date)
      ) {
        return null;
      }

      tx.update(ref, {
        appointmentReminderState: "sending",
        appointmentReminderClaimId: claimId,
        appointmentReminderAttemptedAt: checkedNow(),
      });

      return snap.data();
    }
  );

  if (!claim) {
    return "skipped";
  }

  try {
    const current = (await ref.get()).data();

    const stillEligible = eligible(
      current && {
        ...current,
        appointmentReminderState: null,
      },
      date
    );

    if (
      !stillEligible ||
      current.appointmentReminderState !== "sending" ||
      current.appointmentReminderClaimId !== claimId ||
      current.appointmentTime !== claim.appointmentTime ||
      current.email !== claim.email ||
      current.zoomJoinUrl !== claim.zoomJoinUrl
    ) {
      throw new Error(
        "Appointment changed before reminder"
      );
    }

    await sendReminder(transporter, current);

    await ref.update({
      appointmentReminderState: "sent",
      appointmentReminderSentAt: checkedNow(),
    });

    return "sent";
  } catch {
    await ref.update({
      appointmentReminderState: "needs_review",
      appointmentReminderErrorAt: checkedNow(),
    }).catch(() => {});

    console.error(
      "KeurFit reminder requires manual review"
    );

    return "review";
  }
}

/* AUTOMATISCHE DAGELIJKSE CONTROLE */

export async function GET(request) {
  if (!authorized(request)) {
    return result(
      { error: "Unauthorized" },
      401
    );
  }

  const mode =
    process.env.KEURFIT_REMINDERS_MODE || "off";

  if (!["test", "live"].includes(mode)) {
    return result({
      status: "disabled",
    });
  }

  const date = tomorrowNL();

  try {
    const transporter = makeTransporter();

    /* VEILIGE TESTMODUS */

    if (mode === "test") {
      const email =
        process.env.KEURFIT_REMINDER_TEST_EMAIL;

      if (!validEmail(email)) {
        return result(
          { error: "Test email missing or invalid" },
          400
        );
      }

      await sendReminder(
        transporter,
        {
          email,
          firstName: "Test",
          appointmentDate: date,
          appointmentTime: "10:00",
        },
        true
      );

      return result({
        mode: "test",
        sent: 1,
      });
    }

    /* LIVE VERZENDING */

    const db = getAdminDb();

    const snapshot = await db
      .collection("intakeRequests")
      .where("appointmentDate", "==", date)
      .get();

    const docs = snapshot.docs.filter(
      (doc) => eligible(doc.data(), date)
    );

    let sent = 0;
    let review = 0;
    let skipped = 0;
    let attempted = 0;

    const stopAfter = Date.now() + 25000;

    for (let i = 0; i < docs.length; i += 4) {
      if (Date.now() > stopAfter) {
        break;
      }

      const batch = docs.slice(i, i + 4);

      attempted += batch.length;

      const outcomes = await Promise.allSettled(
        batch.map((doc) =>
          processOne(
            db,
            doc.ref,
            date,
            transporter
          )
        )
      );

      for (const outcome of outcomes) {
        if (
          outcome.status === "rejected" ||
          outcome.value === "review"
        ) {
          review++;
        } else if (outcome.value === "sent") {
          sent++;
        } else {
          skipped++;
        }
      }
    }

    const remaining = docs.length - attempted;

    const uncertain = snapshot.docs.filter(
      (doc) => {
        const state =
          doc.data().appointmentReminderState;

        return (
          state === "sending" ||
          state === "needs_review"
        );
      }
    ).length;

    const summary = {
      mode: "live",
      date,
      sent,
      skipped,
      review,
      remaining,
      uncertain,
    };

    console.info(
      "KeurFit reminder summary",
      summary
    );

    return result(
      summary,
      review || remaining || uncertain ? 503 : 200
    );

  } catch (error) {
    console.error(
      "KeurFit reminder job failed",
      {
        errorType: error?.name || "Error",
      }
    );

    return result(
      { error: "Reminder job failed" },
      500
    );
  }
}
