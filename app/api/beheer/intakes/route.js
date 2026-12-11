
import { NextResponse } from "next/server";

import {
  getAdminAuth,
  getAdminDb,
} from "../../../../lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "no-store, private",
};

function respond(data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers,
  });
}

export async function GET(request) {
  try {
    const authorization =
      request.headers.get("authorization") || "";

    if (!authorization.startsWith("Bearer ")) {
      return respond(
        { error: "Niet ingelogd." },
        401
      );
    }

    const token = authorization.slice(7).trim();

    if (!token) {
      return respond(
        { error: "Ongeldige sessie." },
        401
      );
    }

    const adminUid = process.env.ADMIN_UID;
    const adminEmail = process.env.ADMIN_EMAIL;

    if (!adminUid || !adminEmail) {
      console.error("Admin access configuration missing");

      return respond(
        { error: "Beheer is niet beschikbaar." },
        503
      );
    }

    const decoded = await getAdminAuth().verifyIdToken(
      token,
      true
    );

    const authorized =
      decoded.uid === adminUid &&
      decoded.email?.toLowerCase() ===
        adminEmail.toLowerCase() &&
      decoded.email_verified === true;

    if (!authorized) {
      return respond(
        { error: "Geen toegang." },
        403
      );
    }

    const snapshot = await getAdminDb()
      .collection("intakeRequests")
      .orderBy("createdAt", "desc")
      .limit(50)
      .get();

    const requests = snapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        reference: doc.id,
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        dateOfBirth: data.dateOfBirth || "",
        email: data.email || "",
        phone: data.phone || "",
        assessmentType: data.assessmentType || "",
        zorgdomeinCodes: data.zorgdomeinCodes || "",
        appointmentDate: data.appointmentDate || "",
        appointmentTime: data.appointmentTime || "",
        status: data.status || "nieuw",
        createdAt: data.createdAt || "",
        notificationSent:
          data.notificationSent === true,
      };
    });

    return respond({ requests });
  } catch (error) {
    if (
      error.code?.startsWith("auth/") ||
      error.code === "app/invalid-credential"
    ) {
      return respond(
        { error: "Sessie ongeldig of verlopen." },
        401
      );
    }

    console.error("Beheer API error:", error.message);

    return respond(
      { error: "Aanvragen konden niet worden geladen." },
      500
    );
  }
}
