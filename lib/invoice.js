import PDFDocument from "pdfkit";
import path from "node:path";
import fs from "node:fs";

const COMPANY = {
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
};

const COLORS = {
  primary: "#183A30",
  secondary: "#53665C",
  light: "#F1F5F1",
  border: "#DCE5DF",
  text: "#23372F",
  white: "#FFFFFF",
  warning: "#946200",
  warningLight: "#FFF5DF",
};

const VAT_RATE = 21;
const TOTAL_CENTS = 4900;

const NET_CENTS = Math.round(
  TOTAL_CENTS / (1 + VAT_RATE / 100)
);

const VAT_CENTS = TOTAL_CENTS - NET_CENTS;

const TIMEZONE = "Europe/Amsterdam";

function formatMoney(cents) {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

function formatDate(value) {
  if (!value) return "-";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  return new Intl.DateTimeFormat("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: TIMEZONE,
  }).format(date);
}

function getInvoiceYear(date) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    timeZone: TIMEZONE,
  }).format(date);
}

function cleanText(value, maxLength = 200) {
  return String(value ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLength);
}

function getCustomerName(intake) {
  return (
    [
      intake.firstName,
      intake.middleName || intake.prefix,
      intake.lastName,
    ]
      .map((value) => cleanText(value, 80))
      .filter(Boolean)
      .join(" ") || "Cliënt"
  );
}

// ==========================================
// FACTUUR AANMAKEN
// ==========================================

export async function createOrGetInvoice(
  db,
  intake,
  reference,
  payment
) {
  if (!db || !intake || !payment) {
    throw new Error(
      "Onvoldoende gegevens voor facturatie."
    );
  }

  if (!/^KF-[0-9]{6}$/.test(reference)) {
    throw new Error(
      "Ongeldig aanvraagnummer."
    );
  }

  if (
    payment.status !== "paid" ||
    payment.amount?.currency !== "EUR" ||
    payment.amount?.value !== "49.00" ||
    !/^tr_[a-zA-Z0-9]+$/.test(
      payment.id || ""
    )
  ) {
    throw new Error(
      "De betaling is niet geldig voor facturatie."
    );
  }

  const invoiceDate = new Date().toISOString();
  const paidAt = payment.paidAt || invoiceDate;

  const year = getInvoiceYear(
    new Date(invoiceDate)
  );

  const invoiceRef = db
    .collection("invoices")
    .doc(payment.id);

  const intakeRef = db
    .collection("intakeRequests")
    .doc(reference);

  const counterRef = db
    .collection("invoiceCounters")
    .doc(`KF-${year}`);

  return db.runTransaction(async (tx) => {
    const existingInvoice = await tx.get(
      invoiceRef
    );

    const intakeSnap = await tx.get(
      intakeRef
    );

    if (!intakeSnap.exists) {
      throw new Error(
        "Aanvraag niet gevonden."
      );
    }

    const currentIntake = intakeSnap.data();

    if (
      currentIntake.paymentId !== payment.id
    ) {
      throw new Error(
        "Betaling hoort niet bij deze aanvraag."
      );
    }

    if (existingInvoice.exists) {
      const existing = existingInvoice.data();

      if (
        existing.reference !== reference ||
        existing.paymentId !== payment.id
      ) {
        throw new Error(
          "Factuurgegevens komen niet overeen."
        );
      }

      return existing;
    }

    const counterSnap = await tx.get(
      counterRef
    );

    const lastNumber = counterSnap.exists
      ? Number(
          counterSnap.data().lastNumber
        )
      : 0;

    if (
      !Number.isSafeInteger(lastNumber) ||
      lastNumber < 0 ||
      lastNumber >= Number.MAX_SAFE_INTEGER
    ) {
      throw new Error(
        "Ongeldige factuurnummerreeks."
      );
    }

    const nextNumber = lastNumber + 1;

    const invoiceNumber =
      `KF-${year}-` +
      String(nextNumber).padStart(6, "0");

    const invoice = {
      schemaVersion: 1,

      invoiceNumber,
      invoiceDate,
      reference,

      paymentId: payment.id,
      paymentMethod: "Mollie",
      paymentStatus: "paid",
      paidAt,

      customer: {
        name: getCustomerName(currentIntake),
        email: cleanText(
          currentIntake.email,
          254
        ),
      },

      company: {
        ...COMPANY,
      },

      description:
        "Online CBR-rijbewijskeuring",

      quantity: 1,
      currency: "EUR",

      vatRate: VAT_RATE,
      subtotalCents: NET_CENTS,
      vatCents: VAT_CENTS,
      totalCents: TOTAL_CENTS,

      status: "issued",
      createdAt: invoiceDate,
    };

    tx.set(
      counterRef,
      {
        year,
        lastNumber: nextNumber,
        updatedAt: invoiceDate,
      },
      { merge: true }
    );

    tx.create(invoiceRef, invoice);

    tx.update(intakeRef, {
      invoiceId: payment.id,
      invoiceNumber,
      invoiceCreatedAt: invoiceDate,
    });

    return invoice;
  });
}

