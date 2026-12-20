import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_BOOKING_ENABLED,
  PHYSICAL_PRACTICE,
} from "../../lib/physical-services";

const pageUrl =
  "https://keurfit.nl/sportkeuring-nijmegen";

export function generateMetadata() {
  if (!PHYSICAL_SERVICES_ENABLED) {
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
    title: "Sportkeuring Nijmegen | Medische sportkeuring",
    description:
      "Medische sportkeuring in Nijmegen door een BIG-geregistreerd arts. Voor recreatieve sporters, wedstrijdsporters en geschikte medische sportverklaringen.",
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: "Sportkeuring Nijmegen | KeurFit",
      description:
        "Persoonlijke medische sportkeuringen in Nijmegen. Aandacht voor uw gezondheid, sportactiviteiten en medische voorgeschiedenis.",
      url: pageUrl,
      siteName: "KeurFit",
      locale: "nl_NL",
      type: "website",
      images: ["/keurfit-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Sportkeuring Nijmegen | KeurFit",
      description:
        "Informatie over medische sportkeuringen in Nijmegen.",
      images: ["/keurfit-logo.png"],
    },
  };
}

const targetGroups = [
  {
    icon: "01",
    title: "Recreatieve sporters",
    description:
      "Voor sporters die hun gezondheid willen laten beoordelen in relatie tot hun sportactiviteiten.",
  },
  {
    icon: "02",
    title: "Wedstrijdsporters",
    description:
      "Voor deelnemers aan wedstrijden waarbij een medische beoordeling of sportverklaring wordt gevraagd.",
  },
  {
    icon: "03",
    title: "Hardlopers en marathonlopers",
    description:
      "Voor deelnemers aan hardloopevenementen waarvoor een medische beoordeling noodzakelijk is.",
  },
  {
    icon: "04",
    title: "Wielrenners",
    description:
      "Voor recreatieve en competitieve wielrenners die een medische sportkeuring nodig hebben.",
  },
  {
    icon: "05",
    title: "Fitness en krachtsport",
    description:
      "Voor sporters die hun gezondheid in relatie tot fysieke belasting willen laten beoordelen.",
  },
  {
    icon: "06",
    title: "Buitenlandse sportevenementen",
    description:
      "Voor deelnemers aan internationale sportevenementen waarbij een medische verklaring wordt verlangd.",
  },
];

const assessment = [
  {
    title: "Medische voorgeschiedenis",
    description:
      "De arts bespreekt relevante aandoeningen, eerdere operaties, blessures en medische behandelingen.",
  },
  {
    title: "Sportactiviteiten",
    description:
      "Uw sportdiscipline, trainingsfrequentie, trainingsintensiteit en sportdoelen worden besproken.",
  },
  {
    title: "Hart- en vaatgezondheid",
    description:
      "Er wordt aandacht besteed aan relevante klachten, cardiovasculaire risicofactoren en familiaire voorgeschiedenis.",
  },
  {
    title: "Lichamelijk functioneren",
    description:
      "Indien relevant worden uw lichamelijke mogelijkheden, bewegingsapparaat en eventuele beperkingen beoordeeld.",
  },
  {
    title: "Medische metingen",
    description:
      "Afhankelijk van de gevraagde keuring kunnen relevante metingen worden uitgevoerd, zoals bloeddruk en hartfrequentie.",
  },
  {
    title: "Aanvullend onderzoek",
    description:
      "Wanneer aanvullend onderzoek noodzakelijk is, wordt vooraf bekeken of dit binnen de mogelijkheden van KeurFit valt of elders moet plaatsvinden.",
  },
];

const preparation = [
  {
    title: "Geldig identiteitsbewijs",
    description:
      "Neem een geldig identiteitsbewijs mee naar uw sportkeuring.",
  },
  {
    title: "Medisch sportformulier",
    description:
      "Neem het originele formulier mee wanneer uw sportorganisatie een specifieke medische verklaring verlangt.",
  },
  {
    title: "Medicatieoverzicht",
    description:
      "Neem een actueel overzicht van uw geneesmiddelen en doseringen mee.",
  },
  {
    title: "Sportinformatie",
    description:
      "Zorg dat duidelijk is welke sport u beoefent en voor welk evenement of welke organisatie de keuring nodig is.",
  },
  {
    title: "Medische documenten",
    description:
      "Neem relevante medische informatie mee wanneer dit vooraf is gevraagd.",
  },
  {
    title: "Geschikte kleding",
    description:
      "Draag comfortabele kleding die geschikt is voor eventueel lichamelijk onderzoek.",
  },
];

