import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_BOOKING_ENABLED,
  PHYSICAL_PRACTICE,
} from "../../lib/physical-services";

const pageUrl =
  "https://keurfit.nl/rijbewijskeuring-nijmegen";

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
    title: "Rijbewijskeuring Nijmegen",
    description:
      "Medische rijbewijskeuring in Nijmegen door een BIG-geregistreerd arts. Voor 75-plussers, medische CBR-verwijzingen en geschikte aanvullende artsenformulieren.",
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: "Rijbewijskeuring Nijmegen | KeurFit",
      description:
        "Persoonlijke en zorgvuldige medische rijbewijskeuringen in Nijmegen.",
      url: pageUrl,
      siteName: "KeurFit",
      locale: "nl_NL",
      type: "website",
      images: ["/keurfit-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Rijbewijskeuring Nijmegen | KeurFit",
      description:
        "Medische rijbewijskeuringen door een BIG-geregistreerd arts in Nijmegen.",
      images: ["/keurfit-logo.png"],
    },
  };
}

const services = [
  {
    icon: "75+",
    title: "75+ rijbewijskeuring",
    description:
      "Een medische rijbewijskeuring voor bestuurders vanaf 75 jaar die hun rijbewijs willen verlengen.",
    href: "/75-plus-rijbewijskeuring-nijmegen",
  },
  {
    icon: "CBR",
    title: "Medische CBR-keuring",
    description:
      "Een medische beoordeling naar aanleiding van een verwijzing van het CBR, wanneer een algemeen keurend arts volstaat.",
    href: "/cbr-keuring-nijmegen",
  },
  {
    icon: "03",
    title: "Aanvullende artsenformulieren",
    description:
      "Beoordeling van geschikte aanvullende medische formulieren die door een algemeen keurend arts mogen worden ingevuld.",
    href: "/cbr-keuring-nijmegen",
  },
];

const medicalSituations = [
  {
    title: "Diabetes mellitus",
    description:
      "Medische beoordeling van relevante informatie over diabetes, behandeling en eventuele complicaties.",
    href: "/cbr-keuring-diabetes",
  },
  {
    title: "Medicijngebruik",
    description:
      "Beoordeling van relevante informatie over geneesmiddelen die mogelijk invloed hebben op de rijgeschiktheid.",
    href: "/cbr-keuring-medicijngebruik",
  },
  {
    title: "Hart- en vaatziekten",
    description:
      "Medische beoordeling wanneer het CBR aanvullende informatie vraagt en een algemeen keurend arts volstaat.",
    href: "/cbr-keuring-hart-en-vaatziekten",
  },
  {
    title: "Neurologische aandoeningen",
    description:
      "Afhankelijk van de CBR-verwijzing kan een algemene of specialistische medische beoordeling noodzakelijk zijn.",
  },
  {
    title: "Overige medische aandoeningen",
    description:
      "Vooraf wordt beoordeeld of de gevraagde medische informatie bij KeurFit kan worden verzameld.",
  },
  {
    title: "Aanvullende medische informatie",
    description:
      "Wanneer het CBR aanvullende informatie nodig heeft, bepaalt de verwijzing welke beoordeling moet plaatsvinden.",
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
      "Neem de volledige verwijzing en eventuele bijbehorende formulieren mee.",
  },
  {
    title: "ZorgDomein-codes",
    description:
      "Neem alle ZorgDomein-codes mee die u van het CBR heeft ontvangen.",
  },
  {
    title: "Bril of contactlenzen",
    description:
      "Neem uw bril of contactlenzen mee wanneer u deze gebruikt.",
  },
  {
    title: "Medicatieoverzicht",
    description:
      "Neem een actueel overzicht van uw geneesmiddelen en doseringen mee.",
  },
  {
    title: "Medische documenten",
    description:
      "Neem aanvullende medische informatie mee wanneer hierom wordt gevraagd.",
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
    title: "Verwijzing laten beoordelen",
    description:
      "Vooraf wordt bekeken of de gevraagde medische keuring bij KeurFit kan worden uitgevoerd.",
  },
  {
    title: "Afspraak in Nijmegen",
    description:
      "Wanneer de fysieke dienstverlening beschikbaar is, kunt u een afspraak aanvragen voor een geschikte keuring.",
  },
  {
    title: "Medische rijbewijskeuring",
    description:
      "De arts bespreekt uw gezondheid en voert de vereiste onderzoeken uit voor zover deze binnen de mogelijkheden van KeurFit vallen.",
  },
  {
    title: "Rapportage aan het CBR",
    description:
      "De medische bevindingen worden volgens de geldende procedure aangeleverd. Het CBR neemt de uiteindelijke beslissing over uw rijgeschiktheid.",
  },
];