// ==========================================
// PDF GENEREREN
// ==========================================

export function generateInvoicePdf(invoice) {
  return new Promise((resolve, reject) => {
    try {
      if (
        !invoice ||
        !invoice.invoiceNumber ||
        !invoice.company ||
        !invoice.customer
      ) {
        throw new Error(
          "Factuurgegevens ontbreken."
        );
      }

      const isTest =
        invoice.status === "test" ||
        invoice.paymentStatus === "test" ||
        String(invoice.invoiceNumber)
          .startsWith("TEST-");

      const isPaid =
        !isTest &&
        invoice.paymentStatus === "paid";

      const doc = new PDFDocument({
        size: "A4",
        margin: 40,
        bufferPages: true,

        info: {
          Title: isTest
            ? "KeurFit Testfactuur"
            : `Factuur ${invoice.invoiceNumber}`,

          Author: "KeurFit",
          Subject: isTest
            ? "Testfactuur"
            : "Factuur",

          Creator: "KeurFit",
        },
      });

      const chunks = [];

      doc.on("data", (chunk) => {
        chunks.push(chunk);
      });

      doc.on("end", () => {
        resolve(Buffer.concat(chunks));
      });

      doc.on("error", reject);

      const company = invoice.company;

      const pageWidth = doc.page.width;
      const left = 40;
      const right = pageWidth - 40;
      const width = right - left;

      // ==================================
      // TEKSTHULPFUNCTIE
      // ==================================

      function text(
        value,
        x,
        y,
        options = {}
      ) {
        const {
          size = 10,
          bold = false,
          color = COLORS.text,
          textWidth = right - x,
          align = "left",
          height = 28,
        } = options;

        doc
          .font(
            bold
              ? "Helvetica-Bold"
              : "Helvetica"
          )
          .fontSize(size)
          .fillColor(color)
          .text(
            String(value ?? ""),
            x,
            y,
            {
              width: textWidth,
              align,
              height,
              ellipsis: true,
              lineGap: 1,
            }
          );
      }

      function horizontalLine(y) {
        doc
          .moveTo(left, y)
          .lineTo(right, y)
          .lineWidth(0.7)
          .strokeColor(COLORS.border)
          .stroke();
      }

      // ==================================
      // LOGO LINKSBOVEN
      // ==================================

      const logoPath = path.join(
        process.cwd(),
        "public",
        "keurfit-logo.png"
      );

      if (!fs.existsSync(logoPath)) {
        throw new Error(
          "KeurFit-logo niet gevonden."
        );
      }

      doc.image(
        logoPath,
        left,
        30,
        {
          fit: [135, 125],
          align: "center",
          valign: "center",
        }
      );

      // ==================================
      // FACTUURTITEL RECHTSBOVEN
      // ==================================

      text(
        isTest ? "TESTFACTUUR" : "FACTUUR",
        270,
        48,
        {
          size: 25,
          bold: true,
          color: COLORS.primary,
          align: "right",
          height: 36,
        }
      );

      text(
        invoice.invoiceNumber,
        270,
        85,
        {
          size: 12,
          bold: true,
          color: COLORS.primary,
          align: "right",
        }
      );

      text(
        `Factuurdatum: ${formatDate(
          invoice.invoiceDate
        )}`,
        270,
        108,
        {
          size: 10,
          color: COLORS.secondary,
          align: "right",
        }
      );

      horizontalLine(168);

      // ==================================
      // BEDRIJFSGEGEVENS
      // ==================================

      text("AFZENDER", left, 187, {
        size: 9,
        bold: true,
        color: COLORS.secondary,
      });

      text(company.name, left, 207, {
        size: 13,
        bold: true,
        color: COLORS.primary,
      });

      const companyLines = [
        `Onderdeel van ${company.legalName}`,
        company.street,
        `${company.postalCode} ${company.city}`,
        company.country,
        `KvK: ${company.kvk}`,
        `Btw: ${company.vatNumber}`,
        company.email,
        company.website,
      ];

      companyLines.forEach((line, index) => {
        text(
          line,
          left,
          229 + index * 14,
          {
            size: 9.5,
            textWidth: 250,
            height: 14,
          }
        );
      });

      // ==================================
      // KLANTGEGEVENS
      // ==================================

      const customerX = 315;

      text(
        "GEFACTUREERD AAN",
        customerX,
        187,
        {
          size: 9,
          bold: true,
          color: COLORS.secondary,
        }
      );

      text(
        invoice.customer.name,
        customerX,
        207,
        {
          size: 12,
          bold: true,
          color: COLORS.primary,
          height: 65,
        }
      );

      text(
        invoice.customer.email || "",
        customerX,
        276,
        {
          size: 9.5,
          height: 62,
        }
      );

      // ==================================
      // FACTUURINFORMATIE
      // ==================================

      const infoY = 360;

      doc
        .roundedRect(
          left,
          infoY,
          width,
          68,
          7
        )
        .fill(COLORS.light);

      const infoItems = [
        {
          label: "Aanvraagnummer",
          value: invoice.reference,
          x: left + 14,
          y: infoY + 9,
        },
        {
          label: "Betaaldatum",
          value: isTest
            ? "Niet van toepassing"
            : formatDate(invoice.paidAt),
          x: 315,
          y: infoY + 9,
        },
        {
          label: "Betaalmethode",
          value: isTest
            ? "Simulatie"
            : invoice.paymentMethod,
          x: left + 14,
          y: infoY + 37,
        },
        {
          label: "Betaalstatus",
          value: isTest
            ? "Test - geen betaling"
            : isPaid
              ? "Voldaan"
              : "Niet voldaan",
          x: 315,
          y: infoY + 37,
        },
      ];

      infoItems.forEach((item) => {
        text(
          item.label,
          item.x,
          item.y,
          {
            size: 8,
            color: COLORS.secondary,
            textWidth: 220,
            height: 12,
          }
        );

        text(
          item.value,
          item.x,
          item.y + 12,
          {
            size: 10,
            bold: true,
            color: COLORS.primary,
            textWidth: 220,
            height: 15,
          }
        );
      });

      // ==================================
      // FACTUURREGEL
      // ==================================

      const tableY = 449;

      doc
        .roundedRect(
          left,
          tableY,
          width,
          30,
          5
        )
        .fill(COLORS.primary);

      text(
        "Omschrijving",
        left + 12,
        tableY + 9,
        {
          size: 9,
          bold: true,
          color: COLORS.white,
          textWidth: 220,
        }
      );

      text(
        "Aantal",
        300,
        tableY + 9,
        {
          size: 9,
          bold: true,
          color: COLORS.white,
          textWidth: 50,
          align: "center",
        }
      );

      text(
        "Excl. btw",
        355,
        tableY + 9,
        {
          size: 9,
          bold: true,
          color: COLORS.white,
          textWidth: 85,
          align: "right",
        }
      );

      text(
        "Incl. btw",
        450,
        tableY + 9,
        {
          size: 9,
          bold: true,
          color: COLORS.white,
          textWidth: right - 462,
          align: "right",
        }
      );

      const itemY = tableY + 43;

      text(
        invoice.description,
        left + 12,
        itemY,
        {
          size: 10,
          textWidth: 235,
          height: 34,
        }
      );

      text(
        invoice.quantity,
        300,
        itemY,
        {
          textWidth: 50,
          align: "center",
        }
      );

      text(
        formatMoney(invoice.subtotalCents),
        355,
        itemY,
        {
          textWidth: 85,
          align: "right",
        }
      );

      text(
        formatMoney(invoice.totalCents),
        450,
        itemY,
        {
          textWidth: right - 462,
          align: "right",
        }
      );

      horizontalLine(533);

      // ==================================
      // SUBTOTAAL EN BTW
      // ==================================

      function totalRow(label, amount, y) {
        text(label, 315, y, {
          size: 10,
          textWidth: 120,
        });

        text(
          formatMoney(amount),
          440,
          y,
          {
            size: 10,
            align: "right",
          }
        );
      }

      totalRow(
        "Subtotaal",
        invoice.subtotalCents,
        550
      );

      totalRow(
        `Btw (${invoice.vatRate}%)`,
        invoice.vatCents,
        573
      );

      // ==================================
      // TOTAALBEDRAG
      // ==================================

      doc
        .roundedRect(
          300,
          600,
          right - 300,
          44,
          7
        )
        .fill(COLORS.primary);

      text(
        "Totaal incl. btw",
        312,
        615,
        {
          size: 10,
          bold: true,
          color: COLORS.white,
          textWidth: 125,
        }
      );

      text(
        formatMoney(invoice.totalCents),
        440,
        611,
        {
          size: 17,
          bold: true,
          color: COLORS.white,
          align: "right",
          textWidth: right - 452,
          height: 28,
        }
      );

      // ==================================
      // BETAALSTATUS
      // ==================================

      doc
        .roundedRect(
          left,
          600,
          235,
          44,
          7
        )
        .fill(
          isTest
            ? COLORS.warningLight
            : COLORS.light
        );

      text(
        isTest
          ? "TESTFACTUUR"
          : isPaid
            ? "VOLLEDIG VOLDAAN"
            : "NIET VOLDAAN",
        left + 12,
        615,
        {
          size: 12,
          bold: true,
          color: isTest
            ? COLORS.warning
            : COLORS.primary,
          textWidth: 210,
        }
      );

      // ==================================
      // AFSLUITING
      // ==================================

      const closingText = isTest
        ? "Dit is een testfactuur. Er heeft geen echte betaling plaatsgevonden. Deze factuur is niet bestemd voor de officiële administratie."
        : isPaid
          ? "Deze factuur is reeds betaald. Je hoeft geen bedrag meer over te maken."
          : "Deze factuur is nog niet als betaald geregistreerd.";

      text(
        closingText,
        left,
        665,
        {
          size: 10,
          color: COLORS.secondary,
          textWidth: width,
          height: 40,
        }
      );

      text(
        "Bedankt voor je vertrouwen in KeurFit.",
        left,
        710,
        {
          size: 11,
          bold: true,
          color: COLORS.primary,
          textWidth: width,
        }
      );

      // ==================================
      // FOOTER BINNEN A4-MARGE
      // ==================================

      horizontalLine(751);

      text(
        `${company.name} | ${company.website} | ${company.email}`,
        left,
        763,
        {
          size: 8.5,
          color: COLORS.secondary,
          align: "center",
          textWidth: width,
          height: 14,
        }
      );

      text(
        `KvK ${company.kvk} | Btw ${company.vatNumber}`,
        left,
        780,
        {
          size: 8.5,
          color: COLORS.secondary,
          align: "center",
          textWidth: width,
          height: 14,
        }
      );

      // ==================================
      // CONTROLEREN OP EXTRA PAGINA'S
      // ==================================

      if (doc.bufferedPageRange().count !== 1) {
        throw new Error(
          "De factuur past niet op één A4-pagina."
        );
      }

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

// ==========================================
// BESTANDSNAAM
// ==========================================

export function getInvoiceFilename(invoice) {
  const number = String(
    invoice?.invoiceNumber || "factuur"
  ).replace(/[^a-zA-Z0-9-]/g, "");

  return `KeurFit-Factuur-${number}.pdf`;
}
