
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

function formatAppointmentDate(date) {
  if (!date) return "Niet opgegeven";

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

export default function BeheerIntakes() {
  const router = useRouter();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [cancelling, setCancelling] = useState(null);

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

          if (!response.ok) {
            if (
              response.status === 401 ||
              response.status === 403
            ) {
              await signOut(auth);
              router.replace("/beheer/login");
              return;
            }

            throw new Error(
              "Aanvragen konden niet worden geladen."
            );
          }

          const result = await response.json();

          setRequests(result.requests || []);
        } catch (err) {
          setError(
            err.message || "Er is iets misgegaan."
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

  async function cancelRequest(item) {
    if (cancelling) return;

    const confirmed = window.confirm(
      `Weet je zeker dat je de aanvraag van ` +
      `${item.firstName} ${item.lastName} wilt annuleren?\n\n` +
      `Aanvraagnummer: ${item.reference}\n` +
      `Afspraak: ${item.appointmentDate || "Onbekend"} ` +
      `${item.appointmentTime || ""}\n\n` +
      `Het tijdslot wordt, indien mogelijk, opnieuw beschikbaar.`
    );

    if (!confirmed) return;

    setCancelling(item.reference);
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
            action: "cancel",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Annuleren is mislukt."
        );
      }

      setRequests((previous) =>
        previous.map((request) =>
          request.reference === item.reference
            ? {
                ...request,
                status: "geannuleerd",
                cancelledAt:
                  new Date().toISOString(),
                slotReleased:
                  result.slotReleased === true,
              }
            : request
        )
      );

      setMessage(result.message);
    } catch (err) {
      setError(
        err.message ||
          "De aanvraag kon niet worden geannuleerd."
      );
    } finally {
      setCancelling(null);
    }
  }

  const cardStyle = {
    background: "#fff",
    border: "1px solid #dfe7e0",
    borderRadius: 16,
    padding: 22,
    marginBottom: 16,
  };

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
              className="button"
              type="button"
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
              className="button"
              type="button"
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
          <p role="status">Aanvragen laden...</p>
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
              <strong>{requests.length}</strong>{" "}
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

              const isCancelling =
                cancelling === item.reference;

              return (
                <article
                  key={item.reference}
                  style={{
                    ...cardStyle,
                    borderColor: isCancelled
                      ? "#e3d6d6"
                      : "#dfe7e0",
                    opacity: isCancelled ? 0.85 : 1,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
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
                          ? new Date(
                              item.createdAt
                            ).toLocaleString("nl-NL")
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
                            om {item.appointmentTime}
                          </p>
                        )}

                      <p>
                        Status:{" "}
                        <strong
                          style={{
                            color: isCancelled
                              ? "#a12626"
                              : "#183a30",
                          }}
                        >
                          {item.status}
                        </strong>
                      </p>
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
                        <strong>E-mail:</strong>{" "}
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
                        ] || item.assessmentType}
                      </p>

                      <div
                        style={{ marginTop: 20 }}
                      >
                        <strong>
                          ZorgDomein-code(s):
                        </strong>

                        <pre
                          style={{
                            whiteSpace: "pre-wrap",
                            overflowWrap: "anywhere",
                            font: "inherit",
                            padding: 16,
                            background: "#f1f5f1",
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

                      {isCancelled && (
                        <div
                          style={{
                            marginTop: 18,
                            padding: 14,
                            background: "#fff4f4",
                            borderRadius: 10,
                            color: "#8e3030",
                          }}
                        >
                          <strong>
                            Aanvraag geannuleerd
                          </strong>

                          {item.cancelledAt && (
                            <p style={{ marginTop: 6 }}>
                              Geannuleerd op{" "}
                              {new Date(
                                item.cancelledAt
                              ).toLocaleString("nl-NL")}
                            </p>
                          )}

                          <p style={{ marginTop: 6 }}>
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
                          }}
                        >
                          <button
                            type="button"
                            disabled={
                              !!cancelling
                            }
                            onClick={() =>
                              cancelRequest(item)
                            }
                            style={{
                              border:
                                "1px solid #b43b3b",
                              background: "#fff",
                              color: "#a12626",
                              borderRadius: 10,
                              padding: "12px 18px",
                              fontWeight: 700,
                              fontSize: 14,
                              cursor: cancelling
                                ? "wait"
                                : "pointer",
                              opacity: cancelling
                                ? 0.6
                                : 1,
                            }}
                          >
                            {isCancelling
                              ? "Annuleren..."
                              : "Aanvraag annuleren"}
                          </button>

                          <p
                            style={{
                              marginTop: 10,
                              fontSize: 13,
                              color: "#64766b",
                            }}
                          >
                            De aanvraag blijft bewaard.
                            Een toekomstig gereserveerd
                            tijdslot wordt automatisch
                            vrijgegeven.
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
