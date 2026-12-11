
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getAuth,
  onAuthStateChanged,
} from "firebase/auth";

import { firebaseApp } from "../../../lib/firebase";

const field = {
  padding: 12,
  border: "1px solid #cbd6d0",
  borderRadius: 10,
  font: "inherit",
};

const toDate = (d) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Amsterdam",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);

const times = Array.from(
  { length: 96 },
  (_, i) =>
    `${String(Math.floor(i / 4)).padStart(2, "0")}:${String(
      (i % 4) * 15
    ).padStart(2, "0")}`
);

export default function BeheerAgenda() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [date, setDate] = useState(() =>
    toDate(new Date())
  );
  const [slots, setSlots] = useState([]);
  const [selected, setSelected] = useState([]);

  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("12:00");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    return onAuthStateChanged(
      getAuth(firebaseApp),
      (u) => {
        if (!u) {
          router.replace("/beheer/login");
        }

        setUser(u);
      }
    );
  }, [router]);

  useEffect(() => {
    if (!user) return;

    let active = true;

    setLoading(true);
    setMessage("");
    setError("");

    user
      .getIdToken()
      .then((token) =>
        fetch(
          `/api/beheer/agenda?date=${date}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        )
      )
      .then(async (r) => {
        const data = await r.json();

        if (!r.ok) {
          throw new Error(
            data.error ||
              "Agenda kon niet worden geladen."
          );
        }

        return data;
      })
      .then((data) => {
        if (active) {
          setSlots(data.slots);

          setSelected(
            data.slots
              .filter(
                (s) => s.status === "available"
              )
              .map((s) => s.time)
          );
        }
      })
      .catch((e) => {
        if (active) {
          setError(e.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [user, date]);

  const booked = new Set(
    slots
      .filter((s) => s.status === "booked")
      .map((s) => s.time)
  );

  const toggle = (time) =>
    setSelected((old) =>
      old.includes(time)
        ? old.filter((x) => x !== time)
        : [...old, time].sort()
    );

  const addBlock = () => {
    if (end <= start) {
      setError(
        "De eindtijd moet na de begintijd liggen."
      );
      return;
    }

    setError("");

    setSelected((old) =>
      [
        ...new Set([
          ...old,
          ...times.filter(
            (t) =>
              t >= start &&
              t < end &&
              !booked.has(t)
          ),
        ]),
      ].sort()
    );
  };

  async function save() {
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const token = await user.getIdToken();

      const response = await fetch(
        "/api/beheer/agenda",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            date,
            times: selected,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Opslaan mislukt."
        );
      }

      setMessage(
        "Beschikbaarheid opgeslagen."
      );

      const fresh = await fetch(
        `/api/beheer/agenda?date=${date}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        }
      );

      if (fresh.ok) {
        setSlots((await fresh.json()).slots);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main
      style={{
        maxWidth: 950,
        margin: "40px auto",
        padding: 20,
        color: "#183a30",
      }}
    >
      <a href="/beheer/intakes">
        ← Intakeaanvragen
      </a>

      <h1>Agenda beheren</h1>

      <p>
        Stel per datum uw beschikbare kwartieren in.
        Iedere week kan anders zijn. Gereserveerde
        tijden zijn niet wijzigbaar.
      </p>

      <label htmlFor="date">
        Datum
      </label>

      <div
        style={{
          display: "flex",
          gap: 12,
          margin: "10px 0 25px",
          flexWrap: "wrap",
        }}
      >
        <input
          id="date"
          type="date"
          min={toDate(new Date())}
          style={field}
          value={date}
          onChange={(e) =>
            setDate(e.target.value)
          }
        />

        <button
          type="button"
          style={field}
          onClick={() => {
            const d = new Date(
              `${date}T12:00:00Z`
            );

            d.setUTCDate(
              d.getUTCDate() + 1
            );

            setDate(
              d.toISOString().slice(0, 10)
            );
          }}
        >
          Volgende dag →
        </button>
      </div>

      {loading ? (
        <p>Laden...</p>
      ) : (
        <>
          <h2>
            Beschikbaar tijdsblok toevoegen
          </h2>

          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <label>
              Van{" "}
              <select
                style={field}
                value={start}
                onChange={(e) =>
                  setStart(e.target.value)
                }
              >
                {times.map((t) => (
                  <option key={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Tot{" "}
              <select
                style={field}
                value={end}
                onChange={(e) =>
                  setEnd(e.target.value)
                }
              >
                {[
                  ...times.slice(1),
                  "24:00",
                ].map((t) => (
                  <option key={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              style={field}
              onClick={addBlock}
            >
              Tijdblok toevoegen
            </button>
          </div>

          <h2 style={{ marginTop: 30 }}>
            Tijdsloten van 15 minuten
          </h2>

          <p>
            Klik op een tijdstip om dit vrij te geven
            of te blokkeren. Reeds geboekte tijden
            zijn vergrendeld.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(88px, 1fr))",
              gap: 8,
            }}
          >
            {times.map((time) => {
              const isBooked =
                booked.has(time);

              const active =
                selected.includes(time);

              return (
                <button
                  key={time}
                  type="button"
                  disabled={isBooked}
                  onClick={() =>
                    toggle(time)
                  }
                  aria-pressed={active}
                  style={{
                    ...field,
                    cursor: isBooked
                      ? "not-allowed"
                      : "pointer",
                    background: isBooked
                      ? "#e5e7eb"
                      : active
                        ? "#d9eadf"
                        : "#fff",
                    color: "#183a30",
                  }}
                >
                  {time}
                  {isBooked
                    ? " · geboekt"
                    : active
                      ? " ✓"
                      : ""}
                </button>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 24,
            }}
          >
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="button"
            >
              {saving
                ? "Opslaan..."
                : "Beschikbaarheid opslaan"}
            </button>
          </div>
        </>
      )}

      {error && (
        <p
          role="alert"
          style={{ color: "#a12626" }}
        >
          {error}
        </p>
      )}

      {message && (
        <p
          role="status"
          style={{ color: "#17603a" }}
        >
          {message}
        </p>
      )}
    </main>
  );
}
