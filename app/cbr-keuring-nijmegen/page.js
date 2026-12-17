import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_BOOKING_ENABLED,
  PHYSICAL_PRACTICE,
} from "../../lib/physical-services";

const pageUrl = "https://keurfit.nl/cbr-keuring-nijmegen";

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
    title: "CBR-keuring Nijmegen | Medische keuring door een arts",
    description:
      "Een medische CBR-keuring in Nijmegen nodig? KeurFit biedt persoonlijke medische beoordelingen door een BIG-geregistreerd arts, afhankelijk van uw CBR-verwijzing.",
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: "CBR-keuring Nijmegen | KeurFit",
      description:
        "Medische CBR-keuringen in Nijmegen. Zorgvuldige beoordeling door een BIG-geregistreerd arts.",
      url: pageUrl,
      siteName: "KeurFit",
      locale: "nl_NL",
      type: "website",
      images: ["/keurfit-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "CBR-keuring Nijmegen | KeurFit",
      description:
        "Informatie over medische CBR-keuringen in Nijmegen.",
      images: ["/keurfit-logo.png"],
    },
  };
}

const situations = [
  {
    title: "Medische verwijzing van het CBR",
    description:
      "Wanneer het CBR aanvullende medische informatie nodig heeft, ontvangt u een verwijzing waarin staat welke beoordeling noodzakelijk is.",
  },
  {
    title: "Diabetes mellitus",
    description:
      "Bij diabetes kunnen uw behandeling, eventuele hypoglykemieën en complicaties relevant zijn voor de beoordeling van uw rijgeschiktheid.",
  },
  {
    title: "Medicijngebruik",
    description:
      "Sommige geneesmiddelen kunnen invloed hebben op uw rijvaardigheid. De arts beoordeelt de gevraagde medische informatie.",
  },
  {
    title: "Hart- en vaatziekten",
    description:
      "Bij bepaalde cardiovasculaire aandoeningen kan het CBR aanvullende informatie over uw gezondheid en behandeling verlangen.",
  },
  {
    title: "Neurologische aandoeningen",
    description:
      "Bij neurologische aandoeningen bepaalt het CBR welke medische beoordeling en eventuele specialistische informatie nodig zijn.",
  },
  {
    title: "Overige medische aandoeningen",
    description:
      "Ook andere aandoeningen kunnen aanleiding zijn voor een aanvullende medische beoordeling door een arts.",
  },
];

const assessment = [
  {
    title: "Uw medische voorgeschiedenis",
    description:
      "De arts bespreekt relevante aandoeningen, eerdere behandelingen en uw huidige gezondheid.",
  },
  {
    title: "Actuele klachten",
    description:
      "Eventuele klachten en beperkingen die van belang kunnen zijn voor uw rijgeschiktheid worden besproken.",
  },
  {
    title: "Medicatie en behandeling",
    description:
      "De arts bespreekt uw medicatiegebruik, behandeling en eventuele relevante bijwerkingen.",
  },
  {
    title: "Lichamelijk onderzoek",
    description:
      "Wanneer de CBR-verwijzing dit vereist en het onderzoek binnen de bevoegdheden en mogelijkheden van KeurFit valt, wordt lichamelijk onderzoek uitgevoerd.",
  },
  {
    title: "Aanvullende medische informatie",
    description:
      "Indien noodzakelijk wordt bekeken of aanvullende informatie of een specialistische beoordeling nodig is.",
  },
  {
    title: "Medische rapportage",
    description:
      "De relevante bevindingen worden vastgelegd volgens de eisen van het betreffende CBR-formulier.",
  },
];

