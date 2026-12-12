import { NextResponse } from "next/server";
import { getAdminDb } from "../../../../lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const raw = await request.text();

    if (raw.length > 4096) {
      return new NextResponse("Bad request", {
        status: 400,
      });
    }

    const id = new URLSearchParams(raw).get("id");

    if (!id || !/^tr_[a-zA-Z0-9]+$/.test(id)) {
      return new NextResponse("Bad request", {
        status: 400,
      });
    }

    const key = process.env.MOLLIE_API_KEY;

    if (!key || !key.startsWith("test_")) {
      return new NextResponse(
        "Test configuration missing",
        { status: 503 }
      );
    }

    // Vertrouw niet op de inhoud van de webhook.
    // Vraag de werkelijke betaalstatus op bij Mollie.
    const response = await fetch(
      `https://api.mollie.com/v2/payments/${encodeURIComponent(id)}`,
      {
        headers: {
          Authorization: `Bearer ${key}`,
        },
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!response.ok) {
      console.error(
        "Mollie webhook lookup failed",
        response.status
      );

      return new NextResponse(
        "Mollie lookup failed",
        { status: 502 }
      );
    }

    const payment = await response.json();
    const reference = payment.metadata?.reference;

    if (
      typeof reference !== "string" ||
      !/^KF-[0-9]{6}$/.test(reference)
    ) {
      return new NextResponse("OK", {
        status: 200,
      });
    }

    const db = getAdminDb();

    const ref = db
      .collection("intakeRequests")
      .doc(reference);

    await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);

      if (!snap.exists) {
        return;
      }

      const intake = snap.data();

      if (intake.paymentId !== payment.id) {
        return;
      }

      if (
        payment.amount?.currency !== "EUR" ||
        payment.amount?.value !== "49.00"
      ) {
        return;
      }

      if (intake.status === "geannuleerd") {
        // Een geannuleerde afspraak niet herstellen.
        // Eventuele betaling handmatig beoordelen.
        tx.update(ref, {
          paymentStatus: payment.status,
          paymentRequiresReview:
            payment.status === "paid",
          updatedAt: new Date().toISOString(),
        });

        return;
      }

      if (
        intake.paidAt ||
        intake.status === "betaald" ||
        intake.status === "bevestigd"
      ) {
        return;
      }

      const now = new Date().toISOString();

      if (payment.status === "paid") {
        tx.update(ref, {
          status: "betaald",
          paymentStatus: "paid",
          paidAt: payment.paidAt || now,
          updatedAt: now,
        });
      } else {
        tx.update(ref, {
          paymentStatus: payment.status,
          updatedAt: now,
        });
      }
    });

    return new NextResponse("OK", {
      status: 200,
    });
  } catch (error) {
    console.error(
      "Mollie webhook error:",
      error
    );

    return new NextResponse(
      "Temporary error",
      { status: 500 }
    );
  }
}