const steps = [
  {
    title: "Bepaal het doel van uw sportkeuring",
    description:
      "Controleer of u een algemene medische beoordeling of een specifieke verklaring voor een sportorganisatie nodig heeft.",
  },
  {
    title: "Laat uw aanvraag beoordelen",
    description:
      "Vooraf wordt bekeken welke onderzoeken vereist zijn en of KeurFit de betreffende keuring mag en kan uitvoeren.",
  },
  {
    title: "Ontvang informatie over de keuring",
    description:
      "U ontvangt informatie over de voorbereiding, benodigde documenten en toepasselijke kosten.",
  },
  {
    title: "Afspraak in Nijmegen",
    description:
      "Wanneer de fysieke dienstverlening beschikbaar is, kunt u een afspraak aanvragen.",
  },
  {
    title: "Medische sportkeuring",
    description:
      "De arts bespreekt uw gezondheid en sportactiviteiten en verricht de vereiste onderzoeken voor zover deze beschikbaar zijn.",
  },
  {
    title: "Bespreking en rapportage",
    description:
      "De relevante bevindingen worden besproken. Indien mogelijk wordt het gevraagde medische formulier ingevuld.",
  },
];

const faqs = [
  {
    question: "Wat is een medische sportkeuring?",
    answer:
      "Een medische sportkeuring is een beoordeling door een arts waarbij relevante gezondheidsaspecten in relatie tot sport en lichamelijke inspanning worden onderzocht.",
  },
  {
    question: "Wanneer heb ik een sportkeuring nodig?",
    answer:
      "Een sportkeuring kan nodig zijn wanneer een sportvereniging, wedstrijdorganisatie of buitenlands sportevenement een medische beoordeling verlangt.",
  },
  {
    question: "Kan ik als recreatieve sporter een sportkeuring aanvragen?",
    answer:
      "Een medische beoordeling kan ook relevant zijn voor recreatieve sporters. Vooraf wordt bekeken welke beoordeling passend is en of deze bij KeurFit kan worden uitgevoerd.",
  },
  {
    question: "Wat kost een sportkeuring in Nijmegen?",
    answer:
      "De definitieve tarieven worden gepubliceerd zodra de fysieke dienstverlening beschikbaar is. De kosten zijn afhankelijk van de gevraagde beoordeling en eventuele aanvullende onderzoeken.",
  },
  {
    question: "Hoe lang duurt een sportkeuring?",
    answer:
      "De duur hangt af van uw medische situatie, het doel van de keuring en de onderzoeken die noodzakelijk zijn.",
  },
  {
    question: "Wordt er tijdens een sportkeuring een ECG gemaakt?",
    answer:
      "Een ECG kan bij bepaalde medische beoordelingen relevant of vereist zijn. Welke aanvullende onderzoeken bij KeurFit beschikbaar zijn, wordt bekendgemaakt voordat de fysieke dienstverlening wordt geopend.",
  },
  {
    question: "Wordt er een inspanningstest uitgevoerd?",
    answer:
      "Niet iedere sportkeuring vereist een inspanningstest. Wanneer een inspanningstest noodzakelijk is, wordt bekeken waar deze op passende wijze kan worden uitgevoerd.",
  },
  {
    question: "Kan ik een sportverklaring voor een marathon krijgen?",
    answer:
      "Dat hangt af van de eisen van de wedstrijdorganisatie. Neem het betreffende formulier mee, zodat vooraf kan worden beoordeeld of KeurFit de verklaring mag en kan afgeven.",
  },
  {
    question: "Kan KeurFit een medische verklaring voor een buitenlands sportevenement invullen?",
    answer:
      "Dit is afhankelijk van de eisen van de buitenlandse organisatie, het formulier en eventuele vereisten ten aanzien van de keuringsarts en aanvullende onderzoeken.",
  },
  {
    question: "Moet ik nuchter zijn voor mijn sportkeuring?",
    answer:
      "Dit hangt af van de onderzoeken die noodzakelijk zijn. Volg de specifieke voorbereidingsinstructies die u vooraf ontvangt.",
  },
  {
    question: "Mag ik mijn medicijnen blijven gebruiken?",
    answer:
      "Stop of verander uw medicatie niet op eigen initiatief. Bespreek vragen over uw behandeling met uw behandelend arts.",
  },
  {
    question: "Wordt een sportkeuring vergoed door mijn zorgverzekering?",
    answer:
      "Sommige aanvullende zorgverzekeringen bieden onder bepaalde voorwaarden een vergoeding voor sportmedische onderzoeken. Controleer vooraf of de betreffende keuring en zorgverlener onder uw polisvoorwaarden vallen.",
  },
  {
    question: "Is een sportkeuring hetzelfde als een onderzoek door een sportarts?",
    answer:
      "Nee. KeurFit richt zich op medische beoordelingen door een BIG-geregistreerd arts. Wanneer een sportmedisch specialist vereist is, moet u naar een daarvoor geschikte sportarts.",
  },
  {
    question: "Garandeert een sportkeuring dat ik veilig kan sporten?",
    answer:
      "Nee. Een medische sportkeuring is een beoordeling op een bepaald moment en kan niet alle gezondheidsrisico's uitsluiten.",
  },
  {
    question: "Waar vindt de sportkeuring in Nijmegen plaats?",
    answer:
      "Het definitieve praktijkadres, de openingstijden en informatie over bereikbaarheid worden gepubliceerd zodra de fysieke praktijk beschikbaar is.",
  },
];