const preparation = [
  {
    title: "Geldig identiteitsbewijs",
    description:
      "Neem een geldig en door het CBR geaccepteerd identiteitsbewijs mee.",
  },
  {
    title: "Verwijsbrief van het CBR",
    description:
      "Neem de volledige verwijzing mee, zodat duidelijk is welke medische beoordeling wordt gevraagd.",
  },
  {
    title: "ZorgDomein-codes",
    description:
      "Neem alle ZorgDomein-codes mee die bij uw medische verwijzing horen.",
  },
  {
    title: "Medicatieoverzicht",
    description:
      "Zorg voor een actueel overzicht van uw geneesmiddelen en doseringen.",
  },
  {
    title: "Bril of contactlenzen",
    description:
      "Neem uw bril of contactlenzen mee wanneer u deze gebruikt.",
  },
  {
    title: "Relevante medische documenten",
    description:
      "Neem aanvullende medische informatie mee wanneer het CBR of de keuringsarts hierom heeft gevraagd.",
  },
];

const steps = [
  {
    title: "Gezondheidsverklaring invullen",
    description:
      "U vult indien nodig een Gezondheidsverklaring in via Mijn CBR.",
  },
  {
    title: "Verwijzing ontvangen",
    description:
      "Het CBR bepaalt welke medische informatie of onderzoeken noodzakelijk zijn.",
  },
  {
    title: "Verwijzing laten beoordelen",
    description:
      "Er wordt vooraf bekeken of de gevraagde keuring bij KeurFit kan worden uitgevoerd.",
  },
  {
    title: "Afspraak in Nijmegen",
    description:
      "Wanneer de dienstverlening beschikbaar is en uw verwijzing geschikt is, kan een fysieke afspraak worden ingepland.",
  },
  {
    title: "Medische keuring",
    description:
      "De arts voert de medische beoordeling en de vereiste onderzoeken uit voor zover deze binnen de mogelijkheden van KeurFit vallen.",
  },
  {
    title: "Rapportage aan het CBR",
    description:
      "De medische bevindingen worden volgens de geldende procedure aangeleverd. Het CBR beoordeelt uiteindelijk uw rijgeschiktheid.",
  },
];

