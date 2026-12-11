
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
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

const clean = (v, max) =>
  typeof v === "string"
    ? v.trim().slice(0, max)
    : "";

const reply = (data, status) =>
  NextResponse.json(data, { status, headers });

export async function POST(request) {
  if (process.env.INTAKE_ENABLED !== "true") {
    return reply(
      { error: "De intake is nog niet geopend." },
      503
    );
  }

  try {
    const contentType =
      request.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      return reply(
        { error: "Ongeldig aanvraagformaat." },
        415
      );
    }

    const raw = await request.text();

    if (raw.length > 12000) {
      return reply(
        { error: "De aanvraag is te groot." },
        413
      );
    }

    const body = JSON.parse(raw);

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

    const reference = `KF-${randomUUID()}`;

    const slotRef = db
      .collection("bookingSlots")
      .doc(
        slotId(
          appointmentDate,
          appointmentTime
        )
      );

    const intakeRef = db
      .collection("intakeRequests")
      .doc(reference);

    try {
      await db.runTransaction(async (tx) => {
        const slot = await tx.get(slotRef);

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

        tx.update(slotRef, {
          status: "booked",
          reference,
          updatedAt: new Date().toISOString(),
        });

        tx.create(intakeRef, {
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
          createdAt: new Date().toISOString(),
          notificationSent: false,
        });
      });
    } catch (e) {
      if (e.code === "slot-unavailable") {
        return reply(
          {
            error:
              "Dit tijdstip is net geboekt. Kies een ander tijdstip.",
          },
          409
        );
      }

      throw e;
    }

    try {
      const port = Number(
        process.env.SMTP_PORT || 465
      );

      const transporter =
        nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port,
          secure: port === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
          },
        });

      await transporter.sendMail({
        from: `"KeurFit" <${process.env.SMTP_USER}>`,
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
          "De volledige aanvraag staat in de beveiligde beheeromgeving.",
        ].join("\n"),
      });

      await intakeRef.update({
        notificationSent: true,
        notificationSentAt:
          new Date().toISOString(),
      });
    } catch (mailError) {
      console.error(
        "Intake notification failed:",
        {
          reference,
          message: mailError.message,
        }
      );
    }

    return reply(
      {
        success: true,
        reference,
        message:
          "Uw aanvraag is ontvangen. Uw afspraak is nog niet bevestigd.",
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
