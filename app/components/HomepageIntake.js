
"use client";

import { useEffect, useState } from "react";

const field = {
  width: "100%",
  minHeight: 48,
  border: "1px solid #cbd6d0",
  borderRadius: 12,
  padding: "12px 14px",
  background: "#fff",
  color: "#183a30",
  font: "inherit",
  boxSizing: "border-box",
};

const label = {
  display: "block",
  fontWeight: 600,
  color: "#183a30",
  marginBottom: 8,
};

const grid = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(230px, 1fr))",
  gap: 20,
};

const initial = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  email: "",
  phone: "",
  assessmentType: "",
  zorgdomeinCodes: "",
  appointmentDate: "",
  appointmentTime: "",
  accepted: false,
};

function localToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Amsterdam",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export default function HomepageIntake() {
  const [values, setValues] = useState(initial);

  const [times, setTimes] = useState([]);
  const [loadingTimes, setLoadingTimes] =
    useState(false);

  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const update = (name, value) => {
    setValues((old) => ({
      ...old,
      [name]: value,
      ...(name === "appointmentDate"
        ? { appointmentTime: "" }
        : {}),
    }));
  };

  useEffect(() => {
    if (!values.appointmentDate) {
      setTimes([]);
      return;
    }

    const controller = new AbortController();

    setLoadingTimes(true);
    setTimes([]);

    fetch(
      `/api/beschikbaarheid?date=${encodeURIComponent(
        values.appointmentDate
      )}`,
      {
        signal: controller.signal,
        cache: "no-store",
      }
    )
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          throw new Error(
            data.error ||
              "Beschikbaarheid niet beschikbaar."
          );
        }

        return data;
      })
      .then((data) => {
        setTimes(data.times || []);
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setError(e.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadingTimes(false);
        }
      });

    return () => controller.abort();
  }, [values.appointmentDate]);

  async function submit(event) {
    event.preventDefault();

    if (sending) return;

    setError("");
    setSuccess("");
    setSending(true);

    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Verzenden is niet gelukt."
        );
      }

      setSuccess(
        `Uw aanvraag is ontvangen (referentie ${data.reference}). ` +
          "De afspraak is nog niet definitief; " +
          "wij beoordelen uw aanvraag eerst."
      );

      setValues(initial);
      setTimes([]);
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <div
      className="bookingCard"
      style={{
        padding: "clamp(20px, 4vw, 44px)",
        borderRadius: 22,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 14,
          flexWrap: "wrap",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div>
          <p
            className="eyebrow"
            style={{ marginBottom: 6 }}
          >
            ONLINE CBR-KEURING
          </p>

          <h3
            style={{
              fontSize:
                "clamp(1.45rem, 3vw, 2rem)",
              margin: 0,
            }}
          >
            Intakeformulier
          </h3>
        </div>

        <strong
          style={{
            color: "#1a493b",
            fontSize: "1.5rem",
          }}
        >
          €49
        </strong>
      </div>

      <p style={{ marginBottom: 26 }}>
        Vul uw gegevens in om uw aanvraag voor een
        online CBR-keuring voor te bereiden.
        Een arts beoordeelt eerst of een
        videoconsult mogelijk is.
      </p>

      <form onSubmit={submit}>
        <div style={grid}>
          <div>
            <label
              htmlFor="kf-first"
              style={label}
            >
              Voornaam
            </label>

            <input
              id="kf-first"
              style={field}
              autoComplete="given-name"
              required
              maxLength={100}
              value={values.firstName}
              onChange={(e) =>
                update(
                  "firstName",
                  e.target.value
                )
              }
            />
          </div>

          <div>
            <label
              htmlFor="kf-last"
              style={label}
            >
              Achternaam
            </label>

            <input
              id="kf-last"
              style={field}
              autoComplete="family-name"
              required
              maxLength={100}
              value={values.lastName}
              onChange={(e) =>
                update(
                  "lastName",
                  e.target.value
                )
              }
            />
          </div>

          <div>
            <label
              htmlFor="kf-birth"
              style={label}
            >
              Geboortedatum
            </label>

            <input
              id="kf-birth"
              type="date"
              style={field}
              required
              max={localToday()}
              value={values.dateOfBirth}
              onChange={(e) =>
                update(
                  "dateOfBirth",
                  e.target.value
                )
              }
            />
          </div>

          <div>
            <label
              htmlFor="kf-email"
              style={label}
            >
              E-mailadres
            </label>

            <input
              id="kf-email"
              type="email"
              style={field}
              autoComplete="email"
              required
              maxLength={254}
              value={values.email}
              onChange={(e) =>
                update(
                  "email",
                  e.target.value
                )
              }
            />
          </div>

          <div>
            <label
              htmlFor="kf-phone"
              style={label}
            >
              Telefoonnummer
            </label>

            <input
              id="kf-phone"
              type="tel"
              style={field}
              autoComplete="tel"
              required
              maxLength={40}
              value={values.phone}
              onChange={(e) =>
                update(
                  "phone",
                  e.target.value
                )
              }
            />
          </div>

          <div>
            <label
              htmlFor="kf-type"
              style={label}
            >
              Type CBR-beoordeling
            </label>

            <select
              id="kf-type"
              style={field}
              required
              value={values.assessmentType}
              onChange={(e) =>
                update(
                  "assessmentType",
                  e.target.value
                )
              }
            >
              <option value="">
                Maak een keuze
              </option>

              <option value="algemeen">
                Artsenformulier algemeen keurend arts
              </option>

              <option value="medicatie">
                Beoordeling medicijngebruik
              </option>

              <option value="anders">
                Ander CBR-artsenformulier / onbekend
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="kf-date"
              style={label}
            >
              Gewenste keuringsdatum
            </label>

            <input
              id="kf-date"
              type="date"
              style={field}
              required
              min={localToday()}
              value={values.appointmentDate}
              onChange={(e) => {
                setError("");
                update(
                  "appointmentDate",
                  e.target.value
                );
              }}
            />

            <small>
              Alleen dagen met beschikbare tijden
              kunnen worden geboekt.
            </small>
          </div>

          <div>
            <label
              htmlFor="kf-time"
              style={label}
            >
              Gewenst tijdstip (15 minuten)
            </label>

            <select
              id="kf-time"
              style={field}
              required
              disabled={
                !values.appointmentDate ||
                loadingTimes ||
                times.length === 0
              }
              value={values.appointmentTime}
              onChange={(e) =>
                update(
                  "appointmentTime",
                  e.target.value
                )
              }
            >
              <option value="">
                {loadingTimes
                  ? "Tijdstippen laden..."
                  : times.length
                    ? "Kies een tijdstip"
                    : "Geen beschikbare tijdstippen"}
              </option>

              {times.map((time) => (
                <option
                  key={time}
                  value={time}
                >
                  {time}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginTop: 22 }}>
          <label
            htmlFor="kf-codes"
            style={label}
          >
            ZorgDomein-code(s)
          </label>

          <textarea
            id="kf-codes"
            rows={3}
            style={{
              ...field,
              resize: "vertical",
            }}
            required
            maxLength={1000}
            placeholder="Vul de code(s) van uw CBR-verwijzing in. Eén code per regel."
            value={values.zorgdomeinCodes}
            onChange={(e) =>
              update(
                "zorgdomeinCodes",
                e.target.value
              )
            }
          />
        </div>

        <p
          style={{
            fontSize: ".9rem",
            marginTop: 12,
          }}
        >
          Vermeld hier geen diagnoses, BSN of
          andere medische bijzonderheden.
          De geschiktheid voor een videoconsult
          wordt later beoordeeld.
        </p>

        <label
          style={{
            display: "flex",
            gap: 10,
            alignItems: "flex-start",
            marginTop: 20,
            color: "#183a30",
          }}
        >
          <input
            type="checkbox"
            required
            checked={values.accepted}
            onChange={(e) =>
              update(
                "accepted",
                e.target.checked
              )
            }
            style={{ marginTop: 5 }}
          />

          <span>
            Ik begrijp dat dit een aanvraag is
            en dat een afspraak pas na beoordeling
            en bevestiging mogelijk is.
            Bekijk de{" "}
            <a href="/privacy">
              privacyverklaring
            </a>.
          </span>
        </label>

        {error && (
          <p
            role="alert"
            style={{
              color: "#a12626",
              marginTop: 16,
            }}
          >
            {error}
          </p>
        )}

        {success && (
          <p
            role="status"
            style={{
              color: "#1a493b",
              marginTop: 16,
            }}
          >
            {success}
          </p>
        )}

        <div style={{ marginTop: 26 }}>
          <button
            className="button"
            type="submit"
            disabled={
              sending ||
              !values.appointmentTime
            }
            style={{
              opacity:
                sending ||
                !values.appointmentTime
                  ? 0.55
                  : 1,
              cursor: sending
                ? "wait"
                : "pointer",
            }}
          >
            {sending
              ? "Aanvraag verzenden..."
              : "Aanvraag indienen"}
          </button>
        </div>

        <p
          role="status"
          style={{
            fontSize: ".9rem",
            marginTop: 12,
          }}
        >
          Uw gekozen tijdstip wordt voorlopig
          gereserveerd. De afspraak is pas
          definitief na onze beoordeling
          en bevestiging.
        </p>
      </form>
    </div>
  );
}
