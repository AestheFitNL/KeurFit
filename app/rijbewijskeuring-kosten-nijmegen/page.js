import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_BOOKING_ENABLED,
  PHYSICAL_PRACTICE,
} from "../../lib/physical-services";

const pageUrl =
  "https://keurfit.nl/rijbewijskeuring-kosten-nijmegen";

const title = "Rijbewijskeuring kosten Nijmegen";

const description =
  "Bekijk de kosten van medische rijbewijskeuringen in Nijmegen, waaronder 75+ rijbewijskeuringen en medische CBR-keuringen bij diabetes en medicijngebruik.";

// Fysieke tarieven pas invullen zodra deze definitief zijn.
// Vul consumentenprijzen inclusief eventuele btw in.
const PHYSICAL_PRICES = {
  senior: null,
  cbr: null,
  diabetes: null,
  medication: null,
};

const ONLINE_PRICE = 49;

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
    title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: `${title} | KeurFit`,
      description,
      url: pageUrl,
      siteName: "KeurFit",
      locale: "nl_NL",
      type: "website",
      images: ["/keurfit-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | KeurFit`,
      description,
      images: ["/keurfit-logo.png"],
    },
  };
}

function formatPrice(price) {
  if (
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    return "Tarief volgt";
  }

  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

const services = [
  {
    title: "75+ rijbewijskeuring",
    description:
      "Medische rijbewijskeuring voor bestuurders van 75 jaar en ouder die hun rijbewijs willen verlengen.",
    price: PHYSICAL_PRICES.senior,
    href: "/75-plus-rijbewijskeuring-nijmegen",
  },
  {
    title: "Medische CBR-keuring",
    description:
      "Medische beoordeling naar aanleiding van een geschikte verwijzing van het CBR.",
    price: PHYSICAL_PRICES.cbr,
    href: "/cbr-keuring-nijmegen",
  },
  {
    title: "Diabetes rijbewijskeuring",
    description:
      "Medische beoordeling bij diabetes type 1 of type 2 waarvoor een algemeen keurend arts volstaat.",
    price: PHYSICAL_PRICES.diabetes,
    href: "/diabetes-rijbewijskeuring-nijmegen",
  },
  {
    title: "Rijbewijskeuring bij medicijngebruik",
    description:
      "Medische beoordeling van medicijngebruik en relevante medische omstandigheden voor geschikte CBR-verwijzingen.",
    price: PHYSICAL_PRICES.medication,
    href: "/medicijngebruik-rijbewijskeuring-nijmegen",
  },
];

const costFactors = [
  {
    title: "Type rijbewijskeuring",
    description:
      "De kosten hangen onder andere af van het type medische keuring dat het CBR verlangt.",
  },
  {
    title: "Aantal medische formulieren",
    description:
      "Wanneer meerdere medische beoordelingen noodzakelijk zijn, kan dit invloed hebben op de totale kosten.",
  },
  {
    title: "Lichamelijk onderzoek",
    description:
      "De benodigde lichamelijke onderzoeken kunnen verschillen per medische CBR-verwijzing.",
  },
  {
    title: "Aanvullende onderzoeken",
    description:
      "Eventuele aanvullende onderzoeken worden vooraf besproken wanneer deze noodzakelijk zijn.",
  },
  {
    title: "Medische rapportage",
    description:
      "De omvang en inhoud van de medische rapportage hangen af van de betreffende keuringsopdracht.",
  },
  {
    title: "Specialistische beoordeling",
    description:
      "Wanneer het CBR een medisch specialist verlangt, kunnen hiervoor afzonderlijke kosten gelden.",
  },
];

const additionalCosts = [
  {
    title: "Gezondheidsverklaring CBR",
    description:
      "De kosten voor de Gezondheidsverklaring betaalt u afzonderlijk aan het CBR. Deze zijn niet inbegrepen in het tarief van KeurFit.",
  },
  {
    title: "Aanvragen van uw rijbewijs",
    description:
      "De kosten voor het aanvragen of verlengen van uw rijbewijs bij de gemeente staan los van de medische keuring.",
  },
  {
    title: "Specialistisch onderzoek",
    description:
      "Wanneer het CBR aanvullend onderzoek door een medisch specialist verlangt, kan deze daarvoor afzonderlijke kosten rekenen.",
  },
  {
    title: "Extern aanvullend onderzoek",
    description:
      "Eventuele noodzakelijke onderzoeken bij een externe zorgverlener kunnen afzonderlijke kosten met zich meebrengen.",
  },
];

const preparation = [
  {
    title: "Geldig identiteitsbewijs",
    description:
      "Neem een geldig en door het CBR geaccepteerd identiteitsbewijs mee.",
  },
  {
    title: "CBR-verwijsbrief",
    description:
      "Neem de volledige verwijzing en eventuele aanvullende instructies van het CBR mee.",
  },
  {
    title: "ZorgDomein-codes",
    description:
      "Neem alle ZorgDomein-codes mee die bij uw medische CBR-verwijzing horen.",
  },
  {
    title: "Medicatieoverzicht",
    description:
      "Neem indien relevant een actueel overzicht van uw geneesmiddelen en doseringen mee.",
  },
  {
    title: "Bril of contactlenzen",
    description:
      "Neem uw bril of contactlenzen mee wanneer u deze gebruikt en een beoordeling van uw gezichtsvermogen nodig is.",
  },
  {
    title: "Aanvullende medische informatie",
    description:
      "Neem relevante medische documenten en uitslagen mee wanneer deze vooraf zijn gevraagd.",
  },
];

const steps = [
  {
    title: "Gezondheidsverklaring invullen",
    description:
      "Vul indien nodig uw Gezondheidsverklaring in via Mijn CBR.",
  },
  {
    title: "CBR-verwijzing ontvangen",
    description:
      "Het CBR bepaalt welke medische informatie of onderzoeken noodzakelijk zijn.",
  },
  {
    title: "Geschiktheid van uw keuring controleren",
    description:
      "KeurFit beoordeelt of uw medische verwijzing door een algemeen keurend arts mag worden behandeld.",
  },
  {
    title: "Informatie over de kosten",
    description:
      "Vooraf ontvangt u informatie over het toepasselijke tarief en eventuele aanvullende kosten.",
  },
  {
    title: "Afspraak maken",
    description:
      "Zodra de fysieke praktijk beschikbaar is, kunt u een afspraak aanvragen voor een geschikte rijbewijskeuring.",
  },
  {
    title: "Medische keuring en rapportage",
    description:
      "De arts voert de vereiste beoordeling uit en rapporteert de relevante medische bevindingen volgens de geldende procedure.",
  },
];

const faqs = [
  {
    question:
      "Wat kost een rijbewijskeuring in Nijmegen?",
    answer:
      "De kosten hangen af van het type rijbewijskeuring en de vereiste medische beoordeling. De definitieve fysieke tarieven van KeurFit worden gepubliceerd zodra deze zijn vastgesteld.",
  },
  {
    question:
      "Wat kost een 75+ rijbewijskeuring?",
    answer:
      "Het definitieve tarief voor een fysieke 75+ rijbewijskeuring bij KeurFit wordt bekendgemaakt voordat deze dienstverlening beschikbaar komt.",
  },
  {
    question:
      "Wat kost een medische CBR-keuring bij diabetes?",
    answer:
      "De kosten hangen af van de specifieke CBR-verwijzing en eventuele aanvullende onderzoeken. De fysieke tarieven worden afzonderlijk gepubliceerd.",
  },
  {
    question:
      "Wat kost een rijbewijskeuring bij medicijngebruik?",
    answer:
      "Het tarief hangt af van de gevraagde medische beoordeling. Vooraf wordt gecontroleerd welke beoordeling noodzakelijk is en of KeurFit deze kan uitvoeren.",
  },
  {
    question:
      "Wat kost een online CBR-keuring bij KeurFit?",
    answer:
      "Een geschikte online CBR-beoordeling bij KeurFit kost €49 inclusief 21% btw. U betaalt pas nadat uw aanvraag vooraf is beoordeeld en goedgekeurd.",
  },
  {
    question:
      "Kan ik mijn 75+ rijbewijskeuring online laten uitvoeren?",
    answer:
      "Een reguliere 75+ rijbewijskeuring wordt niet aangeboden via de online dienstverlening van KeurFit. Hiervoor is doorgaans lichamelijk onderzoek noodzakelijk.",
  },
  {
    question:
      "Zijn de kosten voor de Gezondheidsverklaring inbegrepen?",
    answer:
      "Nee. De Gezondheidsverklaring wordt afzonderlijk bij het CBR aangevraagd en betaald.",
  },
  {
    question:
      "Zijn de kosten voor mijn nieuwe rijbewijs inbegrepen?",
    answer:
      "Nee. De kosten voor het aanvragen of verlengen van uw rijbewijs bij de gemeente staan los van de medische keuring.",
  },
  {
    question:
      "Wordt een rijbewijskeuring vergoed door mijn zorgverzekering?",
    answer:
      "Medische rijbewijskeuringen vallen doorgaans niet onder de basisverzekering. Een eventuele vergoeding vanuit een aanvullende verzekering hangt af van uw polisvoorwaarden.",
  },
  {
    question:
      "Waarom verschillen de prijzen van rijbewijskeuringen?",
    answer:
      "De kosten kunnen verschillen door het type keuring, de benodigde tijd, de vereiste onderzoeken en de omvang van de medische rapportage.",
  },
  {
    question:
      "Gelden er maximumtarieven voor rijbewijskeuringen?",
    answer:
      "Voor bepaalde rijbewijskeuringen kunnen maximumtarieven en tariefregels van de Nederlandse Zorgautoriteit gelden. De toepasselijke regels worden meegenomen bij het vaststellen van de fysieke tarieven.",
  },
  {
    question:
      "Moet ik extra betalen voor meerdere CBR-formulieren?",
    answer:
      "Dit hangt af van de gevraagde beoordelingen en de toepasselijke tariefregels. Eventuele aanvullende kosten worden vooraf besproken.",
  },
  {
    question:
      "Wat gebeurt er als ik naar een specialist moet?",
    answer:
      "Wanneer het CBR een specialistische beoordeling verlangt, moet deze worden uitgevoerd door een daarvoor geschikte specialist. Hiervoor kunnen afzonderlijke kosten gelden.",
  },
  {
    question:
      "Kan ik vooraf weten wat mijn keuring kost?",
    answer:
      "Het uitgangspunt van KeurFit is dat u vooraf duidelijkheid krijgt over het toepasselijke tarief en eventuele voorzienbare aanvullende kosten.",
  },
  {
    question:
      "Krijg ik mijn geld terug als het CBR mij niet rijgeschikt verklaart?",
    answer:
      "Het tarief heeft betrekking op de uitgevoerde medische beoordeling en rapportage, niet op een gegarandeerde positieve beslissing van het CBR. Eventuele terugbetalingen worden beoordeeld volgens de toepasselijke voorwaarden en wetgeving.",
  },
  {
    question:
      "Waar vindt de fysieke rijbewijskeuring plaats?",
    answer:
      "Het definitieve praktijkadres in Nijmegen wordt gepubliceerd zodra de fysieke praktijk beschikbaar is.",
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

export default function RijbewijskeuringKostenNijmegenPage() {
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

  const allPricesConfirmed = Object.values(
    PHYSICAL_PRICES
  ).every(
    (price) =>
      typeof price === "number" &&
      Number.isFinite(price) &&
      price >= 0
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    name: title,
    description,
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
          name: "Kosten rijbewijskeuring",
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
                <Link href="/rijbewijskeuring-nijmegen">
                  Rijbewijskeuringen
                </Link>
                {" / "}
                Kosten
              </p>

              <span className="eyebrow">
                KOSTEN EN TARIEVEN
              </span>

              <h1>
                Rijbewijskeuring kosten in Nijmegen.
                <span> Duidelijkheid vooraf.</span>
              </h1>

              <p className="lead">
                Wilt u weten wat een medische
                rijbewijskeuring in Nijmegen kost?
                Bij KeurFit staat duidelijke
                informatie over uw keuring en
                het bijbehorende tarief centraal.
              </p>

              <p
                style={{
                  color: "#52665c",
                  lineHeight: 1.8,
                  maxWidth: 580,
                }}
              >
                Bekijk de informatie over
                75+ rijbewijskeuringen,
                medische CBR-keuringen en
                beoordelingen bij diabetes
                en medicijngebruik.
              </p>

              <div className="buttons">
                <a href="#tarieven" className="button">
                  Bekijk de tarieven ↗
                </a>

                <a
                  href="#online-keuring"
                  className="button secondary"
                >
                  Online keuring €49 →
                </a>
              </div>

              <div className="trust">
                <span>✓ BIG-geregistreerd arts</span>
                <span>✓ Duidelijke tarieven</span>
                <span>✓ Persoonlijke beoordeling</span>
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
                KEURFIT RIJBEWIJSKEURINGEN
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
                Duidelijke kosten.
              </h2>

              {[
                "Informatie over tarieven vooraf",
                "Beoordeling van uw CBR-verwijzing",
                "Persoonlijk contact met een arts",
                "Onafhankelijke medische beoordeling",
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
                href="#tarieven"
                className="button"
                style={{
                  background: "#ffffff",
                  color: "#173e32",
                  width: "100%",
                  marginTop: 20,
                  textAlign: "center",
                }}
              >
                Bekijk het tarievenoverzicht
              </a>
            </aside>
          </div>
        </section>

        <section className="section" id="tarieven">
          <div className="container">
            <span className="eyebrow">
              TARIEVENOVERZICHT
            </span>

            <h2 className="sectionTitle">
              Kosten van een fysieke rijbewijskeuring
              in Nijmegen
            </h2>

            <p className="intro">
              Het toepasselijke tarief hangt af
              van het type rijbewijskeuring en
              de medische beoordeling die het
              CBR verlangt.
            </p>

            {!allPricesConfirmed && (
              <div
                className="notice"
                style={{ marginBottom: 30 }}
              >
                De definitieve fysieke tarieven
                worden gepubliceerd zodra deze
                zijn vastgesteld.
              </div>
            )}

            <div className="cards">
              {services.map((service) => (
                <article
                  className="card"
                  key={service.title}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: 1.2,
                      color: "#527563",
                      marginBottom: 14,
                    }}
                  >
                    FYSIEKE KEURING
                  </span>

                  <h3>{service.title}</h3>

                  <div
                    style={{
                      fontSize:
                        service.price === null
                          ? 26
                          : 42,
                      fontWeight: 800,
                      color: "#183a30",
                      margin: "18px 0",
                      letterSpacing: "-1px",
                    }}
                  >
                    {formatPrice(service.price)}
                  </div>

                  <p>{service.description}</p>

                  <div
                    style={{
                      marginTop: "auto",
                      paddingTop: 20,
                    }}
                  >
                    <Link
                      href={service.href}
                      className="button secondary"
                    >
                      Meer informatie →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="notice" style={{ marginTop: 30 }}>
              <strong>Belangrijk:</strong>{" "}
              De tarieven hebben betrekking op de
              medische beoordeling bij KeurFit.
              Kosten voor de Gezondheidsverklaring,
              het aanvragen van een rijbewijs
              en eventuele externe onderzoeken
              kunnen afzonderlijk worden berekend.
            </div>
          </div>
        </section>

        <section
          className="section soft"
          id="online-keuring"
        >
          <div className="container">
            <span className="eyebrow">
              ONLINE CBR-KEURING
            </span>

            <h2 className="sectionTitle">
              Online medische CBR-keuring voor €49
            </h2>

            <p className="intro">
              Voor geschikte medische CBR-verwijzingen
              kan een beoordeling via videoconsult
              mogelijk zijn. U hoeft hiervoor
              niet naar een fysieke praktijk te komen.
            </p>

            <div className="twoColumns">
              <div
                style={{
                  background: "#edf3ee",
                  border: "1px solid #d5e2d8",
                  borderRadius: 20,
                  padding: "clamp(24px, 5vw, 38px)",
                  color: "#183a30",
                }}
              >
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 1.5,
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
                    gap: 10,
                    margin: "24px 0",
                  }}
                >
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 600,
                    }}
                  >
                    Slechts
                  </span>

                  <span
                    style={{
                      fontSize: 72,
                      fontWeight: 800,
                      lineHeight: 1,
                      letterSpacing: "-3px",
                    }}
                  >
                    €{ONLINE_PRICE}
                  </span>

                  <span
                    style={{
                      fontSize: 13,
                      color: "#456b57",
                    }}
                  >
                    Inclusief 21% btw
                  </span>
                </div>

                <div
                  style={{
                    height: 1,
                    background: "#d5e2d8",
                    marginBottom: 24,
                  }}
                />

                {[
                  "Gratis voorafgaande beoordeling",
                  "Pas betalen na goedkeuring",
                  "BIG-geregistreerd arts",
                  "Persoonlijk videoconsult",
                  "Beschikbaar in heel Nederland",
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "center",
                      marginBottom: 14,
                    }}
                  >
                    <span
                      style={{
                        color: "#456b57",
                        fontWeight: 700,
                      }}
                    >
                      ✓
                    </span>

                    <span>{item}</span>
                  </div>
                ))}

                <Link
                  href="/#afspraak"
                  className="button"
                  style={{
                    marginTop: 20,
                    width: "100%",
                    textAlign: "center",
                  }}
                >
                  Vraag uw online keuring aan →
                </Link>
              </div>

              <div className="aboutText">
                <h3>
                  Wanneer is een online keuring mogelijk?
                </h3>

                <p>
                  Een online medische beoordeling
                  kan geschikt zijn wanneer het
                  CBR aanvullende informatie
                  verlangt en lichamelijk onderzoek
                  niet noodzakelijk is.
                </p>

                <p>
                  KeurFit controleert vooraf of
                  de gevraagde beoordeling door
                  een algemeen keurend arts en
                  via videoconsult mag worden uitgevoerd.
                </p>

                <h3>
                  Wanneer is een fysieke afspraak nodig?
                </h3>

                <p>
                  Wanneer lichamelijk onderzoek
                  noodzakelijk is, kan een fysieke
                  afspraak vereist zijn.
                </p>

                <p>
                  Reguliere 75+ rijbewijskeuringen
                  vallen niet onder de online
                  dienstverlening van KeurFit.
                </p>

                <Link href="/online-cbr-keuring">
                  Meer over online CBR-keuringen →
                </Link>
              </div>
            </div>

            <div className="notice" style={{ marginTop: 30 }}>
              Het tarief van €49 geldt uitsluitend
              voor geschikte online CBR-beoordelingen.
              Dit is geen tarief voor een fysieke
              rijbewijskeuring in Nijmegen.
            </div>
          </div>
        </section>

        <section className="section" id="kostenopbouw">
          <div className="container">
            <span className="eyebrow">
              OPBOUW VAN DE KOSTEN
            </span>

            <h2 className="sectionTitle">
              Waar hangen de kosten van een
              rijbewijskeuring vanaf?
            </h2>

            <p className="intro">
              Niet iedere medische rijbewijskeuring
              heeft dezelfde inhoud. De kosten
              kunnen afhankelijk zijn van
              verschillende onderdelen van
              de medische beoordeling.
            </p>

            <InformationCards items={costFactors} />
          </div>
        </section>

        <section className="section soft">
          <div className="container">
            <span className="eyebrow">
              AANVULLENDE KOSTEN
            </span>

            <h2 className="sectionTitle">
              Welke kosten staan los van de
              medische rijbewijskeuring?
            </h2>

            <p className="intro">
              Naast de medische keuring kunnen
              er andere kosten verbonden zijn
              aan het aanvragen of verlengen
              van uw rijbewijs.
            </p>

            <InformationCards items={additionalCosts} />

            <div className="notice" style={{ marginTop: 30 }}>
              Raadpleeg het CBR en uw gemeente
              voor de actuele tarieven van
              de Gezondheidsverklaring en
              de aanvraag van uw rijbewijs.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                TARIEFREGELS
              </span>

              <h2 className="sectionTitle">
                Maximumtarieven voor
                medische rijbewijskeuringen
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Voor bepaalde medische
                rijbewijskeuringen kunnen
                tariefregels en maximumtarieven
                van de Nederlandse Zorgautoriteit
                van toepassing zijn.
              </p>

              <p>
                De toepasselijke regels hangen
                onder andere af van het type
                medische beoordeling en de
                werkzaamheden die worden uitgevoerd.
              </p>

              <p>
                Bij het vaststellen van de fysieke
                tarieven houdt KeurFit rekening
                met de toepasselijke wetgeving
                en geldende tariefregels.
              </p>

              <a
                href="https://www.nza.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Meer informatie bij de NZa →
              </a>
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                ZORGVERZEKERING
              </span>

              <h2 className="sectionTitle">
                Wordt een rijbewijskeuring vergoed?
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Medische rijbewijskeuringen
                vallen doorgaans niet onder
                de basisverzekering.
              </p>

              <p>
                Of een aanvullende verzekering
                een vergoeding biedt, hangt af
                van uw verzekeraar en de
                voorwaarden van uw polis.
              </p>

              <p>
                Controleer daarom vooraf bij
                uw zorgverzekeraar of u recht
                heeft op een eventuele vergoeding.
              </p>

              <p>
                Een vergoeding door uw
                zorgverzekeraar kan niet
                door KeurFit worden gegarandeerd.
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
              Van CBR-verwijzing tot medische keuring
            </h2>

            <p className="intro">
              Een duidelijke werkwijze,
              met informatie over de medische
              beoordeling en de kosten vooraf.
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

        <section
          className="section soft"
          id="voorbereiding"
        >
          <div className="container">
            <span className="eyebrow">
              GOED VOORBEREID
            </span>

            <h2 className="sectionTitle">
              Wat neemt u mee naar uw rijbewijskeuring?
            </h2>

            <p className="intro">
              Een goede voorbereiding helpt
              om uw medische beoordeling
              zorgvuldig te laten verlopen.
            </p>

            <InformationCards items={preparation} />

            <div className="notice" style={{ marginTop: 30 }}>
              Verstuur medische documenten,
              medicatieoverzichten en
              ZorgDomein-codes niet via
              onbeveiligde e-mail.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow">
              WAAROM KEURFIT
            </span>

            <h2 className="sectionTitle">
              Medische keuringen.
              Goed geregeld.
            </h2>

            <div className="cards">
              <article className="card">
                <div className="cardIcon">01</div>

                <h3>BIG-geregistreerd arts</h3>

                <p>
                  Uw medische beoordeling wordt
                  uitgevoerd door een
                  BIG-geregistreerd arts.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">02</div>

                <h3>Duidelijkheid vooraf</h3>

                <p>
                  Vooraf wordt besproken welke
                  medische beoordeling nodig is
                  en welk tarief van toepassing is.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">03</div>

                <h3>Persoonlijke aandacht</h3>

                <p>
                  Een zorgvuldige beoordeling
                  met aandacht voor uw
                  individuele medische situatie.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">04</div>

                <h3>Onafhankelijke beoordeling</h3>

                <p>
                  De arts verzamelt en rapporteert
                  de relevante medische
                  bevindingen onafhankelijk.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">05</div>

                <h3>Vertrouwelijke gegevens</h3>

                <p>
                  Uw medische gegevens worden
                  behandeld volgens de
                  toepasselijke privacyregels
                  en het medisch beroepsgeheim.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">06</div>

                <h3>Online en op locatie</h3>

                <p>
                  Geschikte medische beoordelingen
                  kunnen online plaatsvinden.
                  Fysieke keuringen worden
                  aangeboden zodra de praktijk
                  beschikbaar is.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section soft" id="praktijk">
          <div className="container">
            <span className="eyebrow">
              NIJMEGEN EN OMGEVING
            </span>

            <h2 className="sectionTitle">
              Uw rijbewijskeuring dichtbij huis
            </h2>

            <p className="intro">
              De toekomstige fysieke praktijk
              van KeurFit richt zich op Nijmegen
              en omliggende plaatsen, waaronder
              Lent, Wijchen, Beuningen, Malden,
              Berg en Dal, Groesbeek, Elst
              en Oosterhout.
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
                  Informatie over parkeren en
                  openbaar vervoer volgt zodra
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
                  toegankelijkheid wordt
                  toegevoegd zodra de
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
                  Fysieke rijbewijskeuringen
                  vinden uitsluitend plaats
                  op een vooraf bevestigde
                  afspraak.
                </p>
              </article>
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
              de kosten van rijbewijskeuringen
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

        <section className="section soft">
          <div className="container">
            <span className="eyebrow">
              MEER INFORMATIE
            </span>

            <h2 className="sectionTitle">
              Rijbewijskeuringen en officiële informatie
            </h2>

            <div className="cards">
              <article className="card">
                <h3>Rijbewijskeuring Nijmegen</h3>

                <p>
                  Algemene informatie over
                  fysieke rijbewijskeuringen
                  bij KeurFit.
                </p>

                <Link href="/rijbewijskeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>75+ rijbewijskeuring</h3>

                <p>
                  Informatie over medische
                  rijbewijskeuringen voor
                  bestuurders van 75 jaar
                  en ouder.
                </p>

                <Link href="/75-plus-rijbewijskeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>Medische CBR-keuring</h3>

                <p>
                  Medische beoordelingen naar
                  aanleiding van een
                  geschikte CBR-verwijzing.
                </p>

                <Link href="/cbr-keuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>Online CBR-keuring kosten</h3>

                <p>
                  Informatie over het tarief
                  en de werkwijze van onze
                  online CBR-beoordelingen.
                </p>

                <Link href="/cbr-keuring-kosten">
                  Bekijk online tarieven →
                </Link>
              </article>

              <article className="card">
                <h3>CBR</h3>

                <p>
                  Officiële informatie over
                  medische rijgeschiktheid,
                  Gezondheidsverklaringen
                  en rijbewijzen.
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
                  Bekijk uw Gezondheidsverklaring,
                  medische verwijzingen en
                  de voortgang van uw aanvraag.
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
                <h3>Nederlandse Zorgautoriteit</h3>

                <p>
                  Officiële informatie over
                  toepasselijke tariefregels
                  in de gezondheidszorg.
                </p>

                <a
                  href="https://www.nza.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bezoek de NZa →
                </a>
              </article>

              <article className="card">
                <h3>Gemeente Nijmegen</h3>

                <p>
                  Informatie over het aanvragen
                  en verlengen van uw rijbewijs
                  bij de gemeente.
                </p>

                <a
                  href="https://www.nijmegen.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bezoek de gemeente →
                </a>
              </article>

              <article className="card">
                <h3>Regeling eisen geschiktheid 2000</h3>

                <p>
                  De wettelijke medische eisen
                  voor rijgeschiktheid
                  in Nederland.
                </p>

                <a
                  href="https://wetten.overheid.nl/BWBR0011362/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bekijk de wetgeving →
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="appointment" id="afspraak">
          <div className="container appointmentInner">
            <div>
              <h2>
                Uw rijbewijskeuring in Nijmegen
              </h2>

              <p>
                {bookingAvailable
                  ? "Neem contact op om de mogelijkheden en kosten van uw medische rijbewijskeuring te bespreken. Verstuur geen medische gegevens via gewone e-mail."
                  : "Fysieke rijbewijskeuringen zijn momenteel nog niet beschikbaar. Voor geschikte online CBR-verwijzingen kunt u wel een aanvraag indienen."}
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
                href="/#afspraak"
                className="button"
              >
                Vraag uw online keuring aan →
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
              Medische keuringen met persoonlijke
              aandacht en een zorgvuldige
              beoordeling.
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

            <Link href="/rijbewijskeuring-nijmegen">
              Rijbewijskeuring Nijmegen
            </Link>

            <Link href="/cbr-keuring-nijmegen">
              CBR-keuring Nijmegen
            </Link>

            <Link href="/75-plus-rijbewijskeuring-nijmegen">
              75+ rijbewijskeuring
            </Link>

            <Link href="/diabetes-rijbewijskeuring-nijmegen">
              Diabetes rijbewijskeuring
            </Link>

            <Link href="/medicijngebruik-rijbewijskeuring-nijmegen">
              Rijbewijskeuring bij medicijngebruik
            </Link>

            <Link href="/online-cbr-keuring">
              Online CBR-keuring
            </Link>
          </div>

          <div>
            <h3>Informatie</h3>

            <a href="#tarieven">Tarieven</a>

            <a href="#kostenopbouw">
              Opbouw van de kosten
            </a>

            <a href="#werkwijze">Werkwijze</a>

            <a href="#voorbereiding">
              Voorbereiding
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

      <a href="#afspraak" className="mobileAppointment">
        {bookingAvailable
          ? "Afspraak aanvragen"
          : "Bekijk beschikbaarheid"}
      </a>
    </>
  );
}
