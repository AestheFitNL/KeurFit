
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

const reply = (data, status = 200) =>
  NextResponse.json(data, {
    status,
    headers,
  });

const ALL_TIMES = Array.from(
  { length: 96 },
  (_, i) =>
    `${String(Math.floor(i / 4)).padStart(2, "0")}:${String(
      (i % 4) * 15
    ).padStart(2, "0")}`
);

/**
 * Controleert of de ingelogde gebruiker
 * toegang heeft tot de beheeromgeving.
 */
async function authorize(request) {
  const authorization =
    request.headers.get("authorization") || "";

  if (!authorization.startsWith("Bearer ")) {
    return false;
  }

  if (
    !process.env.ADMIN_UID ||
    !process.env.ADMIN_EMAIL
  ) {
    return false;
  }

  const token = authorization.slice(7).trim();

  if (!token) {
    return false;
  }

  try {
    const decoded =
      await getAdminAuth().verifyIdToken(
        token,
        true
      );

    return (
      decoded.uid === process.env.ADMIN_UID &&
      decoded.email?.toLowerCase() ===
        process.env.ADMIN_EMAIL.toLowerCase() &&
      decoded.email_verified === true
    );
  } catch (error) {
    console.error(
      "Agenda authorization failed:",
      error.message
    );

    return false;
  }
}

/**
 * GET /api/beheer/agenda?date=YYYY-MM-DD
 *
 * Haalt alle beschikbare en geboekte
 * tijdsloten voor één datum op.
 */
export async function GET(request) {
  try {
    const authorized = await authorize(request);

    if (!authorized) {
      return reply(
        { error: "Geen toegang." },
        403
      );
    }

    const date = new URL(
      request.url
    ).searchParams.get("date");

    if (!validDate(date)) {
      return reply(
        { error: "Ongeldige datum." },
        400
      );
    }

    const db = getAdminDb();

    const snapshot = await db
      .collection("bookingSlots")
      .where("date", "==", date)
      .get();

    const slots = snapshot.docs
      .map((doc) => {
        const data = doc.data();

        return {
          time: data.time,
          status: data.status,
        };
      })
      .filter(
        (slot) =>
          validTime(slot.time) &&
          ["available", "booked"].includes(
            slot.status
          )
      )
      .sort((a, b) =>
        a.time.localeCompare(b.time)
      );

    return reply({
      date,
      slots,
    });
  } catch (error) {
    console.error(
      "Agenda GET failed:",
      error.message
    );

    return reply(
      {
        error:
          "De agenda kon niet worden geladen.",
      },
      500
    );
  }
}

/**
 * POST /api/beheer/agenda
 *
 * Body:
 * {
 *   date: "2026-12-14",
 *   times: ["09:00", "09:15", "09:30"]
 * }
 *
 * Slaat beschikbaarheid voor één dag op.
 *
 * - Geselecteerde tijdsloten worden beschikbaar.
 * - Niet-geselecteerde beschikbare slots
 *   worden verwijderd.
 * - Geboekte tijdsloten blijven behouden.
 * - Alle wijzigingen gebeuren atomair.
 */
export async function POST(request) {
  try {
    const authorized = await authorize(request);

    if (!authorized) {
      return reply(
        { error: "Geen toegang." },
        403
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return reply(
        {
          error:
            "Ongeldig aanvraagformaat.",
        },
        400
      );
    }

    const { date, times } = body || {};

    if (
      !validDate(date) ||
      !Array.isArray(times) ||
      times.length > 96 ||
      !times.every(validTime) ||
      new Set(times).size !== times.length
    ) {
      return reply(
        {
          error:
            "Ongeldige datum of tijdsloten.",
        },
        400
      );
    }

    const invalidFutureSlots = times.some(
      (time) => !isFutureSlot(date, time)
    );

    if (invalidFutureSlots) {
      return reply(
        {
          error:
            "Je kunt alleen toekomstige tijdsloten beschikbaar stellen.",
        },
        400
      );
    }

    const db = getAdminDb();

    const collection = db.collection(
      "bookingSlots"
    );

    const selected = new Set(times);

    const now = new Date().toISOString();

    /**
     * Firestore-transactie:
     *
     * Eerst worden alle bestaande slots
     * gelezen. Daarna worden de wijzigingen
     * uitgevoerd.
     *
     * Hierdoor worden gelijktijdige
     * boekingen correct beschermd.
     */
    await db.runTransaction(async (transaction) => {
      const references = ALL_TIMES.map(
        (time) =>
          collection.doc(
            slotId(date, time)
          )
      );

      /**
       * Lees alle documenten voordat
       * er geschreven wordt.
       *
       * Gebruik transaction.get() in plaats
       * van transaction.getAll().
       */
      const snapshots = await Promise.all(
        references.map((reference) =>
          transaction.get(reference)
        )
      );

      const updatedAt =
        new Date().toISOString();

      snapshots.forEach((snapshot, index) => {
        const time = ALL_TIMES[index];

        const reference = references[index];

        const existing = snapshot.exists
          ? snapshot.data()
          : null;

        /**
         * Een geboekt tijdslot mag nooit
         * worden verwijderd of overschreven.
         */
        if (
          existing?.status === "booked"
        ) {
          return;
        }

        /**
         * Alleen geselecteerde toekomstige
         * tijdsloten beschikbaar maken.
         */
        if (selected.has(time)) {
          transaction.set(reference, {
            date,
            time,
            status: "available",
            updatedAt,
          });

          return;
        }

        /**
         * Niet-geselecteerde slots
         * verwijderen als ze bestaan.
         */
        if (snapshot.exists) {
          transaction.delete(reference);
        }
      });
    });

    return reply({
      success: true,
      date,
      savedSlots: times.length,
      message:
        "De beschikbaarheid is opgeslagen.",
    });
  } catch (error) {
    console.error(
      "Agenda POST failed:",
      error.message
    );

    return reply(
      {
        error:
          "De agenda kon niet worden opgeslagen. Probeer het opnieuw.",
      },
      500
    );
  }
}
