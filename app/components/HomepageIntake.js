
"use client";

import { useEffect, useState } from "react";

const GREEN = "#183a30";

const field = {
  width: "100%",
  minHeight: 48,
  border: "1px solid #cbd6d0",
  borderRadius: 12,
  padding: "12px 14px",
  background: "#fff",
  color: GREEN,
  font: "inherit",
  boxSizing: "border-box",
};

const label = {
  display: "block",
  fontWeight: 600,
  color: GREEN,
  marginBottom: 8,
};

const grid = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(230px, 1fr))",
  gap: 20,
};

const DAYS = ["ma", "di", "wo", "do", "vr", "za", "zo"];

const initialValues = {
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

function todayNL() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Amsterdam",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(new Date())
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value])
  );

  return `${parts.year}-${parts.month}-${parts.day}`;
}

function addDays(date, amount) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + amount);
  return d.toISOString().slice(0, 10);
}

function mondayOf(date) {
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  return addDays(date, -(day === 0 ? 6 : day - 1));
}

function formatDate(date) {
  return new Intl.DateTimeFormat("nl-NL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

function shortDate(date) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export default function HomepageIntake() {
  const [values, setValues] = useState(initialValues);

  const [week, setWeek] = useState(() =>
    mondayOf(todayNL())
  );
  const [availability, setAvailability] = useState({});
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [calendarError, setCalendarError] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const weekDates = Array.from(
    { length: 7 },
    (_, i) => addDays(week, i)
  );

  const selectedTimes =
    availability[values.appointmentDate] || [];

  function update(name, value) {
    setValues((old) => ({
      ...old,
      [name]: value,
    }));
  }

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadAvailability() {
      setLoadingSlots(true);
      setCalendarError("");

      try {
        const dates = Array.from(
          { length: 7 },
          (_, i) => addDays(week, i)
        );

        const results = await Promise.all(
          dates.map(async (date) => {
            if (date < todayNL()) {
              return [date, []];
            }

            const response = await fetch(
              `/api/beschikbaarheid?date=${date}`,
              {
                signal: controller.signal,
                cache: "no-store",
              }
            );

            if (!response.ok) {
              throw new Error(
                "De beschikbaarheid kon niet worden geladen."
              );
            }

            const data = await response.json();

            return [date, data.times || []];
          })
        );

        if (active) {
          setAvailability(
            Object.fromEntries(results)
          );
        }
      } catch (err) {
        if (active && err.name !== "AbortError") {
          setCalendarError(err.message);
          setAvailability({});
        }
      } finally {
        if (active) {
          setLoadingSlots(false);
        }
      }
    }

    loadAvailability();

    return () => {
      active = false;
      controller.abort();
    };
  }, [week]);

  function chooseSlot(date, time) {
    setError("");
    setValues((old) => ({
      ...old,
      appointmentDate: date,
      appointmentTime: time,
    }));
  }

  async function submit(event) {
    event.preventDefault();

    if (sending) return;

    setError("");
    setSuccess("");

    if (
      !values.appointmentDate ||
      !values.appointmentTime
    ) {
      setError(
        "Selecteer eerst een datum en een tijdstip."
      );
      return;
    }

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
          data.error || "Verzenden is niet gelukt."
        );
      }

      setSuccess(
        `Uw aanvraag is ontvangen. Uw aanvraagnummer is ${data.reference}. ` +
          "Het gekozen tijdstip is voorlopig gereserveerd. " +
          "De afspraak wordt pas definitief na beoordeling en bevestiging."
      );

      setAvailability((old) => ({
        ...old,
        [values.appointmentDate]: (
          old[values.appointmentDate] || []
        ).filter(
          (time) => time !== values.appointmentTime
        ),
      }));

      setValues(initialValues);
    } catch (err) {
      setError(
        err.message || "Er is iets misgegaan."
      );
    } finally {
      setSending(false);
    }
  }

  const chosen =
    values.appointmentDate &&
    values.appointmentTime;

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
                update("firstName", e.target.value)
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
                update("lastName", e.target.value)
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
              max={todayNL()}
              value={values.dateOfBirth}
              onChange={(e) =>
                update("dateOfBirth", e.target.value)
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
                update("email", e.target.value)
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
                update("phone", e.target.value)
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
                update("assessmentType", e.target.value)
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
              update("zorgdomeinCodes", e.target.value)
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

        <section
          style={{
            marginTop: 30,
            padding: "22px 16px",
            border: "1px solid #dce7df",
            borderRadius: 16,
            background: "#f9fbf8",
          }}
        >
          <h4
            style={{
              color: GREEN,
              fontSize: 21,
              margin: "0 0 8px",
            }}
          >
            Kies uw afspraak
          </h4>

          <p style={{ marginBottom: 18 }}>
            Selecteer een beschikbaar tijdstip.
            Een consult duurt 15 minuten.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 18,
            }}
          >
            <button
              type="button"
              style={{
                ...field,
                width: "auto",
                cursor: "pointer",
              }}
              disabled={week <= mondayOf(todayNL())}
              onClick={() =>
                setWeek((old) => addDays(old, -7))
              }
            >
              ← Vorige
            </button>

            <strong
              style={{
                color: GREEN,
                textAlign: "center",
              }}
            >
              {shortDate(weekDates[0])} –{" "}
              {shortDate(weekDates[6])}
            </strong>

            <button
              type="button"
              style={{
                ...field,
                width: "auto",
                cursor: "pointer",
              }}
              onClick={() =>
                setWeek((old) => addDays(old, 7))
              }
            >
              Volgende →
            </button>
          </div>

          {loadingSlots && (
            <p role="status">
              Beschikbare tijden laden...
            </p>
          )}

          {calendarError && (
            <p
              role="alert"
              style={{ color: "#a12626" }}
            >
              {calendarError}
            </p>
          )}

          {!loadingSlots && !calendarError && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(7, minmax(0, 1fr))",
                gap: 5,
                alignItems: "start",
              }}
            >
              {weekDates.map((date, index) => {
                const times = availability[date] || [];
                const past = date < todayNL();

                return (
                  <div
                    key={date}
                    style={{
                      minWidth: 0,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        background: "#e7eee8",
                        borderRadius: 9,
                        padding: "10px 2px",
                        marginBottom: 8,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: GREEN,
                        }}
                      >
                        {DAYS[index]}
                      </div>

                      <div
                        style={{
                          fontSize: 18,
                          fontWeight: 700,
                          color: GREEN,
                        }}
                      >
                        {Number(date.slice(8))}
                      </div>
                    </div>

                    {past || times.length === 0 ? (
                      <p
                        style={{
                          fontSize: 11,
                          color: "#829087",
                          overflowWrap: "anywhere",
                        }}
                      >
                        Geen tijden
                      </p>
                    ) : (
                      <div
                        style={{
                          display: "grid",
                          gap: 5,
                        }}
                      >
                        {times.map((time) => {
                          const active =
                            values.appointmentDate === date &&
                            values.appointmentTime === time;

                          return (
                            <button
                              key={time}
                              type="button"
                              aria-pressed={active}
                              aria-label={`${formatDate(date)} om ${time}`}
                              onClick={() =>
                                chooseSlot(date, time)
                              }
                              style={{
                                border: active
                                  ? "2px solid #183a30"
                                  : "1px solid #b9d6c3",
                                borderRadius: 8,
                                padding: "9px 2px",
                                background: active
                                  ? "#183a30"
                                  : "#dcefe1",
                                color: active
                                  ? "#fff"
                                  : GREEN,
                                fontSize: 12,
                                fontWeight: 700,
                                cursor: "pointer",
                                width: "100%",
                                minHeight: 38,
                              }}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {chosen && (
            <div
              style={{
                marginTop: 20,
                padding: 16,
                borderRadius: 12,
                background: "#e5f0e8",
                border: "1px solid #bcd6c4",
                color: GREEN,
              }}
            >
              <strong>Geselecteerd tijdstip</strong>
              <p style={{ margin: "7px 0 0" }}>
                {formatDate(values.appointmentDate)} om{" "}
                {values.appointmentTime} uur
              </p>
              <p
                style={{
                  margin: "6px 0 0",
                  fontSize: 13,
                }}
              >
                Duur: 15 minuten. Onder voorbehoud
                van beoordeling en bevestiging.
              </p>
            </div>
          )}
        </section>

        <label
          style={{
            display: "flex",
            gap: 10,
            alignItems: "flex-start",
            marginTop: 20,
            color: GREEN,
          }}
        >
          <input
            type="checkbox"
            required
            checked={values.accepted}
            onChange={(e) =>
              update("accepted", e.target.checked)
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
              color: "#17603a",
              background: "#e5f0e8",
              borderRadius: 12,
              padding: 16,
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
            disabled={sending || !chosen}
            style={{
              opacity: sending || !chosen ? 0.55 : 1,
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
          style={{
            fontSize: ".9rem",
            marginTop: 12,
          }}
        >
          Uw gekozen tijdstip wordt voorlopig
          gereserveerd. De afspraak is pas definitief
          na onze beoordeling en bevestiging.
        </p>
      </form>
    </div>
  );
}
