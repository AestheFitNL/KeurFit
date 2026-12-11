
import { NextResponse } from "next/server";

import { getAdminDb } from "../../../lib/firebase-admin";

import {
  validDate,
  isFutureSlot,
} from "../../../lib/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "no-store",
};

export async function GET(request) {
  try {
    const date = new URL(request.url).searchParams.get(
      "date"
    );

    if (!validDate(date)) {
      return NextResponse.json(
        { error: "Ongeldige datum." },
        { status: 400, headers }
      );
    }

    const docs = await getAdminDb()
      .collection("bookingSlots")
      .where("date", "==", date)
      .get();

    const times = docs.docs
      .filter(
        (d) =>
          d.data().status === "available" &&
          isFutureSlot(date, d.data().time)
      )
      .map((d) => d.data().time)
      .sort();

    return NextResponse.json(
      { date, times },
      { headers }
    );
  } catch (error) {
    console.error(
      "Availability error:",
      error.message
    );

    return NextResponse.json(
      {
        error: "Beschikbaarheid niet beschikbaar.",
      },
      { status: 500, headers }
    );
  }
}
