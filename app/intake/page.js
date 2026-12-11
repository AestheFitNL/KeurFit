
"use client";

import { useState } from "react";
import Link from "next/link";

const initial = {
  firstName: "",
  lastName: "",
  birthDate: "",
  email: "",
  phone: "",
  referralType: "",
  codes: "",
  acknowledged: false,
};

export default function IntakePage() {
  const [form, setForm] = useState(initial);
  const [step, setStep] = useState(1);

  const update = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const personalValid =
    form.firstName.trim() &&
    form.lastName.trim() &&
    form.birthDate &&
    form.email.includes("@") &&
    form.phone.trim();

  const referralValid =
    form.referralType && form.codes.trim();

  return (
    <main className="intakePage">
      <header className="intakeHeader">
        <div className="intakeWrap intakeHeaderInner">
          <Link href="/" className="intakeBrand">
            Keur<span>Fit</span>
          </Link>
          <Link href="/" className="intakeBack">
            ← Terug naar de website
          </Link>
        </div>
      </header>

      <section className="intakeHero">
        <div className="intakeWrap">
          <p className="intakeEyebrow">
            ONLINE CBR-RIJBEWIJSKEURING
          </p>
          <h1>
            Uw keuring begint met
            <br />
            <em>een zorgvuldige intake.</em>
          </h1>
          <p>
            Vul uw gegevens in zodat wij kunnen beoordelen
            of uw CBR-verwijzing geschikt is voor een
            online consult.
          </p>
          <div className="intakePrice">
            Online keuring <strong>€49</strong>
            <span> · betaling pas na goedkeuring</span>
          </div>
        </div>
      </section>

      <section className="intakeWrap intakeBody">
        <div
          className="intakeProgress"
          aria-label={`Stap ${step} van 3`}
        >
          <span className={step === 1 ? "active" : ""}>
            01 <b>Uw gegevens</b>
          </span>
          <span className={step === 2 ? "active" : ""}>
            02 <b>CBR-verwijzing</b>
          </span>
          <span className={step === 3 ? "active" : ""}>
            03 <b>Controleren</b>
          </span>
        </div>

        <div className="intakePanel">
          {step === 1 && (
            <div>
              <p className="intakeEyebrow">STAP 01 / 03</p>
              <h2>Persoonsgegevens</h2>
              <p className="intakeMuted">
                Vul uw contactgegevens in zoals u deze
                bij het CBR gebruikt.
              </p>

              <div className="intakeFields">
                <label>
                  Voornaam
                  <input
                    autoComplete="given-name"
                    value={form.firstName}
                    onChange={(e) =>
                      update("firstName", e.target.value)
                    }
                    required
                  />
                </label>

                <label>
                  Achternaam
                  <input
                    autoComplete="family-name"
                    value={form.lastName}
                    onChange={(e) =>
                      update("lastName", e.target.value)
                    }
                    required
                  />
                </label>

                <label>
                  Geboortedatum
                  <input
                    type="date"
                    max={new Date().toISOString().slice(0, 10)}
                    value={form.birthDate}
                    onChange={(e) =>
                      update("birthDate", e.target.value)
                    }
                    required
                  />
                </label>

                <label>
                  E-mailadres
                  <input
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      update("email", e.target.value)
                    }
                    required
                  />
                </label>

                <label className="intakeWide">
                  Telefoonnummer
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) =>
                      update("phone", e.target.value)
                    }
                    required
                  />
                </label>
              </div>

              <div className="intakeActions">
                <button
                  disabled={!personalValid}
                  onClick={() => setStep(2)}
                >
                  Verder naar verwijzing →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <p className="intakeEyebrow">STAP 02 / 03</p>
              <h2>Uw CBR-verwijzing</h2>
              <p className="intakeMuted">
                Niet iedere verwijzing kan via een
                videoconsult worden beoordeeld.
                Een arts controleert dit vooraf.
              </p>

              <div className="intakeFields">
                <label className="intakeWide">
                  Welk type beoordeling vraagt het CBR?
                  <select
                    value={form.referralType}
                    onChange={(e) =>
                      update("referralType", e.target.value)
                    }
                    required
                  >
                    <option value="">Maak een keuze</option>
                    <option value="Algemeen keurend arts">
                      Algemeen keurend arts
                    </option>
                    <option value="Medisch specialist">
                      Medisch specialist
                    </option>
                    <option value="Weet ik niet">
                      Weet ik niet
                    </option>
                  </select>
                </label>

                <label className="intakeWide">
                  ZorgDomein-code(s)
                  <textarea
                    rows="3"
                    value={form.codes}
                    onChange={(e) =>
                      update("codes", e.target.value)
                    }
                    placeholder="Vul de code(s) van uw CBR-verwijzing in"
                    required
                  />
                </label>
              </div>

              <p className="intakeHint">
                Deel hier geen diagnoses, medicatieoverzichten,
                BSN of andere medische documenten.
              </p>

              <div className="intakeActions">
                <button
                  className="intakeSecondary"
                  onClick={() => setStep(1)}
                >
                  ← Terug
                </button>
                <button
                  disabled={!referralValid}
                  onClick={() => setStep(3)}
                >
                  Gegevens controleren →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="intakeEyebrow">STAP 03 / 03</p>
              <h2>Controleer uw gegevens</h2>

              <div className="intakeReview">
                <p>
                  <span>Naam</span>
                  <strong>
                    {form.firstName} {form.lastName}
                  </strong>
                </p>
                <p>
                  <span>Geboortedatum</span>
                  <strong>{form.birthDate}</strong>
                </p>
                <p>
                  <span>E-mail</span>
                  <strong>{form.email}</strong>
                </p>
                <p>
                  <span>Telefoon</span>
                  <strong>{form.phone}</strong>
                </p>
                <p>
                  <span>Verwijzing</span>
                  <strong>{form.referralType}</strong>
                </p>
                <p>
                  <span>ZorgDomein-code(s)</span>
                  <strong>{form.codes}</strong>
                </p>
              </div>

              <label className="intakeConsent">
                <input
                  type="checkbox"
                  checked={form.acknowledged}
                  onChange={(e) =>
                    update("acknowledged", e.target.checked)
                  }
                />
                <span>
                  Ik begrijp dat mijn aanvraag eerst
                  beoordeeld wordt en dat ik pas na
                  goedkeuring betaal. Ik heb de
                  privacyinformatie gelezen.
                </span>
              </label>

              <div className="intakeNotice">
                <strong>
                  De intake is nog niet geopend.
                </strong>{" "}
                Dit formulier is een voorbeeld. Verzenden
                wordt geactiveerd zodra de beveiligde
                verwerking en privacyinformatie zijn
                ingericht. Er worden nu geen persoonsgegevens
                verstuurd of opgeslagen.
              </div>

              <div className="intakeActions">
                <button
                  className="intakeSecondary"
                  onClick={() => setStep(2)}
                >
                  ← Terug
                </button>
                <button
                  disabled
                  title="Nog niet beschikbaar"
                >
                  Aanvraag indienen
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="intakeFootnote">
          KeurFit beoordeelt alleen of een online consult
          mogelijk is. Het CBR beslist uiteindelijk
          over de rijgeschiktheid.
        </p>
      </section>
    </main>
  );
}
