"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  getAuth,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { firebaseApp } from "../../../lib/firebase";

const typeLabels = {
  algemeen: "Artsenformulier algemeen keurend arts",
  medicatie: "Beoordeling medicijngebruik",
  anders: "Ander CBR-artsenformulier / onbekend",
};

const statusLabels = {
  nieuw: "Nieuw",
  wacht_op_betaling: "Wacht op betaling",
  betaald: "Betaald",
  bevestigd: "Bevestigd",
  geannuleerd: "Geannuleerd",
};

function formatAppointmentDate(date) {
  if (!date) {
    return "Niet opgegeven";
  }

  const parsed = new Date(`${date}T12:00:00Z`);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("nl-NL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function formatDateTime(date) {
  if (!date) {
    return "Niet bekend";
  }

  const parsed = new Date(date);

  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleString("nl-NL");
}

const cardStyle = {
  background: "#fff",
  border: "1px solid #dfe7e0",
  borderRadius: 16,
  padding: 22,
  marginBottom: 16,
};

const buttonStyle = {
  border: "none",
  borderRadius: 10,
  padding: "12px 18px",
  fontWeight: 700,
  fontSize: 14,
  cursor: "pointer",
};

export default function BeheerIntakes() {
  const router = useRouter();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [busy, setBusy] = useState(null);

  async function loadRequests(user) {
    const token = await user.getIdToken();

    const response = await fetch(
      "/api/beheer/intakes",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    if (
      response.status === 401 ||
      response.status === 403
    ) {
      await signOut(getAuth(firebaseApp));
      router.replace("/beheer/login");

      throw new Error("Je sessie is verlopen.");
    }

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.error ||
          "Aanvragen konden niet worden geladen."
      );
    }

    setRequests(result.requests || []);
  }

  useEffect(() => {
    const auth = getAuth(firebaseApp);

    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {
        if (!user) {
          setRequests([]);
          setLoading(false);
          router.replace("/beheer/login");
          return;
        }

        try {
          setLoading(true);
          setError("");

          await loadRequests(user);
        } catch (err) {
          setError(
            err.message ||
              "Er is iets misgegaan."
          );
        } finally {
          setLoading(false);
        }
      }
    );

    return () => unsubscribe();
  }, [router]);

  async function logout() {
    setRequests([]);

    await signOut(getAuth(firebaseApp));

    router.replace("/beheer/login");
  }

  async function performAction(item, action) {
    if (busy) {
      return;
    }

    if (action === "cancel") {
      const confirmed = window.confirm(
        `Weet je zeker dat je de aanvraag van ` +
          `${item.firstName} ${item.lastName} wilt annuleren?\n\n` +
          `Aanvraagnummer: ${item.reference}\n` +
          `Afspraak: ${item.appointmentDate || "Onbekend"} ` +
          `${item.appointmentTime || ""}\n\n` +
          "Het tijdslot wordt, indien mogelijk, opnieuw beschikbaar."
      );

      if (!confirmed) {
        return;
      }
    }

    if (action === "approve") {
      const confirmed = window.confirm(
        `Aanvraag ${item.reference} goedkeuren en automatisch ` +
          `een Mollie-betaallink van € 49,00 naar ` +
          `${item.email} mailen?`
      );

      if (!confirmed) {
        return;
      }
    }

    if (action === "resend") {
      const confirmed = window.confirm(
        `De bestaande betaallink opnieuw naar ` +
          `${item.email} mailen?`
      );

      if (!confirmed) {
        return;
      }
    }

    setBusy(item.reference);
    setError("");
    setMessage("");

    try {
      const auth = getAuth(firebaseApp);
      const user = auth.currentUser;

      if (!user) {
        router.replace("/beheer/login");
        return;
      }

      const token = await user.getIdToken();

      const response = await fetch(
        "/api/beheer/intakes",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            reference: item.reference,
            action,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            "De actie is mislukt."
        );
      }

      setMessage(
        result.message ||
          "De actie is uitgevoerd."
      );

      await loadRequests(user);
    } catch (err) {
      setError(
        err.message ||
          "De actie kon niet worden uitgevoerd."
      );
    } finally {
      setBusy(null);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f7f8f5",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: 1000,
          margin: "0 auto",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
            marginBottom: 32,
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
                color: "#183a30",
                margin: "8px 0",
              }}
            >
              Intakeaanvragen
            </h1>

            <p>
              Overzicht van ontvangen CBR-aanvragen.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              className="button"
              onClick={() =>
                router.push("/beheer/agenda")
              }
              style={{
                background: "#183a30",
                color: "#fff",
              }}
            >
              Agenda beheren
            </button>

            <button
              type="button"
              className="button"
              onClick={logout}
              style={{
                background: "#edf1ed",
                color: "#183a30",
              }}
            >
              Uitloggen
            </button>
          </div>
        </header>

        {loading && (
          <p role="status">
            Aanvragen laden...
          </p>
        )}

        {error && (
          <p
            role="alert"
            style={{
              color: "#a12626",
              background: "#fff0f0",
              padding: 14,
              borderRadius: 10,
            }}
          >
            {error}
          </p>
        )}

        {message && (
          <p
            role="status"
            style={{
              color: "#17603a",
              background: "#e5f0e8",
              padding: 14,
              borderRadius: 10,
              marginBottom: 20,
            }}
          >
            {message}
          </p>
        )}

        {!loading && (
          <>
            <p style={{ marginBottom: 20 }}>
              <strong>
                {requests.length}
              </strong>{" "}
              {requests.length === 1
                ? "aanvraag"
                : "aanvragen"}{" "}
              weergegeven (maximaal 50).
            </p>

            {requests.length === 0 && !error && (
              <div style={cardStyle}>
                Er zijn nog geen intakeaanvragen.
              </div>
            )}

            {requests.map((item) => {
              const isOpen =
                expanded === item.reference;

              const isCancelled =
                item.status === "geannuleerd";

              const isBusy =
                busy === item.reference;

              const canApprove =
                item.status === "nieuw" &&
                !item.paymentId;

              const canResend =
                item.status === "wacht_op_betaling" &&
                !!item.paymentId;

              const canCancel =
                !isCancelled &&
                !["betaald", "bevestigd"].includes(
                  item.status
                );

              return (
                <article
                  key={item.reference}
                  style={{
                    ...cardStyle,
                    borderColor: isCancelled
                      ? "#e3d6d6"
                      : "#dfe7e0",
                    opacity: isCancelled
                      ? 0.85
                      : 1,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      gap: 16,
                      flexWrap: "wrap",
                    }}
                  >
                    <div>
                      <h2
                        style={{
                          color: "#183a30",
                          fontSize: 21,
                          marginBottom: 8,
                        }}
                      >
                        {item.firstName}{" "}
                        {item.lastName}
                      </h2>

                      <p>
                        {item.createdAt
                          ? formatDateTime(
                              item.createdAt
                            )
                          : "Datum onbekend"}
                      </p>

                      {item.appointmentDate &&
                        item.appointmentTime && (
                          <p
                            style={{
                              color: "#1a493b",
                              fontWeight: 600,
                            }}
                          >
                            Gewenste afspraak:{" "}
                            {formatAppointmentDate(
                              item.appointmentDate
                            )}{" "}
                            om{" "}
                            {item.appointmentTime}
                          </p>
                        )}

                      <p>
                        Status:{" "}
                        <strong
                          style={{
                            color: isCancelled
                              ? "#a12626"
                              : item.status === "betaald"
                              ? "#17603a"
                              : "#183a30",
                          }}
                        >
                          {statusLabels[item.status] ||
                            item.status}
                        </strong>
                      </p>

                      {item.paymentId && (
                        <p
                          style={{
                            fontSize: 13,
                            color: "#53665c",
                          }}
                        >
                          Mollie:{" "}
                          {item.paymentStatus ||
                            "onbekend"}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      className="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setExpanded(
                          isOpen
                            ? null
                            : item.reference
                        )
                      }
                    >
                      {isOpen
                        ? "Sluiten"
                        : "Aanvraag bekijken"}
                    </button>
                  </div>

                  {isOpen && (
                    <div
                      style={{
                        marginTop: 22,
                        paddingTop: 20,
                        borderTop:
                          "1px solid #e1e9e3",
                        overflowWrap: "anywhere",
                      }}
                    >
                      <p>
                        <strong>
                          Aanvraagnummer:
                        </strong>{" "}
                        {item.reference}
                      </p>

                      <p>
                        <strong>
                          Geboortedatum:
                        </strong>{" "}
                        {item.dateOfBirth}
                      </p>

                      <p>
                        <strong>
                          E-mail:
                        </strong>{" "}
                        {item.email}
                      </p>

                      <p>
                        <strong>
                          Telefoon:
                        </strong>{" "}
                        {item.phone}
                      </p>

                      <p>
                        <strong>
                          Gewenste keuringsdatum:
                        </strong>{" "}
                        {formatAppointmentDate(
                          item.appointmentDate
                        )}
                      </p>

                      <p>
                        <strong>
                          Gewenst tijdstip:
                        </strong>{" "}
                        {item.appointmentTime
                          ? `${item.appointmentTime} uur`
                          : "Niet opgegeven"}
                      </p>

                      <p>
                        <strong>
                          Type beoordeling:
                        </strong>{" "}
                        {typeLabels[
                          item.assessmentType
                        ] ||
                          item.assessmentType}
                      </p>

                      <div
                        style={{
                          marginTop: 20,
                        }}
                      >
                        <strong>
                          ZorgDomein-code(s):
                        </strong>

                        <pre
                          style={{
                            whiteSpace:
                              "pre-wrap",
                            overflowWrap:
                              "anywhere",
                            font: "inherit",
                            padding: 16,
                            background:
                              "#f1f5f1",
                            borderRadius: 10,
                          }}
                        >
                          {item.zorgdomeinCodes}
                        </pre>
                      </div>

                      <p
                        style={{
                          fontSize: 13,
                          color: "#53665c",
                        }}
                      >
                        E-mailmelding:{" "}
                        {item.notificationSent
                          ? "verzonden"
                          : "niet bevestigd"}
                      </p>

                      {item.paymentId && (
                        <div
                          style={{
                            padding: 16,
                            borderRadius: 10,
                            background:
                              "#f1f5f1",
                            marginTop: 18,
                          }}
                        >
                          <strong>
                            Betaling € 49,00
                            inclusief btw
                          </strong>

                          <p>
                            Mollie-ID:{" "}
                            {item.paymentId}
                          </p>

                          <p>
                            Betaallink e-mail:{" "}
                            {item.paymentEmailSent
                              ? `verzonden op ${formatDateTime(
                                  item.paymentEmailSentAt
                                )}`
                              : "nog niet bevestigd"}
                          </p>

                          {item.paidAt && (
                            <p>
                              <strong>
                                Betaald op:
                              </strong>{" "}
                              {formatDateTime(
                                item.paidAt
                              )}
                            </p>
                          )}
                        </div>
                      )}

                      {isCancelled && (
                        <div
                          style={{
                            marginTop: 18,
                            padding: 14,
                            background:
                              "#fff4f4",
                            borderRadius: 10,
                            color: "#8e3030",
                          }}
                        >
                          <strong>
                            Aanvraag geannuleerd
                          </strong>

                          {item.cancelledAt && (
                            <p
                              style={{
                                marginTop: 6,
                              }}
                            >
                              Geannuleerd op{" "}
                              {formatDateTime(
                                item.cancelledAt
                              )}
                            </p>
                          )}

                          <p
                            style={{
                              marginTop: 6,
                            }}
                          >
                            {item.slotReleased
                              ? "Het tijdslot is opnieuw beschikbaar gemaakt."
                              : "Er is geen tijdslot vrijgegeven."}
                          </p>
                        </div>
                      )}

                      {!isCancelled && (
                        <div
                          style={{
                            marginTop: 24,
                            paddingTop: 18,
                            borderTop:
                              "1px solid #e1e9e3",
                            display: "flex",
                            gap: 12,
                            flexWrap: "wrap",
                            alignItems:
                              "center",
                          }}
                        >
                          {canApprove && (
                            <button
                              type="button"
                              disabled={!!busy}
                              onClick={() =>
                                performAction(
                                  item,
                                  "approve"
                                )
                              }
                              style={{
                                ...buttonStyle,
                                background:
                                  "#183a30",
                                color: "#fff",
                                opacity: busy
                                  ? 0.6
                                  : 1,
                              }}
                            >
                              {isBusy
                                ? "Betaallink aanmaken..."
                                : "Goedkeuren en betaallink versturen"}
                            </button>
                          )}

                          {canResend && (
                            <button
                              type="button"
                              disabled={!!busy}
                              onClick={() =>
                                performAction(
                                  item,
                                  "resend"
                                )
                              }
                              style={{
                                ...buttonStyle,
                                background:
                                  "#e5f0e8",
                                color: "#183a30",
                                opacity: busy
                                  ? 0.6
                                  : 1,
                              }}
                            >
                              {isBusy
                                ? "Versturen..."
                                : "Betaallink opnieuw mailen"}
                            </button>
                          )}

                          {canCancel && (
                            <button
                              type="button"
                              disabled={!!busy}
                              onClick={() =>
                                performAction(
                                  item,
                                  "cancel"
                                )
                              }
                              style={{
                                ...buttonStyle,
                                border:
                                  "1px solid #b43b3b",
                                background: "#fff",
                                color: "#a12626",
                                opacity: busy
                                  ? 0.6
                                  : 1,
                              }}
                            >
                              {isBusy
                                ? "Bezig..."
                                : "Aanvraag annuleren"}
                            </button>
                          )}

                          {item.status === "betaald" && (
                            <p
                              style={{
                                color: "#17603a",
                                fontWeight: 700,
                              }}
                            >
                              Betaling ontvangen.
                              Definitieve bevestiging
                              en Zoom-link volgen in
                              de volgende
                              integratiestap.
                            </p>
                          )}

                          <p
                            style={{
                              width: "100%",
                              marginTop: 0,
                              fontSize: 13,
                              color: "#64766b",
                            }}
                          >
                            De aanvraag blijft
                            bewaard. Een toekomstig
                            gereserveerd tijdslot
                            wordt bij annulering
                            alleen vrijgegeven als
                            er geen actieve
                            betaling is.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </>
        )}
      </div>
    </main>
  );
}
