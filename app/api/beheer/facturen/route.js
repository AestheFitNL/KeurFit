import { NextResponse } from "next/server";

import {
  getAdminAuth,
  getAdminDb,
} from "../../../../lib/firebase-admin";

import {
  generateInvoicePdf,
  getInvoiceFilename,
} from "../../../../lib/invoice";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const headers = {
  "Cache-Control": "no-store, private",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
};

function respond(data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers,
  });
}

// ==========================================
// BEHEERDERSBEVEILIGING
// ==========================================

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

  const adminUid = process.env.ADMIN_UID;
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!token) {
    return {
      authorized: false,
      status: 401,
      error: "Ongeldige sessie.",
    };
  }

  if (!adminUid || !adminEmail) {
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

    if (
      decoded.uid !== adminUid ||
      decoded.email?.toLowerCase() !==
        adminEmail.toLowerCase() ||
      decoded.email_verified !== true
    ) {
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

// ==========================================
// TESTFACTUUR
// ==========================================

function createTestInvoice() {
  const now = new Date().toISOString();

  return {
    schemaVersion: 1,

    invoiceNumber: "TEST-000001",
    invoiceDate: now,
    reference: "TEST-GEEN-BETALING",

    paymentId: "test",
    paymentMethod: "Simulatie",
    paymentStatus: "test",
    paidAt: now,

    customer: {
      name: "Voorbeeld Cliënt",
      email: "voorbeeld@example.com",
    },

    company: {
      name: "KeurFit",
      legalName: "AestheFit",
      street: "Straalmanstraat 13",
      postalCode: "6521 JK",
      city: "Nijmegen",
      country: "Nederland",
      kvk: "99164752",
      vatNumber: "NL005374477B91",
      email: "info@keurfit.nl",
      website: "keurfit.nl",
    },

    description:
      "TESTFACTUUR - geen echte transactie",

    quantity: 1,
    currency: "EUR",

    vatRate: 21,
    subtotalCents: 4050,
    vatCents: 850,
    totalCents: 4900,

    status: "test",
    createdAt: now,
  };
}

// ==========================================
// PDF TERUGSTUREN
// ==========================================

async function pdfResponse(
  invoice,
  download = false,
  isTest = false
) {
  const pdf = await generateInvoicePdf(invoice);

  const filename = isTest
    ? "KeurFit-TESTFACTUUR.pdf"
    : getInvoiceFilename(invoice);

  return new NextResponse(
    new Uint8Array(pdf),
    {
      status: 200,
      headers: {
        ...headers,
        "Content-Type": "application/pdf",
        "Content-Disposition":
          `${download ? "attachment" : "inline"}; ` +
          `filename="${filename}"`,
        "Content-Length": String(pdf.length),
      },
    }
  );
}

// ==========================================
// FACTUREN OPHALEN
// ==========================================

async function getInvoices(db, cursor) {
  let query = db
    .collection("invoices")
    .orderBy("invoiceDate", "desc");

  if (cursor) {
    if (!/^tr_[a-zA-Z0-9]+$/.test(cursor)) {
      return respond(
        { error: "Ongeldige paginering." },
        400
      );
    }

    const cursorDoc = await db
      .collection("invoices")
      .doc(cursor)
      .get();

    if (!cursorDoc.exists) {
      return respond(
        { error: "Factuurpagina niet gevonden." },
        404
      );
    }

    query = query.startAfter(cursorDoc);
  }

  const snapshot = await query.limit(101).get();

  const hasMore = snapshot.docs.length > 100;
  const documents = snapshot.docs.slice(0, 100);

  const invoices = documents.map((doc) => {
    const data = doc.data();

    return {
      id: doc.id,

      invoiceNumber:
        data.invoiceNumber || "",

      invoiceDate:
        data.invoiceDate || "",

      reference:
        data.reference || "",

      customerName:
        data.customer?.name || "",

      customerEmail:
        data.customer?.email || "",

      description:
        data.description || "",

      paymentStatus:
        data.paymentStatus || "",

      paidAt:
        data.paidAt || "",

      currency:
        data.currency || "EUR",

      subtotalCents:
        Number(data.subtotalCents || 0),

      vatRate:
        Number(data.vatRate || 0),

      vatCents:
        Number(data.vatCents || 0),

      totalCents:
        Number(data.totalCents || 0),

      status:
        data.status || "issued",
    };
  });

  return respond({
    invoices,
    hasMore,
    nextCursor: hasMore
      ? documents[documents.length - 1].id
      : null,
  });
}

// ==========================================
// GET API
// ==========================================

export async function GET(request) {
  try {
    const auth = await authorize(request);

    if (!auth.authorized) {
      return respond(
        { error: auth.error },
        auth.status
      );
    }

    const url = new URL(request.url);

    const action =
      url.searchParams.get("action") || "list";

    const invoiceId =
      url.searchParams.get("id") || "";

    const cursor =
      url.searchParams.get("cursor") || "";

    const download =
      url.searchParams.get("download") === "1";

    // Testfactuur:
    // geen betaling, e-mail of databasewijziging.

    if (action === "test") {
      const invoice = createTestInvoice();

      return await pdfResponse(
        invoice,
        download,
        true
      );
    }

    const db = getAdminDb();

    // Factuuroverzicht

    if (action === "list") {
      return await getInvoices(db, cursor);
    }

    // Factuur bekijken of downloaden

    if (action === "pdf") {
      if (
        !/^tr_[a-zA-Z0-9]+$/.test(invoiceId)
      ) {
        return respond(
          { error: "Ongeldig factuur-ID." },
          400
        );
      }

      const snapshot = await db
        .collection("invoices")
        .doc(invoiceId)
        .get();

      if (!snapshot.exists) {
        return respond(
          { error: "Factuur niet gevonden." },
          404
        );
      }

      return await pdfResponse(
        snapshot.data(),
        download
      );
    }

    return respond(
      { error: "Ongeldige actie." },
      400
    );
  } catch (error) {
    console.error(
      "KeurFit factuur API error:",
      error
    );

    return respond(
      {
        error:
          "De factuur kon niet worden verwerkt. Probeer het opnieuw.",
      },
      500
    );
  }
}