const faqs = [
  {
    question: "Wat is een medische CBR-keuring?",
    answer:
      "Een medische CBR-keuring is een beoordeling waarbij een arts medische informatie verzamelt die het CBR nodig heeft om uw rijgeschiktheid te beoordelen.",
  },
  {
    question: "Wanneer moet ik een CBR-keuring ondergaan?",
    answer:
      "Een medische keuring kan nodig zijn vanwege uw leeftijd, rijbewijscategorie, medische aandoening of de antwoorden op uw Gezondheidsverklaring.",
  },
  {
    question: "Kan iedere arts een CBR-keuring uitvoeren?",
    answer:
      "Nee. De verwijzing van het CBR bepaalt welke arts de beoordeling mag uitvoeren. Voor sommige keuringen gelden aanvullende bevoegdheids- of registratievereisten.",
  },
  {
    question: "Kan KeurFit specialistische CBR-keuringen uitvoeren?",
    answer:
      "KeurFit richt zich op medische beoordelingen waarvoor een algemeen keurend arts volstaat. Wanneer een specifieke specialist wordt gevraagd, moet u naar een daarvoor geschikte arts.",
  },
  {
    question: "Wat kost een CBR-keuring in Nijmegen?",
    answer:
      "De tarieven voor fysieke keuringen worden gepubliceerd zodra deze dienstverlening beschikbaar is. De kosten kunnen afhankelijk zijn van het type keuring en de vereiste onderzoeken.",
  },
  {
    question: "Hoe lang duurt een medische CBR-keuring?",
    answer:
      "De duur hangt af van uw verwijzing, medische situatie en de onderzoeken die noodzakelijk zijn.",
  },
  {
    question: "Heb ik een ZorgDomein-code nodig?",
    answer:
      "Wanneer u ZorgDomein-codes van het CBR heeft ontvangen, dient u deze beschikbaar te hebben voor de medische beoordeling.",
  },
  {
    question: "Kan ik zonder verwijzing een afspraak maken?",
    answer:
      "Voor een beoordeling op verzoek van het CBR is het belangrijk dat duidelijk is welke medische informatie wordt gevraagd. Neem bij twijfel eerst contact op.",
  },
  {
    question: "Kan mijn CBR-keuring ook online plaatsvinden?",
    answer:
      "Voor geschikte verwijzingen kan een online medische beoordeling mogelijk zijn. Wanneer lichamelijk onderzoek of een specialistische beoordeling vereist is, kan een videoconsult onvoldoende zijn.",
  },
  {
    question: "Moet ik stoppen met mijn medicijnen voor de keuring?",
    answer:
      "Nee. Verander of stop uw medicatie niet op eigen initiatief. Bespreek vragen over uw behandeling met uw behandelend arts.",
  },
  {
    question: "Krijg ik direct de uitslag van het CBR?",
    answer:
      "Nee. De keuringsarts rapporteert de medische bevindingen. Het CBR beoordeelt vervolgens uw dossier en neemt de uiteindelijke beslissing.",
  },
  {
    question: "Waar vindt de keuring in Nijmegen plaats?",
    answer:
      "De definitieve praktijklocatie en informatie over bereikbaarheid worden gepubliceerd zodra de fysieke dienstverlening beschikbaar is.",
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

export default function CBRKeuringNijmegenPage() {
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
    name: "CBR-keuring Nijmegen",
    description:
      "Informatie over medische CBR-keuringen in Nijmegen.",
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
          name: "CBR-keuring Nijmegen",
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

            <a href="#veelgestelde-vragen">
              Veelgestelde vragen
            </a>

            <a
              href="#afspraak"
              className="navButton"
            >
              {bookingAvailable
                ? "Keuring aanvragen"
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
                CBR-keuring Nijmegen
              </p>

              <span className="eyebrow">
                MEDISCHE CBR-KEURINGEN
              </span>

              <h1>
                CBR-keuring in Nijmegen.
                <span>
                  {" "}
                  Persoonlijk en zorgvuldig.
                </span>
              </h1>

              <p className="lead">
                Heeft u een medische verwijzing
                ontvangen van het CBR? Bij KeurFit
                staat een zorgvuldige medische
                beoordeling door een
                BIG-geregistreerd arts centraal.
              </p>

              <p
                style={{
                  color: "#52665c",
                  lineHeight: 1.8,
                  maxWidth: 580,
                }}
              >
                Vooraf wordt bekeken welke medische
                beoordeling het CBR verlangt en of
                deze bij KeurFit kan worden
                uitgevoerd. Zo weet u waar u aan
                toe bent voordat u een afspraak maakt.
              </p>

              <div className="buttons">
                <a
                  href="#afspraak"
                  className="button"
                >
                  {bookingAvailable
                    ? "Vraag uw keuring aan"
                    : "Bekijk beschikbaarheid"}
                  {" ↗"}
                </a>

                <a
                  href="#geschiktheid"
                  className="button secondary"
                >
                  Welke keuring heb ik nodig? →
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
                KEURFIT NIJMEGEN
              </p>

              <h2
                style={{
                  fontSize: "clamp(28px, 4vw, 42px)",
                  lineHeight: 1.2,
                  color: "#ffffff",
                  margin: "20px 0",
                }}
              >
                Een CBR-verwijzing ontvangen?
              </h2>

              {[
                "Beoordeling van uw verwijzing",
                "Persoonlijk contact met een arts",
                "Onderzoek indien vereist en mogelijk",
                "Zorgvuldige medische rapportage",
                "Duidelijkheid over het vervolg",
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
          id="geschiktheid"
        >
          <div className="container">
            <span className="eyebrow">
              MEDISCHE VERWIJZING
            </span>

            <h2 className="sectionTitle">
              Wanneer is een CBR-keuring nodig?
            </h2>

            <p className="intro">
              Het CBR kan om aanvullende medische
              informatie vragen wanneer uw
              gezondheid mogelijk van invloed is
              op uw rijgeschiktheid.
            </p>

            <InformationCards items={situations} />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              <strong>Belangrijk:</strong>{" "}
              De genoemde aandoeningen zijn
              voorbeelden van situaties waarin
              een medische beoordeling nodig kan
              zijn. Dit betekent niet dat iedere
              bijbehorende keuring door KeurFit
              kan worden uitgevoerd. De specifieke
              CBR-verwijzing is bepalend.
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container">
            <span className="eyebrow">
              DE MEDISCHE BEOORDELING
            </span>

            <h2 className="sectionTitle">
              Wat onderzoekt de keuringsarts?
            </h2>

            <p className="intro">
              De inhoud van een medische
              CBR-keuring verschilt per persoon
              en per verwijzing. De arts richt
              zich op de informatie die voor uw
              beoordeling noodzakelijk is.
            </p>

            <InformationCards items={assessment} />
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
              Hoe verloopt een CBR-keuring?
            </h2>

            <p className="intro">
              Van het invullen van uw
              Gezondheidsverklaring tot de
              uiteindelijke beoordeling door
              het CBR.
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
              Wat neemt u mee naar uw CBR-keuring?
            </h2>

            <p className="intro">
              Zorg ervoor dat de benodigde
              documenten en medische informatie
              beschikbaar zijn tijdens uw afspraak.
            </p>

            <InformationCards items={preparation} />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              Verstuur medische documenten en
              ZorgDomein-codes niet zomaar via
              onbeveiligde e-mail. Gebruik
              uitsluitend de daarvoor aangegeven
              veilige procedure.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow">
              ALGEMEEN OF SPECIALISTISCH
            </span>

            <h2 className="sectionTitle">
              Welke arts heeft u nodig?
            </h2>

            <div className="cards">
              <article className="card">
                <div className="cardIcon">01</div>

                <h3>Algemeen keurend arts</h3>

                <p>
                  Wanneer het CBR een algemeen
                  keurend arts vraagt, kan een
                  beoordeling bij KeurFit mogelijk
                  zijn, afhankelijk van de vereiste
                  onderzoeken en bevoegdheden.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">02</div>

                <h3>Medisch specialist</h3>

                <p>
                  Wanneer een psychiater, neuroloog,
                  cardioloog, oogarts of andere
                  specialist wordt verlangd, dient
                  de beoordeling door een daarvoor
                  geschikte arts plaats te vinden.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">03</div>

                <h3>Aanvullend onderzoek</h3>

                <p>
                  Sommige verwijzingen vereisen
                  aanvullende onderzoeken of
                  specifieke registraties. Vooraf
                  moet duidelijk zijn of deze
                  beschikbaar zijn.
                </p>
              </article>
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
              Wat kost een CBR-keuring in Nijmegen?
            </h2>

            <div className="priceBox">
              <h3>Fysieke medische CBR-keuring</h3>

              <p>
                De definitieve tarieven worden
                bekendgemaakt zodra fysieke
                afspraken beschikbaar zijn.
              </p>

              <p>
                De kosten kunnen verschillen per
                type verwijzing, de benodigde
                medische beoordeling en eventueel
                aanvullend onderzoek.
              </p>

              <p>
                Kosten voor de Gezondheidsverklaring
                en eventuele andere onderzoeken
                kunnen afzonderlijk door het CBR
                of andere zorgverleners in rekening
                worden gebracht.
              </p>

              <Link
                href="/cbr-keuring-kosten"
                className="button secondary"
              >
                Bekijk online keuringstarieven →
              </Link>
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
              Medische CBR-keuring dichtbij huis
            </h2>

            <p className="intro">
              De toekomstige fysieke dienstverlening
              van KeurFit richt zich op Nijmegen
              en omliggende plaatsen, waaronder
              Lent, Malden, Wijchen, Beuningen,
              Berg en Dal en Groesbeek.
            </p>

            <div className="cards">
              <article className="card">
                <h3>Praktijkadres</h3>

                {hasAddress ? (
                  <>
                    <p>
                      {practice.name}
                    </p>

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
                    wordt bekendgemaakt zodra de
                    locatie beschikbaar is.
                  </p>
                )}
              </article>

              <article className="card">
                <h3>Bereikbaarheid</h3>

                <p>
                  Informatie over parkeergelegenheid,
                  openbaar vervoer en toegankelijkheid
                  volgt zodra de praktijklocatie
                  definitief is.
                </p>
              </article>

              <article className="card">
                <h3>Contact</h3>

                <p>
                  Voor algemene vragen over
                  medische keuringen:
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
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container">
            <span className="eyebrow">
              ONLINE ALTERNATIEF
            </span>

            <h2 className="sectionTitle">
              Is een online CBR-keuring mogelijk?
            </h2>

            <p className="intro">
              Voor geschikte medische verwijzingen
              biedt KeurFit ook beoordelingen via
              een persoonlijk videoconsult aan.
              Vooraf wordt beoordeeld of onderzoek
              op afstand mogelijk is.
            </p>

            <div className="buttons">
              <Link
                href="/online-cbr-keuring"
                className="button"
              >
                Bekijk online CBR-keuringen →
              </Link>

              <Link
                href="/hoe-werkt-online-cbr-keuring"
                className="button secondary"
              >
                Zo werkt een online keuring
              </Link>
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
              Veelgestelde vragen over
              CBR-keuringen in Nijmegen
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
              Alles over uw medische keuring
            </h2>

            <div className="cards">
              <article className="card">
                <h3>Rijbewijskeuring Nijmegen</h3>

                <p>
                  Een overzicht van verschillende
                  medische rijbewijskeuringen
                  in Nijmegen.
                </p>

                <Link href="/rijbewijskeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>ZorgDomein-code</h3>

                <p>
                  Informatie over het gebruik van
                  ZorgDomein-codes bij medische
                  CBR-beoordelingen.
                </p>

                <Link href="/zorgdomein-code">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>Officiële CBR-informatie</h3>

                <p>
                  Informatie over de
                  Gezondheidsverklaring en de
                  procedure rondom rijgeschiktheid.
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
                  Bekijk uw persoonlijke dossier,
                  verwijzingen en de voortgang van
                  uw aanvraag.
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
                <h3>Medische regelgeving</h3>

                <p>
                  De wettelijke eisen rondom
                  medische rijgeschiktheid.
                </p>

                <a
                  href="https://wetten.overheid.nl/BWBR0011362/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bekijk de regelgeving →
                </a>
              </article>

              <article className="card">
                <h3>Online CBR-keuring</h3>

                <p>
                  Een medische beoordeling via
                  videoconsult voor geschikte
                  CBR-verwijzingen.
                </p>

                <Link href="/online-cbr-keuring">
                  Bekijk de mogelijkheden →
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
                Uw CBR-keuring in Nijmegen
              </h2>

              <p>
                {bookingAvailable
                  ? "Neem contact op om te bespreken of uw medische CBR-verwijzing bij KeurFit kan worden beoordeeld."
                  : "Fysieke afspraken zijn momenteel nog niet beschikbaar. Bekijk ondertussen de mogelijkheden voor een online medische beoordeling."}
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
                href="/online-cbr-keuring"
                className="button"
              >
                Bekijk online keuringen →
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
              Medische keuringen met persoonlijke
              aandacht en een zorgvuldige
              beoordeling.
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

            <Link href="/online-cbr-keuring">
              Online CBR-keuring
            </Link>
          </div>

          <div>
            <h3>Informatie</h3>

            <Link href="/zorgdomein-code">
              ZorgDomein-code
            </Link>

            <Link href="/cbr-keuring-kosten">
              Online tarieven
            </Link>

            <a href="#werkwijze">
              Werkwijze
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
          ? "Keuring aanvragen"
          : "Bekijk beschikbaarheid"}
      </a>
    </>
  );
}
