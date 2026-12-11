
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { getAdminDb } from "../../../lib/firebase-admin";

export const runtime = "nodejs";

const noStore = { "Cache-Control": "no-store" };

const allowedTypes = new Set([
  "algemeen",
  "medicatie",
  "anders",
]);

function clean(value, maxLength) {
  return typeof value === "string"
    ? value.trim().slice(0, maxLength)
    : "";
}

export async function POST(request) {
  if (process.env.INTAKE_ENABLED !== "true") {
    return NextResponse.json(
      { error: "De intake is nog niet geopend." },
      { status: 503, headers: noStore }
    );
  }

  try {
    const contentType = request.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Ongeldig aanvraagformaat." },
        { status: 415, headers: noStore }
      );
    }

    const raw = await request.text();

    if (raw.length > 12000) {
      return NextResponse.json(
        { error: "De aanvraag is te groot." },
        { status: 413, headers: noStore }
      );
    }

    const body = JSON.parse(raw);

    const firstName = clean(body.firstName, 100);
    const lastName = clean(body.lastName, 100);
    const dateOfBirth = clean(body.dateOfBirth, 10);
    const email = clean(body.email, 254).toLowerCase();
    const phone = clean(body.phone, 40);
    const assessmentType = clean(body.assessmentType, 30);
    const zorgdomeinCodes = clean(body.zorgdomeinCodes, 1000);

    const validDate =
      /^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth) &&
      !Number.isNaN(Date.parse(dateOfBirth)) &&
      dateOfBirth <= new Date().toISOString().slice(0, 10);

    if (
      !firstName ||
      !lastName ||
      !validDate ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^[+0-9()\s-]{6,40}$/.test(phone) ||
      !allowedTypes.has(assessmentType) ||
      !zorgdomeinCodes ||
      body.accepted !== true
    ) {
      return NextResponse.json(
        { error: "Controleer de ingevulde gegevens." },
        { status: 400, headers: noStore }
      );
    }

    const reference = `KF-${randomUUID()}`;
    const db = getAdminDb();

    await db.collection("intakeRequests").doc(reference).create({
      reference,
      firstName,
      lastName,
      dateOfBirth,
      email,
      phone,
      assessmentType,
      zorgdomeinCodes,
      accepted: true,
      status: "nieuw",
      createdAt: new Date().toISOString(),
      notificationSent: false,
    });

    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: `"KeurFit" <${process.env.SMTP_USER}>`,
        to: process.env.INTAKE_NOTIFICATION_EMAIL,
        subject: `Nieuwe intakeaanvraag KeurFit - ${reference}`,
        text: [
          "Er is een nieuwe aanvraag ontvangen.",
          "",
          `Aanvraagnummer: ${reference}`,
          `Naam: ${firstName} ${lastName}`,
          `E-mail: ${email}`,
          `Telefoon: ${phone}`,
          "",
          "De volledige aanvraag is opgeslagen in Firebase.",
          "Open de aanvraag uitsluitend via beveiligde toegang.",
        ].join("\n"),
      });

      await db.collection("intakeRequests").doc(reference).update({
        notificationSent: true,
        notificationSentAt: new Date().toISOString(),
      });
    } catch (mailError) {
      console.error("Intake notification failed", {
        reference,
        message: mailError.message,
      });
    }

    return NextResponse.json(
      {
        success: true,
        reference,
        message: "Uw aanvraag is ontvangen.",
      },
      { status: 201, headers: noStore }
    );
  } catch (error) {
    console.error("Intake processing failed:", error.message);

    return NextResponse.json(
      {
        error: "Er is iets misgegaan. Probeer het later opnieuw.",
      },
      { status: 500, headers: noStore }
    );
  }
}
