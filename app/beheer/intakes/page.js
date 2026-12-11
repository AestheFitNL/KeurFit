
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

  if (Number.isNaN(parsed.getTime())) return date;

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
  const [expanded, setExpanded] = useState(null);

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
          setError("");
          setLoading(true);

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
            style={{ color: "#a12626" }}
          >
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <p style={{ marginBottom: 20 }}>
              <strong>{requests.length}</strong>{" "}
              {requests.length === 1
                ? "aanvraag"
                : "aanvragen"}{" "}
              weergegeven (maximaal 50).
            </p>

            {requests.length === 0 && (
              <div style={cardStyle}>
                Er zijn nog geen intakeaanvragen.
              </div>
            )}

            {requests.map((item) => {
              const isOpen =
                expanded === item.reference;

              return (
                <article
                  key={item.reference}
                  style={cardStyle}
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
                        <strong>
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
                        <strong>Telefoon:</strong>{" "}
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
