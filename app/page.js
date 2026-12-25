import Image from "next/image";
import HomepageIntake from "./components/HomepageIntake";

// SEO-metadata voor de homepage.
export const metadata = {
  metadataBase: new URL("https://keurfit.nl"),

  title: "Online CBR-rijbewijskeuring via videoconsult",

  description:
    "Online CBR-rijbewijskeuring bij een BIG-geregistreerd arts. Voor geschikte CBR-artsenformulieren in heel Nederland. Voorafgaande beoordeling. Tarief €49.",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "KeurFit",
    title: "Online CBR-keuring via videoconsult | KeurFit",
    description:
      "Online medische CBR-beoordeling voor geschikte verwijzingen. Landelijk beschikbaar na voorafgaande beoordeling. Tarief €49.",
    url: "https://keurfit.nl/",
    images: [
      {
        url: "/keurfit-logo-goud-v2.png",
        alt: "KeurFit online CBR-rijbewijskeuring",
      },
    ],
  },
};

// De organisatiegegevens staan al in app/layout.js.
// Hier beschrijven we alleen de specifieke online dienst.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://keurfit.nl/#online-cbr-keuring",
  name: "Online CBR-rijbewijskeuring via videoconsult",
  serviceType: "Medische CBR-beoordeling op afstand",
  description:
    "Online medische beoordeling voor geschikte CBR-artsenformulieren, na voorafgaande beoordeling van de verwijzing en de medische situatie.",
  url: "https://keurfit.nl/",
  provider: {
    "@id": "https://keurfit.nl/#organisatie",
  },
  areaServed: {
    "@type": "Country",
    name: "Nederland",
  },
  offers: {
    "@type": "Offer",
    price: "49.00",
    priceCurrency: "EUR",
    url: "https://keurfit.nl/#afspraak",
    description:
      "Online CBR-keuring na goedkeuring van de aanvraag.",
  },
};

// Online aanvragen verlopen via het bestaande intakeformulier.
// Betaling en definitieve bevestiging volgen na beoordeling.
const ONLINE_BOOKING_READY = true;

// Fysieke keuringen blijven verborgen totdat de praktijk opent.
const PHYSICAL_SERVICES_ENABLED = false;

// Bestaande WhatsApp-functionaliteit voor toekomstige spoedkeuringen.
const WHATSAPP_NUMBER = "";

const SPOED_BERICHT = encodeURIComponent(
  "Hallo KeurFit, ik wil graag een spoedkeuring aanvragen. Type keuring (geen combikeuring): ... Gewenste datum: ... Aantal ZorgDomein-codes (indien van toepassing): ..."
);

