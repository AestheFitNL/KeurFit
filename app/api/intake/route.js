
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

function getTransporter() {
  const port = Number(process.env.SMTP_PORT || 465);

  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASSWORD
  ) {
    throw new Error(
      "SMTP-configuratie ontbreekt."
    );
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
    .doc(slotId(appointmentDate, appointmentTime));

  // Probeer bij een dubbele code automatisch opnieuw.
  for (let attempt = 0; attempt < 10; attempt++) {
    const reference = makeReference();

    const intakeRef = db
      .collection("intakeRequests")
      .doc(reference);

    try {
      await db.runTransaction(async (transaction) => {
        // Alle documenten eerst lezen.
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
    const dateOfBirth = clean(body.dateOfBirth, 10);
    const email = clean(body.email, 254).toLowerCase();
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
      !isFutureSlot(appointmentDate, appointmentTime)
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

    // De boeking is opgeslagen. Mailfouten
    // mogen de boeking niet terugdraaien.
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

      // Bevestigingsmail aan patiënt.
      try {
        await transporter.sendMail({
          from: sender,
          to: email,
          subject:
            `KeurFit - Aanvraag ontvangen (${reference})`,
          text: [
            `Beste ${firstName},`,
            "",
            "Bedankt voor uw aanvraag bij KeurFit.",
            "",
            "Wij hebben uw aanvraag voor een CBR-rijbewijskeuring goed ontvangen.",
            "",
            "GEGEVENS VAN UW AANVRAAG",
            "",
            `Aanvraagnummer: ${reference}`,
            `Naam: ${firstName} ${lastName}`,
            `Datum: ${formatDate(appointmentDate)}`,
            `Tijdstip: ${appointmentTime} uur`,
            `Type beoordeling: ${typeLabels[assessmentType]}`,
            "",
            "BELANGRIJK",
            "",
            "Uw aanvraag is ontvangen, maar uw afspraak is nog niet definitief bevestigd.",
            "",
            "Wij beoordelen uw aanvraag en nemen contact met u op als aanvullende informatie nodig is.",
            "",
            "Bewaar uw aanvraagnummer voor eventuele vragen.",
            "",
            "Heeft u vragen? Mail dan naar info@keurfit.nl.",
            "",
            "Met vriendelijke groet,",
            "",
            "Team KeurFit",
            "www.keurfit.nl",
            "",
            "Dit is een automatisch verzonden bericht.",
          ].join("\n"),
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

      // Interne melding aan KeurFit.
      try {
        if (!process.env.INTAKE_NOTIFICATION_EMAIL) {
          throw new Error(
            "Notification email ontbreekt."
          );
        }

        await transporter.sendMail({
          from: sender,
          to: process.env.INTAKE_NOTIFICATION_EMAIL,
          subject:
            `Nieuwe intakeaanvraag KeurFit - ${reference}`,
          text: [
            "Er is een nieuwe aanvraag ontvangen.",
            "",
            `Aanvraagnummer: ${reference}`,
            `Naam: ${firstName} ${lastName}`,
            `E-mail: ${email}`,
            `Telefoon: ${phone}`,
            `Gewenste datum: ${appointmentDate}`,
            `Gewenst tijdstip: ${appointmentTime}`,
            "",
            "De afspraak is nog niet definitief bevestigd.",
            "",
            "De volledige aanvraag staat in de beveiligde beheeromgeving.",
          ].join("\n"),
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
