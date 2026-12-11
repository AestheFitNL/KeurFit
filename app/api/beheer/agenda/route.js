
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
  NextResponse.json(data, { status, headers });

async function authorize(request) {
  const auth =
    request.headers.get("authorization") || "";

  if (!auth.startsWith("Bearer ")) {
    return false;
  }

  if (
    !process.env.ADMIN_UID ||
    !process.env.ADMIN_EMAIL
  ) {
    return false;
  }

  const decoded = await getAdminAuth().verifyIdToken(
    auth.slice(7).trim(),
    true
  );

  return (
    decoded.uid === process.env.ADMIN_UID &&
    decoded.email?.toLowerCase() ===
      process.env.ADMIN_EMAIL.toLowerCase() &&
    decoded.email_verified === true
  );
}

export async function GET(request) {
  try {
    if (!(await authorize(request))) {
      return reply(
        { error: "Geen toegang." },
        403
      );
    }

    const date = new URL(request.url).searchParams.get(
      "date"
    );

    if (!validDate(date)) {
      return reply(
        { error: "Ongeldige datum." },
        400
      );
    }

    const snap = await getAdminDb()
      .collection("bookingSlots")
      .where("date", "==", date)
      .get();

    const slots = snap.docs
      .map((d) => ({
        time: d.data().time,
        status: d.data().status,
      }))
      .sort((a, b) => a.time.localeCompare(b.time));

    return reply({ date, slots });
  } catch (e) {
    console.error("Agenda GET:", e.message);

    return reply(
      { error: "Agenda kon niet worden geladen." },
      500
    );
  }
}

export async function POST(request) {
  try {
    if (!(await authorize(request))) {
      return reply(
        { error: "Geen toegang." },
        403
      );
    }

    const body = await request.json();
    const { date, times } = body;

    if (
      !validDate(date) ||
      !Array.isArray(times) ||
      times.length > 96 ||
      !times.every(validTime) ||
      new Set(times).size !== times.length
    ) {
      return reply(
        { error: "Ongeldige datum of tijdsloten." },
        400
      );
    }

    if (
      times.some(
        (time) => !isFutureSlot(date, time)
      )
    ) {
      return reply(
        {
          error:
            "Tijdsloten moeten in de toekomst liggen.",
        },
        400
      );
    }

    const db = getAdminDb();
    const col = db.collection("bookingSlots");

    const allTimes = Array.from(
      { length: 96 },
      (_, i) =>
        `${String(Math.floor(i / 4)).padStart(
          2,
          "0"
        )}:${String((i % 4) * 15).padStart(2, "0")}`
    );

    const selected = new Set(times);

    await db.runTransaction(async (tx) => {
      const refs = allTimes.map((time) =>
        col.doc(slotId(date, time))
      );

      const snaps = await tx.getAll(...refs);

      snaps.forEach((snap, i) => {
        const time = allTimes[i];

        const existing = snap.exists
          ? snap.data()
          : null;

        // Bestaande reserveringen blijven behouden.
        if (existing?.status === "booked") {
          return;
        }

        if (selected.has(time)) {
          tx.set(refs[i], {
            date,
            time,
            status: "available",
            updatedAt: new Date().toISOString(),
          });
        } else if (snap.exists) {
          tx.delete(refs[i]);
        }
      });
    });

    return reply({ success: true });
  } catch (e) {
    console.error("Agenda POST:", e.message);

    return reply(
      {
        error: "Agenda kon niet worden opgeslagen.",
      },
      500
    );
  }
}