const faqs = [
  {
    question:
      "Wanneer heb ik een medische rijbewijskeuring nodig?",
    answer:
      "Een medische rijbewijskeuring kan nodig zijn wanneer u vanaf 75 jaar uw rijbewijs wilt verlengen of wanneer het CBR aanvullende medische informatie over uw gezondheid nodig heeft.",
  },
  {
    question:
      "Welke rijbewijskeuringen kan KeurFit uitvoeren?",
    answer:
      "KeurFit richt zich op 75+ rijbewijskeuringen, geschikte medische CBR-verwijzingen en aanvullende artsenformulieren waarvoor een algemeen keurend arts volstaat.",
  },
  {
    question:
      "Kan ik iedere CBR-keuring bij KeurFit laten uitvoeren?",
    answer:
      "Nee. De verwijzing van het CBR bepaalt welke arts de beoordeling mag uitvoeren. Wanneer een specifieke specialist of andere bevoegde arts wordt gevraagd, moet u naar een daarvoor geschikte arts.",
  },
  {
    question:
      "Wat kost een rijbewijskeuring in Nijmegen?",
    answer:
      "De definitieve tarieven voor fysieke rijbewijskeuringen worden bekendgemaakt zodra de praktijk beschikbaar is. Eventuele aanvullende onderzoeken kunnen afzonderlijke kosten met zich meebrengen.",
  },
  {
    question:
      "Hoe lang duurt een rijbewijskeuring?",
    answer:
      "De duur van de afspraak hangt af van uw medische situatie, de ontvangen CBR-formulieren en de onderzoeken die noodzakelijk zijn.",
  },
  {
    question:
      "Wat moet ik meenemen naar mijn rijbewijskeuring?",
    answer:
      "Neem uw identiteitsbewijs, CBR-verwijsbrief, eventuele ZorgDomein-codes, medicatieoverzicht en indien van toepassing uw bril of contactlenzen mee.",
  },
  {
    question:
      "Moet ik stoppen met mijn medicijnen voor de keuring?",
    answer:
      "Nee. Stop of verander uw medicatie niet op eigen initiatief. Bespreek eventuele vragen over uw behandeling met uw behandelend arts.",
  },
  {
    question:
      "Kan ik mijn rijbewijskeuring ook online laten uitvoeren?",
    answer:
      "Voor geschikte medische CBR-verwijzingen kan een online beoordeling mogelijk zijn. Een reguliere 75+ rijbewijskeuring wordt bij KeurFit niet als online videoconsult aangeboden.",
  },
  {
    question:
      "Beslist KeurFit of ik mag blijven autorijden?",
    answer:
      "Nee. De keuringsarts verzamelt en rapporteert de relevante medische bevindingen. Het CBR neemt de uiteindelijke beslissing over uw rijgeschiktheid.",
  },
  {
    question:
      "Waar vindt de rijbewijskeuring in Nijmegen plaats?",
    answer:
      "Het definitieve praktijkadres en informatie over bereikbaarheid, parkeren en toegankelijkheid worden gepubliceerd zodra de fysieke praktijk beschikbaar is.",
  },
  {
    question:
      "Kan ik zonder afspraak langskomen?",
    answer:
      "Fysieke medische keuringen vinden uitsluitend plaats op afspraak, zodra deze dienstverlening beschikbaar is.",
  },
  {
    question:
      "Wanneer moet ik beginnen met mijn rijbewijsverlenging?",
    answer:
      "Begin ruim voordat uw rijbewijs verloopt. De beoordeling door het CBR en eventuele aanvullende onderzoeken kunnen extra tijd kosten.",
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

          {item.href && (
            <Link href={item.href}>
              Meer informatie →
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}

export default function RijbewijskeuringNijmegenPage() {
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
    name: "Rijbewijskeuring Nijmegen",
    description:
      "Informatie over medische rijbewijskeuringen in Nijmegen door een BIG-geregistreerd arts.",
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

            <a href="#keuringen">
              Keuringen
            </a>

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
                Rijbewijskeuring Nijmegen
              </p>

              <span className="eyebrow">
                MEDISCHE RIJBEWIJSKEURINGEN
              </span>

              <h1>
                Rijbewijskeuring in Nijmegen.
                <span>
                  {" "}
                  Goed geregeld.
                </span>
              </h1>

              <p className="lead">
                Heeft u een medische keuring
                nodig voor uw rijbewijs?
                KeurFit richt zich op persoonlijke
                en zorgvuldige rijbewijskeuringen
                door een BIG-geregistreerd arts.
              </p>

              <p
                style={{
                  color: "#52665c",
                  lineHeight: 1.8,
                  maxWidth: 580,
                }}
              >
                Voor 75-plussers, medische
                CBR-verwijzingen en geschikte
                aanvullende artsenformulieren.
                Vooraf wordt beoordeeld of uw
                keuring bij KeurFit kan worden
                uitgevoerd.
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
                  href="#keuringen"
                  className="button secondary"
                >
                  Bekijk de keuringen →
                </a>
              </div>

              <div className="trust">
                <span>
                  ✓ BIG-geregistreerd arts
                </span>

                <span>
                  ✓ Persoonlijke aandacht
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
                Uw rijbewijskeuring.
                Persoonlijk en zorgvuldig.
              </h2>

              {[
                "75+ rijbewijskeuringen",
                "Medische CBR-verwijzingen",
                "Geschikte aanvullende artsenformulieren",
                "Persoonlijke medische beoordeling",
                "Duidelijke uitleg over het vervolg",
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
          id="keuringen"
        >
          <div className="container">
            <span className="eyebrow">
              ONZE RIJBEWIJSKEURINGEN
            </span>

            <h2 className="sectionTitle">
              Welke rijbewijskeuring heeft u nodig?
            </h2>

            <p className="intro">
              Welke medische keuring u nodig
              heeft, hangt af van uw leeftijd,
              medische situatie en de verwijzing
              die u van het CBR heeft ontvangen.
            </p>

            <InformationCards items={services} />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              <strong>Belangrijk:</strong>{" "}
              KeurFit richt zich op beoordelingen
              waarvoor een algemeen keurend arts
              volstaat. Wanneer het CBR een
              specifieke specialist of andere
              bevoegde arts vraagt, moet de
              beoordeling door een daarvoor
              geschikte arts worden uitgevoerd.
            </div>
          </div>
        </section>

        <section
          className="section soft"
          id="medische-aandoeningen"
        >
          <div className="container">
            <span className="eyebrow">
              MEDISCHE CBR-VERWIJZINGEN
            </span>

            <h2 className="sectionTitle">
              Rijbewijskeuring bij een
              medische aandoening
            </h2>

            <p className="intro">
              Het CBR kan aanvullende medische
              informatie vragen wanneer uw
              gezondheid mogelijk invloed heeft
              op uw rijgeschiktheid.
            </p>

            <InformationCards
              items={medicalSituations}
            />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              De genoemde aandoeningen zijn
              voorbeelden. Of een keuring bij
              KeurFit kan worden uitgevoerd,
              hangt af van de specifieke
              CBR-verwijzing, de vereiste
              onderzoeken en de bevoegdheden
              van de keuringsarts.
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
              Hoe werkt een rijbewijskeuring?
            </h2>

            <p className="intro">
              Van uw Gezondheidsverklaring tot
              de uiteindelijke beoordeling
              door het CBR.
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
          id="meenemen"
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
              Zorg ervoor dat u de benodigde
              documenten en hulpmiddelen bij
              zich heeft tijdens uw afspraak.
            </p>

            <InformationCards
              items={preparation}
            />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              <strong>Let op:</strong>{" "}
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
              MEDISCHE BEOORDELING
            </span>

            <h2 className="sectionTitle">
              Wat wordt er onderzocht?
            </h2>

            <p className="intro">
              De inhoud van uw rijbewijskeuring
              is afhankelijk van de medische
              beoordeling die het CBR verlangt.
            </p>

            <div className="cards">
              <article className="card">
                <div className="cardIcon">
                  01
                </div>

                <h3>Algemene gezondheid</h3>

                <p>
                  Bespreking van uw medische
                  voorgeschiedenis, actuele
                  gezondheid en eventuele
                  chronische aandoeningen.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">
                  02
                </div>

                <h3>Gezichtsvermogen</h3>

                <p>
                  Beoordeling van het
                  gezichtsvermogen wanneer
                  dit onderdeel is van het
                  gevraagde CBR-onderzoek.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">
                  03
                </div>

                <h3>Bloeddruk</h3>

                <p>
                  Bloeddrukmeting wanneer
                  dit volgens de medische
                  beoordeling noodzakelijk is.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">
                  04
                </div>

                <h3>Medicijngebruik</h3>

                <p>
                  Bespreking van geneesmiddelen
                  en eventuele relevante
                  bijwerkingen.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">
                  05
                </div>

                <h3>Lichamelijk functioneren</h3>

                <p>
                  Beoordeling van relevante
                  lichamelijke mogelijkheden
                  en eventuele beperkingen,
                  indien vereist.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">
                  06
                </div>

                <h3>Medische rapportage</h3>

                <p>
                  Vastlegging van de relevante
                  medische bevindingen volgens
                  het betreffende CBR-formulier.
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
              DUIDELIJKE TARIEVEN
            </span>

            <h2 className="sectionTitle">
              Wat kost een rijbewijskeuring
              in Nijmegen?
            </h2>

            <div className="priceBox">
              <h3>
                Fysieke medische rijbewijskeuring
              </h3>

              <p>
                De definitieve tarieven worden
                gepubliceerd zodra de fysieke
                praktijk beschikbaar is.
              </p>

              <p>
                De kosten kunnen afhankelijk
                zijn van het type medische
                keuring en de onderzoeken
                die noodzakelijk zijn.
              </p>

              <p>
                De Gezondheidsverklaring,
                het aanvragen van een nieuw
                rijbewijs en eventuele
                aanvullende onderzoeken
                kunnen afzonderlijke kosten
                met zich meebrengen.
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
              van KeurFit richt zich op
              Nijmegen en omliggende plaatsen,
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
                  Informatie over parkeren,
                  openbaar vervoer en
                  bereikbaarheid volgt zodra
                  de praktijklocatie definitief is.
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
                <h3>Op afspraak</h3>

                <p>
                  Medische rijbewijskeuringen
                  vinden uitsluitend plaats
                  op een vooraf bevestigde
                  afspraak.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                ZORGVULDIG EN ONAFHANKELIJK
              </span>

              <h2 className="sectionTitle">
                De arts keurt.
                Het CBR beslist.
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Tijdens uw medische
                rijbewijskeuring verzamelt
                de arts de informatie die
                relevant is voor de beoordeling
                van uw rijgeschiktheid.
              </p>

              <p>
                De medische beoordeling wordt
                onafhankelijk uitgevoerd.
                De keuringsarts neemt niet
                de uiteindelijke beslissing
                over uw rijbewijs.
              </p>

              <p>
                Het CBR beoordeelt de medische
                bevindingen en bepaalt of u
                voldoet aan de geldende eisen
                voor rijgeschiktheid.
              </p>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="online-keuring"
        >
          <div className="container">
            <span className="eyebrow">
              OOK ONLINE BESCHIKBAAR
            </span>

            <h2 className="sectionTitle">
              Liever een online CBR-keuring?
            </h2>

            <p className="intro">
              Voor geschikte medische
              CBR-verwijzingen biedt KeurFit
              ook beoordelingen via een
              persoonlijk videoconsult aan.
              Vooraf wordt beoordeeld of
              onderzoek op afstand mogelijk is.
            </p>

            <div
              style={{
                background: "#edf3ee",
                border: "1px solid #d5e2d8",
                borderRadius: 20,
                padding: 28,
                maxWidth: 580,
                marginTop: 25,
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
                  margin: "20px 0",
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
                    fontSize: 64,
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-3px",
                  }}
                >
                  €49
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
                    marginBottom: 12,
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
                href="/online-cbr-keuring"
                className="button"
                style={{
                  marginTop: 20,
                }}
              >
                Bekijk online keuringen →
              </Link>
            </div>

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              Een reguliere 75+ rijbewijskeuring
              wordt niet als online videoconsult
              aangeboden. Het tarief van €49
              geldt uitsluitend voor geschikte
              online CBR-beoordelingen.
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
              Veelgestelde vragen over
              rijbewijskeuringen in Nijmegen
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
              Alles over uw rijbewijskeuring
            </h2>

            <div className="cards">
              <article className="card">
                <h3>75+ rijbewijskeuring</h3>

                <p>
                  Informatie over de medische
                  keuring voor het verlengen
                  van uw rijbewijs vanaf 75 jaar.
                </p>

                <Link href="/75-plus-rijbewijskeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>CBR-keuring Nijmegen</h3>

                <p>
                  Informatie over medische
                  beoordelingen naar aanleiding
                  van een CBR-verwijzing.
                </p>

                <Link href="/cbr-keuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>ZorgDomein-code</h3>

                <p>
                  Lees meer over het gebruik
                  van ZorgDomein-codes bij
                  medische CBR-beoordelingen.
                </p>

                <Link href="/zorgdomein-code">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>CBR</h3>

                <p>
                  Officiële informatie over
                  rijgeschiktheid, medische
                  keuringen en de
                  Gezondheidsverklaring.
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
                  Bekijk uw persoonlijke
                  dossier en de voortgang
                  van uw aanvraag.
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
                  Informatie over het
                  aanvragen, verlengen
                  en de geldigheidsduur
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
                Uw rijbewijskeuring in Nijmegen
              </h2>

              <p>
                {bookingAvailable
                  ? "Neem contact op om de mogelijkheden voor uw medische rijbewijskeuring te bespreken."
                  : "Fysieke afspraken zijn momenteel nog niet beschikbaar. Bekijk ondertussen de mogelijkheden voor een online medische CBR-beoordeling."}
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

            <p>
              Onderdeel van AestheFit.
            </p>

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

            <Link href="/">
              Home
            </Link>

            <Link href="/rijbewijskeuring-nijmegen">
              Rijbewijskeuring Nijmegen
            </Link>

            <Link href="/75-plus-rijbewijskeuring-nijmegen">
              75+ rijbewijskeuring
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

            <a href="#werkwijze">
              Werkwijze
            </a>

            <a href="#meenemen">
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
