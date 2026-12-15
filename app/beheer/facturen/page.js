"use client";

import {
  useEffect,
  useState,
  useMemo,
} from "react";

import { useRouter } from "next/navigation";

import {
  getAuth,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { firebaseApp } from "../../../lib/firebase";

const COLORS = {
  primary: "#183a30",
  secondary: "#53665c",
  background: "#f7f8f5",
  white: "#ffffff",
  light: "#edf3ee",
  border: "#dfe7e0",
  success: "#17603a",
  error: "#a12626",
};

const buttonStyle = {
  border: "none",
  borderRadius: 10,
  padding: "12px 18px",
  fontSize: 14,
  fontWeight: 700,
  cursor: "pointer",
  background: COLORS.primary,
  color: COLORS.white,
};

const secondaryButton = {
  ...buttonStyle,
  background: COLORS.light,
  color: COLORS.primary,
};

const cardStyle = {
  background: COLORS.white,
  border: `1px solid ${COLORS.border}`,
  borderRadius: 16,
  padding: 22,
};

const inputStyle = {
  padding: "12px 14px",
  border: `1px solid ${COLORS.border}`,
  borderRadius: 10,
  background: COLORS.white,
  color: COLORS.primary,
  fontSize: 14,
  minWidth: 0,
  width: "100%",
  boxSizing: "border-box",
};

const months = [
  "Januari",
  "Februari",
  "Maart",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Augustus",
  "September",
  "Oktober",
  "November",
  "December",
];

function money(cents) {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
  }).format(Number(cents || 0) / 100);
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
    timeZone: "Europe/Amsterdam",
  }).format(date);
}

function getDateParts(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return {
      year: "",
      month: "",
    };
  }

  const parts = new Intl.DateTimeFormat(
    "en",
    {
      year: "numeric",
      month: "numeric",
      timeZone: "Europe/Amsterdam",
    }
  ).formatToParts(date);

  return {
    year:
      parts.find(
        (part) => part.type === "year"
      )?.value || "",

    month:
      parts.find(
        (part) => part.type === "month"
      )?.value || "",
  };
}

function SummaryCard({ label, value, detail }) {
  return (
    <div style={cardStyle}>
      <div
        style={{
          color: COLORS.secondary,
          fontSize: 13,
          fontWeight: 600,
          marginBottom: 10,
        }}
      >
        {label}
      </div>

      <div
        style={{
          color: COLORS.primary,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: -0.5,
        }}
      >
        {value}
      </div>

      {detail && (
        <div
          style={{
            color: COLORS.secondary,
            fontSize: 12,
            marginTop: 8,
          }}
        >
          {detail}
        </div>
      )}
    </div>
  );
}

