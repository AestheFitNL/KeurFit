import PDFDocument from "pdfkit";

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
      lastNumber < 0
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

      const doc = new PDFDocument({
        size: "A4",
        margin: 45,
        info: {
          Title:
            `Factuur ${invoice.invoiceNumber}`,
          Author: "KeurFit",
          Subject: "Factuur",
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
      const pageHeight = doc.page.height;
      const left = 45;
      const right = pageWidth - 45;
      const width = right - left;

      // ==================================
      // HEADER
      // ==================================

      doc
        .rect(0, 0, pageWidth, 120)
        .fill(COLORS.primary);

      doc
        .font("Helvetica-Bold")
        .fontSize(30)
        .fillColor(COLORS.white)
        .text("KeurFit", left, 32);

      doc
        .font("Helvetica")
        .fontSize(10)
        .fillColor(COLORS.white)
        .text(
          "Onderdeel van AestheFit",
          left,
          70
        );

      doc
        .font("Helvetica-Bold")
        .fontSize(22)
        .fillColor(COLORS.white)
        .text("FACTUUR", 300, 35, {
          width: right - 300,
          align: "right",
        });

      doc
        .font("Helvetica")
        .fontSize(10)
        .text(
          invoice.invoiceNumber,
          300,
          69,
          {
            width: right - 300,
            align: "right",
          }
        );

      // ==================================
      // BEDRIJFSGEGEVENS
      // ==================================

      doc
        .font("Helvetica-Bold")
        .fontSize(11)
        .fillColor(COLORS.primary)
        .text("Afzender", left, 150);

      doc
        .font("Helvetica")
        .fontSize(10)
        .fillColor(COLORS.text)
        .text(
          [
            company.name,
            `Onderdeel van ${company.legalName}`,
            company.street,
            `${company.postalCode} ${company.city}`,
            company.country,
            "",
            `KvK: ${company.kvk}`,
            `Btw: ${company.vatNumber}`,
            company.email,
            company.website,
          ].join("\n"),
          left,
          170,
          {
            width: 250,
            lineGap: 3,
          }
        );

      // ==================================
      // KLANTGEGEVENS
      // ==================================

      doc
        .font("Helvetica-Bold")
        .fontSize(11)
        .fillColor(COLORS.primary)
        .text("Gefactureerd aan", 320, 150);

      doc
        .font("Helvetica")
        .fontSize(10)
        .fillColor(COLORS.text)
        .text(
          invoice.customer.name,
          320,
          170,
          {
            width: right - 320,
            height: 45,
            ellipsis: true,
          }
        );

      doc.text(
        invoice.customer.email || "",
        320,
        220,
        {
          width: right - 320,
          height: 40,
          ellipsis: true,
        }
      );

      // ==================================
      // FACTUURINFORMATIE
      // ==================================

      const infoY = 335;

      doc
        .roundedRect(
          left,
          infoY,
          width,
          85,
          8
        )
        .fill(COLORS.light);

      const infoItems = [
        {
          label: "Factuurdatum",
          value: formatDate(
            invoice.invoiceDate
          ),
          x: left + 15,
          y: infoY + 13,
        },
        {
          label: "Betaaldatum",
          value: formatDate(invoice.paidAt),
          x: left + 265,
          y: infoY + 13,
        },
        {
          label: "Aanvraagnummer",
          value: invoice.reference,
          x: left + 15,
          y: infoY + 48,
        },
        {
          label: "Betaalmethode",
          value: invoice.paymentMethod,
          x: left + 265,
          y: infoY + 48,
        },
      ];

      for (const item of infoItems) {
        doc
          .font("Helvetica")
          .fontSize(9)
          .fillColor(COLORS.secondary)
          .text(item.label, item.x, item.y);

        doc
          .font("Helvetica-Bold")
          .fontSize(11)
          .fillColor(COLORS.primary)
          .text(
            item.value,
            item.x,
            item.y + 13
          );
      }

      // ==================================
      // FACTUURREGEL
      // ==================================

      const tableY = 445;

      doc
        .roundedRect(
          left,
          tableY,
          width,
          32,
          5
        )
        .fill(COLORS.primary);

      doc
        .font("Helvetica-Bold")
        .fontSize(10)
        .fillColor(COLORS.white);

      doc.text(
        "Omschrijving",
        left + 12,
        tableY + 11
      );

      doc.text("Aantal", 300, tableY + 11, {
        width: 55,
        align: "center",
      });

      doc.text(
        "Excl. btw",
        360,
        tableY + 11,
        {
          width: 85,
          align: "right",
        }
      );

      doc.text(
        "Bedrag",
        455,
        tableY + 11,
        {
          width: right - 467,
          align: "right",
        }
      );

      const itemY = tableY + 48;

      doc
        .font("Helvetica")
        .fontSize(10)
        .fillColor(COLORS.text);

      doc.text(
        invoice.description,
        left + 12,
        itemY,
        {
          width: 235,
        }
      );

      doc.text(
        String(invoice.quantity),
        300,
        itemY,
        {
          width: 55,
          align: "center",
        }
      );

      doc.text(
        formatMoney(invoice.subtotalCents),
        360,
        itemY,
        {
          width: 85,
          align: "right",
        }
      );

      doc.text(
        formatMoney(invoice.totalCents),
        455,
        itemY,
        {
          width: right - 467,
          align: "right",
        }
      );

      doc
        .moveTo(left, tableY + 80)
        .lineTo(right, tableY + 80)
        .strokeColor(COLORS.border)
        .stroke();

      // ==================================
      // BTW EN TOTAAL
      // ==================================

      const totalsY = tableY + 105;

      function totalRow(label, amount, y) {
        doc
          .font("Helvetica")
          .fontSize(11)
          .fillColor(COLORS.text)
          .text(label, 315, y, {
            width: 125,
          });

        doc.text(
          formatMoney(amount),
          440,
          y,
          {
            width: right - 440,
            align: "right",
          }
        );
      }

      totalRow(
        "Subtotaal",
        invoice.subtotalCents,
        totalsY
      );

      totalRow(
        `Btw (${invoice.vatRate}%)`,
        invoice.vatCents,
        totalsY + 24
      );

      doc
        .roundedRect(
          300,
          totalsY + 48,
          right - 300,
          45,
          7
        )
        .fill(COLORS.primary);

      doc
        .font("Helvetica-Bold")
        .fontSize(11)
        .fillColor(COLORS.white)
        .text(
          "Totaal incl. btw",
          312,
          totalsY + 65
        );

      doc
        .fontSize(15)
        .text(
          formatMoney(invoice.totalCents),
          440,
          totalsY + 62,
          {
            width: right - 452,
            align: "right",
          }
        );

      // ==================================
      // BETAALSTATUS
      // ==================================

      doc
        .roundedRect(
          left,
          totalsY + 48,
          225,
          45,
          7
        )
        .fill(COLORS.light);

      doc
        .font("Helvetica-Bold")
        .fontSize(12)
        .fillColor(COLORS.primary)
        .text(
          "VOLLEDIG VOLDAAN",
          left + 12,
          totalsY + 64
        );

      // ==================================
      // AFSLUITING
      // ==================================

      doc
        .font("Helvetica")
        .fontSize(10)
        .fillColor(COLORS.secondary)
        .text(
          "Deze factuur is reeds betaald. " +
            "Je hoeft geen bedrag meer over te maken.",
          left,
          680,
          {
            width,
            lineGap: 4,
          }
        );

      doc
        .font("Helvetica-Bold")
        .fontSize(11)
        .fillColor(COLORS.primary)
        .text(
          "Bedankt voor je vertrouwen in KeurFit.",
          left,
          720
        );

      // ==================================
      // FOOTER
      // ==================================

      doc
        .moveTo(left, pageHeight - 80)
        .lineTo(right, pageHeight - 80)
        .strokeColor(COLORS.border)
        .stroke();

      doc
        .font("Helvetica")
        .fontSize(9)
        .fillColor(COLORS.secondary)
        .text(
          `${company.name} | ${company.website} | ${company.email}`,
          left,
          pageHeight - 65,
          {
            width,
            align: "center",
          }
        );

      doc.text(
        `KvK ${company.kvk} | Btw ${company.vatNumber}`,
        left,
        pageHeight - 50,
        {
          width,
          align: "center",
        }
      );

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

export function getInvoiceFilename(invoice) {
  const number = String(
    invoice?.invoiceNumber || "factuur"
  ).replace(/[^a-zA-Z0-9-]/g, "");

  return `KeurFit-Factuur-${number}.pdf`;
}
