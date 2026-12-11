
"use client";

import { useState } from "react";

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
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: 20,
};

export default function HomepageIntake() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    email: "",
    phone: "",
    assessmentType: "",
    zorgdomeinCodes: "",
    accepted: false,
  });

  const update = (name, value) => {
    setValues((old) => ({
      ...old,
      [name]: value,
    }));
  };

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
              fontSize: "clamp(1.45rem, 3vw, 2rem)",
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

      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <div style={grid}>
          <div>
            <label htmlFor="kf-first" style={label}>
              Voornaam
            </label>

            <input
              id="kf-first"
              style={field}
              autoComplete="given-name"
              value={values.firstName}
              onChange={(e) =>
                update("firstName", e.target.value)
              }
            />
          </div>

          <div>
            <label htmlFor="kf-last" style={label}>
              Achternaam
            </label>

            <input
              id="kf-last"
              style={field}
              autoComplete="family-name"
              value={values.lastName}
              onChange={(e) =>
                update("lastName", e.target.value)
              }
            />
          </div>

          <div>
            <label htmlFor="kf-birth" style={label}>
              Geboortedatum
            </label>

            <input
              id="kf-birth"
              type="date"
              style={field}
              value={values.dateOfBirth}
              onChange={(e) =>
                update("dateOfBirth", e.target.value)
              }
            />
          </div>

          <div>
            <label htmlFor="kf-email" style={label}>
              E-mailadres
            </label>

            <input
              id="kf-email"
              type="email"
              style={field}
              autoComplete="email"
              value={values.email}
              onChange={(e) =>
                update("email", e.target.value)
              }
            />
          </div>

          <div>
            <label htmlFor="kf-phone" style={label}>
              Telefoonnummer
            </label>

            <input
              id="kf-phone"
              type="tel"
              style={field}
              autoComplete="tel"
              value={values.phone}
              onChange={(e) =>
                update("phone", e.target.value)
              }
            />
          </div>

          <div>
            <label htmlFor="kf-type" style={label}>
              Type CBR-beoordeling
            </label>

            <select
              id="kf-type"
              style={field}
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
          <label htmlFor="kf-codes" style={label}>
            ZorgDomein-code(s)
          </label>

          <textarea
            id="kf-codes"
            rows={3}
            style={{
              ...field,
              resize: "vertical",
            }}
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

        <div style={{ marginTop: 26 }}>
          <button
            className="button"
            type="button"
            disabled
            style={{
              opacity: 0.55,
              cursor: "not-allowed",
            }}
          >
            Aanvraag indienen — binnenkort beschikbaar
          </button>
        </div>

        <p
          role="status"
          style={{
            fontSize: ".9rem",
            marginTop: 12,
          }}
        >
          Het formulier is zichtbaar als voorbeeld.
          Verzenden wordt geactiveerd zodra de
          beveiligde verwerking gereed is.
          Er worden nu geen gegevens opgeslagen
          of verstuurd.
        </p>
      </form>
    </div>
  );
}