export default function BeheerFacturen() {
  const router = useRouter();

  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] =
    useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState("");

  const [search, setSearch] = useState("");
  const [year, setYear] = useState("all");
  const [month, setMonth] = useState("all");
  const [quarter, setQuarter] = useState("all");

  const [previewUrl, setPreviewUrl] =
    useState("");

  const [previewTitle, setPreviewTitle] =
    useState("");

  // ========================================
  // BEVEILIGDE API-VERZOEKEN
  // ========================================

  async function authorizedFetch(
    user,
    url
  ) {
    if (!user) {
      router.replace("/beheer/login");
      throw new Error("Niet ingelogd.");
    }

    const token = await user.getIdToken();

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (
      response.status === 401 ||
      response.status === 403
    ) {
      setAuthorized(false);
      setInvoices([]);
      setPreviewUrl("");
      setPreviewTitle("");

      await signOut(getAuth(firebaseApp));

      router.replace("/beheer/login");

      throw new Error(
        "Je sessie is verlopen of je hebt geen toegang."
      );
    }

    if (!response.ok) {
      const result = await response
        .json()
        .catch(() => ({}));

      throw new Error(
        result.error ||
          "Het verzoek kon niet worden uitgevoerd."
      );
    }

    return response;
  }

  // ========================================
  // FACTUREN LADEN
  // ========================================

  async function loadInvoices(user) {
    let allInvoices = [];
    let cursor = "";
    const seenCursors = new Set();

    do {
      const params = new URLSearchParams({
        action: "list",
      });

      if (cursor) {
        params.set("cursor", cursor);
      }

      const response = await authorizedFetch(
        user,
        `/api/beheer/facturen?${params}`
      );

      const result = await response.json();

      allInvoices = [
        ...allInvoices,
        ...(result.invoices || []),
      ];

      if (result.hasMore) {
        const nextCursor = result.nextCursor;

        if (
          !nextCursor ||
          seenCursors.has(nextCursor)
        ) {
          throw new Error(
            "Facturen konden niet volledig worden geladen."
          );
        }

        seenCursors.add(nextCursor);
        cursor = nextCursor;
      } else {
        cursor = "";
      }
    } while (cursor);

    if (
      getAuth(firebaseApp).currentUser?.uid !==
      user.uid
    ) {
      return;
    }

    setInvoices(allInvoices);
    setAuthorized(true);
  }

  useEffect(() => {
    const auth = getAuth(firebaseApp);

    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {
        if (!user) {
          setAuthorized(false);
          setInvoices([]);
          setPreviewUrl("");
          setPreviewTitle("");
          setLoading(false);

          router.replace("/beheer/login");
          return;
        }

        try {
          setLoading(true);
          setAuthorized(false);
          setError("");

          await loadInvoices(user);
        } catch (err) {
          setError(
            err.message ||
              "Facturen konden niet worden geladen."
          );
        } finally {
          setLoading(false);
        }
      }
    );

    return () => unsubscribe();
  }, [router]);

  // ========================================
  // PDF-URL OPRUIMEN
  // ========================================

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // ========================================
  // UITLOGGEN
  // ========================================

  async function logout() {
    setAuthorized(false);
    setInvoices([]);
    setPreviewUrl("");
    setPreviewTitle("");

    await signOut(getAuth(firebaseApp));

    router.replace("/beheer/login");
  }

  // ========================================
  // FACTUREN VERNIEUWEN
  // ========================================

  async function refresh() {
    if (busy) return;

    try {
      setBusy("refresh");
      setError("");
      setMessage("");

      const user =
        getAuth(firebaseApp).currentUser;

      await loadInvoices(user);

      setMessage("Facturen zijn bijgewerkt.");
    } catch (err) {
      setError(
        err.message ||
          "Vernieuwen is niet gelukt."
      );
    } finally {
      setBusy("");
    }
  }

  // ========================================
  // PDF BEKIJKEN EN DOWNLOADEN
  // ========================================

  async function openPdf(
    invoice,
    download = false,
    isTest = false
  ) {
    if (busy || !authorized) return;

    try {
      setBusy(
        isTest ? "test" : invoice.id
      );

      setError("");
      setMessage("");

      const user =
        getAuth(firebaseApp).currentUser;

      const params = new URLSearchParams({
        action: isTest ? "test" : "pdf",
        download: download ? "1" : "0",
      });

      if (!isTest) {
        params.set("id", invoice.id);
      }

      const response = await authorizedFetch(
        user,
        `/api/beheer/facturen?${params}`
      );

      const contentType =
        response.headers.get("content-type") ||
        "";

      if (
        !contentType.includes("application/pdf")
      ) {
        throw new Error(
          "Er is geen geldig PDF-bestand ontvangen."
        );
      }

      const blob = await response.blob();

      if (
        getAuth(firebaseApp).currentUser?.uid !==
        user.uid
      ) {
        throw new Error(
          "Je bent niet meer ingelogd."
        );
      }

      const url = URL.createObjectURL(blob);

      const safeNumber = String(
        invoice?.invoiceNumber || "factuur"
      ).replace(/[^a-zA-Z0-9-]/g, "");

      const filename = isTest
        ? "KeurFit-TESTFACTUUR.pdf"
        : `KeurFit-Factuur-${safeNumber}.pdf`;

      if (download) {
        const link =
          document.createElement("a");

        link.href = url;
        link.download = filename;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => {
          URL.revokeObjectURL(url);
        }, 60000);

        setMessage(
          "De PDF-download is gestart."
        );
      } else {
        setPreviewTitle(
          isTest
            ? "Testfactuur"
            : `Factuur ${invoice.invoiceNumber}`
        );

        setPreviewUrl(url);
      }
    } catch (err) {
      setError(
        err.message ||
          "De PDF kon niet worden geopend."
      );
    } finally {
      setBusy("");
    }
  }

  // ========================================
  // BESCHIKBARE JAREN
  // ========================================

  const availableYears = useMemo(() => {
    const years = new Set();

    years.add(
      getDateParts(
        new Date().toISOString()
      ).year
    );

    invoices.forEach((invoice) => {
      const parts = getDateParts(
        invoice.invoiceDate
      );

      if (parts.year) {
        years.add(parts.year);
      }
    });

    return Array.from(years)
      .filter(Boolean)
      .sort((a, b) => Number(b) - Number(a));
  }, [invoices]);

  // ========================================
  // FILTERS
  // ========================================

  const filteredInvoices = useMemo(() => {
    const term = search
      .trim()
      .toLowerCase();

    return invoices.filter((invoice) => {
      const date = getDateParts(
        invoice.invoiceDate
      );

      if (
        year !== "all" &&
        date.year !== year
      ) {
        return false;
      }

      if (
        month !== "all" &&
        date.month !== month
      ) {
        return false;
      }

      if (quarter !== "all") {
        const invoiceQuarter = Math.ceil(
          Number(date.month) / 3
        );

        if (
          invoiceQuarter !== Number(quarter)
        ) {
          return false;
        }
      }

      if (term) {
        const text = [
          invoice.invoiceNumber,
          invoice.customerName,
          invoice.customerEmail,
          invoice.reference,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (!text.includes(term)) {
          return false;
        }
      }

      return true;
    });
  }, [
    invoices,
    search,
    year,
    month,
    quarter,
  ]);

  // ========================================
  // FINANCIEEL OVERZICHT
  // ========================================

  const totals = useMemo(() => {
    return filteredInvoices.reduce(
      (result, invoice) => {
        result.total += Number(
          invoice.totalCents || 0
        );

        result.subtotal += Number(
          invoice.subtotalCents || 0
        );

        result.vat += Number(
          invoice.vatCents || 0
        );

        return result;
      },
      {
        total: 0,
        subtotal: 0,
        vat: 0,
      }
    );
  }, [filteredInvoices]);

  function resetFilters() {
    setSearch("");
    setYear("all");
    setMonth("all");
    setQuarter("all");
  }

  // ========================================
  // CSV EXPORT
  // ========================================

  function exportCsv() {
    if (!authorized) return;

    if (!filteredInvoices.length) {
      setError(
        "Er zijn geen facturen om te exporteren."
      );
      return;
    }

    function csvCell(value) {
      let text = String(value ?? "");

      if (
        /^[\s]*[=+\-@]/.test(text) ||
        /^[\t\r\n]/.test(text)
      ) {
        text = "'" + text;
      }

      return (
        '"' +
        text.replace(/"/g, '""') +
        '"'
      );
    }

    function decimal(cents) {
      return (
        Number(cents || 0) / 100
      )
        .toFixed(2)
        .replace(".", ",");
    }

    const columns = [
      "Factuurnummer",
      "Factuurdatum",
      "Betaaldatum",
      "Client",
      "Aanvraagnummer",
      "Exclusief btw",
      "Btw-percentage",
      "Btw-bedrag",
      "Inclusief btw",
      "Betaalstatus",
    ];

    const rows = filteredInvoices.map(
      (invoice) => [
        invoice.invoiceNumber,
        formatDate(invoice.invoiceDate),
        formatDate(invoice.paidAt),
        invoice.customerName,
        invoice.reference,
        decimal(invoice.subtotalCents),
        invoice.vatRate,
        decimal(invoice.vatCents),
        decimal(invoice.totalCents),
        invoice.paymentStatus,
      ]
    );

    const csv = [
      columns,
      ...rows,
    ]
      .map((row) =>
        row.map(csvCell).join(";")
      )
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url = URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download =
      `KeurFit-Facturen-${year}-${month}-${quarter}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 60000);

    setError("");
    setMessage(
      "De CSV-export is gestart."
    );
  }

  // ========================================
  // PAGINA
  // ========================================

  return (
    <main
      style={{
        minHeight: "100vh",
        background: COLORS.background,
        padding: "40px 20px",
        color: COLORS.primary,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        {/* HEADER */}

        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 20,
            marginBottom: 30,
          }}
        >
          <div>
            <p
              style={{
                color: "#648072",
                letterSpacing: 2,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              KEURFIT BEHEER
            </p>

            <h1
              style={{
                fontSize: 34,
                color: COLORS.primary,
                margin: "8px 0",
              }}
            >
              Facturen
            </h1>

            <p
              style={{
                color: COLORS.secondary,
              }}
            >
              Beheer je facturen, omzet en
              financiële administratie.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <button
              type="button"
              style={secondaryButton}
              onClick={() =>
                router.push("/beheer/intakes")
              }
            >
              Intakeaanvragen
            </button>

            <button
              type="button"
              style={secondaryButton}
              onClick={() =>
                router.push("/beheer/agenda")
              }
            >
              Agenda
            </button>

            <button
              type="button"
              style={buttonStyle}
              onClick={logout}
            >
              Uitloggen
            </button>
          </div>
        </header>

        {/* MELDINGEN */}

        {loading && (
          <p role="status">
            Facturen laden...
          </p>
        )}

        {error && (
          <div
            role="alert"
            style={{
              padding: 16,
              borderRadius: 10,
              background: "#fff0f0",
              color: COLORS.error,
              marginBottom: 20,
            }}
          >
            {error}
          </div>
        )}

        {message && (
          <div
            role="status"
            style={{
              padding: 16,
              borderRadius: 10,
              background: "#e5f0e8",
              color: COLORS.success,
              marginBottom: 20,
            }}
          >
            {message}
          </div>
        )}

        {!loading && authorized && (
          <>
            {/* FINANCIEEL OVERZICHT */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(210px, 1fr))",
                gap: 16,
                marginBottom: 24,
              }}
            >
              <SummaryCard
                label="Gefactureerd incl. btw"
                value={money(totals.total)}
                detail="Geselecteerde facturen"
              />

              <SummaryCard
                label="Gefactureerd excl. btw"
                value={money(totals.subtotal)}
                detail="Exclusief omzetbelasting"
              />

              <SummaryCard
                label="Gefactureerde btw"
                value={money(totals.vat)}
                detail="Btw op geselecteerde facturen"
              />

              <SummaryCard
                label="Aantal facturen"
                value={filteredInvoices.length}
                detail="Binnen de huidige selectie"
              />
            </div>

            {/* TESTFACTUUR */}

            <section
              style={{
                ...cardStyle,
                marginBottom: 24,
                background: "#edf3ee",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent:
                    "space-between",
                  gap: 20,
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <h2
                    style={{
                      fontSize: 20,
                      margin: "0 0 8px",
                    }}
                  >
                    Facturatie testen
                  </h2>

                  <p
                    style={{
                      color: COLORS.secondary,
                      fontSize: 14,
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    Genereer een voorbeeldfactuur
                    zonder betaling. Deze wordt
                    niet opgenomen in je officiële
                    administratie.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type="button"
                    disabled={!!busy}
                    style={buttonStyle}
                    onClick={() =>
                      openPdf(null, false, true)
                    }
                  >
                    Testfactuur bekijken
                  </button>

                  <button
                    type="button"
                    disabled={!!busy}
                    style={{
                      ...secondaryButton,
                      background: COLORS.white,
                    }}
                    onClick={() =>
                      openPdf(null, true, true)
                    }
                  >
                    Testfactuur downloaden
                  </button>
                </div>
              </div>
            </section>

            {/* FILTERS */}

            <section
              style={{
                ...cardStyle,
                marginBottom: 24,
              }}
            >
              <h2
                style={{
                  fontSize: 20,
                  marginTop: 0,
                }}
              >
                Factuuroverzicht
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(160px, 1fr))",
                  gap: 14,
                }}
              >
                <div>
                  <label
                    htmlFor="invoice-search"
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    Zoeken
                  </label>

                  <input
                    id="invoice-search"
                    type="search"
                    value={search}
                    placeholder="Naam of factuurnummer"
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                    style={{
                      ...inputStyle,
                      marginTop: 7,
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="invoice-year"
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    Jaar
                  </label>

                  <select
                    id="invoice-year"
                    value={year}
                    onChange={(event) =>
                      setYear(event.target.value)
                    }
                    style={{
                      ...inputStyle,
                      marginTop: 7,
                    }}
                  >
                    <option value="all">
                      Alle jaren
                    </option>

                    {availableYears.map((item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="invoice-month"
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    Maand
                  </label>

                  <select
                    id="invoice-month"
                    value={month}
                    onChange={(event) => {
                      setMonth(event.target.value);
                      setQuarter("all");
                    }}
                    style={{
                      ...inputStyle,
                      marginTop: 7,
                    }}
                  >
                    <option value="all">
                      Alle maanden
                    </option>

                    {months.map((name, index) => (
                      <option
                        key={name}
                        value={String(index + 1)}
                      >
                        {name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="invoice-quarter"
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    Kwartaal
                  </label>

                  <select
                    id="invoice-quarter"
                    value={quarter}
                    onChange={(event) => {
                      setQuarter(event.target.value);
                      setMonth("all");
                    }}
                    style={{
                      ...inputStyle,
                      marginTop: 7,
                    }}
                  >
                    <option value="all">
                      Alle kwartalen
                    </option>

                    <option value="1">
                      Q1 - jan t/m mrt
                    </option>

                    <option value="2">
                      Q2 - apr t/m jun
                    </option>

                    <option value="3">
                      Q3 - jul t/m sep
                    </option>

                    <option value="4">
                      Q4 - okt t/m dec
                    </option>
                  </select>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                  marginTop: 20,
                }}
              >
                <button
                  type="button"
                  style={secondaryButton}
                  onClick={resetFilters}
                >
                  Filters wissen
                </button>

                <button
                  type="button"
                  disabled={!!busy}
                  style={secondaryButton}
                  onClick={refresh}
                >
                  {busy === "refresh"
                    ? "Vernieuwen..."
                    : "Vernieuwen"}
                </button>

                <button
                  type="button"
                  disabled={
                    !!busy ||
                    !filteredInvoices.length
                  }
                  style={{
                    ...buttonStyle,
                    opacity:
                      filteredInvoices.length
                        ? 1
                        : 0.5,
                  }}
                  onClick={exportCsv}
                >
                  CSV exporteren
                </button>
              </div>
            </section>

            {/* FACTURENLIJST */}

            <section style={cardStyle}>
              <p
                style={{
                  fontSize: 14,
                  color: COLORS.secondary,
                  marginTop: 0,
                  marginBottom: 20,
                }}
              >
                {filteredInvoices.length} van{" "}
                {invoices.length} facturen
                weergegeven.
              </p>

              {filteredInvoices.length === 0 ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "45px 20px",
                    background: COLORS.background,
                    borderRadius: 12,
                  }}
                >
                  <h3>
                    Geen facturen gevonden
                  </h3>

                  <p
                    style={{
                      color: COLORS.secondary,
                      lineHeight: 1.7,
                    }}
                  >
                    {invoices.length === 0
                      ? "Er zijn nog geen officiële facturen aangemaakt."
                      : "Pas je zoekopdracht of filters aan."}
                  </p>
                </div>
              ) : (
                <div
                  style={{
                    overflowX: "auto",
                  }}
                >
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      minWidth: 850,
                      fontSize: 14,
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          background: COLORS.light,
                          textAlign: "left",
                        }}
                      >
                        {[
                          "Factuurnummer",
                          "Datum",
                          "Cliënt",
                          "Excl. btw",
                          "Btw",
                          "Totaal",
                          "Status",
                          "Acties",
                        ].map((label) => (
                          <th
                            key={label}
                            style={{
                              padding: 14,
                              fontSize: 12,
                              color: COLORS.secondary,
                            }}
                          >
                            {label}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {filteredInvoices.map(
                        (invoice) => (
                          <tr
                            key={invoice.id}
                            style={{
                              borderBottom:
                                `1px solid ${COLORS.border}`,
                            }}
                          >
                            <td
                              style={{
                                padding: 14,
                                fontWeight: 700,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {invoice.invoiceNumber}
                            </td>

                            <td
                              style={{
                                padding: 14,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {formatDate(
                                invoice.invoiceDate
                              )}
                            </td>

                            <td
                              style={{
                                padding: 14,
                              }}
                            >
                              <strong>
                                {invoice.customerName}
                              </strong>

                              <div
                                style={{
                                  fontSize: 12,
                                  color:
                                    COLORS.secondary,
                                  marginTop: 4,
                                }}
                              >
                                {invoice.reference}
                              </div>
                            </td>

                            <td
                              style={{
                                padding: 14,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {money(
                                invoice.subtotalCents
                              )}
                            </td>

                            <td
                              style={{
                                padding: 14,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {money(
                                invoice.vatCents
                              )}
                            </td>

                            <td
                              style={{
                                padding: 14,
                                fontWeight: 700,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {money(
                                invoice.totalCents
                              )}
                            </td>

                            <td
                              style={{
                                padding: 14,
                              }}
                            >
                              <span
                                style={{
                                  display:
                                    "inline-block",
                                  padding: "6px 10px",
                                  borderRadius: 20,
                                  fontSize: 12,
                                  fontWeight: 700,
                                  background:
                                    COLORS.light,
                                  color:
                                    COLORS.success,
                                }}
                              >
                                {invoice.paymentStatus ===
                                "paid"
                                  ? "Voldaan"
                                  : invoice.paymentStatus ||
                                    "Onbekend"}
                              </span>
                            </td>

                            <td
                              style={{
                                padding: 14,
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  gap: 8,
                                }}
                              >
                                <button
                                  type="button"
                                  disabled={!!busy}
                                  style={{
                                    ...secondaryButton,
                                    padding:
                                      "9px 12px",
                                    fontSize: 12,
                                  }}
                                  onClick={() =>
                                    openPdf(
                                      invoice,
                                      false
                                    )
                                  }
                                >
                                  Bekijken
                                </button>

                                <button
                                  type="button"
                                  disabled={!!busy}
                                  style={{
                                    ...buttonStyle,
                                    padding:
                                      "9px 12px",
                                    fontSize: 12,
                                  }}
                                  onClick={() =>
                                    openPdf(
                                      invoice,
                                      true
                                    )
                                  }
                                >
                                  Downloaden
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <p
              style={{
                fontSize: 12,
                color: COLORS.secondary,
                lineHeight: 1.7,
                marginTop: 20,
              }}
            >
              Dit overzicht is gebaseerd op de
              opgeslagen facturen. Eventuele
              terugbetalingen en creditfacturen
              zijn nog niet automatisch verwerkt.
              Bewaar gedownloade facturen op een
              beveiligde locatie.
            </p>
          </>
        )}

        {/* PDF PREVIEW */}

        {authorized && previewUrl && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={previewTitle}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setPreviewUrl("");
                setPreviewTitle("");
              }
            }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              background: "rgba(0,0,0,0.65)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: 16,
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: 1000,
                height: "90vh",
                background: COLORS.white,
                borderRadius: 16,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  padding: 16,
                  gap: 12,
                  borderBottom:
                    `1px solid ${COLORS.border}`,
                }}
              >
                <strong>
                  {previewTitle}
                </strong>

                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                  }}
                >
                  <a
                    href={previewUrl}
                    download={
                      previewTitle === "Testfactuur"
                        ? "KeurFit-TESTFACTUUR.pdf"
                        : `KeurFit-${previewTitle
                            .replace(
                              /[^a-zA-Z0-9-]/g,
                              "-"
                            )}.pdf`
                    }
                    style={{
                      ...buttonStyle,
                      textDecoration: "none",
                    }}
                  >
                    Downloaden
                  </a>

                  <button
                    type="button"
                    autoFocus
                    style={secondaryButton}
                    onClick={() => {
                      setPreviewUrl("");
                      setPreviewTitle("");
                    }}
                  >
                    Sluiten
                  </button>
                </div>
              </div>

              <iframe
                src={previewUrl}
                title={previewTitle}
                style={{
                  border: "none",
                  width: "100%",
                  flex: 1,
                  background: "#f1f1f1",
                }}
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
