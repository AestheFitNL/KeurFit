
import { NextResponse } from "next/server";

import {
  getAdminAuth,
  getAdminDb,
} from "../../../../lib/firebase-admin";

import {
  validDate,
  validTime,
  isFutureSlot,
  slotId,
} from "../../../../lib/booking";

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

  if (!token) {
    return {
      authorized: false,
      status: 401,
      error: "Ongeldige sessie.",
    };
  }

  const adminUid = process.env.ADMIN_UID;
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!adminUid || !adminEmail) {
    console.error(
      "Admin access configuration missing"
    );

    return {
      authorized: false,
      status: 503,
      error: "Beheer is niet beschikbaar.",
    };
  }

  try {
    const decoded =
      await getAdminAuth().verifyIdToken(
        token,
        true
      );

    const authorized =
      decoded.uid === adminUid &&
      decoded.email?.toLowerCase() ===
        adminEmail.toLowerCase() &&
      decoded.email_verified === true;

    if (!authorized) {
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

/**
 * GET /api/beheer/intakes
 *
 * Haalt maximaal 50 intakeaanvragen op.
 */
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

    const requests = snapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        reference: doc.id,
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        dateOfBirth: data.dateOfBirth || "",
        email: data.email || "",
        phone: data.phone || "",
        assessmentType:
          data.assessmentType || "",
        zorgdomeinCodes:
          data.zorgdomeinCodes || "",
        appointmentDate:
          data.appointmentDate || "",
        appointmentTime:
          data.appointmentTime || "",
        status: data.status || "nieuw",
        createdAt: data.createdAt || "",
        notificationSent:
          data.notificationSent === true,
        cancelledAt: data.cancelledAt || "",
        slotReleased:
          data.slotReleased === true,
      };
    });

    return respond({ requests });
  } catch (error) {
    console.error(
      "Beheer GET error:",
      error.message
    );

    return respond(
      {
        error:
          "Aanvragen konden niet worden geladen.",
      },
      500
    );
  }
}

/**
 * PATCH /api/beheer/intakes
 *
 * Body:
 * {
 *   reference: "KF-...",
 *   action: "cancel"
 * }
 *
 * Annuleert een intakeaanvraag.
 *
 * Als het tijdslot nog in de toekomst
 * ligt en bij deze aanvraag hoort,
 * wordt het weer beschikbaar gemaakt.
 *
 * De aanvraag wordt niet verwijderd.
 */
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
      !/^KF-(?:[0-9a-f-]{36}|[0-9]{8}-[0-9a-f]{12})$/i.test(reference) ||
      action !== "cancel"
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

    const intakeRef = db
      .collection("intakeRequests")
      .doc(reference);

    const result = await db.runTransaction(
      async (transaction) => {
        const intakeSnapshot =
          await transaction.get(intakeRef);

        if (!intakeSnapshot.exists) {
          return {
            error: "Aanvraag niet gevonden.",
            status: 404,
          };
        }

        const intake =
          intakeSnapshot.data();

        if (intake.status === "geannuleerd") {
          return {
            error:
              "Deze aanvraag is al geannuleerd.",
            status: 409,
          };
        }

        const date = intake.appointmentDate;
        const time = intake.appointmentTime;

        const hasValidSlot =
          validDate(date) &&
          validTime(time);

        let slotRef = null;
        let slotSnapshot = null;

        if (hasValidSlot) {
          slotRef = db
            .collection("bookingSlots")
            .doc(slotId(date, time));

          slotSnapshot =
            await transaction.get(slotRef);
        }

        const now = new Date().toISOString();

        let released = false;

        if (
          hasValidSlot &&
          isFutureSlot(date, time) &&
          slotSnapshot?.exists
        ) {
          const slot = slotSnapshot.data();

          /**
           * Alleen vrijgeven wanneer
           * het tijdslot daadwerkelijk
           * bij deze aanvraag hoort.
           *
           * Zo kan een andere boeking
           * nooit worden overschreven.
           */
          if (
            slot.status === "booked" &&
            slot.reference === reference &&
            slot.date === date &&
            slot.time === time
          ) {
            transaction.update(slotRef, {
              status: "available",
              reference:
                null,
              updatedAt: now,
            });

            released = true;
          }
        }

        transaction.update(intakeRef, {
          status: "geannuleerd",
          cancelledAt: now,
          cancelledBy: auth.uid,
          updatedAt: now,
          slotReleased: released,
        });

        return {
          success: true,
          reference,
          status: "geannuleerd",
          slotReleased: released,
        };
      }
    );

    if (result.error) {
      return respond(
        { error: result.error },
        result.status
      );
    }

    return respond({
      ...result,
      message: result.slotReleased
        ? "De aanvraag is geannuleerd en het tijdslot is opnieuw beschikbaar."
        : "De aanvraag is geannuleerd. Er is geen tijdslot vrijgegeven.",
    });
  } catch (error) {
    console.error(
      "Beheer PATCH error:",
      error.message
    );

    return respond(
      {
        error:
          "Annuleren is niet gelukt. Probeer het opnieuw.",
      },
      500
    );
  }
}
