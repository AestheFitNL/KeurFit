import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_BOOKING_ENABLED,
  PHYSICAL_PRACTICE,
} from "../../lib/physical-services";

const pageUrl =
  "https://keurfit.nl/75-plus-rijbewijskeuring-nijmegen";

export function generateMetadata() {
  if (!PHYSICAL_SERVICES_ENABLED) {
    return {
      title: "Pagina niet beschikbaar",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: "75+ rijbewijskeuring Nijmegen | Rijbewijs verlengen",
    description:
      "Bent u 75 jaar of ouder en wilt u uw rijbewijs verlengen? Lees alles over de medische rijbewijskeuring in Nijmegen bij KeurFit.",
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: "75+ rijbewijskeuring Nijmegen | KeurFit",
      description:
        "Een persoonlijke en zorgvuldige medische rijbewijskeuring voor 75-plussers in Nijmegen.",
      url: pageUrl,
      siteName: "KeurFit",
      locale: "nl_NL",
      type: "website",
      images: ["/keurfit-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "75+ rijbewijskeuring Nijmegen | KeurFit",
      description:
        "Informatie over uw medische rijbewijskeuring vanaf 75 jaar.",
      images: ["/keurfit-logo.png"],
    },
  };
}

const assessment = [
  {
    title: "Algemene gezondheid",
    description:
      "De arts bespreekt uw huidige gezondheid, medische voorgeschiedenis en eventuele chronische aandoeningen.",
  },
  {
    title: "Gezichtsvermogen",
    description:
      "Uw gezichtsvermogen wordt beoordeeld voor zover dit volgens het CBR-formulier noodzakelijk is. Neem uw bril of contactlenzen mee.",
  },
  {
    title: "Bloeddruk",
    description:
      "Wanneer dit onderdeel is van de gevraagde medische beoordeling, wordt uw bloeddruk gemeten.",
  },
  {
    title: "Medicijngebruik",
    description:
      "De arts bespreekt welke geneesmiddelen u gebruikt en of deze mogelijk invloed hebben op uw rijgeschiktheid.",
  },
  {
    title: "Beweeglijkheid en functioneren",
    description:
      "Indien relevant worden uw lichamelijke mogelijkheden en eventuele beperkingen beoordeeld.",
  },
  {
    title: "Geheugen en concentratie",
    description:
      "Wanneer daar aanleiding toe bestaat, wordt aandacht besteed aan uw cognitieve functioneren en eventuele klachten.",
  },
];

const preparation = [
  {
    title: "Geldig identiteitsbewijs",
    description:
      "Neem een geldig en door het CBR geaccepteerd identiteitsbewijs mee naar uw afspraak.",
  },
  {
    title: "Brief van het CBR",
    description:
      "Neem de volledige brief mee waarin staat welke medische beoordeling u nodig heeft.",
  },
  {
    title: "ZorgDomein-codes",
    description:
      "Neem alle ZorgDomein-codes mee die u van het CBR heeft ontvangen.",
  },
  {
    title: "Bril of contactlenzen",
    description:
      "Gebruikt u een bril of contactlenzen tijdens het autorijden? Neem deze dan mee.",
  },
  {
    title: "Medicatieoverzicht",
    description:
      "Neem een actueel overzicht van uw geneesmiddelen en doseringen mee. U kunt dit zo nodig bij uw apotheek opvragen.",
  },
  {
    title: "Medische documenten",
    description:
      "Neem aanvullende medische informatie mee wanneer dit door het CBR of de keuringsarts wordt gevraagd.",
  },
];

const steps = [
  {
    title: "Begin op tijd",
    description:
      "Start ruim voordat uw rijbewijs verloopt met de verlengingsprocedure. Aanvullende medische beoordelingen kunnen extra tijd kosten.",
  },
  {
    title: "Gezondheidsverklaring invullen",
    description:
      "Vul uw Gezondheidsverklaring in via Mijn CBR of gebruik de beschikbare papieren procedure.",
  },
  {
    title: "Verwijzing van het CBR ontvangen",
    description:
      "Het CBR informeert u over de medische keuring en eventuele aanvullende onderzoeken die nodig zijn.",
  },
  {
    title: "Afspraak bij KeurFit",
    description:
      "Wanneer de fysieke dienstverlening beschikbaar is, kunt u een afspraak aanvragen voor een geschikte medische keuring in Nijmegen.",
  },
  {
    title: "Medische rijbewijskeuring",
    description:
      "De arts bespreekt uw gezondheid en voert de vereiste medische onderzoeken uit.",
  },
  {
    title: "Medische rapportage",
    description:
      "De bevindingen worden volgens de geldende procedure aan het CBR aangeleverd.",
  },
  {
    title: "Beslissing van het CBR",
    description:
      "Het CBR beoordeelt uw rijgeschiktheid en bepaalt of aanvullende informatie of onderzoek noodzakelijk is.",
  },
  {
    title: "Rijbewijs verlengen",
    description:
      "Wanneer aan de voorwaarden is voldaan, kunt u uw rijbewijs via de daarvoor geldende procedure verlengen.",
  },
];

const faqs = [
  {
    question:
      "Is een medische rijbewijskeuring vanaf 75 jaar verplicht?",
    answer:
      "Wanneer u 75 jaar of ouder bent op het moment dat uw rijbewijs verloopt, is voor de verlenging in beginsel een medische beoordeling vereist. Het CBR informeert u over de procedure.",
  },
  {
    question:
      "Wanneer moet ik beginnen met het verlengen van mijn rijbewijs?",
    answer:
      "Begin bij voorkeur enkele maanden voordat uw rijbewijs verloopt. De procedure kan langer duren wanneer aanvullende medische informatie of specialistisch onderzoek nodig is.",
  },
  {
    question:
      "Wat kost een 75+ rijbewijskeuring in Nijmegen?",
    answer:
      "De definitieve tarieven van KeurFit worden gepubliceerd zodra de fysieke dienstverlening beschikbaar is. De Gezondheidsverklaring en eventuele aanvullende onderzoeken kunnen afzonderlijke kosten met zich meebrengen.",
  },
  {
    question:
      "Hoe lang duurt een 75+ rijbewijskeuring?",
    answer:
      "De duur hangt af van uw gezondheid, de ontvangen CBR-formulieren en de onderzoeken die noodzakelijk zijn.",
  },
  {
    question:
      "Wordt mijn gezichtsvermogen gecontroleerd?",
    answer:
      "Een beoordeling van het gezichtsvermogen kan onderdeel zijn van de medische keuring. Neem daarom uw bril of contactlenzen mee wanneer u deze gebruikt.",
  },
  {
    question:
      "Wordt mijn bloeddruk gemeten?",
    answer:
      "Wanneer de medische beoordeling dit vereist, wordt uw bloeddruk gemeten.",
  },
  {
    question:
      "Moet ik urine meenemen naar mijn rijbewijskeuring?",
    answer:
      "Of urineonderzoek nodig is, hangt af van het betreffende CBR-formulier en uw medische situatie. Volg de instructies die u voorafgaand aan uw afspraak ontvangt.",
  },
  {
    question:
      "Mag ik mijn medicijnen gewoon innemen?",
    answer:
      "Verander of stop uw medicatie niet op eigen initiatief voor de keuring. Neem een actueel medicatieoverzicht mee en bespreek eventuele vragen met uw behandelend arts.",
  },
  {
    question:
      "Kan ik met diabetes of een andere chronische aandoening worden gekeurd?",
    answer:
      "Dat is afhankelijk van uw medische situatie en de verwijzing van het CBR. Soms is aanvullende informatie of een specialistische beoordeling noodzakelijk.",
  },
  {
    question:
      "Kan een familielid mij begeleiden?",
    answer:
      "U kunt vooraf bespreken of een familielid of begeleider met u mee kan komen. De arts houdt daarbij rekening met uw privacy en zelfstandige medische beoordeling.",
  },
  {
    question:
      "Kan een 75+ rijbewijskeuring online plaatsvinden?",
    answer:
      "Een reguliere 75+ rijbewijskeuring wordt bij KeurFit niet als online videoconsult aangeboden. Voor deze beoordeling kan lichamelijk onderzoek noodzakelijk zijn.",
  },
  {
    question:
      "Krijg ik direct te horen of mijn rijbewijs wordt verlengd?",
    answer:
      "Nee. De keuringsarts rapporteert de medische bevindingen. Het CBR neemt de uiteindelijke beslissing over uw rijgeschiktheid.",
  },
  {
    question:
      "Hoe lang is mijn nieuwe rijbewijs geldig?",
    answer:
      "Vanaf 75 jaar is een nieuw rijbewijs doorgaans maximaal vijf jaar geldig. Afhankelijk van uw medische situatie kan een kortere geldigheidsduur van toepassing zijn.",
  },
  {
    question:
      "Mag ik blijven rijden terwijl mijn aanvraag wordt behandeld?",
    answer:
      "Een lopende aanvraag verlengt de geldigheid van uw rijbewijs niet automatisch. Controleer uw rijbewijs, eventuele medische beperkingen en de informatie van het CBR en de RDW.",
  },
  {
    question:
      "Waar vindt de rijbewijskeuring in Nijmegen plaats?",
    answer:
      "Het definitieve praktijkadres en informatie over bereikbaarheid, parkeren en toegankelijkheid worden bekendgemaakt zodra de praktijk beschikbaar is.",
  },
];

function InformationCards({ items }) {
  return (
    <div className="cards">
      {items.map((item, index) => (
        <article className="card" key={item.title}>
          <div className="cardIcon">
            {String(index + 1).padStart(2, "0")}
          </div>

          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}

export default function Rijbewijskeuring75PlusPage() {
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
    name: "75+ rijbewijskeuring Nijmegen",
    description:
      "Informatie over medische rijbewijskeuringen voor bestuurders vanaf 75 jaar in Nijmegen.",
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
          name: "Rijbewijskeuring Nijmegen",
          item:
            "https://keurfit.nl/rijbewijskeuring-nijmegen",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "75+ rijbewijskeuring",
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

            <Link href="/rijbewijskeuring-nijmegen">
              Rijbewijskeuringen
            </Link>

            <a href="#werkwijze">
              Werkwijze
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
                <Link href="/rijbewijskeuring-nijmegen">
                  Rijbewijskeuring Nijmegen
                </Link>
                {" / "}
                75+ keuring
              </p>

              <span className="eyebrow">
                RIJBEWIJS VERLENGEN VANAF 75 JAAR
              </span>

              <h1>
                75+ rijbewijskeuring Nijmegen.
                <span>
                  {" "}
                  Met aandacht voor u.
                </span>
              </h1>

              <p className="lead">
                Bent u 75 jaar of ouder en wilt
                u uw rijbewijs verlengen?
                KeurFit richt zich op persoonlijke
                en zorgvuldige medische keuringen
                door een BIG-geregistreerd arts.
              </p>

              <p
                style={{
                  color: "#52665c",
                  lineHeight: 1.8,
                  maxWidth: 580,
                }}
              >
                Wij begrijpen hoe belangrijk
                uw rijbewijs is voor uw vrijheid
                en zelfstandigheid. Daarom staan
                duidelijke uitleg, persoonlijke
                aandacht en een zorgvuldige
                medische beoordeling centraal.
              </p>

              <div className="buttons">
                <a
                  href="#afspraak"
                  className="button"
                >
                  {bookingAvailable
                    ? "Vraag uw afspraak aan"
                    : "Bekijk beschikbaarheid"}
                  {" ↗"}
                </a>

                <a
                  href="#werkwijze"
                  className="button secondary"
                >
                  Zo werkt de keuring →
                </a>
              </div>

              <div className="trust">
                <span>✓ BIG-geregistreerd arts</span>
                <span>✓ Persoonlijke aandacht</span>
                <span>✓ Duidelijke uitleg</span>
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
                MEDISCHE RIJBEWIJSKEURING
              </p>

              <div
                style={{
                  fontSize: "clamp(75px, 10vw, 110px)",
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: "-4px",
                  margin: "25px 0 15px",
                  color: "#ffffff",
                }}
              >
                75+
              </div>

              <h2
                style={{
                  fontSize: 25,
                  color: "#ffffff",
                  marginBottom: 25,
                }}
              >
                Uw rijbewijs.
                Uw zelfstandigheid.
              </h2>

              {[
                "Persoonlijke medische beoordeling",
                "Duidelijke voorbereiding",
                "Aandacht voor uw gezondheid",
                "Rapportage volgens uw CBR-verwijzing",
                "Informatie over het verdere verloop",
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
          id="wanneer-keuren"
        >
          <div className="container">
            <span className="eyebrow">
              UW RIJBEWIJS VERLENGEN
            </span>

            <h2 className="sectionTitle">
              Wanneer heeft u een 75+ keuring nodig?
            </h2>

            <p className="intro">
              Wanneer u 75 jaar of ouder bent
              op het moment dat uw rijbewijs
              verloopt, is voor de verlenging
              in beginsel een medische
              beoordeling noodzakelijk.
            </p>

            <div className="cards">
              <article className="card">
                <div className="cardIcon">75</div>

                <h3>Vanaf 75 jaar</h3>

                <p>
                  Bij de verlenging van uw
                  rijbewijs vanaf 75 jaar
                  beoordeelt het CBR uw
                  medische rijgeschiktheid.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">02</div>

                <h3>Gezondheidsverklaring</h3>

                <p>
                  U begint met het invullen
                  van een Gezondheidsverklaring.
                  Het CBR bepaalt vervolgens
                  welke medische informatie
                  nodig is.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">03</div>

                <h3>Medische beoordeling</h3>

                <p>
                  Een arts voert de gevraagde
                  medische beoordeling uit.
                  Indien nodig kan het CBR
                  aanvullend onderzoek verlangen.
                </p>
              </article>
            </div>

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              <strong>Begin op tijd:</strong>{" "}
              start bij voorkeur enkele maanden
              voordat uw rijbewijs verloopt.
              De verwerking van uw aanvraag
              en eventuele aanvullende onderzoeken
              kunnen tijd kosten.
            </div>
          </div>
        </section>

        <section
          className="section soft"
          id="onderzoek"
        >
          <div className="container">
            <span className="eyebrow">
              DE MEDISCHE KEURING
            </span>

            <h2 className="sectionTitle">
              Wat wordt er onderzocht bij een
              75+ rijbewijskeuring?
            </h2>

            <p className="intro">
              Tijdens de medische keuring
              wordt aandacht besteed aan
              gezondheidsaspecten die relevant
              kunnen zijn voor uw rijgeschiktheid.
              De exacte inhoud is afhankelijk
              van uw CBR-formulieren en medische
              situatie.
            </p>

            <InformationCards items={assessment} />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              De keuringsarts verricht de medische
              beoordeling. Het CBR bepaalt
              uiteindelijk of u voldoet aan de
              eisen voor rijgeschiktheid.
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
              Hoe verlengt u uw rijbewijs
              vanaf 75 jaar?
            </h2>

            <p className="intro">
              Van de Gezondheidsverklaring
              tot het aanvragen van uw nieuwe
              rijbewijs. Hieronder vindt u
              een overzicht van de procedure.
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
              Wat neemt u mee naar uw
              rijbewijskeuring?
            </h2>

            <p className="intro">
              Neem de benodigde documenten
              en hulpmiddelen mee, zodat
              de arts uw medische beoordeling
              zorgvuldig kan uitvoeren.
            </p>

            <InformationCards items={preparation} />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              <strong>Medicijnen:</strong>{" "}
              stop niet op eigen initiatief
              met uw geneesmiddelen voorafgaand
              aan de keuring. Neem bij vragen
              contact op met uw behandelend arts.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow">
              UW MEDISCHE SITUATIE
            </span>

            <h2 className="sectionTitle">
              Rijbewijskeuring bij bestaande
              gezondheidsproblemen
            </h2>

            <p className="intro">
              Veel mensen gebruiken medicijnen
              of hebben een chronische aandoening.
              Dit betekent niet automatisch dat
              u niet meer mag autorijden.
              Het CBR beoordeelt uw persoonlijke
              situatie.
            </p>

            <div className="cards">
              <article className="card">
                <h3>Diabetes mellitus</h3>

                <p>
                  Uw behandeling, eventuele
                  hypoglykemieën en complicaties
                  kunnen relevant zijn voor de
                  medische beoordeling.
                </p>

                <Link href="/cbr-keuring-diabetes">
                  Meer informatie →
                </Link>
              </article>

              <article className="card">
                <h3>Medicijngebruik</h3>

                <p>
                  Sommige geneesmiddelen kunnen
                  invloed hebben op uw
                  reactievermogen, alertheid
                  of rijvaardigheid.
                </p>

                <Link href="/cbr-keuring-medicijngebruik">
                  Meer informatie →
                </Link>
              </article>

              <article className="card">
                <h3>Hart- en vaatziekten</h3>

                <p>
                  Afhankelijk van uw aandoening
                  en behandeling kan aanvullende
                  medische informatie nodig zijn.
                </p>

                <Link href="/cbr-keuring-hart-en-vaatziekten">
                  Meer informatie →
                </Link>
              </article>

              <article className="card">
                <h3>Problemen met het gezichtsvermogen</h3>

                <p>
                  Wanneer uw gezichtsvermogen
                  onvoldoende is of wanneer
                  aanvullende beoordeling nodig
                  is, kan het CBR om specialistisch
                  onderzoek vragen.
                </p>
              </article>

              <article className="card">
                <h3>Neurologische aandoeningen</h3>

                <p>
                  Bij bepaalde neurologische
                  aandoeningen kan een
                  specialistische beoordeling
                  noodzakelijk zijn.
                </p>
              </article>

              <article className="card">
                <h3>Geheugenproblemen</h3>

                <p>
                  Wanneer er aanwijzingen zijn
                  voor cognitieve beperkingen,
                  kan het CBR aanvullende
                  informatie of onderzoek verlangen.
                </p>
              </article>
            </div>

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              Niet iedere medische aandoening
              kan volledig tijdens een algemene
              rijbewijskeuring worden beoordeeld.
              Wanneer het CBR een specifieke
              specialist vraagt, moet deze
              beoordeling door een daarvoor
              geschikte arts worden uitgevoerd.
            </div>
          </div>
        </section>

        <section
          className="section soft"
          id="tarieven"
        >
          <div className="container">
            <span className="eyebrow">
              DUIDELIJKE KOSTEN
            </span>

            <h2 className="sectionTitle">
              Wat kost een 75+ rijbewijskeuring
              in Nijmegen?
            </h2>

            <div className="priceBox">
              <h3>
                Medische rijbewijskeuring 75+
              </h3>

              <p>
                De definitieve tarieven worden
                gepubliceerd zodra de fysieke
                praktijk beschikbaar is.
              </p>

              <p>
                Voorafgaand aan uw afspraak
                wordt duidelijk gemaakt welke
                kosten van toepassing zijn op
                de gevraagde medische keuring.
              </p>

              <h3>
                Mogelijke afzonderlijke kosten
              </h3>

              <p>
                De kosten van de
                Gezondheidsverklaring, het
                aanvragen van uw nieuwe rijbewijs
                en eventuele aanvullende medische
                onderzoeken kunnen afzonderlijk
                in rekening worden gebracht.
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
              Een rijbewijskeuring dichtbij huis
            </h2>

            <p className="intro">
              De toekomstige fysieke praktijk
              van KeurFit richt zich op inwoners
              van Nijmegen en omliggende plaatsen,
              waaronder Lent, Malden, Wijchen,
              Beuningen, Berg en Dal, Groesbeek,
              Elst en Oosterhout.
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
                  Informatie over parkeergelegenheid,
                  openbaar vervoer en bereikbaarheid
                  wordt toegevoegd zodra de
                  praktijklocatie definitief is.
                </p>
              </article>

              <article className="card">
                <h3>Toegankelijkheid</h3>

                <p>
                  Heeft u een rollator, rolstoel
                  of andere ondersteuning nodig?
                  Informatie over de toegankelijkheid
                  van de praktijk volgt zodra
                  de locatie bekend is.
                </p>
              </article>

              <article className="card">
                <h3>Een begeleider meenemen</h3>

                <p>
                  Wilt u samen met een familielid
                  of begeleider naar uw afspraak
                  komen? Bespreek dit vooraf
                  met de praktijk.
                </p>
              </article>

              <article className="card">
                <h3>Contact met KeurFit</h3>

                <p>
                  Voor algemene vragen over
                  uw medische keuring:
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
                <h3>Op afspraak</h3>

                <p>
                  Fysieke medische keuringen
                  vinden uitsluitend plaats
                  wanneer de dienstverlening
                  beschikbaar is en uw afspraak
                  is bevestigd.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                PERSOONLIJKE AANDACHT
              </span>

              <h2 className="sectionTitle">
                Uw mobiliteit en zelfstandigheid
                zijn belangrijk
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Een rijbewijs betekent voor
                veel mensen vrijheid. Zelf
                boodschappen kunnen doen,
                familie bezoeken of zelfstandig
                op pad gaan.
              </p>

              <p>
                Bij KeurFit staat een respectvolle
                en zorgvuldige medische
                beoordeling centraal. Er is
                aandacht voor uw gezondheid,
                uw vragen en de procedure
                rondom uw rijbewijsverlenging.
              </p>

              <p>
                De medische beoordeling wordt
                onafhankelijk uitgevoerd.
                Het CBR neemt uiteindelijk
                de beslissing over uw
                rijgeschiktheid.
              </p>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="veelgestelde-vragen"
        >
          <div className="container">
            <span className="eyebrow">
              VEELGESTELDE VRAGEN
            </span>

            <h2 className="sectionTitle">
              Alles over uw 75+ rijbewijskeuring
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

        <section className="section soft">
          <div className="container">
            <span className="eyebrow">
              MEER INFORMATIE
            </span>

            <h2 className="sectionTitle">
              Handige informatie over
              uw rijbewijsverlenging
            </h2>

            <div className="cards">
              <article className="card">
                <h3>CBR</h3>

                <p>
                  Officiële informatie over
                  rijgeschiktheid, medische
                  keuringen en het verlengen
                  van uw rijbewijs vanaf 75 jaar.
                </p>

                <a
                  href="https://www.cbr.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bezoek het CBR →
                </a>
              </article>

              <article className="card">
                <h3>Mijn CBR</h3>

                <p>
                  Vul uw Gezondheidsverklaring
                  in en bekijk de voortgang
                  van uw medische aanvraag.
                </p>

                <a
                  href="https://mijn.cbr.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Naar Mijn CBR →
                </a>
              </article>

              <article className="card">
                <h3>RDW</h3>

                <p>
                  Informatie over rijbewijzen,
                  geldigheidsduur en het
                  aanvragen of verlengen
                  van uw rijbewijs.
                </p>

                <a
                  href="https://www.rdw.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bezoek de RDW →
                </a>
              </article>

              <article className="card">
                <h3>Rijbewijskeuring Nijmegen</h3>

                <p>
                  Bekijk informatie over
                  verschillende medische
                  rijbewijskeuringen in Nijmegen.
                </p>

                <Link href="/rijbewijskeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>Medische CBR-keuring</h3>

                <p>
                  Heeft u een aanvullende
                  medische verwijzing ontvangen
                  van het CBR?
                </p>

                <Link href="/cbr-keuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>ZorgDomein-code</h3>

                <p>
                  Lees waarvoor uw
                  ZorgDomein-codes worden
                  gebruikt tijdens de
                  medische keuring.
                </p>

                <Link href="/zorgdomein-code">
                  Lees meer →
                </Link>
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
                Uw 75+ rijbewijskeuring
                in Nijmegen
              </h2>

              <p>
                {bookingAvailable
                  ? "Neem contact op om de mogelijkheden voor uw medische rijbewijskeuring te bespreken."
                  : "Fysieke afspraken zijn momenteel nog niet beschikbaar. De openingsdatum en tarieven worden bekendgemaakt zodra de praktijk gereed is."}
              </p>
            </div>

            {bookingAvailable ? (
              <a
                href={`mailto:${practice.email}`}
                className="button"
              >
                Afspraak aanvragen →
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
              persoonlijke aandacht en een
              zorgvuldige beoordeling.
            </p>
          </div>

          <div>
            <h3>Dienstverlening</h3>

            <Link href="/">Home</Link>

            <Link href="/rijbewijskeuring-nijmegen">
              Rijbewijskeuring Nijmegen
            </Link>

            <Link href="/cbr-keuring-nijmegen">
              CBR-keuring Nijmegen
            </Link>

            <Link href="/75-plus-rijbewijskeuring-nijmegen">
              75+ rijbewijskeuring
            </Link>

            <Link href="/online-cbr-keuring">
              Online CBR-keuring
            </Link>
          </div>

          <div>
            <h3>Informatie</h3>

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

            <Link href="/zorgdomein-code">
              ZorgDomein-code
            </Link>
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
