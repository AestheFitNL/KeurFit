"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getAuth,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { firebaseApp } from "../../../lib/firebase";
import BeheerNavigatie from "../BeheerNavigatie";

const GREEN = "#183a30";
const DAYS = ["ma", "di", "wo", "do", "vr", "za", "zo"];

const ALL_TIMES = Array.from({ length: 96 }, (_, i) =>
  `${String(Math.floor(i / 4)).padStart(2, "0")}:${String(
    (i % 4) * 15
  ).padStart(2, "0")}`
);

const inputStyle = {
  border: "1px solid #cbd6d0",
  borderRadius: 10,
  padding: "10px 12px",
  background: "#fff",
  color: GREEN,
  font: "inherit",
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
  const d = new Date(`${date}T12:00:00Z`);
  const weekday = d.getUTCDay();
  return addDays(date, -(weekday === 0 ? 6 : weekday - 1));
}

function niceDate(date) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

function minutes(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export default function BeheerAgenda() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [week, setWeek] = useState(() =>
    mondayOf(todayNL())
  );
  const [selectedDate, setSelectedDate] = useState(() =>
    todayNL()
  );
  const [daysData, setDaysData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("12:00");
  const [fromHour, setFromHour] = useState(8);
  const [toHour, setToHour] = useState(20);

  const weekDates = Array.from(
    { length: 7 },
    (_, i) => addDays(week, i)
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      getAuth(firebaseApp),
      (currentUser) => {
        if (!currentUser) {
          setUser(null);
          setDaysData({});
          router.replace("/beheer/login");
          return;
        }

        setUser(currentUser);
      }
    );

    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!user) return;

    let active = true;

    async function loadWeek() {
      setLoading(true);
      setError("");
      setMessage("");

      try {
        const token = await user.getIdToken();

        const results = await Promise.all(
          weekDates.map(async (date) => {
            const response = await fetch(
              `/api/beheer/agenda?date=${date}`,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
              }
            );

            const data = await response.json();

            if (!response.ok) {
              throw new Error(
                data.error || "Agenda laden mislukt."
              );
            }

            return [date, data.slots || []];
          })
        );

        if (active) {
          const next = {};

          for (const [date, slots] of results) {
            next[date] = {
              original: slots,
              selected: slots
                .filter((slot) => slot.status === "available")
                .map((slot) => slot.time),
              dirty: false,
            };
          }

          setDaysData(next);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadWeek();

    return () => {
      active = false;
    };
  }, [user, week]);

  function bookedSet(date) {
    return new Set(
      (daysData[date]?.original || [])
        .filter((slot) => slot.status === "booked")
        .map((slot) => slot.time)
    );
  }

  function changeDay(date, updater) {
    setDaysData((old) => {
      const current = old[date];

      if (!current) return old;

      return {
        ...old,
        [date]: {
          ...current,
          selected: updater(current.selected),
          dirty: true,
        },
      };
    });
  }

  function toggle(date, time) {
    if (
      loading ||
      saving ||
      date < todayNL() ||
      bookedSet(date).has(time)
    ) {
      return;
    }

    changeDay(date, (selected) =>
      selected.includes(time)
        ? selected.filter((item) => item !== time)
        : [...selected, time].sort()
    );
  }

  function addBlock() {
    if (loading || saving) return;

    if (minutes(end) <= minutes(start)) {
      setError("De eindtijd moet na de begintijd liggen.");
      return;
    }

    if (selectedDate < todayNL()) {
      setError("Je kunt geen verstreken dag aanpassen.");
      return;
    }

    setError("");

    const booked = bookedSet(selectedDate);
    const blockTimes = ALL_TIMES.filter(
      (time) =>
        minutes(time) >= minutes(start) &&
        minutes(time) < minutes(end) &&
        !booked.has(time)
    );

    changeDay(selectedDate, (selected) =>
      [...new Set([...selected, ...blockTimes])].sort()
    );

    setMessage(
      "Tijdsblok toegevoegd. Klik op 'Week opslaan' om de wijzigingen te bewaren."
    );
  }

  async function saveWeek() {
    if (!user || saving || loading) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const token = await user.getIdToken();

      const changed = weekDates.filter(
        (date) => daysData[date]?.dirty
      );

      for (const date of changed) {
        const response = await fetch("/api/beheer/agenda", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            date,
            times: daysData[date].selected,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            `${date}: ${result.error || "Opslaan mislukt."}`
          );
        }
      }

      const fresh = await Promise.all(
        weekDates.map(async (date) => {
          const response = await fetch(
            `/api/beheer/agenda?date=${date}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
              cache: "no-store",
            }
          );

          if (!response.ok) {
            throw new Error(
              "Beschikbaarheid opnieuw laden mislukt."
            );
          }

          const result = await response.json();
          return [date, result.slots || []];
        })
      );

      const updated = {};

      for (const [date, slots] of fresh) {
        updated[date] = {
          original: slots,
          selected: slots
            .filter((slot) => slot.status === "available")
            .map((slot) => slot.time),
          dirty: false,
        };
      }

      setDaysData(updated);
      setMessage("De agenda is opgeslagen.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function changeWeek(amount) {
    if (saving) return;

    if (weekDates.some((date) => daysData[date]?.dirty)) {
      if (
        !window.confirm(
          "Je hebt niet-opgeslagen wijzigingen. Toch doorgaan?"
        )
      ) {
        return;
      }
    }

    const next = addDays(week, amount * 7);
    setWeek(next);
    setSelectedDate(next);
  }

  const visibleTimes = ALL_TIMES.filter(
    (time) =>
      minutes(time) >= fromHour * 60 &&
      minutes(time) < toHour * 60
  );

  const dirtyCount = weekDates.filter(
    (date) => daysData[date]?.dirty
  ).length;

  function canNavigate() {
    if (saving) {
      return false;
    }

    if (dirtyCount > 0) {
      return window.confirm(
        "Je hebt niet-opgeslagen wijzigingen. Toch doorgaan?"
      );
    }

    return true;
  }

  async function logout() {
    if (!canNavigate()) return;

    try {
      await signOut(getAuth(firebaseApp));

      setUser(null);
      setDaysData({});

      router.replace("/beheer/login");
    } catch (err) {
      setError(
        err.message || "Uitloggen is niet gelukt."
      );
    }
  }

  useEffect(() => {
    function handleBeforeUnload(event) {
      if (dirtyCount > 0 || saving) {
        event.preventDefault();
        event.returnValue = "";
      }
    }

    window.addEventListener(
      "beforeunload",
      handleBeforeUnload
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload
      );
    };
  }, [dirtyCount, saving]);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f7f8f5",
        padding: "28px 14px",
        color: GREEN,
      }}
    >
      <div style={{ maxWidth: 1250, margin: "0 auto" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 25,
          }}
        >
          <div>
            <p
              style={{
                letterSpacing: 2,
                color: "#648072",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              KEURFIT BEHEER
            </p>

            <h1 style={{ margin: "6px 0" }}>
              Agenda beheren
            </h1>

            <p>
              Klik op de kwartieren waarop je beschikbaar bent.
            </p>
          </div>

          <button
            className="button"
            type="button"
            onClick={logout}
            disabled={saving}
            style={{
              background: "#edf1ed",
              color: GREEN,
              opacity: saving ? 0.6 : 1,
            }}
          >
            Uitloggen
          </button>
        </header>

        <BeheerNavigatie
          beforeNavigate={canNavigate}
        />

        <section
          style={{
            background: "#fff",
            border: "1px solid #dfe7e0",
            borderRadius: 18,
            padding: 20,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 10,
                alignItems: "center",
              }}
            >
              <button
                type="button"
                style={inputStyle}
                onClick={() => changeWeek(-1)}
                disabled={saving}
              >
                ←
              </button>

              <button
                type="button"
                style={inputStyle}
                onClick={() => changeWeek(1)}
                disabled={saving}
              >
                →
              </button>

              <strong>
                {niceDate(weekDates[0])} –{" "}
                {niceDate(weekDates[6])}
              </strong>
            </div>

            <button
              type="button"
              style={inputStyle}
              disabled={saving}
              onClick={() => {
                if (saving) return;

                if (
                  dirtyCount &&
                  !window.confirm(
                    "Niet-opgeslagen wijzigingen verlaten?"
                  )
                ) {
                  return;
                }

                const current = todayNL();
                setWeek(mondayOf(current));
                setSelectedDate(current);
              }}
            >
              Vandaag
            </button>
          </div>

          <div
            style={{
              display: "flex",
              gap: 16,
              alignItems: "center",
              flexWrap: "wrap",
              marginTop: 20,
            }}
          >
            <label>
              <span style={{ marginRight: 8 }}>
                Van uur
              </span>

              <select
                style={inputStyle}
                value={fromHour}
                onChange={(e) => {
                  const value = Number(e.target.value);

                  setFromHour(value);

                  if (value >= toHour) {
                    setToHour(Math.min(24, value + 1));
                  }
                }}
              >
                {Array.from({ length: 24 }, (_, i) => (
                  <option key={i} value={i}>
                    {String(i).padStart(2, "0")}:00
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span style={{ marginRight: 8 }}>
                Tot uur
              </span>

              <select
                style={inputStyle}
                value={toHour}
                onChange={(e) => {
                  const value = Number(e.target.value);

                  setToHour(value);

                  if (value <= fromHour) {
                    setFromHour(Math.max(0, value - 1));
                  }
                }}
              >
                {Array.from(
                  { length: 24 },
                  (_, i) => i + 1
                ).map((hour) => (
                  <option key={hour} value={hour}>
                    {String(hour).padStart(2, "0")}:00
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p style={{ fontSize: 13, marginTop: 14 }}>
            <span style={{ color: "#24744d" }}>■</span>{" "}
            Beschikbaar{" "}

            <span style={{ color: "#8c9690" }}>■</span>{" "}
            Geboekt{" "}

            <span style={{ color: "#d9dedb" }}>■</span>{" "}
            Niet beschikbaar
          </p>

          {loading ? (
            <p role="status">
              Agenda laden...
            </p>
          ) : (
            <div
              style={{
                overflowX: "auto",
                marginTop: 18,
                border: "1px solid #e2e8e2",
                borderRadius: 12,
              }}
            >
              <div style={{ minWidth: 700 }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "65px repeat(7, 1fr)",
                    position: "sticky",
                    top: 0,
                    background: "#fff",
                    zIndex: 1,
                  }}
                >
                  <div style={{ padding: 12 }}>
                    Tijd
                  </div>

                  {weekDates.map((date, index) => (
                    <button
                      key={date}
                      type="button"
                      onClick={() =>
                        setSelectedDate(date)
                      }
                      style={{
                        border: "1px solid #edf0ec",
                        background:
                          selectedDate === date
                            ? "#e4eee7"
                            : "#fff",
                        padding: "12px 4px",
                        color: GREEN,
                        cursor: "pointer",
                        fontWeight: 600,
                      }}
                    >
                      {DAYS[index]}

                      <div style={{ fontSize: 18 }}>
                        {Number(date.slice(8))}
                      </div>
                    </button>
                  ))}
                </div>

                {visibleTimes.map((time) => (
                  <div
                    key={time}
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "65px repeat(7, 1fr)",
                    }}
                  >
                    <div
                      style={{
                        padding: "8px 5px",
                        fontSize: 12,
                        borderBottom:
                          "1px solid #edf0ec",
                        color: "#64766b",
                      }}
                    >
                      {time}
                    </div>

                    {weekDates.map((date) => {
                      const booked =
                        bookedSet(date).has(time);

                      const available =
                        daysData[date]?.selected.includes(
                          time
                        );

                      const disabled =
                        booked ||
                        saving ||
                        date < todayNL();

                      return (
                        <button
                          key={`${date}-${time}`}
                          type="button"
                          disabled={disabled}
                          aria-label={`${date} ${time}: ${
                            booked
                              ? "geboekt"
                              : available
                                ? "beschikbaar"
                                : "niet beschikbaar"
                          }`}
                          aria-pressed={!!available}
                          onClick={() => {
                            setSelectedDate(date);
                            toggle(date, time);
                          }}
                          title={`${date} ${time}`}
                          style={{
                            height: 34,
                            border:
                              "1px solid #e9eee9",
                            background: booked
                              ? "#cbd2cd"
                              : available
                                ? "#b9ddc6"
                                : selectedDate === date
                                  ? "#f0f5f0"
                                  : "#fff",
                            color: GREEN,
                            cursor: disabled
                              ? "not-allowed"
                              : "pointer",
                            fontSize: 12,
                          }}
                        >
                          {booked
                            ? "Geboekt"
                            : available
                              ? "✓"
                              : ""}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section
          style={{
            background: "#fff",
            border: "1px solid #dfe7e0",
            borderRadius: 18,
            padding: 20,
          }}
        >
          <h2 style={{ marginTop: 0 }}>
            Tijdblok toevoegen
          </h2>

          <p>
            Kies een dag en voeg bijvoorbeeld 09:00–12:00
            in één keer toe.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "end",
              gap: 12,
              marginTop: 15,
            }}
          >
            <label>
              Datum

              <select
                style={{
                  ...inputStyle,
                  display: "block",
                  marginTop: 6,
                }}
                value={selectedDate}
                onChange={(e) =>
                  setSelectedDate(e.target.value)
                }
              >
                {weekDates.map((date, i) => (
                  <option key={date} value={date}>
                    {DAYS[i]} {date}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Van

              <select
                style={{
                  ...inputStyle,
                  display: "block",
                  marginTop: 6,
                }}
                value={start}
                onChange={(e) =>
                  setStart(e.target.value)
                }
              >
                {ALL_TIMES.map((time) => (
                  <option key={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Tot

              <select
                style={{
                  ...inputStyle,
                  display: "block",
                  marginTop: 6,
                }}
                value={end}
                onChange={(e) =>
                  setEnd(e.target.value)
                }
              >
                {[...ALL_TIMES.slice(1), "24:00"].map(
                  (time) => (
                    <option key={time}>
                      {time}
                    </option>
                  )
                )}
              </select>
            </label>

            <button
              type="button"
              className="button"
              disabled={loading || saving}
              onClick={addBlock}
            >
              + Tijdblok toevoegen
            </button>
          </div>

          <div style={{ marginTop: 24 }}>
            <button
              type="button"
              className="button"
              onClick={saveWeek}
              disabled={
                loading || saving || dirtyCount === 0
              }
            >
              {saving
                ? "Opslaan..."
                : `Week opslaan${
                    dirtyCount
                      ? ` (${dirtyCount} gewijzigde dagen)`
                      : ""
                  }`}
            </button>
          </div>

          {error && (
            <p
              role="alert"
              style={{
                color: "#a12626",
                marginTop: 14,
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
                marginTop: 14,
              }}
            >
              {message}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
