import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_BOOKING_ENABLED,
  PHYSICAL_PRACTICE,
} from "../../lib/physical-services";

const pageUrl =
  "https://keurfit.nl/verzekeringskeuring-nijmegen";

// Pas activeren nadat de onderzoeksmogelijkheden
// en voorwaarden van verzekeraars zijn gecontroleerd.
const SERVICE_CONFIRMED = false;

export function generateMetadata() {
  if (!PHYSICAL_SERVICES_ENABLED || !SERVICE_CONFIRMED) {
    return {
      title: "Pagina niet beschikbaar",
      robots: {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
    };
  }

  return {
    title: "Verzekeringskeuring Nijmegen",
    description:
      "Medische verzekeringskeuring in Nijmegen door een BIG-geregistreerd arts. Voor geschikte aanvragen van levensverzekeraars en arbeidsongeschiktheidsverzekeraars.",
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: "Verzekeringskeuring Nijmegen | KeurFit",
      description:
        "Onafhankelijke medische beoordelingen voor geschikte verzekeringsaanvragen in Nijmegen.",
      url: pageUrl,
      siteName: "KeurFit",
      locale: "nl_NL",
      type: "website",
      images: ["/keurfit-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Verzekeringskeuring Nijmegen | KeurFit",
      description:
        "Zorgvuldige medische verzekeringskeuringen in Nijmegen.",
      images: ["/keurfit-logo.png"],
    },
  };
}

const services = [
  {
    icon: "01",
    title: "Levensverzekering",
    description:
      "Een medische beoordeling wanneer de verzekeraar aanvullende informatie nodig heeft voor de aanvraag van een levensverzekering.",
  },
  {
    icon: "02",
    title: "Overlijdensrisicoverzekering",
    description:
      "Een medische keuring wanneer de verzekeraar dit verlangt bij de aanvraag van een overlijdensrisicoverzekering.",
  },
  {
    icon: "03",
    title: "Arbeidsongeschiktheidsverzekering",
    description:
      "Een medische beoordeling voor een geschikte aanvraag van een arbeidsongeschiktheidsverzekering, afhankelijk van de eisen van de verzekeraar.",
  },
  {
    icon: "04",
    title: "Aanvullende medische formulieren",
    description:
      "Beoordeling van medische formulieren die volgens de voorwaarden van de verzekeraar door een algemeen keurend arts mogen worden ingevuld.",
  },
  {
    icon: "05",
    title: "Medische vervolgbeoordeling",
    description:
      "Aanvullende medische beoordeling wanneer de verzekeraar na een eerdere aanvraag meer informatie nodig heeft.",
  },
  {
    icon: "06",
    title: "Overige verzekeringsaanvragen",
    description:
      "Vooraf wordt bekeken of de gevraagde medische beoordeling binnen de bevoegdheden en mogelijkheden van KeurFit valt.",
  },
];

const assessment = [
  {
    title: "Medische voorgeschiedenis",
    description:
      "Bespreking van relevante aandoeningen, eerdere operaties en medische behandelingen, voor zover toegestaan en noodzakelijk.",
  },
  {
    title: "Actuele gezondheid",
    description:
      "Beoordeling van relevante gezondheidsinformatie en eventuele actuele klachten.",
  },
  {
    title: "Medicijngebruik",
    description:
      "Bespreking van relevante geneesmiddelen, doseringen en medische behandelingen.",
  },
  {
    title: "Lichamelijk onderzoek",
    description:
      "Lichamelijk onderzoek wanneer dit onderdeel is van de toegestane medische verzekeringskeuring.",
  },
  {
    title: "Medische metingen",
    description:
      "Relevante metingen, zoals lengte, gewicht en bloeddruk, indien deze vereist zijn.",
  },
  {
    title: "Aanvullende onderzoeken",
    description:
      "Wanneer bijvoorbeeld bloedonderzoek, urineonderzoek of een ECG noodzakelijk is, wordt vooraf bekeken waar dit kan worden uitgevoerd.",
  },
];

const preparation = [
  {
    title: "Geldig identiteitsbewijs",
    description:
      "Neem een geldig identiteitsbewijs mee naar uw medische keuring.",
  },
  {
    title: "Verzekeringsaanvraag",
    description:
      "Neem de aanvraag of uitnodiging voor de medische keuring van uw verzekeraar mee.",
  },
  {
    title: "Medische formulieren",
    description:
      "Neem alle officiële formulieren en onderzoeksinstructies van de verzekeraar mee.",
  },
  {
    title: "Medicatieoverzicht",
    description:
      "Neem een actueel overzicht van uw geneesmiddelen en doseringen mee.",
  },
  {
    title: "Aanvullende documenten",
    description:
      "Neem uitsluitend de relevante medische documenten mee die vooraf zijn gevraagd en mogen worden opgevraagd.",
  },
  {
    title: "Voorbereidingsinstructies",
    description:
      "Volg eventuele specifieke instructies voor medische metingen of aanvullend onderzoek.",
  },
];

const steps = [
  {
    title: "Aanvraag bij uw verzekeraar",
    description:
      "U vraagt een verzekering aan. De verzekeraar bepaalt of een aanvullende medische beoordeling noodzakelijk is.",
  },
  {
    title: "Ontvangst van de keuringsopdracht",
    description:
      "De verzekeraar verstrekt informatie over de medische keuring en de vereiste onderzoeken.",
  },
  {
    title: "Voorafgaande beoordeling",
    description:
      "KeurFit controleert of de verzekeraar een keuring door KeurFit accepteert en of de vereiste onderzoeken beschikbaar zijn.",
  },
  {
    title: "Afspraak in Nijmegen",
    description:
      "Na bevestiging van de mogelijkheden, kosten en voorwaarden kan een afspraak worden gemaakt.",
  },
  {
    title: "Medische verzekeringskeuring",
    description:
      "De arts bespreekt de relevante medische informatie en voert de toegestane en noodzakelijke onderzoeken uit.",
  },
  {
    title: "Medische rapportage",
    description:
      "De medische bevindingen worden volgens de geldende regels en afspraken veilig aangeleverd bij de bevoegde ontvanger.",
  },
];

const faqs = [
  {
    question: "Wat is een medische verzekeringskeuring?",
    answer:
      "Een medische verzekeringskeuring is een onafhankelijke beoordeling waarbij relevante medische informatie wordt verzameld voor een verzekeringsaanvraag.",
  },
  {
    question: "Wanneer heb ik een verzekeringskeuring nodig?",
    answer:
      "Een verzekeraar kan onder bepaalde voorwaarden aanvullende medische informatie of een medische keuring verlangen. Dit hangt onder andere af van het type verzekering en de aanvraag.",
  },
  {
    question: "Kan ik zelf een keuringsarts kiezen?",
    answer:
      "Dit hangt af van de voorwaarden van uw verzekeraar. Sommige verzekeraars werken met aangewezen keuringsartsen of keuringsorganisaties. Controleer vooraf of uw verzekeraar een keuring bij KeurFit accepteert.",
  },
  {
    question: "Wat kost een verzekeringskeuring in Nijmegen?",
    answer:
      "De definitieve tarieven worden gepubliceerd zodra de dienstverlening beschikbaar is. De kosten zijn afhankelijk van de gevraagde onderzoeken en rapportage.",
  },
  {
    question: "Wie betaalt mijn verzekeringskeuring?",
    answer:
      "Dit hangt af van de afspraken met uw verzekeraar. Controleer vooraf wie verantwoordelijk is voor de betaling en eventuele aanvullende onderzoekskosten.",
  },
  {
    question: "Hoe lang duurt een verzekeringskeuring?",
    answer:
      "De duur hangt af van de medische formulieren, de vereiste onderzoeken en uw medische situatie.",
  },
  {
    question: "Is bloedonderzoek onderdeel van de keuring?",
    answer:
      "Niet iedere verzekeringskeuring vereist bloedonderzoek. Wanneer dit noodzakelijk is, wordt vooraf bekeken waar het onderzoek kan worden uitgevoerd.",
  },
  {
    question: "Wordt er een ECG gemaakt?",
    answer:
      "Een ECG kan onderdeel zijn van bepaalde keuringsopdrachten. De beschikbaarheid en eventuele aanvullende kosten worden vooraf besproken.",
  },
  {
    question: "Moet ik nuchter zijn voor de keuring?",
    answer:
      "Dit hangt af van de vereiste onderzoeken. Volg de specifieke instructies die u vooraf ontvangt.",
  },
  {
    question: "Mag ik mijn medicijnen blijven gebruiken?",
    answer:
      "Stop of verander uw medicatie niet op eigen initiatief. Bespreek vragen over uw behandeling met uw behandelend arts.",
  },
  {
    question: "Kan mijn eigen huisarts de verzekeringskeuring uitvoeren?",
    answer:
      "Voor een onafhankelijke medische beoordeling is doorgaans een andere arts dan uw eigen behandelend arts aangewezen. Uw verzekeraar kan aanvullende voorwaarden stellen.",
  },
  {
    question: "Wie ontvangt mijn medische gegevens?",
    answer:
      "Medische gegevens worden uitsluitend volgens de toepasselijke wetgeving en de geldende medische procedure verstrekt aan de bevoegde ontvanger, bijvoorbeeld de medisch adviseur van de verzekeraar.",
  },
  {
    question: "Mag een verzekeraar alle medische informatie opvragen?",
    answer:
      "Nee. Voor medische keuringen gelden wettelijke beperkingen, waaronder regels over noodzakelijkheid, proportionaliteit en bepaalde medische vragen en onderzoeken.",
  },
  {
    question: "Kan ik mijn medische rapportage inzien?",
    answer:
      "Afhankelijk van de toepasselijke regels heeft u rechten met betrekking tot inzage, correctie van feitelijke onjuistheden en eventuele blokkering van de rapportage. U wordt hierover vooraf geïnformeerd.",
  },
  {
    question: "Beslist KeurFit of mijn verzekering wordt geaccepteerd?",
    answer:
      "Nee. KeurFit verricht de medische beoordeling. De verzekeraar beslist over de acceptatie en eventuele voorwaarden van uw verzekering.",
  },
  {
    question: "Waar vindt de verzekeringskeuring plaats?",
    answer:
      "Het definitieve praktijkadres in Nijmegen en informatie over bereikbaarheid worden gepubliceerd zodra de fysieke praktijk beschikbaar is.",
  },
];

function InformationCards({ items }) {
  return (
    <div className="cards">
      {items.map((item, index) => (
        <article className="card" key={item.title}>
          <div className="cardIcon">
            {item.icon || String(index + 1).padStart(2, "0")}
          </div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}

export default function VerzekeringskeuringNijmegenPage() {
  if (!PHYSICAL_SERVICES_ENABLED || !SERVICE_CONFIRMED) {
    notFound();
  }

  const practice = PHYSICAL_PRACTICE;

  const hasAddress = Boolean(
    practice.street &&
    practice.houseNumber &&
    practice.postalCode &&
    practice.city
  );

  const bookingAvailable =
    PHYSICAL_BOOKING_ENABLED &&
    SERVICE_CONFIRMED &&
    hasAddress;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${pageUrl}#webpage`,
    name: "Verzekeringskeuring Nijmegen",
    description:
      "Informatie over onafhankelijke medische verzekeringskeuringen in Nijmegen.",
    url: pageUrl,
    inLanguage: "nl-NL",
    isPartOf: {
      "@id": "https://keurfit.nl/#website",
    },
    publisher: {
      "@id": "https://keurfit.nl/#organisatie",
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://keurfit.nl/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Medische keuring Nijmegen",
          item: "https://keurfit.nl/medische-keuring-nijmegen",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Verzekeringskeuring Nijmegen",
          item: pageUrl,
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <header className="header">
        <div className="container nav">
          <Link
            href="/"
            className="brandLogo"
            aria-label="KeurFit homepage"
          >
            <Image
              src="/keurfit-logo.png"
              alt="KeurFit"
              width={220}
              height={220}
              priority
              className="headerLogo"
            />
          </Link>

          <nav aria-label="Hoofdnavigatie">
            <Link href="/">Home</Link>

            <Link href="/medische-keuring-nijmegen">
              Medische keuringen
            </Link>

            <a href="#onderzoek">Onderzoek</a>
            <a href="#tarieven">Tarieven</a>
            <a href="#veelgestelde-vragen">
              Veelgestelde vragen
            </a>

            <a href="#afspraak" className="navButton">
              {bookingAvailable
                ? "Afspraak aanvragen"
                : "Beschikbaarheid"}
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero heroLuxury">
          <div className="container heroGrid">
            <div className="heroCopy">
              <p
                style={{
                  fontSize: 13,
                  color: "#66736b",
                  marginBottom: 25,
                }}
              >
                <Link href="/">Home</Link>
                {" / "}
                <Link href="/medische-keuring-nijmegen">
                  Medische keuringen
                </Link>
                {" / "}
                Verzekeringskeuring
              </p>

              <span className="eyebrow">
                MEDISCHE VERZEKERINGSKEURINGEN
              </span>

              <h1>
                Verzekeringskeuring in Nijmegen.
                <span> Onafhankelijk en zorgvuldig.</span>
              </h1>

              <p className="lead">
                Heeft uw verzekeraar een medische keuring
                aangevraagd? Bij KeurFit staan persoonlijke
                aandacht, onafhankelijkheid en zorgvuldigheid
                centraal.
              </p>

              <p
                style={{
                  color: "#52665c",
                  lineHeight: 1.8,
                  maxWidth: 580,
                }}
              >
                Voor geschikte medische beoordelingen bij
                levensverzekeringen, overlijdensrisicoverzekeringen
                en arbeidsongeschiktheidsverzekeringen.
                Vooraf wordt gecontroleerd of uw keuring bij
                KeurFit kan worden uitgevoerd.
              </p>

              <div className="buttons">
                <a href="#afspraak" className="button">
                  {bookingAvailable
                    ? "Vraag uw keuring aan"
                    : "Bekijk beschikbaarheid"}
                  {" ↗"}
                </a>

                <a
                  href="#onderzoek"
                  className="button secondary"
                >
                  Wat wordt onderzocht? →
                </a>
              </div>

              <div className="trust">
                <span>✓ BIG-geregistreerd arts</span>
                <span>✓ Onafhankelijke beoordeling</span>
                <span>✓ Vertrouwelijke rapportage</span>
              </div>
            </div>

            <aside
              style={{
                background:
                  "linear-gradient(145deg, #173e32, #102f28)",
                color: "#ffffff",
                borderRadius: 18,
                padding: "clamp(25px, 5vw, 45px)",
                border: "1px solid #476657",
                boxShadow:
                  "0 20px 50px rgba(16,47,40,0.12)",
              }}
            >
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: "#c5d8c9",
                }}
              >
                KEURFIT VERZEKERINGSKEURINGEN
              </p>

              <h2
                style={{
                  fontSize: "clamp(28px, 4vw, 42px)",
                  lineHeight: 1.2,
                  color: "#ffffff",
                  margin: "20px 0",
                }}
              >
                Uw medische keuring.
                Goed geregeld.
              </h2>

              {[
                "Persoonlijk contact met een arts",
                "Voorafgaande beoordeling van uw aanvraag",
                "Onafhankelijk medisch onderzoek",
                "Duidelijke informatie over kosten",
                "Vertrouwelijke gegevensverwerking",
                "Zorgvuldige medische rapportage",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    gap: 12,
                    marginBottom: 16,
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ color: "#c5d8c9" }}>
                    ✓
                  </span>
                  <span>{item}</span>
                </div>
              ))}

              <a
                href="#afspraak"
                className="button"
                style={{
                  background: "#ffffff",
                  color: "#173e32",
                  width: "100%",
                  marginTop: 20,
                  textAlign: "center",
                }}
              >
                Bekijk de mogelijkheden
              </a>
            </aside>
          </div>
        </section>

        <section className="section" id="keuringen">
          <div className="container">
            <span className="eyebrow">
              MEDISCHE KEURINGEN VOOR VERZEKERINGEN
            </span>

            <h2 className="sectionTitle">
              Voor welke verzekering heeft u een keuring nodig?
            </h2>

            <p className="intro">
              Afhankelijk van het type verzekering en de
              voorwaarden van de verzekeraar kan een
              aanvullende medische beoordeling noodzakelijk zijn.
            </p>

            <InformationCards items={services} />

            <div className="notice" style={{ marginTop: 30 }}>
              <strong>Belangrijk:</strong>{" "}
              Niet iedere verzekeraar accepteert een keuring
              door een zelfgekozen arts. Controleer vooraf
              of uw verzekeraar een medische keuring bij
              KeurFit toestaat.
            </div>
          </div>
        </section>

        <section className="section soft" id="onderzoek">
          <div className="container">
            <span className="eyebrow">
              DE MEDISCHE BEOORDELING
            </span>

            <h2 className="sectionTitle">
              Wat wordt onderzocht tijdens een verzekeringskeuring?
            </h2>

            <p className="intro">
              De inhoud van de medische keuring wordt bepaald
              door de keuringsopdracht, de toepasselijke regels
              en de noodzakelijke medische onderzoeken.
            </p>

            <InformationCards items={assessment} />

            <div className="notice" style={{ marginTop: 30 }}>
              Niet alle genoemde onderzoeken zijn onderdeel
              van iedere verzekeringskeuring. De beschikbare
              onderzoeksmogelijkheden worden vooraf vastgesteld.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                LEVENSVERZEKERING
              </span>

              <h2 className="sectionTitle">
                Medische keuring voor een levensverzekering
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Bij het aanvragen van een levensverzekering
                of overlijdensrisicoverzekering kan de
                verzekeraar aanvullende medische informatie
                nodig hebben.
              </p>

              <p>
                Afhankelijk van de aanvraag kan een
                gezondheidsverklaring voldoende zijn of kan
                een medische keuring worden verlangd.
              </p>

              <p>
                De keuringsarts verzamelt uitsluitend de
                relevante medische informatie binnen de
                toepasselijke wettelijke en professionele
                kaders.
              </p>

              <p>
                De uiteindelijke beslissing over acceptatie
                en verzekeringsvoorwaarden wordt genomen
                door de verzekeraar.
              </p>
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                ARBEIDSONGESCHIKTHEIDSVERZEKERING
              </span>

              <h2 className="sectionTitle">
                Medische keuring voor een AOV
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Zelfstandigen en ondernemers kunnen bij
                het aanvragen van een
                arbeidsongeschiktheidsverzekering worden
                gevraagd aanvullende medische informatie
                te verstrekken.
              </p>

              <p>
                De verzekeraar bepaalt welke informatie
                en onderzoeken nodig zijn binnen de
                geldende wettelijke kaders.
              </p>

              <p>
                Vooraf wordt gecontroleerd of de
                keuringsopdracht door KeurFit kan worden
                uitgevoerd en of de verzekeraar de
                rapportage accepteert.
              </p>

              <p>
                Een medische verzekeringskeuring is geen
                beoordeling van een bestaande
                arbeidsongeschiktheidsclaim en vervangt
                geen onderzoek door een verzekeringsarts
                wanneer die specifiek vereist is.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="werkwijze">
          <div className="container">
            <span className="eyebrow">
              STAP VOOR STAP
            </span>

            <h2 className="sectionTitle">
              Hoe verloopt een verzekeringskeuring?
            </h2>

            <p className="intro">
              Van de aanvraag bij uw verzekeraar tot de
              medische beoordeling en rapportage.
            </p>

            <div className="steps">
              {steps.map((step, index) => (
                <div className="step" key={step.title}>
                  <span>{index + 1}</span>

                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section soft" id="voorbereiding">
          <div className="container">
            <span className="eyebrow">
              GOED VOORBEREID
            </span>

            <h2 className="sectionTitle">
              Wat neemt u mee naar uw verzekeringskeuring?
            </h2>

            <p className="intro">
              Zorg ervoor dat de benodigde documenten en
              instructies van uw verzekeraar beschikbaar
              zijn tijdens uw afspraak.
            </p>

            <InformationCards items={preparation} />

            <div className="notice" style={{ marginTop: 30 }}>
              <strong>Privacy:</strong>{" "}
              Verstuur medische documenten en andere
              gevoelige persoonsgegevens niet via
              onbeveiligde e-mail. Gebruik uitsluitend
              de daarvoor aangegeven veilige procedure.
            </div>
          </div>
        </section>

        <section className="section" id="privacy">
          <div className="container">
            <span className="eyebrow">
              PRIVACY EN MEDISCHE ONAFHANKELIJKHEID
            </span>

            <h2 className="sectionTitle">
              Zorgvuldige omgang met uw medische gegevens
            </h2>

            <p className="intro">
              Bij een medische verzekeringskeuring gelden
              specifieke wettelijke en professionele regels
              voor het verzamelen en verstrekken van
              medische informatie.
            </p>

            <div className="cards">
              <article className="card">
                <div className="cardIcon">01</div>
                <h3>Medisch beroepsgeheim</h3>
                <p>
                  De keuringsarts is gebonden aan het
                  medisch beroepsgeheim en de toepasselijke
                  regels voor medische gegevensverwerking.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">02</div>
                <h3>Noodzakelijke informatie</h3>
                <p>
                  Alleen medische informatie die rechtmatig
                  en noodzakelijk is voor het doel van
                  de keuring wordt verzameld.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">03</div>
                <h3>Onafhankelijke beoordeling</h3>
                <p>
                  De medische beoordeling wordt onafhankelijk
                  uitgevoerd, zonder toezeggingen over
                  acceptatie van de verzekering.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">04</div>
                <h3>Veilige rapportage</h3>
                <p>
                  Medische informatie wordt volgens de
                  geldende procedure verstrekt aan de
                  bevoegde ontvanger.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">05</div>
                <h3>Uw rechten</h3>
                <p>
                  U wordt vooraf geïnformeerd over uw
                  toepasselijke rechten met betrekking
                  tot medische gegevens en rapportage.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">06</div>
                <h3>Wettelijke bescherming</h3>
                <p>
                  Medische verzekeringskeuringen vallen
                  onder specifieke wettelijke beperkingen,
                  waaronder de Wet op de medische keuringen.
                </p>
              </article>
            </div>

            <div className="notice" style={{ marginTop: 30 }}>
              De keuringsarts neemt geen beslissing over
              de acceptatie van uw verzekering, de hoogte
              van uw premie of eventuele uitsluitingen.
            </div>
          </div>
        </section>

        <section className="section soft" id="tarieven">
          <div className="container">
            <span className="eyebrow">
              KOSTEN EN TARIEVEN
            </span>

            <h2 className="sectionTitle">
              Wat kost een verzekeringskeuring in Nijmegen?
            </h2>

            <div className="priceBox">
              <h3>Medische verzekeringskeuring</h3>

              <p>
                De definitieve tarieven worden gepubliceerd
                zodra de fysieke dienstverlening
                beschikbaar is.
              </p>

              <p>
                De kosten zijn afhankelijk van de
                keuringsopdracht, de benodigde onderzoeken
                en de medische rapportage.
              </p>

              <h3>Wie betaalt de medische keuring?</h3>

              <p>
                Controleer vooraf bij uw verzekeraar
                of de kosten van de medische keuring
                door de verzekeraar worden gedragen
                of voor uw eigen rekening komen.
              </p>

              <p>
                Eventuele externe onderzoeken kunnen
                afzonderlijke kosten met zich meebrengen.
              </p>

              <a href="#afspraak" className="button">
                Bekijk beschikbaarheid →
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="praktijk">
          <div className="container">
            <span className="eyebrow">
              NIJMEGEN EN OMGEVING
            </span>

            <h2 className="sectionTitle">
              Een verzekeringskeuring dichtbij huis
            </h2>

            <p className="intro">
              De toekomstige fysieke praktijk van KeurFit
              richt zich op Nijmegen en omliggende plaatsen,
              waaronder Lent, Wijchen, Beuningen, Malden,
              Berg en Dal, Groesbeek, Elst en Oosterhout.
            </p>

            <div className="cards">
              <article className="card">
                <h3>Praktijkadres</h3>

                {hasAddress ? (
                  <>
                    <p>{practice.name}</p>
                    <p>
                      {practice.street} {practice.houseNumber}
                    </p>
                    <p>
                      {practice.postalCode} {practice.city}
                    </p>
                  </>
                ) : (
                  <p>
                    Het definitieve praktijkadres wordt
                    bekendgemaakt zodra de locatie
                    beschikbaar is.
                  </p>
                )}
              </article>

              <article className="card">
                <h3>Parkeren en bereikbaarheid</h3>
                <p>
                  Informatie over parkeren en openbaar
                  vervoer volgt zodra de praktijklocatie
                  definitief is.
                </p>
              </article>

              <article className="card">
                <h3>Openingstijden</h3>
                <p>
                  De openingstijden worden bekendgemaakt
                  zodra de fysieke dienstverlening
                  beschikbaar is.
                </p>
              </article>

              <article className="card">
                <h3>Toegankelijkheid</h3>
                <p>
                  Informatie over de toegankelijkheid
                  wordt toegevoegd zodra de
                  praktijklocatie bekend is.
                </p>
              </article>

              <article className="card">
                <h3>Contact</h3>
                <p>Voor algemene vragen:</p>

                <a href={`mailto:${practice.email}`}>
                  {practice.email}
                </a>

                {practice.phone && (
                  <p>
                    <a href={`tel:${practice.phone}`}>
                      {practice.phone}
                    </a>
                  </p>
                )}
              </article>

              <article className="card">
                <h3>Uitsluitend op afspraak</h3>
                <p>
                  Medische verzekeringskeuringen vinden
                  uitsluitend plaats op een vooraf
                  bevestigde afspraak.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          className="section soft"
          id="veelgestelde-vragen"
        >
          <div className="container">
            <span className="eyebrow">
              VEELGESTELDE VRAGEN
            </span>

            <h2 className="sectionTitle">
              Veelgestelde vragen over verzekeringskeuringen
            </h2>

            <div className="faq">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow">
              MEER INFORMATIE
            </span>

            <h2 className="sectionTitle">
              Medische keuringen en officiële informatie
            </h2>

            <div className="cards">
              <article className="card">
                <h3>Medische keuring Nijmegen</h3>
                <p>
                  Informatie over medische beoordelingen
                  door een BIG-geregistreerd arts.
                </p>

                <Link href="/medische-keuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>Sportkeuring Nijmegen</h3>
                <p>
                  Informatie over medische sportkeuringen
                  en geschikte sportverklaringen.
                </p>

                <Link href="/sportkeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>Rijbewijskeuring Nijmegen</h3>
                <p>
                  Medische rijbewijskeuringen en
                  geschikte CBR-beoordelingen.
                </p>

                <Link href="/rijbewijskeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>Wet op de medische keuringen</h3>
                <p>
                  Officiële wetgeving over medische
                  keuringen en wettelijke beperkingen.
                </p>

                <a
                  href="https://wetten.overheid.nl/BWBR0008819/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bekijk de wetgeving →
                </a>
              </article>

              <article className="card">
                <h3>BIG-register</h3>
                <p>
                  Officiële informatie over de
                  registratie van zorgverleners.
                </p>

                <a
                  href="https://www.bigregister.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bezoek het BIG-register →
                </a>
              </article>

              <article className="card">
                <h3>Verbond van Verzekeraars</h3>
                <p>
                  Algemene informatie over verzekeringen
                  en de Nederlandse verzekeringssector.
                </p>

                <a
                  href="https://www.verzekeraars.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Meer informatie →
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="appointment" id="afspraak">
          <div className="container appointmentInner">
            <div>
              <h2>
                Uw verzekeringskeuring in Nijmegen
              </h2>

              <p>
                {bookingAvailable
                  ? "Neem contact op om te bespreken of de medische keuring van uw verzekeraar bij KeurFit kan worden uitgevoerd. Verstuur geen medische gegevens via gewone e-mail."
                  : "Fysieke verzekeringskeuringen zijn momenteel nog niet beschikbaar. De openingsdatum, onderzoeksmogelijkheden en tarieven worden later bekendgemaakt."}
              </p>
            </div>

            {bookingAvailable ? (
              <a
                href={`mailto:${practice.email}`}
                className="button"
              >
                Neem contact op →
              </a>
            ) : (
              <Link href="/" className="button">
                Terug naar KeurFit →
              </Link>
            )}
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer">
          <div>
            <Link href="/" className="footerWordmark">
              <span className="footerWordmarkKeur">
                Keur
              </span>

              <span className="footerWordmarkFit">
                Fit
              </span>
            </Link>

            <p>Onderdeel van AestheFit.</p>

            <p>
              Medische keuringen met persoonlijke aandacht
              en een zorgvuldige beoordeling.
            </p>

            <p>KVK: 99164752</p>
            <p>BTW-id: NL005374477B91</p>
          </div>

          <div>
            <h3>Dienstverlening</h3>

            <Link href="/">Home</Link>

            <Link href="/medische-keuring-nijmegen">
              Medische keuring Nijmegen
            </Link>

            <Link href="/verzekeringskeuring-nijmegen">
              Verzekeringskeuring Nijmegen
            </Link>

            <Link href="/sportkeuring-nijmegen">
              Sportkeuring Nijmegen
            </Link>

            <Link href="/rijbewijskeuring-nijmegen">
              Rijbewijskeuring Nijmegen
            </Link>

            <Link href="/online-cbr-keuring">
              Online CBR-keuring
            </Link>
          </div>

          <div>
            <h3>Informatie</h3>

            <a href="#onderzoek">Medisch onderzoek</a>
            <a href="#werkwijze">Werkwijze</a>
            <a href="#voorbereiding">Voorbereiding</a>
            <a href="#tarieven">Tarieven</a>
            <a href="#privacy">Medische privacy</a>

            <a href="#veelgestelde-vragen">
              Veelgestelde vragen
            </a>
          </div>

          <div>
            <h3>Contact en voorwaarden</h3>

            <a href={`mailto:${practice.email}`}>
              {practice.email}
            </a>

            <Link href="/privacy">
              Privacyverklaring
            </Link>

            <Link href="/algemene-voorwaarden">
              Algemene voorwaarden
            </Link>

            <Link href="/cookies">
              Cookieverklaring
            </Link>
          </div>
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} KeurFit.
          Onderdeel van AestheFit.
          Alle rechten voorbehouden.
        </div>
      </footer>

      <a href="#afspraak" className="mobileAppointment">
        {bookingAvailable
          ? "Afspraak aanvragen"
          : "Bekijk beschikbaarheid"}
      </a>
    </>
  );
}
