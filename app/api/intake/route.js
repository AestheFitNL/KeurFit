
import { NextResponse } from "next/server";

// De intake blijft gesloten totdat Firebase,
// toegangsbeveiliging en privacyvoorwaarden
// volledig zijn ingericht.

export async function POST() {
  return NextResponse.json(
    {
      error: "De beveiligde intake is nog niet geopend.",
    },
    {
      status: 503,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
