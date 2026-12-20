import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_BOOKING_ENABLED,
  PHYSICAL_PRACTICE,
} from "../../lib/physical-services";

const pageUrl =
  "https://keurfit.nl/medicijngebruik-rijbewijskeuring-nijmegen";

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
    title: "Medicijngebruik rijbewijskeuring Nijmegen",
    description:
      "Medische CBR-keuring bij medicijngebruik in Nijmegen. Persoonlijke beoordeling door een BIG-geregistreerd arts voor geschikte CBR-verwijzingen.",
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title:
        "Medicijngebruik rijbewijskeuring Nijmegen | KeurFit",
      description:
        "Medische beoordeling van medicijngebruik en rijgeschiktheid voor geschikte CBR-verwijzingen in Nijmegen.",
      url: pageUrl,
      siteName: "KeurFit",
      locale: "nl_NL",
      type: "website",
      images: ["/keurfit-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title:
        "Medicijngebruik rijbewijskeuring Nijmegen | KeurFit",
      description:
        "Informatie over medische CBR-keuringen bij medicijngebruik.",
      images: ["/keurfit-logo.png"],
    },
  };
}

const situations = [
  {
    title: "Antidepressiva",
    description:
      "Medische beoordeling wanneer het CBR aanvullende informatie vraagt over uw antidepressiva, behandeling en eventuele bijwerkingen.",
  },
  {
    title: "Slaap- en kalmeringsmiddelen",
    description:
      "Beoordeling van relevante informatie over geneesmiddelen die invloed kunnen hebben op alertheid, concentratie en reactievermogen.",
  },
  {
    title: "ADHD-medicatie",
    description:
      "Aanvullende medische informatie over uw behandeling wanneer het CBR hierom vraagt.",
  },
  {
    title: "Sterke pijnstillers",
    description:
      "Beoordeling van relevante informatie over pijnmedicatie, waaronder opioïden, wanneer dit onderdeel is van uw CBR-verwijzing.",
  },
  {
    title: "Neurologische medicatie",
    description:
      "Medische beoordeling van relevante medicatie en de onderliggende aandoening, voor zover een algemeen keurend arts hiervoor bevoegd is.",
  },
  {
    title: "Combinatie van geneesmiddelen",
    description:
      "Aandacht voor het gebruik van meerdere geneesmiddelen en eventuele gecombineerde effecten die relevant zijn voor de rijgeschiktheid.",
  },
];

const assessment = [
  {
    title: "Actueel medicatiegebruik",
    description:
      "De arts bespreekt welke geneesmiddelen u gebruikt, in welke dosering en hoe vaak u deze inneemt.",
  },
  {
    title: "Reden van medicijngebruik",
    description:
      "De medische aandoening waarvoor u wordt behandeld kan relevant zijn voor de beoordeling van uw rijgeschiktheid.",
  },
  {
    title: "Duur van de behandeling",
    description:
      "Er wordt aandacht besteed aan de duur van uw behandeling en eventuele recente veranderingen in uw medicatie.",
  },
  {
    title: "Bijwerkingen",
    description:
      "Relevante bijwerkingen, zoals slaperigheid, duizeligheid of concentratieproblemen, worden besproken.",
  },
  {
    title: "Dagelijks functioneren",
    description:
      "Afhankelijk van de CBR-verwijzing wordt besproken of uw aandoening of medicatie invloed heeft op uw dagelijks functioneren.",
  },
  {
    title: "Medische rapportage",
    description:
      "De relevante medische bevindingen worden vastgelegd volgens het betreffende CBR-formulier en de geldende procedure.",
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
    title: "Actueel medicatieoverzicht",
    description:
      "Vraag indien nodig een actueel medicatieoverzicht op bij uw apotheek.",
  },
  {
    title: "Informatie over doseringen",
    description:
      "Zorg dat duidelijk is welke doseringen u gebruikt en op welke momenten u uw geneesmiddelen inneemt.",
  },
  {
    title: "Aanvullende medische documenten",
    description:
      "Neem relevante medische informatie van uw behandelend arts mee wanneer dit vooraf is gevraagd.",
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
      "Het CBR bepaalt welke aanvullende medische informatie of onderzoeken noodzakelijk zijn.",
  },
  {
    title: "Voorafgaande beoordeling",
    description:
      "KeurFit controleert of de gevraagde medische beoordeling door een algemeen keurend arts mag worden uitgevoerd.",
  },
  {
    title: "Afspraak in Nijmegen",
    description:
      "Wanneer de fysieke dienstverlening beschikbaar is, kunt u een afspraak aanvragen voor een geschikte medische beoordeling.",
  },
  {
    title: "Medische rijbewijskeuring",
    description:
      "De arts bespreekt uw medicatie, medische voorgeschiedenis en relevante bijwerkingen en verricht indien vereist onderzoek.",
  },
  {
    title: "Rapportage aan het CBR",
    description:
      "De relevante medische bevindingen worden volgens de geldende procedure aangeleverd bij het CBR.",
  },
];