const SPOED_LINK = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${SPOED_BERICHT}`
  : null;

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* HEADER */}

      <header className="header">
        <div className="container nav">
          <a
            href="/"
            className="brandLogo"
            aria-label="KeurFit home"
          >
            <Image
              src="/keurfit-logo-goud-v2.png"
              alt="KeurFit Rijbewijskeuringen"
              width={220}
              height={220}
              priority
              className="headerLogo"
            />
          </a>

          <nav>
            <a href="#online-keuring">
              Online keuring
            </a>

            <a href="#online-voorbereiding">
              Voorbereiding
            </a>

            <a href="#online-faq">
              Veelgestelde vragen
            </a>

            <a href="#afspraak">
              Afspraak maken
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}

      <section className="hero heroLuxury">
        <div className="container heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">
              KEURFIT / MEDISCHE RIJBEWIJSKEURINGEN
            </p>

            <h1>
              Medische Rijbewijskeuringen{" "}
              <span>Online geregeld</span>
            </h1>

                        <p className="lead">
              Online CBR-rijbewijskeuringen via een
              persoonlijk videoconsult. Voor geschikte
              artsenformulieren beoordeelt een
              BIG-geregistreerd arts vooraf of onderzoek
              op afstand mogelijk is.
            </p>

            {/* PRIJSBLOK ONLINE CBR-KEURING */}

            <div
              style={{
                background: "#edf3ee",
                border: "1px solid #d5e2d8",
                borderRadius: "20px",
                padding: "24px",
                marginTop: "24px",
                marginBottom: "24px",
                maxWidth: "480px",
                color: "#183a30",
              }}
            >
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                  margin: "0 0 12px",
                  color: "#456b57",
                }}
              >
                ONLINE CBR-RIJBEWIJSKEURING
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <span
                  style={{
                    fontSize: "20px",
                    fontWeight: 600,
                  }}
                >
                  Slechts
                </span>

                <span
                  style={{
                    fontSize: "64px",
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-3px",
                    color: "#183a30",
                  }}
                >
                  €49
                </span>

                <span
                  style={{
                    fontSize: "13px",
                    color: "#456b57",
                  }}
                >
                  Inclusief 21% btw
                </span>
              </div>

              <div
                style={{
                  height: "1px",
                  background: "#d5e2d8",
                  margin: "20px 0",
                }}
              />

              {[
                "Gratis voorafgaande beoordeling",
                "Pas betalen na goedkeuring",
                "BIG-geregistreerd arts",
                "Online vanuit uw eigen huis",
                "Beschikbaar in heel Nederland",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "10px",
                    fontSize: "15px",
                    fontWeight: 500,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "22px",
                      height: "22px",
                      flexShrink: 0,
                      borderRadius: "50%",
                      background: "#d5e5d8",
                      color: "#183a30",
                      fontSize: "13px",
                      fontWeight: 700,
                    }}
                  >
                    ✓
                  </span>

                  {item}
                </div>
              ))}
            </div>

            <div className="buttons">
              <a
                href="#afspraak"
                className="button"
              >
                Vraag uw online keuring aan{" "}
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="#online-voorbereiding"
                className="button secondary"
              >
                Zo werkt het{" "}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div
            className="heroEditorial"
            aria-label="KeurFit logo"
          >
            <div className="heroEditorialCenter">
              <div className="heroEmblem">
                <Image
                  src="/keurfit-logo-goud-v2.png"
                  alt="KeurFit"
                  width={560}
                  height={560}
                  priority
                  className="heroLogo"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISUEEL STAPPENPLAN ONLINE KEURING */}

      <section
        id="online-stappenplan"
        className="section"
        aria-labelledby="stappenplan-titel"
      >
        <div className="container">
          <p className="eyebrow">
            IN VIJF STAPPEN
          </p>

          <h2
            id="stappenplan-titel"
            className="sectionTitle"
          >
            Hoe werkt een online CBR-rijbewijskeuring?
          </h2>

          <p className="intro">
            Van uw Gezondheidsverklaring tot de
            beoordeling door het CBR. Een online consult
            is alleen mogelijk wanneer het formulier
            en de medische situatie daarvoor geschikt zijn.
          </p>

          <Image
            src="/keurfit-online-stappenplan.png"
            alt="Vijf stappen: Gezondheidsverklaring invullen, ZorgDomein-code ontvangen, afspraak plannen bij KeurFit, videogesprek met de arts en beoordeling door het CBR."
            width={2172}
            height={625}
            sizes="(max-width: 768px) 100vw, 1100px"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "18px",
            }}
          />

          <div
            className="buttons"
            style={{ marginTop: "24px" }}
          >
            <a
              href="#afspraak"
              className="button"
            >
              Bekijk de mogelijkheden voor een online keuring
            </a>
          </div>
        </div>
      </section>

      {/* ONLINE CBR-KEURING */}

      <section
        id="online-keuring"
        className="section soft"
      >
        <div className="container">
          <p className="eyebrow">
            ONLINE CBR-KEURING · LANDELIJK
          </p>

          <h2 className="sectionTitle">
            Online CBR-rijbewijskeuring via videoconsult
          </h2>

          <p className="intro">
            Heeft het CBR u gevraagd een artsenformulier
            te laten invullen? Sommige medische
            beoordelingen kunnen op afstand plaatsvinden,
            als de verwijzing een algemeen keurend arts
            toestaat en lichamelijk onderzoek niet
            noodzakelijk is. Wij beoordelen dit vooraf
            per aanvraag.
          </p>

          <div className="cards">
            <article className="card">
              <div className="cardIcon">1</div>

              <h3>
                Voor welke onderwerpen?
              </h3>

              <p>
                Een online beoordeling kan afhankelijk
                van het CBR-formulier worden overwogen bij:
              </p>

              <ul>
                <li>Psychische aandoeningen</li>
                <li>Diabetes mellitus zonder neurologische schade</li>
                <li>Hart- en vaatziekten</li>
                <li>Epileptische aanvallen</li>
                <li>Ziekte van Ménière</li>
                <li>Chronische nierschade</li>
                <li>Flauwvallen</li>
                <li>Misvorming van hersenbloedvaten</li>
                <li>Medicijngebruik</li>
              </ul>

              <p>
                <strong>
                  Deze lijst is indicatief:
                </strong>{" "}
                niet elke aandoening of verwijzing
                is geschikt voor een videoconsult.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">2</div>

              <h3>
                Wanneer niet online?
              </h3>

              <p>
                Geen volledige online keuring voor:
              </p>

              <ul>
                <li>
                  Standaard rijbewijskeuringen vanaf 75 jaar
                </li>
                <li>
                  Combi-rijbewijskeuringen 75+
                </li>
                <li>
                  Groot rijbewijs en taxipas
                </li>
                <li>
                  Verwijzingen die een medisch specialist vereisen
                </li>
                <li>
                  Situaties waarin lichamelijk onderzoek noodzakelijk is
                </li>
              </ul>

              <p>
                Als het videoconsult onvoldoende is,
                kan aanvullend onderzoek of een
                verwijzing nodig zijn.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">3</div>

              <h3>
                Zo bereidt u zich voor
              </h3>

              <ol>
                <li>
                  Vul eerst uw Gezondheidsverklaring in bij het CBR.
                </li>
                <li>
                  Controleer of uw verwijzing een algemeen keurend arts vraagt.
                </li>
                <li>
                  Houd alle ZorgDomein-codes en CBR-documenten gereed.
                </li>
                <li>
                  Zorg voor een identiteitsbewijs en actueel medicatieoverzicht.
                </li>
                <li>
                  Gebruik een rustige ruimte met camera,
                  microfoon en internet.
                </li>
              </ol>

              <p>
                Na een geschikte beoordeling kan het
                artsenverslag via ZorgDomein aan het CBR
                worden verstrekt. Het CBR beslist over
                de rijgeschiktheid.
              </p>
            </article>
          </div>

          <div
            className="notice"
            style={{ marginTop: "24px" }}
          >
            <strong>
              Online consult: tarief €49.
            </strong>{" "}
            Vraag uw online CBR-keuring aan via het
            intakeformulier. Wij beoordelen vooraf of
            uw verwijzing geschikt is voor een
            videoconsult. Na goedkeuring ontvangt u
            een betaallink. Uw afspraak is definitief
            na betaling en bevestiging.
          </div>

          {ONLINE_BOOKING_READY && (
            <div
              className="buttons"
              style={{ marginTop: "20px" }}
            >
              <a
                href="#afspraak"
                className="button"
              >
                Vraag een online CBR-keuring aan
              </a>
            </div>
          )}
        </div>
      </section>

      {/* FYSIEKE DIENSTEN: BEWAARD VOOR LATER */}

      {PHYSICAL_SERVICES_ENABLED && (
        <>
          <section
            id="fysiek-binnenkort"
            className="section"
          >
            <div className="container">
              <p className="eyebrow">
                BINNENKORT IN NIJMEGEN
              </p>

              <h2 className="sectionTitle">
                Fysieke keuringen: binnenkort beschikbaar
              </h2>

              <p className="intro">
                De informatie en tarieven voor
                rijbewijskeuringen 75+, sportkeuringen,
                KNAF-keuringen en verzekeringskeuringen
                blijven hieronder staan. Deze afspraken
                zijn momenteel nog niet boekbaar bij KeurFit.
              </p>
            </div>
          </section>

          {/* RIJBEWIJSKEURINGEN */}

          <section
            id="rijbewijskeuringen"
            className="section"
          >
            <div className="container">
              <p className="eyebrow">
                RIJBEWIJSKEURINGEN
              </p>

              <h2 className="sectionTitle">
                Rijbewijskeuring in Nijmegen: 75+, CBR
                en medische keuringen
              </h2>

              <p className="intro">
                Zoekt u een rijbewijskeuring in Nijmegen?
                KeurFit verzorgt onder meer de
                rijbewijskeuring voor 75-plussers en
                medische CBR-keuringen voor bestuurders
                jonger dan 75 jaar. U kunt eenvoudig
                online boeken. De verwijzing van het
                CBR bepaalt welk type arts uw keuring
                mag uitvoeren.
              </p>

              <div className="cards">
                <article className="card">
                  <div className="cardIcon">75</div>

                  <h3>
                    75+ rijbewijskeuring
                  </h3>

                  <p>
                    Moet u uw rijbewijs verlengen vanaf
                    75 jaar? Boek uw rijbewijskeuring
                    75+ in Nijmegen bij KeurFit.
                  </p>

                  <strong>
                    15 minuten · €55
                  </strong>

                  <p>
                    <strong>
                      Heeft u 3 of meer ZorgDomein-codes?
                    </strong>{" "}
                    Boek dan de combikeuring van €75
                    (20 minuten).
                  </p>

                  <br />

                  <a href="#voorbereiding-75">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>

                <article className="card">
                  <div className="cardIcon">3+</div>

                  <h3>
                    Combi-rijbewijskeuring 75+
                  </h3>

                  <p>
                    Heeft u voor uw rijbewijskeuring 75+
                    drie of meer ZorgDomein-codes van
                    het CBR ontvangen? Kies dan deze
                    combikeuring.
                  </p>

                  <strong>
                    20 minuten · €75
                  </strong>

                  <p>
                    Boek deze combikeuring in plaats
                    van de standaard 75+-keuring.
                  </p>

                  <a href="#voorbereiding-75">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>

                <article className="card">
                  <div className="cardIcon">M</div>

                  <h3>
                    Medische rijbewijskeuring tot 75 jaar
                  </h3>

                  <p>
                    Medische rijbewijskeuring in Nijmegen
                    voor bestuurders jonger dan 75 jaar
                    met een CBR-verwijzing voor een
                    algemeen keurend arts.
                  </p>

                  <strong>
                    15 minuten · €55
                  </strong>

                  <br />

                  <a href="#voorbereiding-tot75">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>
              </div>

              <div className="notice">
                <strong>Let op:</strong>{" "}
                vraagt het CBR expliciet om een
                psychiater, neuroloog, oogarts,
                cardioloog, bedrijfsarts of andere
                specifieke specialist, dan moet de
                beoordeling door die arts worden uitgevoerd.
              </div>
            </div>
          </section>

          {/* OVERIGE KEURINGEN */}

          <section
            id="overige-keuringen"
            className="section soft"
          >
            <div className="container">
              <p className="eyebrow">
                OVERIGE MEDISCHE KEURINGEN
              </p>

              <h2 className="sectionTitle">
                Sportkeuring, KNAF-keuring en
                verzekeringskeuring in Nijmegen
              </h2>

              <p className="intro">
                Naast rijbewijskeuringen kunt u bij
                KeurFit terecht voor basis sportkeuringen,
                KNAF-keuringen en verzekeringskeuringen.
              </p>

              <div className="cards">
                <article className="card">
                  <div className="cardIcon">S</div>

                  <h3>Basis sportkeuring</h3>

                  <p>
                    Medische basisbeoordeling voorafgaand
                    aan sport, sportdeelname of een
                    sportevenement.
                  </p>

                  <strong>
                    15 minuten · €60
                  </strong>

                  <br />

                  <a href="#voorbereiding-sport">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>

                <article className="card">
                  <div className="cardIcon">K</div>

                  <h3>KNAF-keuring</h3>

                  <p>
                    Medische keuring voor deelname
                    aan de autosport en de aanvraag
                    van een KNAF-licentie.
                  </p>

                  <strong>
                    15 minuten · €60
                  </strong>

                  <br />

                  <a href="#voorbereiding-knaf">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>

                <article className="card">
                  <div className="cardIcon">V</div>

                  <h3>Verzekeringskeuring</h3>

                  <p>
                    Medische keuring in het kader
                    van een verzekering, afhankelijk
                    van de gevraagde beoordeling.
                  </p>

                  <strong>30 minuten</strong>

                  <br />

                  <a href="#voorbereiding-verzekering">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* CBR STAPPENPLAN */}

          <section
            id="voorbereiding"
            className="section"
          >
            <div className="container">
              <p className="eyebrow">
                RIJBEWIJSKEURING
              </p>

              <h2 className="sectionTitle">
                Zo werkt uw rijbewijskeuring
              </h2>

              <p className="intro">
                Voor een rijbewijskeuring via het CBR
                doorloopt u eerst een aantal stappen.
                Zo voorkomt u dat tijdens de afspraak
                documenten of gegevens ontbreken.
              </p>

              <div className="steps">
                <div className="step">
                  <span>1</span>

                  <div>
                    <h3>
                      Vul de Gezondheidsverklaring in
                    </h3>

                    <p>
                      Start via Mijn CBR en vul daar uw
                      Gezondheidsverklaring in. Het CBR
                      bepaalt vervolgens welke medische
                      beoordeling nodig is.
                    </p>

                    <a
                      href="https://www.cbr.nl/nl/rijbewijs-houden/nl/gezondheidsverklaring"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Naar informatie over de
                      Gezondheidsverklaring →
                    </a>
                  </div>
                </div>

                <div className="step">
                  <span>2</span>

                  <div>
                    <h3>Ontvang uw verwijzing</h3>

                    <p>
                      Na beoordeling van uw
                      Gezondheidsverklaring ontvangt u
                      van het CBR informatie over de
                      benodigde keuring en, indien van
                      toepassing, ZorgDomein-code(s).
                    </p>
                  </div>
                </div>

                <div className="step">
                  <span>3</span>

                  <div>
                    <h3>Plan uw afspraak</h3>

                    <p>
                      Vervolgens kunt u een afspraak
                      bij KeurFit plannen. Kies direct
                      online een beschikbaar moment
                      in onze agenda.
                    </p>
                  </div>
                </div>

                <div className="step">
                  <span>4</span>

                  <div>
                    <h3>Bereid uw keuring voor</h3>

                    <p>
                      Controleer hieronder wat u voor
                      uw type keuring moet meenemen.
                      Zo kunnen we de keuring tijdens
                      uw afspraak zo volledig mogelijk
                      uitvoeren.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* WAT MOET U MEENEMEN */}

          <section className="section soft">
            <div className="container">
              <p className="eyebrow">
                GOED VOORBEREID
              </p>

              <h2 className="sectionTitle">
                Wat moet u meenemen?
              </h2>

              <p className="intro">
                De voorbereiding verschilt per keuring.
                Bekijk hieronder wat u voor uw afspraak
                nodig heeft.
              </p>

              {/* 75+ ALTIJD OPEN */}

              <div
                id="voorbereiding-75"
                className="card preparationOpen"
                style={{ marginBottom: "18px" }}
              >
                <div className="cardIcon">75</div>

                <h3>75+ rijbewijskeuring</h3>

                <p>
                  Heeft u de Gezondheidsverklaring
                  ingevuld en heeft het CBR u verwezen
                  voor een 75+ keuring? Neem dan het
                  volgende mee:
                </p>

                <ul>
                  <li>
                    <strong>
                      Geldig identiteitsbewijs:
                    </strong>{" "}
                    paspoort, ID-kaart of rijbewijs.
                  </li>

                  <li>
                    <strong>
                      Alle ZorgDomein-codes van het CBR.
                    </strong>{" "}
                    Deze ontvangt u nadat u de
                    Gezondheidsverklaring heeft ingevuld
                    en het CBR uw aanvraag heeft verwerkt.
                  </li>

                  <li>
                    <strong>
                      Actueel medicatieoverzicht van
                      de apotheek.
                    </strong>{" "}
                    Neem dit ook mee wanneer u op dit
                    moment geen medicijnen gebruikt.
                  </li>

                  <li>
                    <strong>
                      Een kleine hoeveelheid verse urine.
                    </strong>{" "}
                    Vang deze maximaal 2 uur vóór uw
                    afspraak op en neem de urine mee
                    in een schoon, goed afgesloten potje.
                  </li>

                  <li>
                    <strong>
                      Bril of contactlenzen
                    </strong>{" "}
                    wanneer u deze gebruikt. Draagt u
                    contactlenzen? Neem dan ook de
                    sterkte van uw lenzen mee.
                  </li>

                  <li>
                    <strong>
                      Relevante medische informatie,
                    </strong>{" "}
                    bijvoorbeeld een recente brief
                    van uw behandelend specialist.
                  </li>
                </ul>

                <div
                  className="buttons"
                  style={{ marginTop: "20px" }}
                >
                  <a
                    href="#fysiek-binnenkort"
                    className="button secondary"
                  >
                    Fysieke afspraken binnenkort
                  </a>
                </div>
              </div>

              {/* TOT 75 INKLAPBAAR */}

              <details
                id="voorbereiding-tot75"
                className="preparationDetails"
              >
                <summary>
                  <div className="preparationSummaryLeft">
                    <div className="cardIcon">M</div>

                    <div>
                      <h3>
                        Medische rijbewijskeuring tot 75 jaar
                      </h3>

                      <p>
                        Bekijk wat u moet meenemen
                      </p>
                    </div>
                  </div>

                  <span className="preparationPlus">
                    +
                  </span>
                </summary>

                <div className="preparationContent">
                  <p>
                    Bent u door het CBR verwezen voor
                    een medische beoordeling? Neem
                    dan het volgende mee:
                  </p>

                  <ol>
                    <li>
                      <strong>
                        Geldig identiteitsbewijs.
                      </strong>
                    </li>

                    <li>
                      <strong>
                        CBR-verwijsbrief met alle
                        ZorgDomein-codes
                      </strong>{" "}
                      en eventuele papieren formulieren.
                    </li>

                    <li>
                      <strong>
                        Actueel medicatieoverzicht
                      </strong>{" "}
                      als u medicijnen gebruikt.
                    </li>

                    <li>
                      <strong>
                        Bril of contactlenzen.
                      </strong>{" "}
                      Bij contactlenzen neemt u ook
                      de sterkte mee.
                    </li>

                    <li>
                      <strong>
                        Relevante medische informatie,
                      </strong>{" "}
                      bijvoorbeeld een recente
                      specialistenbrief.
                    </li>
                  </ol>

                  <div className="notice">
                    <strong>
                      Controleer uw CBR-verwijzing.
                    </strong>{" "}
                    Heeft u meerdere ZorgDomein-codes
                    ontvangen? Neem deze allemaal mee.
                  </div>
                </div>
              </details>

              {/* DEEL 2 GAAT HIER VERDER */}
              {/* SPORT INKLAPBAAR */}

              <details
                id="voorbereiding-sport"
                className="preparationDetails"
              >
                <summary>
                  <div className="preparationSummaryLeft">
                    <div className="cardIcon">S</div>

                    <div>
                      <h3>Basis sportkeuring</h3>

                      <p>
                        Bekijk voorbereiding en download het formulier
                      </p>
                    </div>
                  </div>

                  <span className="preparationPlus">+</span>
                </summary>

                <div className="preparationContent">
                  <p>
                    Voor de basis sportkeuring vragen we u vooraf onze
                    gezondheidsverklaring in te vullen. Download het
                    formulier, vul het thuis in en neem het ingevuld mee
                    naar uw afspraak.
                  </p>

                  <div className="buttons">
                    <a
                      href="/KeurFit-Gezondheidsverklaring-Sportkeuring.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button"
                    >
                      Download gezondheidsverklaring
                    </a>
                  </div>

                  <h3>Neem daarnaast mee:</h3>

                  <ul>
                    <li>
                      <strong>
                        Het volledig ingevulde KeurFit-formulier.
                      </strong>
                    </li>

                    <li>
                      <strong>
                        Een geldig identiteitsbewijs.
                      </strong>
                    </li>

                    <li>
                      <strong>
                        Een actueel medicatieoverzicht.
                      </strong>
                    </li>

                    <li>
                      <strong>
                        Een kleine hoeveelheid verse urine.
                      </strong>{" "}
                      Neem deze mee in een schoon en goed afgesloten potje.
                    </li>

                    <li>
                      <strong>
                        Bril of contactlenzen
                      </strong>{" "}
                      indien van toepassing. Bij contactlenzen bij voorkeur
                      ook de sterkte.
                    </li>

                    <li>
                      <strong>
                        Relevante medische informatie,
                      </strong>{" "}
                      bijvoorbeeld een recente brief van een behandelend
                      specialist.
                    </li>
                  </ul>

                  <p>
                    Heeft de sportbond, organisator of andere instantie een
                    eigen medisch formulier? Neem dit dan ook mee naar de
                    afspraak.
                  </p>
                </div>
              </details>

              {/* KNAF INKLAPBAAR */}

              <details
                id="voorbereiding-knaf"
                className="preparationDetails"
              >
                <summary>
                  <div className="preparationSummaryLeft">
                    <div className="cardIcon">K</div>

                    <div>
                      <h3>KNAF-keuring</h3>

                      <p>
                        Bekijk voorbereiding en download het KNAF-formulier
                      </p>
                    </div>
                  </div>

                  <span className="preparationPlus">+</span>
                </summary>

                <div className="preparationContent">
                  <p>
                    Voor een KNAF-keuring gebruikt u het officiële
                    KNAF-keuringsformulier. Download het formulier vooraf en
                    vul het gedeelte dat voor de aanvrager/deelnemer bestemd
                    is alvast thuis in.
                  </p>

                  <div className="buttons">
                    <a
                      href="https://anyday-alaska-01.ams3.cdn.digitaloceanspaces.com/knaf/media/KNAF/2026/Keuringsformulier-2026.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button"
                    >
                      Download KNAF-keuringsformulier 2026
                    </a>
                  </div>

                  <h3>Neem naar de afspraak mee:</h3>

                  <ul>
                    <li>
                      <strong>
                        Het KNAF-keuringsformulier.
                      </strong>{" "}
                      Vul uw eigen gedeelte vooraf zo volledig mogelijk in.
                    </li>

                    <li>
                      <strong>
                        Een geldig identiteitsbewijs.
                      </strong>
                    </li>

                    <li>
                      <strong>
                        Een actueel medicatieoverzicht.
                      </strong>
                    </li>

                    <li>
                      <strong>
                        Een kleine hoeveelheid verse urine.
                      </strong>{" "}
                      Neem deze mee in een schoon en goed afgesloten potje.
                    </li>

                    <li>
                      <strong>
                        Bril of contactlenzen
                      </strong>{" "}
                      indien van toepassing. Bij contactlenzen bij voorkeur
                      ook de sterkte.
                    </li>

                    <li>
                      <strong>
                        Relevante medische informatie
                      </strong>{" "}
                      wanneer dit voor de keuring van belang kan zijn.
                    </li>
                  </ul>

                  <div className="notice">
                    <strong>Let op:</strong>{" "}
                    afhankelijk van het type KNAF-licentie kunnen aanvullende
                    onderzoeken of documenten nodig zijn. Controleer daarom
                    vooraf de eisen die voor uw licentie gelden.
                  </div>
                </div>
              </details>

              {/* VERZEKERING INKLAPBAAR */}

              <details
                id="voorbereiding-verzekering"
                className="preparationDetails"
              >
                <summary>
                  <div className="preparationSummaryLeft">
                    <div className="cardIcon">V</div>

                    <div>
                      <h3>Verzekeringskeuring</h3>

                      <p>
                        Bekijk wat u moet meenemen
                      </p>
                    </div>
                  </div>

                  <span className="preparationPlus">+</span>
                </summary>

                <div className="preparationContent">
                  <p>
                    Bij een verzekeringskeuring bepaalt de verzekeraar welke
                    informatie en onderzoeken nodig zijn.
                  </p>

                  <ul>
                    <li>
                      <strong>
                        Een geldig identiteitsbewijs.
                      </strong>
                    </li>

                    <li>
                      <strong>
                        Alle formulieren en documenten van uw verzekeraar.
                      </strong>
                    </li>

                    <li>
                      <strong>
                        Een actueel medicatieoverzicht
                      </strong>{" "}
                      indien relevant voor de gevraagde keuring.
                    </li>

                    <li>
                      <strong>
                        Relevante medische informatie
                      </strong>{" "}
                      wanneer de verzekeraar hierom vraagt.
                    </li>
                  </ul>

                  <p>
                    Controleer vooraf goed welke formulieren uw verzekeraar
                    heeft meegestuurd en neem deze mee naar de afspraak.
                  </p>
                </div>
              </details>
            </div>
          </section>

          {/* CBR */}

          <section className="section dark">
            <div className="container">
              <p className="eyebrow light">
                CBR-KEURING
              </p>

              <h2 className="sectionTitle">
                Het CBR beslist over uw rijgeschiktheid
              </h2>

              <p
                className="intro"
                style={{ color: "#c7d9d1" }}
              >
                KeurFit verricht de medische beoordeling en rapporteert de
                relevante bevindingen. Het CBR neemt daarna de uiteindelijke
                beslissing over uw rijgeschiktheid.
              </p>
            </div>
          </section>

          {/* SPOEDKEURINGEN */}

          <section
            id="spoedkeuring"
            className="section soft"
          >
            <div className="container">
              <p className="eyebrow">
                SPOEDKEURINGEN
              </p>

              <h2 className="sectionTitle">
                Spoedkeuring in Nijmegen: soms nog dezelfde dag
              </h2>

              <p className="intro">
                Spoedkeuringen op locatie zijn momenteel nog niet beschikbaar.
                Zodra de fysieke praktijk opent, vindt u hier de mogelijkheden.
              </p>

              <div
                className="card"
                style={{ maxWidth: "780px" }}
              >
                <h3>
                  Spoedkeuringen: nog niet boekbaar
                </h3>

                <ul>
                  <li>
                    Standaard rijbewijskeuring 75+: vanaf €80
                    (geen combikeuring)
                  </li>

                  <li>
                    Medische rijbewijskeuring tot 75 jaar: vanaf €80
                  </li>

                  <li>
                    Basis sportkeuring of KNAF-keuring: vanaf €85
                  </li>
                </ul>

                <p>
                  Stuur via WhatsApp het type keuring, de gewenste datum en,
                  bij een CBR-keuring, het aantal ZorgDomein-codes.
                  Voor drie of meer codes is uitsluitend de reguliere
                  combikeuring beschikbaar. Wij laten weten of een afspraak
                  mogelijk is en bevestigen vooraf het tarief.
                </p>

                {false && SPOED_LINK ? (
                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href={SPOED_LINK}
                      className="button"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Vraag een spoedkeuring aan via WhatsApp
                    </a>
                  </div>
                ) : (
                  <p>
                    <strong>
                      Let op: spoedafspraken zijn nog niet beschikbaar.
                    </strong>
                  </p>
                )}

                <p
                  style={{
                    marginTop: "16px",
                    fontSize: "0.9rem",
                  }}
                >
                  Een afspraak is pas definitief na onze bevestiging.
                  Een spoedkeuring versnelt niet automatisch de
                  besluitvorming door het CBR.
                </p>
              </div>
            </div>
          </section>

          {/* TARIEVEN */}

          <section
            id="tarieven"
            className="section"
          >
            <div className="container">
              <p className="eyebrow">
                TARIEVEN
              </p>

              <h2 className="sectionTitle">
                Kosten rijbewijskeuring en medische keuring in Nijmegen
              </h2>

              <p className="intro">
                Alle vermelde tarieven zijn consumentenprijzen inclusief btw,
                voor zover btw van toepassing is.
              </p>

              <div className="cards">
                <article className="card priceCard">
                  <p className="smallTitle">
                    RIJBEWIJSKEURING
                  </p>

                  <h3>75+ rijbewijskeuring</h3>

                  <p className="price">€55</p>

                  <p>
                    15 minuten · 1–2 ZorgDomein-codes
                  </p>

                  <a href="#voorbereiding-75">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>

                <article className="card priceCard">
                  <p className="smallTitle">
                    COMBI-RIJBEWIJSKEURING 75+
                  </p>

                  <h3>
                    3 of meer ZorgDomein-codes
                  </h3>

                  <p className="price">€75</p>

                  <p>20 minuten</p>

                  <a href="#voorbereiding-75">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>

                <article className="card priceCard featuredPrice">
                  <p className="smallTitle">
                    RIJBEWIJSKEURING
                  </p>

                  <h3>
                    Medische keuring tot 75 jaar
                  </h3>

                  <p className="price">€55</p>

                  <p>15 minuten</p>

                  <a href="#voorbereiding-tot75">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>

                <article className="card priceCard">
                  <p className="smallTitle">
                    SPORT
                  </p>

                  <h3>Basis sportkeuring</h3>

                  <p className="price">€60</p>

                  <p>15 minuten</p>

                  <a href="#voorbereiding-sport">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>

                <article className="card priceCard">
                  <p className="smallTitle">
                    AUTOSPORT
                  </p>

                  <h3>KNAF-keuring</h3>

                  <p className="price">€60</p>

                  <p>15 minuten</p>

                  <a href="#voorbereiding-knaf">
                    Bekijk voorbereiding →
                  </a>

                  <div
                    className="buttons"
                    style={{ marginTop: "20px" }}
                  >
                    <a
                      href="#fysiek-binnenkort"
                      className="button secondary"
                    >
                      Fysieke afspraken binnenkort
                    </a>
                  </div>
                </article>
              </div>

              <div
                className="buttons"
                style={{ marginTop: "30px" }}
              >
                <a
                  href="#fysiek-binnenkort"
                  className="button secondary"
                >
                  Fysieke afspraken binnenkort
                </a>
              </div>
            </div>
          </section>

          {/* FAQ FYSIEKE KEURINGEN */}

          <section
            id="faq"
            className="section soft"
          >
            <div className="container">
              <p className="eyebrow">
                VEELGESTELDE VRAGEN
              </p>

              <h2 className="sectionTitle">
                Veelgestelde vragen
              </h2>

              <div className="faq">
                <details>
                  <summary>
                    Wat moet ik meenemen naar een 75+ rijbewijskeuring?
                  </summary>

                  <p>
                    Neem een geldig identiteitsbewijs, al uw ZorgDomein-codes,
                    een actueel medicatieoverzicht van de apotheek, een
                    kleine hoeveelheid verse urine van maximaal 2 uur oud,
                    uw bril of gegevens over de sterkte van uw contactlenzen
                    en relevante medische informatie mee. Neem het
                    medicatieoverzicht ook mee wanneer u geen medicijnen
                    gebruikt.
                  </p>
                </details>

                <details>
                  <summary>
                    Wat als ik 3 of meer ZorgDomein-codes heb?
                  </summary>

                  <p>
                    Boek dan de combi-rijbewijskeuring 75+ van €75
                    (20 minuten) in plaats van de standaard 75+-keuring
                    van €55 (15 minuten). Neem alle ontvangen
                    ZorgDomein-codes mee.
                  </p>
                </details>

                <details>
                  <summary>
                    Waar krijg ik mijn ZorgDomein-code?
                  </summary>

                  <p>
                    U start met het invullen van de Gezondheidsverklaring
                    bij het CBR. Wanneer een medische keuring nodig is,
                    ontvangt u van het CBR de benodigde verwijzing en
                    ZorgDomein-code(s).
                  </p>
                </details>

                <details>
                  <summary>
                    Wat moet ik meenemen als ik jonger ben dan 75 jaar?
                  </summary>

                  <p>
                    Neem een geldig identiteitsbewijs, de volledige
                    CBR-verwijsbrief met alle ZorgDomein-codes en eventuele
                    papieren formulieren mee. Gebruikt u medicijnen?
                    Neem dan ook een actueel medicatieoverzicht mee.
                    Daarnaast neemt u uw bril of contactlenzen, de sterkte
                    van uw lenzen en relevante medische informatie mee.
                  </p>
                </details>

                <details>
                  <summary>
                    Moet ik urine meenemen?
                  </summary>

                  <p>
                    Voor de 75+ rijbewijskeuring vragen we u een kleine
                    hoeveelheid verse urine mee te nemen die maximaal
                    2 uur vóór de afspraak is opgevangen. Ook voor de
                    basis sportkeuring en KNAF-keuring vragen we u
                    verse urine mee te nemen.
                  </p>
                </details>

                <details>
                  <summary>
                    Moet ik voor de sportkeuring vooraf een formulier invullen?
                  </summary>

                  <p>
                    Ja. Download de KeurFit Gezondheidsverklaring voor
                    de basis sportkeuring, vul deze vooraf volledig in
                    en neem het formulier mee naar uw afspraak.
                  </p>
                </details>

                <details>
                  <summary>
                    Welk formulier heb ik nodig voor een KNAF-keuring?
                  </summary>

                  <p>
                    Gebruik het officiële KNAF-keuringsformulier voor 2026.
                    Download het formulier vooraf en vul het gedeelte
                    voor de aanvrager/deelnemer thuis alvast zo volledig
                    mogelijk in. Neem het formulier vervolgens mee naar
                    de keuring.
                  </p>
                </details>

                <details>
                  <summary>
                    Hoe lang duurt een rijbewijskeuring?
                  </summary>

                  <p>
                    Een standaard rijbewijskeuring duurt ongeveer
                    15 minuten. Voor de combi-rijbewijskeuring 75+
                    met drie of meer ZorgDomein-codes reserveren
                    we 20 minuten.
                  </p>
                </details>

                <details>
                  <summary>
                    Wie beslist uiteindelijk of ik rijgeschikt ben?
                  </summary>

                  <p>
                    Het CBR neemt de uiteindelijke beslissing over uw
                    rijgeschiktheid. KeurFit voert de medische beoordeling
                    uit en rapporteert de relevante bevindingen.
                  </p>
                </details>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ONLINE VOORBEREIDING */}

      <section
        id="online-voorbereiding"
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            ZO WERKT HET
          </p>

          <h2 className="sectionTitle">
            Een online CBR-keuring aanvragen
          </h2>

          <p className="intro">
            Bij KeurFit kunt u vanuit heel Nederland een online
            CBR-rijbewijskeuring aanvragen. Wij beoordelen vooraf
            of uw medische situatie en CBR-verwijzing geschikt zijn
            voor een videoconsult.
          </p>

          <div className="steps">
            <div className="step">
              <span>1</span>

              <div>
                <h3>
                  Ontvang uw CBR-verwijzing
                </h3>

                <p>
                  Vul de Gezondheidsverklaring in via het CBR en
                  wacht op uw verwijzing en eventuele ZorgDomein-code.
                </p>

                <a
                  href="https://www.cbr.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Naar de officiële website van het CBR →
                </a>
              </div>
            </div>

            <div className="step">
              <span>2</span>

              <div>
                <h3>
                  Laat uw formulier beoordelen
                </h3>

                <p>
                  Niet ieder artsenformulier kan online. Wij controleren
                  of een algemeen keurend arts bevoegd is en of
                  lichamelijk onderzoek achterwege kan blijven.
                  Dien hiervoor uw aanvraag in via het intakeformulier.
                </p>
              </div>
            </div>

            <div className="step">
              <span>3</span>

              <div>
                <h3>
                  Betaling en bevestiging
                </h3>

                <p>
                  Wanneer uw aanvraag geschikt is voor een online
                  beoordeling, ontvangt u een betaallink voor het
                  consult van €49. Na betaling en bevestiging ontvangt
                  u de gegevens voor uw videoconsult.
                </p>
              </div>
            </div>

            <div className="step">
              <span>4</span>

              <div>
                <h3>
                  Videoconsult met de arts
                </h3>

                <p>
                  Het consult vindt plaats via een videoverbinding.
                  Houd uw geldige identiteitsbewijs, CBR-verwijzing,
                  ZorgDomein-codes en actueel medicatieoverzicht gereed.
                  De arts bespreekt de relevante medische informatie
                  en beoordeelt of aanvullende gegevens of onderzoek
                  nodig zijn.
                </p>
              </div>
            </div>

            <div className="step">
              <span>5</span>

              <div>
                <h3>
                  Rapportage aan het CBR
                </h3>

                <p>
                  De arts verwerkt de bevindingen via de daarvoor
                  beschikbare route. Wanneer de medische beoordeling
                  volledig kan worden afgerond, wordt het artsenverslag
                  aan het CBR verstrekt. Het CBR neemt de uiteindelijke
                  beslissing over uw rijgeschiktheid.
                </p>
              </div>
            </div>
          </div>

          <div
            className="buttons"
            style={{ marginTop: "24px" }}
          >
            <a
              href="#afspraak"
              className="button"
            >
              Vraag uw online CBR-keuring aan
            </a>
          </div>
        </div>
      </section>

      {/* ONLINE FAQ */}

      <section
        id="online-faq"
        className="section soft"
      >
        <div className="container">
          <p className="eyebrow">
            VEELGESTELDE VRAGEN
          </p>

          <h2 className="sectionTitle">
            Veelgestelde vragen over online CBR-keuringen
          </h2>

          <p className="intro">
            Hieronder vindt u antwoorden op veelgestelde vragen
            over online rijbewijskeuringen, ZorgDomein,
            medische beoordelingen op afstand en de kosten
            van een online CBR-consult.
          </p>

          <div className="faq">
            <details>
              <summary>
                Kan ik een CBR-keuring online laten uitvoeren?
              </summary>

              <p>
                Sommige medische CBR-beoordelingen kunnen via een
                videoconsult plaatsvinden. Dit hangt af van uw
                CBR-verwijzing, het type artsenformulier en de vraag
                of lichamelijk onderzoek noodzakelijk is.
                KeurFit beoordeelt vooraf of uw aanvraag geschikt
                is voor een online consult.
              </p>
            </details>

            <details>
              <summary>
                Kan iedere CBR-keuring via videoconsult?
              </summary>

              <p>
                Nee. Dat hangt af van de verwijzing, het type
                artsenformulier en de vraag of lichamelijk onderzoek
                noodzakelijk is. Wij beoordelen dit vooraf.
                Wanneer een fysieke keuring of specialistische
                beoordeling vereist is, kan KeurFit deze momenteel
                niet volledig online uitvoeren.
              </p>
            </details>

            <details>
              <summary>
                Wat kost een online CBR-rijbewijskeuring?
              </summary>

              <p>
                Het tarief voor een online CBR-consult bij KeurFit
                bedraagt €49. U ontvangt een betaallink nadat uw
                aanvraag is beoordeeld en geschikt is bevonden
                voor een videoconsult.
                Eventuele kosten van de Gezondheidsverklaring,
                aanvullend onderzoek of andere externe beoordelingen
                zijn niet bij dit tarief inbegrepen.
              </p>
            </details>

            <details>
              <summary>
                Kan ik een online CBR-keuring aanvragen vanuit heel Nederland?
              </summary>

              <p>
                Ja. KeurFit biedt online medische CBR-beoordelingen
                aan voor geschikte aanvragen in heel Nederland.
                U hoeft daarvoor niet naar een fysieke spreekkamer
                te reizen. U heeft een apparaat met camera,
                microfoon en een internetverbinding nodig.
              </p>
            </details>

            <details>
              <summary>
                Wat heb ik nodig voor een online keuring?
              </summary>

              <p>
                Uw CBR-verwijzing, alle relevante ZorgDomein-codes,
                een geldig identiteitsbewijs, een actueel
                medicatieoverzicht en een apparaat met camera
                en microfoon. Afhankelijk van uw medische situatie
                kan aanvullende medische informatie nodig zijn.
              </p>
            </details>

            <details>
              <summary>
                Wat is een ZorgDomein-code van het CBR?
              </summary>

              <p>
                Een ZorgDomein-code geeft de keurend arts toegang
                tot het betreffende digitale CBR-formulier.
                U ontvangt deze code van het CBR wanneer naar
                aanleiding van uw Gezondheidsverklaring een
                medische beoordeling nodig is en de digitale
                route beschikbaar is.
              </p>
            </details>

            <details>
              <summary>
                Kan een CBR-keuring bij diabetes online?
              </summary>

              <p>
                Een online medische beoordeling bij diabetes mellitus
                kan in bepaalde situaties mogelijk zijn.
                Dit is afhankelijk van het CBR-formulier,
                de medische situatie, eventuele complicaties en
                de noodzaak van lichamelijk onderzoek.
                KeurFit beoordeelt iedere aanvraag afzonderlijk.
              </p>
            </details>

            <details>
              <summary>
                Kan een CBR-keuring bij psychische klachten online?
              </summary>

              <p>
                Bij bepaalde psychische aandoeningen kan een
                medische beoordeling via videoconsult worden
                overwogen, wanneer het CBR een algemeen keurend
                arts toestaat en de medische situatie dit toelaat.
                Wanneer het CBR specifiek een psychiater of andere
                specialist vraagt, moet de beoordeling door
                die specialist plaatsvinden.
              </p>
            </details>

            <details>
              <summary>
                Kan een CBR-keuring bij medicijngebruik online?
              </summary>

              <p>
                Afhankelijk van het gebruikte geneesmiddel,
                de onderliggende aandoening en de CBR-verwijzing
                kan een online medische beoordeling mogelijk zijn.
                Houd een actueel medicatieoverzicht gereed.
                De arts beoordeelt vooraf of een videoconsult
                geschikt is.
              </p>
            </details>

            <details>
              <summary>
                Kan een rijbewijskeuring vanaf 75 jaar online?
              </summary>

              <p>
                Een standaard 75+-rijbewijskeuring vereist
                doorgaans lichamelijk onderzoek en kan bij
                KeurFit momenteel niet volledig online
                worden uitgevoerd.
                KeurFit biedt op dit moment uitsluitend
                online medische beoordelingen aan voor
                geschikte CBR-artsenformulieren.
              </p>
            </details>

            <details>
              <summary>
                Heb ik een verwijzing van het CBR nodig?
              </summary>

              <p>
                Voor een online CBR-beoordeling bij KeurFit
                heeft u de betreffende CBR-verwijzing nodig.
                Vul eerst uw Gezondheidsverklaring in bij
                het CBR. Wanneer een medische beoordeling
                nodig is, ontvangt u informatie over het
                benodigde artsenformulier en het type arts
                dat de beoordeling mag uitvoeren.
              </p>
            </details>

            <details>
              <summary>
                Hoe ontvang ik de link voor mijn online keuring?
              </summary>

              <p>
                Nadat uw aanvraag is goedgekeurd en de betaling
                is verwerkt, ontvangt u een bevestiging per
                e-mail met de gegevens voor uw videoconsult.
                U kunt de videolink op het afgesproken tijdstip
                openen.
              </p>
            </details>

            <details>
              <summary>
                Wat gebeurt er als mijn CBR-keuring niet online kan?
              </summary>

              <p>
                Wanneer uit de voorafgaande beoordeling blijkt
                dat uw aanvraag niet geschikt is voor een
                videoconsult, kan de online keuring niet worden
                ingepland. U heeft dan mogelijk een fysieke
                medische keuring of een beoordeling door een
                medisch specialist nodig.
              </p>
            </details>

            <details>
              <summary>
                Wie voert de online CBR-keuring uit?
              </summary>

              <p>
                De medische beoordeling bij KeurFit wordt
                uitgevoerd door een BIG-geregistreerd arts.
                De arts beoordeelt de relevante medische
                informatie en rapporteert de bevindingen
                voor zover de beoordeling volledig en
                verantwoord kan worden uitgevoerd.
              </p>
            </details>

            <details>
              <summary>
                Is KeurFit onderdeel van het CBR?
              </summary>

              <p>
                Nee. KeurFit is een onafhankelijke aanbieder
                van medische beoordelingen en onderdeel
                van AestheFit. Het CBR is verantwoordelijk
                voor de uiteindelijke beslissing over
                uw rijgeschiktheid.
              </p>
            </details>

            <details>
              <summary>
                Wie beslist of ik mijn rijbewijs mag houden?
              </summary>

              <p>
                Het CBR neemt de uiteindelijke beslissing over
                uw rijgeschiktheid. De keurend arts verstrekt
                een medische beoordeling. Een consult bij
                KeurFit geeft daarom geen garantie op een
                positief besluit van het CBR.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* AFSPRAAK MAKEN */}

      <section
        id="afspraak"
        className="section appointment"
      >
        <div className="container">
          <p className="eyebrow">
            AFSPRAAK MAKEN
          </p>

          <h2 className="sectionTitle">
            Plan uw afspraak bij KeurFit
          </h2>

          <p className="intro">
            Vraag hieronder uw online CBR-keuring aan.
            Wij beoordelen eerst of uw verwijzing geschikt
            is voor een videoconsult. Het tarief bedraagt €49
            wanneer uw aanvraag wordt goedgekeurd.
          </p>

          <HomepageIntake />
        </div>
      </section>

      {/* BESTAANDE LOKALE SEO-INFORMATIE VOOR LATER */}

      {PHYSICAL_SERVICES_ENABLED && (
        <>
          <section className="section">
            <div className="container">
              <p className="eyebrow">
                INFORMATIE OVER MEDISCHE KEURINGEN
              </p>

              <h2 className="sectionTitle">
                Veelgestelde vragen over een rijbewijskeuring in Nijmegen
              </h2>

              <div className="faq">
                <details>
                  <summary>
                    Wat kost een rijbewijskeuring 75+ in Nijmegen?
                  </summary>

                  <p>
                    Bij KeurFit kost een standaard rijbewijskeuring
                    75+ €55 en duurt deze ongeveer 15 minuten.
                    Heeft u drie of meer ZorgDomein-codes,
                    dan boekt u de combikeuring van €75
                    en 20 minuten.
                  </p>
                </details>

                <details>
                  <summary>
                    Kan ik snel een CBR-keuring in Nijmegen plannen?
                  </summary>

                  <p>
                    Online CBR-keuringen worden voorbereid.
                    Fysieke afspraken en spoedkeuringen in Nijmegen
                    zijn nog niet boekbaar.
                  </p>
                </details>

                <details>
                  <summary>
                    Kan ik een CBR-keuring laten uitvoeren zonder verwijzing?
                  </summary>

                  <p>
                    Voor een CBR-keuring is de informatie in uw
                    CBR-verwijzing leidend. Controleer eerst welke
                    keuring en welk type arts het CBR vraagt.
                    Het CBR beslist uiteindelijk over uw
                    rijgeschiktheid.
                  </p>
                </details>
              </div>
            </div>
          </section>
        </>
      )}

      {/* FOOTER */}

      <footer>
        <div className="container footer">
          {/* KEURFIT */}

          <div>
            <a
              href="/"
              className="footerWordmark"
              aria-label="KeurFit — naar de homepage"
            >
              <span className="footerWordmarkKeur">
                Keur
              </span>

              <span className="footerWordmarkFit">
                Fit
              </span>
            </a>

            <p>
              Online CBR-rijbewijskeuringen via videoconsult
              door een BIG-geregistreerd arts, voor geschikte
              aanvragen in heel Nederland.
            </p>
          </div>

          {/* BEDRIJFSGEGEVENS */}

          <div>
            <strong>KeurFit</strong>

            <p>Onderdeel van AestheFit</p>

            <p>KVK: 99164752</p>

            <p>BTW-id: NL005374477B91</p>

            {PHYSICAL_SERVICES_ENABLED && (
              <p>Nijmegen</p>
            )}
          </div>

          {/* NAVIGATIE */}

          <div>
            <strong>Navigatie</strong>

            <a href="#online-keuring">
              Online CBR-keuring
            </a>

            <a href="#online-voorbereiding">
              Voorbereiding
            </a>

            <a href="#online-faq">
              Veelgestelde vragen
            </a>

            <a href="#afspraak">
              Afspraak maken
            </a>

            {PHYSICAL_SERVICES_ENABLED && (
              <>
                <a href="#rijbewijskeuringen">
                  Rijbewijskeuringen
                </a>

                <a href="#overige-keuringen">
                  Overige keuringen
                </a>

                <a href="#tarieven">
                  Tarieven
                </a>

                <a href="#spoedkeuring">
                  Spoedkeuringen
                </a>
              </>
            )}
          </div>

          {/* INFORMATIE */}

          <div>
            <strong>Informatie</strong>

            <a href="/privacy">
              Privacyverklaring
            </a>

            <a href="/algemene-voorwaarden">
              Algemene voorwaarden
            </a>

            <a href="/klachtenregeling">
              Klachtenregeling
            </a>

            <a href="/cookies">
              Cookiebeleid
            </a>
          </div>
        </div>

        <div className="copyright">
          © 2026 KeurFit · onderdeel van AestheFit
        </div>
      </footer>
    </main>
  );
}