function InformationCards({ items }) {
  return (
    <div className="cards">
      {items.map((item, index) => (
        <article className="card" key={item.title}>
          <div className="cardIcon">
            {item.icon ||
              String(index + 1).padStart(2, "0")}
          </div>

          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}

export default function SportkeuringNijmegenPage() {
  if (!PHYSICAL_SERVICES_ENABLED) {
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
    PHYSICAL_BOOKING_ENABLED && hasAddress;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${pageUrl}#webpage`,
    name: "Sportkeuring Nijmegen",
    description:
      "Informatie over medische sportkeuringen in Nijmegen.",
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
          item:
            "https://keurfit.nl/medische-keuring-nijmegen",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Sportkeuring Nijmegen",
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
          __html: JSON.stringify(
            structuredData
          ).replace(/</g, "\\u003c"),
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

            <a href="#onderzoek">
              Onderzoek
            </a>

            <a href="#tarieven">
              Tarieven
            </a>

            <a href="#veelgestelde-vragen">
              Veelgestelde vragen
            </a>

            <a
              href="#afspraak"
              className="navButton"
            >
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
                Sportkeuring
              </p>

              <span className="eyebrow">
                MEDISCHE SPORTKEURINGEN
              </span>

              <h1>
                Sportkeuring in Nijmegen.
                <span>
                  {" "}
                  Bewust en verantwoord sporten.
                </span>
              </h1>

              <p className="lead">
                Heeft u een medische sportkeuring
                nodig voor een wedstrijd,
                sportevenement of uw persoonlijke
                sportactiviteiten?
              </p>

              <p
                style={{
                  color: "#52665c",
                  lineHeight: 1.8,
                  maxWidth: 580,
                }}
              >
                Bij KeurFit staan uw gezondheid,
                persoonlijke situatie en het
                doel van uw sportkeuring centraal.
                Een BIG-geregistreerd arts
                beoordeelt de relevante medische
                aspecten van uw aanvraag.
              </p>

              <div className="buttons">
                <a
                  href="#afspraak"
                  className="button"
                >
                  {bookingAvailable
                    ? "Vraag uw sportkeuring aan"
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
                <span>
                  ✓ BIG-geregistreerd arts
                </span>

                <span>
                  ✓ Persoonlijke beoordeling
                </span>

                <span>
                  ✓ Duidelijke werkwijze
                </span>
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
                KEURFIT SPORTKEURINGEN
              </p>

              <h2
                style={{
                  fontSize: "clamp(28px, 4vw, 42px)",
                  lineHeight: 1.2,
                  color: "#ffffff",
                  margin: "20px 0",
                }}
              >
                Uw gezondheid.
                Uw sportieve ambities.
              </h2>

              {[
                "Persoonlijk contact met een arts",
                "Beoordeling van uw medische voorgeschiedenis",
                "Aandacht voor uw sportactiviteiten",
                "Lichamelijk onderzoek indien vereist",
                "Beoordeling van geschikte sportformulieren",
                "Duidelijke informatie over het vervolg",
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
                  <span
                    style={{
                      color: "#c5d8c9",
                    }}
                  >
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

        <section
          className="section"
          id="voor-wie"
        >
          <div className="container">
            <span className="eyebrow">
              VOOR RECREATIEVE EN COMPETITIEVE SPORTERS
            </span>

            <h2 className="sectionTitle">
              Voor wie is een sportkeuring bedoeld?
            </h2>

            <p className="intro">
              Een medische sportkeuring kan
              verschillende doelen hebben.
              Afhankelijk van uw sportdiscipline
              en de eisen van de sportorganisatie
              wordt bepaald welke beoordeling
              noodzakelijk is.
            </p>

            <InformationCards items={targetGroups} />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              <strong>Belangrijk:</strong>{" "}
              De genoemde sportdisciplines zijn
              voorbeelden. Vooraf wordt gecontroleerd
              of de gevraagde sportkeuring binnen
              de bevoegdheden en mogelijkheden
              van KeurFit valt.
            </div>
          </div>
        </section>

        <section
          className="section soft"
          id="onderzoek"
        >
          <div className="container">
            <span className="eyebrow">
              DE MEDISCHE BEOORDELING
            </span>

            <h2 className="sectionTitle">
              Wat wordt onderzocht tijdens
              een sportkeuring?
            </h2>

            <p className="intro">
              De inhoud van een sportkeuring
              is afhankelijk van uw gezondheid,
              sportactiviteiten en de eisen
              van de betreffende organisatie.
            </p>

            <InformationCards items={assessment} />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              Niet alle genoemde onderzoeken
              zijn onderdeel van iedere
              sportkeuring. De beschikbare
              onderzoeksmogelijkheden en
              eventuele aanvullende onderzoeken
              worden vooraf vastgesteld.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                SPORTEN EN GEZONDHEID
              </span>

              <h2 className="sectionTitle">
                Aandacht voor uw gezondheid
                tijdens lichamelijke inspanning
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Regelmatige lichaamsbeweging
                draagt bij aan uw lichamelijke
                en mentale gezondheid.
                De belasting verschilt echter
                per sportdiscipline en
                trainingsniveau.
              </p>

              <p>
                Tijdens een medische
                sportkeuring wordt aandacht
                besteed aan relevante
                gezondheidsaspecten,
                uw medische voorgeschiedenis
                en eventuele klachten
                tijdens lichamelijke inspanning.
              </p>

              <p>
                Een sportkeuring kan niet
                alle gezondheidsrisico&apos;s
                uitsluiten en biedt geen
                garantie dat er tijdens
                het sporten geen medische
                problemen kunnen ontstaan.
              </p>

              <p>
                Bij medische bevindingen
                die nader onderzoek vereisen,
                kan aanvullende beoordeling
                door uw huisarts of een
                medisch specialist noodzakelijk zijn.
              </p>
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container">
            <span className="eyebrow">
              MEDISCHE SPORTVERKLARING
            </span>

            <h2 className="sectionTitle">
              Een medische verklaring
              voor uw sportevenement
            </h2>

            <p className="intro">
              Sommige sportorganisaties
              verlangen een medische verklaring
              voordat u aan een evenement
              mag deelnemen.
            </p>

            <div className="cards">
              <article className="card">
                <div className="cardIcon">01</div>

                <h3>Marathons en hardloopevenementen</h3>

                <p>
                  Bij bepaalde evenementen
                  kan een medische verklaring
                  of gezondheidsbeoordeling
                  onderdeel zijn van de
                  deelnamevoorwaarden.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">02</div>

                <h3>Internationale sportwedstrijden</h3>

                <p>
                  Buitenlandse sportorganisaties
                  kunnen specifieke eisen stellen
                  aan de medische verklaring,
                  geldigheidsduur en keuringsarts.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">03</div>

                <h3>Sportverenigingen</h3>

                <p>
                  Sommige verenigingen
                  en sportbonden verlangen
                  een medische beoordeling
                  voordat deelname aan
                  trainingen of wedstrijden
                  mogelijk is.
                </p>
              </article>
            </div>

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              Neem altijd het officiële
              medische formulier en de
              eisen van uw sportorganisatie
              mee. Niet iedere sportverklaring
              kan door een algemeen arts
              worden afgegeven.
            </div>
          </div>
        </section>

        <section
          className="section"
          id="werkwijze"
        >
          <div className="container">
            <span className="eyebrow">
              STAP VOOR STAP
            </span>

            <h2 className="sectionTitle">
              Hoe verloopt een sportkeuring?
            </h2>

            <p className="intro">
              Van uw eerste aanvraag tot
              de medische beoordeling en
              eventuele sportverklaring.
            </p>

            <div className="steps">
              {steps.map((step, index) => (
                <div
                  className="step"
                  key={step.title}
                >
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

        <section
          className="section soft"
          id="voorbereiding"
        >
          <div className="container">
            <span className="eyebrow">
              GOED VOORBEREID
            </span>

            <h2 className="sectionTitle">
              Wat neemt u mee naar uw sportkeuring?
            </h2>

            <p className="intro">
              Zorg ervoor dat de benodigde
              documenten en informatie
              beschikbaar zijn tijdens
              uw medische beoordeling.
            </p>

            <InformationCards items={preparation} />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              <strong>Medicatie:</strong>{" "}
              Stop of verander uw geneesmiddelen
              niet op eigen initiatief.
              Volg de specifieke instructies
              die u voorafgaand aan uw
              afspraak ontvangt.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow">
              MEDISCHE VEILIGHEID
            </span>

            <h2 className="sectionTitle">
              Wanneer is aanvullende
              medische beoordeling nodig?
            </h2>

            <p className="intro">
              Sommige klachten of medische
              aandoeningen kunnen aanleiding
              zijn voor nader onderzoek
              voordat intensieve lichamelijke
              inspanning verantwoord is.
            </p>

            <div className="cards">
              <article className="card">
                <h3>Pijn op de borst</h3>

                <p>
                  Pijn of druk op de borst
                  tijdens lichamelijke
                  inspanning kan aanleiding
                  zijn voor aanvullende
                  medische beoordeling.
                </p>
              </article>

              <article className="card">
                <h3>Onverklaarde kortademigheid</h3>

                <p>
                  Kortademigheid die niet
                  past bij uw inspanningsniveau
                  kan nader onderzoek vereisen.
                </p>
              </article>

              <article className="card">
                <h3>Flauwvallen of duizeligheid</h3>

                <p>
                  Flauwvallen of ernstige
                  duizeligheid tijdens
                  inspanning moet medisch
                  worden beoordeeld.
                </p>
              </article>

              <article className="card">
                <h3>Hartkloppingen</h3>

                <p>
                  Terugkerende of onverklaarde
                  hartkloppingen kunnen
                  aanleiding zijn voor
                  aanvullende diagnostiek.
                </p>
              </article>

              <article className="card">
                <h3>Familiaire voorgeschiedenis</h3>

                <p>
                  Bepaalde erfelijke
                  hartaandoeningen of
                  plotselinge hartdood
                  binnen de familie kunnen
                  relevant zijn voor de
                  medische beoordeling.
                </p>
              </article>

              <article className="card">
                <h3>Bestaande aandoeningen</h3>

                <p>
                  Bij chronische aandoeningen
                  of relevante medische
                  behandelingen kan
                  specialistische beoordeling
                  noodzakelijk zijn.
                </p>
              </article>
            </div>

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              Een sportkeuring vervangt geen
              reguliere medische diagnostiek.
              Stop bij onverklaarde klachten
              tijdens inspanning en neem
              contact op met uw huisarts.
              Bel bij acute ernstige pijn
              op de borst, ernstige benauwdheid
              of bewusteloosheid 112.
            </div>
          </div>
        </section>

        <section
          className="section soft"
          id="tarieven"
        >
          <div className="container">
            <span className="eyebrow">
              KOSTEN EN TARIEVEN
            </span>

            <h2 className="sectionTitle">
              Wat kost een sportkeuring in Nijmegen?
            </h2>

            <div className="priceBox">
              <h3>Medische sportkeuring</h3>

              <p>
                De definitieve tarieven
                worden bekendgemaakt zodra
                de fysieke dienstverlening
                beschikbaar is.
              </p>

              <p>
                De kosten zijn afhankelijk
                van het type medische
                beoordeling, de vereiste
                onderzoeken en eventuele
                aanvullende rapportage.
              </p>

              <h3>Vergoeding zorgverzekering</h3>

              <p>
                Of een sportkeuring wordt
                vergoed, hangt af van uw
                polisvoorwaarden en de eisen
                die uw zorgverzekeraar aan
                de zorgverlener stelt.
              </p>

              <p>
                Controleer daarom vooraf
                bij uw zorgverzekeraar
                of u voor een vergoeding
                in aanmerking komt.
              </p>

              <a
                href="#afspraak"
                className="button"
              >
                Bekijk beschikbaarheid →
              </a>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="praktijk"
        >
          <div className="container">
            <span className="eyebrow">
              NIJMEGEN EN OMGEVING
            </span>

            <h2 className="sectionTitle">
              Een sportkeuring dichtbij huis
            </h2>

            <p className="intro">
              De toekomstige fysieke praktijk
              van KeurFit richt zich op
              Nijmegen en omliggende plaatsen,
              waaronder Lent, Wijchen,
              Beuningen, Malden, Berg en Dal,
              Groesbeek, Elst en Oosterhout.
            </p>

            <div className="cards">
              <article className="card">
                <h3>Praktijkadres</h3>

                {hasAddress ? (
                  <>
                    <p>{practice.name}</p>

                    <p>
                      {practice.street}{" "}
                      {practice.houseNumber}
                    </p>

                    <p>
                      {practice.postalCode}{" "}
                      {practice.city}
                    </p>
                  </>
                ) : (
                  <p>
                    Het definitieve praktijkadres
                    wordt bekendgemaakt zodra
                    de locatie beschikbaar is.
                  </p>
                )}
              </article>

              <article className="card">
                <h3>Parkeren en bereikbaarheid</h3>

                <p>
                  Informatie over parkeren,
                  openbaar vervoer en
                  bereikbaarheid volgt zodra
                  de praktijklocatie definitief is.
                </p>
              </article>

              <article className="card">
                <h3>Openingstijden</h3>

                <p>
                  De openingstijden worden
                  bekendgemaakt zodra de
                  fysieke dienstverlening
                  beschikbaar is.
                </p>
              </article>

              <article className="card">
                <h3>Toegankelijkheid</h3>

                <p>
                  Informatie over de
                  toegankelijkheid van de
                  praktijk wordt toegevoegd
                  zodra de locatie bekend is.
                </p>
              </article>

              <article className="card">
                <h3>Contact</h3>

                <p>
                  Voor algemene vragen over
                  medische sportkeuringen:
                </p>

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
                  Medische sportkeuringen
                  vinden uitsluitend plaats
                  op een vooraf bevestigde
                  afspraak.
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
              Veelgestelde vragen over sportkeuringen
            </h2>

            <div className="faq">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    {faq.question}
                  </summary>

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
              Medische keuringen bij KeurFit
            </h2>

            <div className="cards">
              <article className="card">
                <h3>Medische keuring Nijmegen</h3>

                <p>
                  Informatie over verschillende
                  medische beoordelingen
                  door een BIG-geregistreerd arts.
                </p>

                <Link href="/medische-keuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>Rijbewijskeuring Nijmegen</h3>

                <p>
                  Medische rijbewijskeuringen
                  en geschikte CBR-beoordelingen.
                </p>

                <Link href="/rijbewijskeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>BIG-register</h3>

                <p>
                  Officiële informatie over
                  de registratie van
                  zorgverleners in Nederland.
                </p>

                <a
                  href="https://www.bigregister.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bezoek het BIG-register →
                </a>
              </article>
            </div>
          </div>
        </section>

        <section
          className="appointment"
          id="afspraak"
        >
          <div className="container appointmentInner">
            <div>
              <h2>
                Uw sportkeuring in Nijmegen
              </h2>

              <p>
                {bookingAvailable
                  ? "Neem contact op om te bespreken welke medische sportkeuring u nodig heeft."
                  : "Fysieke sportkeuringen zijn momenteel nog niet beschikbaar. De openingsdatum, onderzoeksmogelijkheden en tarieven worden later bekendgemaakt."}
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
              <Link
                href="/"
                className="button"
              >
                Terug naar KeurFit →
              </Link>
            )}
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer">
          <div>
            <Link
              href="/"
              className="footerWordmark"
            >
              <span className="footerWordmarkKeur">
                Keur
              </span>

              <span className="footerWordmarkFit">
                Fit
              </span>
            </Link>

            <p>Onderdeel van AestheFit.</p>

            <p>
              Medische keuringen met
              persoonlijke aandacht en
              een zorgvuldige beoordeling.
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

            <a href="#onderzoek">
              Medisch onderzoek
            </a>

            <a href="#werkwijze">
              Werkwijze
            </a>

            <a href="#voorbereiding">
              Voorbereiding
            </a>

            <a href="#tarieven">
              Tarieven
            </a>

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

      <a
        href="#afspraak"
        className="mobileAppointment"
      >
        {bookingAvailable
          ? "Afspraak aanvragen"
          : "Bekijk beschikbaarheid"}
      </a>
    </>
  );
}