const faqs = [
  {
    question:
      "Heb ik bij medicijngebruik altijd een rijbewijskeuring nodig?",
    answer:
      "Nee. Niet ieder geneesmiddel heeft gevolgen voor de rijgeschiktheid en niet iedere situatie vereist een medische keuring. Het CBR bepaalt welke aanvullende informatie nodig is.",
  },
  {
    question:
      "Welke medicijnen kunnen invloed hebben op mijn rijgeschiktheid?",
    answer:
      "Onder andere bepaalde slaapmiddelen, kalmeringsmiddelen, antidepressiva, sterke pijnstillers en neurologische geneesmiddelen kunnen invloed hebben op het rijvermogen. Dit verschilt per geneesmiddel, dosering en individuele situatie.",
  },
  {
    question:
      "Mag ik autorijden als ik antidepressiva gebruik?",
    answer:
      "Dit hangt af van het specifieke geneesmiddel, de dosering, de duur van het gebruik, eventuele bijwerkingen en uw medische situatie. Raadpleeg uw arts, apotheker en de toepasselijke rijadviezen.",
  },
  {
    question:
      "Mag ik autorijden als ik ADHD-medicatie gebruik?",
    answer:
      "ADHD-medicatie betekent niet automatisch dat u ongeschikt bent om te rijden. De beoordeling hangt af van uw behandeling, eventuele bijwerkingen, de onderliggende aandoening en de geldende medische eisen.",
  },
  {
    question:
      "Mag ik autorijden met slaapmiddelen?",
    answer:
      "Slaapmiddelen kunnen het reactievermogen en de alertheid verminderen. De rijadviezen verschillen per geneesmiddel, dosering en tijdstip van inname. Raadpleeg uw apotheker voor het specifieke advies.",
  },
  {
    question:
      "Mag ik autorijden als ik sterke pijnstillers gebruik?",
    answer:
      "Dit hangt onder andere af van het gebruikte geneesmiddel, de dosering, de duur van de behandeling en eventuele bijwerkingen. Volg de specifieke rijadviezen van uw arts en apotheker.",
  },
  {
    question:
      "Wat betekent een gele waarschuwingssticker op mijn medicijnen?",
    answer:
      "Een gele waarschuwingssticker geeft aan dat het geneesmiddel het reactievermogen kan beïnvloeden. De sticker geeft op zichzelf geen volledig of persoonlijk rijadvies. Vraag uw apotheker naar de regels voor uw geneesmiddel.",
  },
  {
    question:
      "Moet ik stoppen met mijn medicijnen voor de keuring?",
    answer:
      "Nee. Stop of verander uw medicatie niet op eigen initiatief. Bespreek eventuele wijzigingen uitsluitend met uw behandelend arts.",
  },
  {
    question:
      "Moet ik een medicatieoverzicht meenemen?",
    answer:
      "Een actueel medicatieoverzicht is belangrijk voor een zorgvuldige beoordeling. U kunt dit indien nodig opvragen bij uw apotheek.",
  },
  {
    question:
      "Moet ik naar een medisch specialist?",
    answer:
      "Dit hangt af van de specifieke CBR-verwijzing. Wanneer een psychiater, neuroloog of andere specialist vereist is, kan KeurFit de beoordeling niet als algemene medische keuring uitvoeren.",
  },
  {
    question:
      "Wordt er bloedonderzoek uitgevoerd tijdens de keuring?",
    answer:
      "Niet iedere medische beoordeling bij medicijngebruik vereist bloedonderzoek. De specifieke CBR-verwijzing bepaalt welke onderzoeken noodzakelijk zijn.",
  },
  {
    question:
      "Wat kost een rijbewijskeuring bij medicijngebruik in Nijmegen?",
    answer:
      "De definitieve tarieven worden gepubliceerd zodra de fysieke praktijk beschikbaar is. De kosten kunnen afhangen van de gevraagde beoordeling en eventuele aanvullende onderzoeken.",
  },
  {
    question:
      "Hoe lang duurt een medische keuring bij medicijngebruik?",
    answer:
      "De duur hangt af van uw medische situatie, de betreffende CBR-formulieren en de vereiste onderzoeken.",
  },
  {
    question:
      "Kan mijn keuring ook online plaatsvinden?",
    answer:
      "Voor geschikte CBR-verwijzingen kan een medische beoordeling via videoconsult mogelijk zijn. Vooraf wordt gecontroleerd of onderzoek op afstand is toegestaan en medisch verantwoord is.",
  },
  {
    question:
      "Beslist KeurFit of ik mag blijven autorijden?",
    answer:
      "Nee. De keuringsarts verzamelt en rapporteert de relevante medische informatie. Het CBR neemt de uiteindelijke beslissing over uw rijgeschiktheid.",
  },
  {
    question:
      "Waar vindt de rijbewijskeuring in Nijmegen plaats?",
    answer:
      "Het definitieve praktijkadres en informatie over bereikbaarheid worden gepubliceerd zodra de fysieke praktijk beschikbaar is.",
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

export default function MedicijngebruikRijbewijskeuringNijmegenPage() {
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
    name: "Medicijngebruik rijbewijskeuring Nijmegen",
    description:
      "Informatie over medische CBR-keuringen bij medicijngebruik in Nijmegen.",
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
          item: "https://keurfit.nl/rijbewijskeuring-nijmegen",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Medicijngebruik rijbewijskeuring",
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

            <Link href="/rijbewijskeuring-nijmegen">
              Rijbewijskeuringen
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
                <Link href="/rijbewijskeuring-nijmegen">
                  Rijbewijskeuringen
                </Link>
                {" / "}
                Medicijngebruik
              </p>

              <span className="eyebrow">
                CBR-KEURING BIJ MEDICIJNGEBRUIK
              </span>

              <h1>
                Rijbewijskeuring bij medicijngebruik in Nijmegen.
                <span> Persoonlijk en zorgvuldig.</span>
              </h1>

              <p className="lead">
                Gebruikt u medicijnen en vraagt het CBR
                om aanvullende medische informatie voor
                uw rijbewijs?
              </p>

              <p
                style={{
                  color: "#52665c",
                  lineHeight: 1.8,
                  maxWidth: 580,
                }}
              >
                KeurFit richt zich op medische beoordelingen
                bij medicijngebruik waarvoor een algemeen
                keurend arts volstaat. Vooraf wordt
                gecontroleerd of uw CBR-verwijzing geschikt
                is voor een keuring bij KeurFit.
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
                <span>✓ Persoonlijke beoordeling</span>
                <span>✓ Duidelijke werkwijze</span>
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
                Uw medicatie.
                Uw medische rijbewijskeuring.
              </h2>

              {[
                "Beoordeling van geschikte CBR-formulieren",
                "Bespreking van uw medicatiegebruik",
                "Aandacht voor relevante bijwerkingen",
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

        <section className="section" id="voor-wie">
          <div className="container">
            <span className="eyebrow">
              MEDICIJNEN EN RIJGESCHIKTHEID
            </span>

            <h2 className="sectionTitle">
              Wanneer is een keuring bij medicijngebruik nodig?
            </h2>

            <p className="intro">
              Sommige geneesmiddelen kunnen invloed hebben
              op het reactievermogen, de concentratie of
              het bewustzijn. Het CBR kan daarom in
              bepaalde situaties aanvullende medische
              informatie verlangen.
            </p>

            <InformationCards items={situations} />

            <div className="notice" style={{ marginTop: 30 }}>
              <strong>Belangrijk:</strong>{" "}
              De genoemde medicijngroepen zijn voorbeelden.
              Niet ieder geneesmiddel vereist een keuring.
              Uw specifieke CBR-verwijzing bepaalt welke
              beoordeling noodzakelijk is en welk type
              arts deze mag uitvoeren.
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                MEDICIJNGEBRUIK EN AUTORIJDEN
              </span>

              <h2 className="sectionTitle">
                Welke invloed kunnen medicijnen hebben
                op uw rijvermogen?
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Geneesmiddelen kunnen verschillende
                effecten hebben op het lichaam.
                Sommige medicijnen kunnen slaperigheid,
                duizeligheid, wazig zien of
                concentratieproblemen veroorzaken.
              </p>

              <p>
                De invloed op het rijvermogen hangt
                onder andere af van het geneesmiddel,
                de dosering, het moment van inname
                en de duur van de behandeling.
              </p>

              <p>
                Ook de combinatie met andere medicijnen,
                alcohol en de onderliggende medische
                aandoening kan relevant zijn.
              </p>

              <p>
                Raadpleeg uw arts of apotheker voor
                een specifiek rijadvies. Ga niet rijden
                wanneer uw alertheid of reactievermogen
                verminderd is.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="onderzoek">
          <div className="container">
            <span className="eyebrow">
              DE MEDISCHE BEOORDELING
            </span>

            <h2 className="sectionTitle">
              Wat wordt onderzocht tijdens een
              keuring bij medicijngebruik?
            </h2>

            <p className="intro">
              De inhoud van de medische keuring hangt
              af van uw medicatie, medische situatie
              en de informatie die het CBR verlangt.
            </p>

            <InformationCards items={assessment} />

            <div className="notice" style={{ marginTop: 30 }}>
              Niet alle genoemde onderdelen zijn
              noodzakelijk bij iedere medische keuring.
              De betreffende CBR-verwijzing bepaalt
              welke informatie en onderzoeken nodig zijn.
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container">
            <span className="eyebrow">
              VERSCHILLENDE MEDICIJNGROEPEN
            </span>

            <h2 className="sectionTitle">
              Rijgeschiktheid bij verschillende
              soorten medicatie
            </h2>

            <div className="cards">
              <article className="card">
                <div className="cardIcon">01</div>

                <h3>Antidepressiva en psychiatrische medicatie</h3>

                <p>
                  Bij bepaalde antidepressiva en andere
                  psychiatrische geneesmiddelen kunnen
                  bijwerkingen relevant zijn voor het
                  rijvermogen. Ook de onderliggende
                  aandoening kan van belang zijn.
                </p>

                <p>
                  Wanneer het CBR een psychiatrische
                  beoordeling verlangt, moet deze door
                  een daarvoor geschikte specialist
                  worden uitgevoerd.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">02</div>

                <h3>Slaapmiddelen en benzodiazepinen</h3>

                <p>
                  Slaap- en kalmeringsmiddelen kunnen
                  invloed hebben op de alertheid en
                  het reactievermogen, ook na het
                  moment van inname.
                </p>

                <p>
                  De toepasselijke rijadviezen verschillen
                  per geneesmiddel, dosering en
                  gebruikspatroon.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">03</div>

                <h3>ADHD-medicatie</h3>

                <p>
                  Bij een medische beoordeling rondom
                  ADHD kunnen de behandeling, eventuele
                  bijwerkingen en het dagelijks
                  functioneren relevant zijn.
                </p>

                <p>
                  De CBR-verwijzing bepaalt of een
                  algemene of specialistische
                  beoordeling noodzakelijk is.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">04</div>

                <h3>Opioïden en andere pijnstillers</h3>

                <p>
                  Bepaalde pijnstillers kunnen
                  slaperigheid en een verminderd
                  reactievermogen veroorzaken.
                </p>

                <p>
                  De beoordeling hangt af van het
                  specifieke geneesmiddel, de dosering,
                  de behandeling en de geldende
                  medische eisen.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">05</div>

                <h3>Anti-epileptica</h3>

                <p>
                  Bij anti-epileptica kunnen zowel de
                  medicatie als de onderliggende
                  neurologische aandoening relevant
                  zijn voor de rijgeschiktheid.
                </p>

                <p>
                  Wanneer neurologisch specialistisch
                  onderzoek vereist is, kan een algemene
                  medische keuring dit niet vervangen.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">06</div>

                <h3>Meerdere geneesmiddelen</h3>

                <p>
                  Het gelijktijdig gebruiken van
                  verschillende geneesmiddelen kan
                  invloed hebben op bijwerkingen
                  en het dagelijks functioneren.
                </p>

                <p>
                  Een actueel en volledig
                  medicatieoverzicht is daarom
                  belangrijk voor de beoordeling.
                </p>
              </article>
            </div>

            <div className="notice" style={{ marginTop: 30 }}>
              Deze informatie is algemeen en vormt geen
              persoonlijk rijadvies. Controleer de
              specifieke rijadviezen voor uw geneesmiddelen
              bij uw arts of apotheker.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                MEDISCHE VEILIGHEID
              </span>

              <h2 className="sectionTitle">
                Medicatie starten, wijzigen of stoppen
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Bij het starten van bepaalde geneesmiddelen
                of het wijzigen van een dosering kunnen
                nieuwe of veranderde bijwerkingen ontstaan.
              </p>

              <p>
                Afhankelijk van het geneesmiddel kan
                tijdelijk een beperking voor autorijden
                gelden. Uw arts of apotheker kan u
                informeren over het specifieke rijadvies.
              </p>

              <p>
                Stop of verander uw medicatie niet om
                een medische rijbewijskeuring te kunnen
                doorlopen. Wijzigingen in uw behandeling
                moeten altijd worden besproken met
                uw behandelend arts.
              </p>

              <p>
                Een medische CBR-keuring vervangt geen
                reguliere medische behandeling of
                medicatiecontrole.
              </p>
            </div>
          </div>
        </section>

        <section className="section soft" id="werkwijze">
          <div className="container">
            <span className="eyebrow">
              STAP VOOR STAP
            </span>

            <h2 className="sectionTitle">
              Hoe verloopt een rijbewijskeuring
              bij medicijngebruik?
            </h2>

            <p className="intro">
              Van uw Gezondheidsverklaring tot
              de uiteindelijke beoordeling door het CBR.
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

        <section className="section" id="voorbereiding">
          <div className="container">
            <span className="eyebrow">
              GOED VOORBEREID
            </span>

            <h2 className="sectionTitle">
              Wat neemt u mee naar uw medische keuring?
            </h2>

            <p className="intro">
              Zorg ervoor dat de benodigde medische
              documenten, CBR-formulieren en informatie
              over uw medicatie beschikbaar zijn.
            </p>

            <InformationCards items={preparation} />

            <div className="notice" style={{ marginTop: 30 }}>
              <strong>Privacy:</strong>{" "}
              Verstuur medische documenten,
              medicatieoverzichten en ZorgDomein-codes
              niet via onbeveiligde e-mail.
              Gebruik uitsluitend de daarvoor
              aangegeven veilige procedure.
            </div>
          </div>
        </section>

        <section className="section soft" id="tarieven">
          <div className="container">
            <span className="eyebrow">
              KOSTEN EN TARIEVEN
            </span>

            <h2 className="sectionTitle">
              Wat kost een rijbewijskeuring bij
              medicijngebruik in Nijmegen?
            </h2>

            <div className="priceBox">
              <h3>Fysieke medische CBR-keuring</h3>

              <p>
                De definitieve tarieven worden
                gepubliceerd zodra de fysieke
                praktijk beschikbaar is.
              </p>

              <p>
                De kosten kunnen afhankelijk zijn
                van de gevraagde medische beoordeling,
                de benodigde onderzoeken en eventuele
                aanvullende formulieren.
              </p>

              <p>
                Kosten voor de Gezondheidsverklaring,
                het aanvragen van een rijbewijs en
                eventuele externe specialistische
                onderzoeken kunnen afzonderlijk
                in rekening worden gebracht.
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
              Uw medische rijbewijskeuring dichtbij huis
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
                  Medische rijbewijskeuringen vinden
                  uitsluitend plaats op een vooraf
                  bevestigde afspraak.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section soft" id="online-keuring">
          <div className="container">
            <span className="eyebrow">
              OOK ONLINE BESCHIKBAAR
            </span>

            <h2 className="sectionTitle">
              Kan uw keuring bij medicijngebruik
              ook online plaatsvinden?
            </h2>

            <p className="intro">
              Voor geschikte medische CBR-verwijzingen
              bij medicijngebruik kan een beoordeling
              via videoconsult mogelijk zijn.
              Vooraf wordt gecontroleerd of onderzoek
              op afstand is toegestaan en geschikt is
              voor uw specifieke verwijzing.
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
                ONLINE CBR-KEURING BIJ MEDICIJNGEBRUIK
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
                href="/cbr-keuring-medicijngebruik"
                className="button"
                style={{ marginTop: 20 }}
              >
                Bekijk online CBR-keuring →
              </Link>
            </div>

            <div className="notice" style={{ marginTop: 30 }}>
              Het tarief van €49 geldt uitsluitend
              voor geschikte online CBR-beoordelingen.
              Wanneer lichamelijk of specialistisch
              onderzoek noodzakelijk is, kan een
              fysieke afspraak vereist zijn.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                MEDISCHE ONAFHANKELIJKHEID
              </span>

              <h2 className="sectionTitle">
                De arts keurt.
                Het CBR beslist.
              </h2>
            </div>

            <div className="aboutText">
              <p>
                De keuringsarts verzamelt de medische
                informatie die noodzakelijk is voor
                de beoordeling van uw rijgeschiktheid.
              </p>

              <p>
                De arts rapporteert de relevante
                medische bevindingen onafhankelijk
                en volgens de geldende procedure.
              </p>

              <p>
                Het CBR neemt de uiteindelijke
                beslissing over uw rijgeschiktheid,
                eventuele beperkingen en de
                geldigheidsduur van uw rijbewijs.
              </p>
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
              Veelgestelde vragen over medicijngebruik
              en uw rijbewijs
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
              Informatie over medicijnen en rijgeschiktheid
            </h2>

            <div className="cards">
              <article className="card">
                <h3>Rijbewijskeuring Nijmegen</h3>

                <p>
                  Informatie over fysieke medische
                  rijbewijskeuringen bij KeurFit.
                </p>

                <Link href="/rijbewijskeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>CBR-keuring Nijmegen</h3>

                <p>
                  Medische beoordelingen naar aanleiding
                  van een CBR-verwijzing.
                </p>

                <Link href="/cbr-keuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>Online keuring bij medicijngebruik</h3>

                <p>
                  Online medische beoordeling voor
                  geschikte CBR-verwijzingen.
                </p>

                <Link href="/cbr-keuring-medicijngebruik">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>CBR</h3>

                <p>
                  Officiële informatie over medicijngebruik,
                  medische rijgeschiktheid en uw rijbewijs.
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
                <h3>Rij veilig met medicijnen</h3>

                <p>
                  Informatie over geneesmiddelen
                  en hun mogelijke invloed op
                  de rijvaardigheid.
                </p>

                <a
                  href="https://www.rijveiligmetmedicijnen.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bekijk medicijninformatie →
                </a>
              </article>

              <article className="card">
                <h3>Apotheek.nl</h3>

                <p>
                  Informatie over geneesmiddelen,
                  bijwerkingen en medicijngebruik
                  in het verkeer.
                </p>

                <a
                  href="https://www.apotheek.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bezoek Apotheek.nl →
                </a>
              </article>

              <article className="card">
                <h3>Regeling eisen geschiktheid 2000</h3>

                <p>
                  De wettelijke medische eisen
                  voor rijgeschiktheid in Nederland.
                </p>

                <a
                  href="https://wetten.overheid.nl/BWBR0011362/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bekijk de wetgeving →
                </a>
              </article>

              <article className="card">
                <h3>ZorgDomein-code</h3>

                <p>
                  Informatie over ZorgDomein-codes
                  bij medische CBR-verwijzingen.
                </p>

                <Link href="/zorgdomein-code">
                  Lees meer →
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="appointment" id="afspraak">
          <div className="container appointmentInner">
            <div>
              <h2>
                Uw rijbewijskeuring bij medicijngebruik
                in Nijmegen
              </h2>

              <p>
                {bookingAvailable
                  ? "Neem contact op om te bespreken of uw medische CBR-verwijzing bij KeurFit kan worden beoordeeld. Verstuur geen medische gegevens via gewone e-mail."
                  : "Fysieke rijbewijskeuringen zijn momenteel nog niet beschikbaar. Bekijk ondertussen de mogelijkheden voor een online medische CBR-beoordeling."}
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
                href="/cbr-keuring-medicijngebruik"
                className="button"
              >
                Bekijk online CBR-keuring →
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

            <a href="#onderzoek">Medisch onderzoek</a>
            <a href="#werkwijze">Werkwijze</a>
            <a href="#voorbereiding">Voorbereiding</a>
            <a href="#tarieven">Tarieven</a>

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
