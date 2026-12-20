import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_BOOKING_ENABLED,
  PHYSICAL_PRACTICE,
} from "../../lib/physical-services";

const pageUrl =
  "https://keurfit.nl/diabetes-rijbewijskeuring-nijmegen";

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
    title: "Diabetes rijbewijskeuring Nijmegen",
    description:
      "Medische CBR-keuring bij diabetes type 1 of type 2 in Nijmegen. Rijbewijskeuring door een BIG-geregistreerd arts voor geschikte CBR-verwijzingen.",
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: "Diabetes rijbewijskeuring Nijmegen | KeurFit",
      description:
        "Zorgvuldige medische rijbewijskeuring bij diabetes mellitus in Nijmegen.",
      url: pageUrl,
      siteName: "KeurFit",
      locale: "nl_NL",
      type: "website",
      images: ["/keurfit-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Diabetes rijbewijskeuring Nijmegen | KeurFit",
      description:
        "Medische CBR-beoordeling bij diabetes mellitus.",
      images: ["/keurfit-logo.png"],
    },
  };
}

const situations = [
  {
    icon: "01",
    title: "Diabetes type 1",
    description:
      "Medische beoordeling van uw diabetes, insulinebehandeling en relevante informatie over uw rijgeschiktheid.",
  },
  {
    icon: "02",
    title: "Diabetes type 2",
    description:
      "Beoordeling van relevante medische informatie over diabetes type 2, behandeling en eventuele complicaties.",
  },
  {
    icon: "03",
    title: "Insulinegebruik",
    description:
      "Aandacht voor uw insulinebehandeling, het herkennen van hypoglykemieën en relevante medische omstandigheden.",
  },
  {
    icon: "04",
    title: "Diabetesmedicatie",
    description:
      "Beoordeling van uw geneesmiddelen en eventuele risico's die relevant zijn voor de rijgeschiktheid.",
  },
  {
    icon: "05",
    title: "Verlenging van uw rijbewijs",
    description:
      "Een medische beoordeling wanneer het CBR bij verlenging van uw rijbewijs aanvullende informatie over uw diabetes vraagt.",
  },
  {
    icon: "06",
    title: "Aanvullende CBR-verwijzing",
    description:
      "Beoordeling van geschikte aanvullende artsenformulieren wanneer het CBR meer medische informatie nodig heeft.",
  },
];

const assessment = [
  {
    title: "Medische voorgeschiedenis",
    description:
      "De arts bespreekt het type diabetes, de duur van de aandoening en relevante medische ontwikkelingen.",
  },
  {
    title: "Diabetesbehandeling",
    description:
      "Uw huidige behandeling, medicatie, insulinegebruik en eventuele veranderingen worden besproken.",
  },
  {
    title: "Hypoglykemieën",
    description:
      "Er wordt aandacht besteed aan het optreden en herkennen van lage bloedglucosewaarden en eventuele ernstige hypoglykemieën.",
  },
  {
    title: "Glucosecontrole",
    description:
      "Indien relevant worden uw glucosemetingen en beschikbare informatie over de diabetesregulatie besproken.",
  },
  {
    title: "Diabetescomplicaties",
    description:
      "Relevante complicaties, bijvoorbeeld aan ogen, zenuwen, nieren of het hart- en vaatstelsel, worden besproken.",
  },
  {
    title: "Medische rapportage",
    description:
      "De relevante bevindingen worden vastgelegd volgens het betreffende CBR-formulier en de geldende procedure.",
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
      "Neem de volledige verwijzing en eventuele aanvullende formulieren van het CBR mee.",
  },
  {
    title: "ZorgDomein-codes",
    description:
      "Neem alle ZorgDomein-codes mee die bij uw CBR-verwijzing horen.",
  },
  {
    title: "Medicatieoverzicht",
    description:
      "Neem een actueel overzicht van uw geneesmiddelen, insuline en doseringen mee.",
  },
  {
    title: "Glucosegegevens",
    description:
      "Neem relevante glucosemetingen of beschikbare gegevens van uw glucosesensor mee wanneer hierom wordt gevraagd.",
  },
  {
    title: "Aanvullende medische informatie",
    description:
      "Neem relevante medische informatie, zoals beschikbare HbA1c-uitslagen, mee wanneer dit voor uw beoordeling nodig is.",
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
      "Het CBR bepaalt welke medische informatie en onderzoeken noodzakelijk zijn.",
  },
  {
    title: "Verwijzing laten beoordelen",
    description:
      "KeurFit controleert vooraf of een algemeen keurend arts de gevraagde beoordeling mag uitvoeren.",
  },
  {
    title: "Afspraak in Nijmegen",
    description:
      "Wanneer de fysieke dienstverlening beschikbaar is, kunt u een afspraak aanvragen voor een geschikte diabeteskeuring.",
  },
  {
    title: "Medische beoordeling",
    description:
      "De arts bespreekt uw diabetes, behandeling en relevante medische omstandigheden en voert indien vereist onderzoek uit.",
  },
  {
    title: "Rapportage aan het CBR",
    description:
      "De relevante medische bevindingen worden volgens de geldende procedure aangeleverd. Het CBR beslist over uw rijgeschiktheid.",
  },
];

const faqs = [
  {
    question:
      "Heb ik met diabetes altijd een medische rijbewijskeuring nodig?",
    answer:
      "Niet in iedere situatie is dezelfde medische beoordeling nodig. Het CBR bepaalt op basis van uw aanvraag en medische omstandigheden welke informatie of onderzoeken noodzakelijk zijn.",
  },
  {
    question:
      "Kan ik met diabetes type 1 een rijbewijs krijgen?",
    answer:
      "Diabetes type 1 betekent niet automatisch dat u ongeschikt bent om te rijden. Uw rijgeschiktheid wordt beoordeeld aan de hand van de geldende medische eisen en uw individuele situatie.",
  },
  {
    question:
      "Kan ik met diabetes type 2 mijn rijbewijs verlengen?",
    answer:
      "Dat is in veel situaties mogelijk. Het CBR beoordeelt of u voldoet aan de geldende eisen voor rijgeschiktheid en of aanvullende medische informatie nodig is.",
  },
  {
    question:
      "Mag ik autorijden wanneer ik insuline gebruik?",
    answer:
      "Insulinegebruik betekent niet automatisch dat u niet mag autorijden. Onder andere het risico op hypoglykemieën, het herkennen daarvan en uw individuele medische situatie zijn relevant voor de beoordeling.",
  },
  {
    question:
      "Waarom vraagt het CBR naar hypoglykemieën?",
    answer:
      "Een hypoglykemie kan invloed hebben op uw concentratie, reactievermogen en bewustzijn. Daarom kan informatie over het optreden en herkennen van hypoglykemieën belangrijk zijn voor de beoordeling van uw rijgeschiktheid.",
  },
  {
    question:
      "Moet mijn HbA1c worden gemeten voor de keuring?",
    answer:
      "Dit hangt af van de specifieke medische beoordeling. Neem beschikbare recente uitslagen mee wanneer hierom wordt gevraagd. Er wordt niet automatisch bij iedere keuring nieuw bloedonderzoek uitgevoerd.",
  },
  {
    question:
      "Moet ik naar een internist voor mijn diabeteskeuring?",
    answer:
      "Niet iedere diabetesbeoordeling vereist een internist. De CBR-verwijzing bepaalt welk type arts de beoordeling mag uitvoeren. Wanneer een specialist vereist is, kan KeurFit deze beoordeling niet als algemene keuring uitvoeren.",
  },
  {
    question:
      "Moet ik ook naar een oogarts?",
    answer:
      "Het CBR kan afhankelijk van uw medische situatie aanvullende informatie over uw gezichtsvermogen verlangen. Wanneer een oogheelkundige beoordeling nodig is, ontvangt u hiervoor passende instructies.",
  },
  {
    question:
      "Wat kost een diabetes rijbewijskeuring in Nijmegen?",
    answer:
      "De definitieve tarieven voor fysieke diabeteskeuringen worden gepubliceerd zodra de praktijk beschikbaar is. Eventuele aanvullende of specialistische onderzoeken kunnen afzonderlijke kosten met zich meebrengen.",
  },
  {
    question:
      "Hoe lang duurt een diabeteskeuring?",
    answer:
      "De duur hangt af van de CBR-formulieren, uw medische situatie en de onderzoeken die noodzakelijk zijn.",
  },
  {
    question:
      "Moet ik nuchter zijn voor mijn diabeteskeuring?",
    answer:
      "Ga niet op eigen initiatief vasten voor uw rijbewijskeuring. Volg eventuele specifieke medische instructies die u vooraf ontvangt.",
  },
  {
    question:
      "Moet ik mijn diabetesmedicatie aanpassen voor de keuring?",
    answer:
      "Nee. Stop of verander uw diabetesmedicatie of insulinedosering niet op eigen initiatief. Bespreek eventuele vragen hierover met uw behandelend arts.",
  },
  {
    question:
      "Kan mijn diabeteskeuring ook online plaatsvinden?",
    answer:
      "Voor geschikte CBR-verwijzingen kan een medische beoordeling via videoconsult mogelijk zijn. Wanneer lichamelijk of aanvullend onderzoek noodzakelijk is, kan een fysieke afspraak vereist zijn.",
  },
  {
    question:
      "Hoe lang blijft mijn rijbewijs geldig bij diabetes?",
    answer:
      "De geldigheidsduur hangt af van de toepasselijke medische eisen en uw individuele situatie. Het CBR bepaalt de eventuele beperkingen en geldigheidsduur.",
  },
  {
    question:
      "Beslist KeurFit of ik mag blijven autorijden?",
    answer:
      "Nee. KeurFit verzamelt en rapporteert de relevante medische bevindingen. Het CBR neemt de uiteindelijke beslissing over uw rijgeschiktheid.",
  },
  {
    question:
      "Waar vindt de diabeteskeuring in Nijmegen plaats?",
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
            {item.icon || String(index + 1).padStart(2, "0")}
          </div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}

export default function DiabetesRijbewijskeuringNijmegenPage() {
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
    name: "Diabetes rijbewijskeuring Nijmegen",
    description:
      "Informatie over medische CBR-keuringen bij diabetes mellitus in Nijmegen.",
    url: pageUrl,
    inLanguage: "nl-NL",
    isPartOf: {
      "@id": "https://keurfit.nl/#website",
    },
    publisher: {
      "@id": "https://keurfit.nl/#organisatie",
    },
    about: {
      "@type": "MedicalCondition",
      name: "Diabetes mellitus",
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
          name: "Diabetes rijbewijskeuring",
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
                Diabetes
              </p>

              <span className="eyebrow">
                CBR-KEURING BIJ DIABETES
              </span>

              <h1>
                Diabetes rijbewijskeuring in Nijmegen.
                <span> Persoonlijk en zorgvuldig.</span>
              </h1>

              <p className="lead">
                Heeft u diabetes en vraagt het CBR om
                aanvullende medische informatie voor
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
                bij diabetes type 1 en type 2 waarvoor een
                algemeen keurend arts volstaat. Vooraf
                wordt gecontroleerd of uw CBR-verwijzing
                geschikt is voor een keuring bij KeurFit.
              </p>

              <div className="buttons">
                <a href="#afspraak" className="button">
                  {bookingAvailable
                    ? "Vraag uw diabeteskeuring aan"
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
                KEURFIT DIABETESKEURINGEN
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
                Goed geregeld.
              </h2>

              {[
                "Diabetes type 1 en type 2",
                "Beoordeling van geschikte CBR-formulieren",
                "Aandacht voor medicatie en insuline",
                "Bespreking van hypoglykemieën",
                "Persoonlijke medische beoordeling",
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
              DIABETES EN RIJGESCHIKTHEID
            </span>

            <h2 className="sectionTitle">
              Wanneer heeft u een diabeteskeuring nodig?
            </h2>

            <p className="intro">
              Het CBR kan aanvullende medische informatie
              vragen wanneer u diabetes heeft en een
              rijbewijs aanvraagt of verlengt.
              Welke beoordeling noodzakelijk is,
              hangt af van uw individuele situatie.
            </p>

            <InformationCards items={situations} />

            <div className="notice" style={{ marginTop: 30 }}>
              <strong>Belangrijk:</strong>{" "}
              De verwijzing van het CBR bepaalt welk
              type arts uw beoordeling mag uitvoeren.
              Wanneer een internist, oogarts of andere
              specialist vereist is, moet u naar een
              daarvoor geschikte arts.
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                DIABETES TYPE 1
              </span>

              <h2 className="sectionTitle">
                Rijbewijskeuring bij diabetes type 1
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Bij diabetes type 1 is behandeling met
                insuline noodzakelijk. Voor de beoordeling
                van de rijgeschiktheid kunnen onder andere
                uw glucosecontrole en het optreden van
                hypoglykemieën relevant zijn.
              </p>

              <p>
                Tijdens de medische beoordeling wordt
                aandacht besteed aan uw behandeling,
                het herkennen van lage glucosewaarden
                en eventuele complicaties.
              </p>

              <p>
                De aanwezigheid van diabetes type 1
                betekent niet automatisch dat u
                ongeschikt bent om te rijden.
                Het CBR beoordeelt uw individuele
                situatie volgens de geldende eisen.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                DIABETES TYPE 2
              </span>

              <h2 className="sectionTitle">
                Rijbewijskeuring bij diabetes type 2
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Diabetes type 2 kan worden behandeld
                met leefstijlaanpassingen, geneesmiddelen
                en in sommige gevallen insuline.
              </p>

              <p>
                Afhankelijk van uw behandeling en
                medische situatie kan het CBR aanvullende
                informatie nodig hebben over uw diabetes
                en eventuele complicaties.
              </p>

              <p>
                Niet alle diabetesmedicatie heeft
                hetzelfde risico op hypoglykemieën.
                De arts beoordeelt de informatie die
                relevant is voor uw specifieke
                CBR-verwijzing.
              </p>
            </div>
          </div>
        </section>

        <section className="section soft" id="onderzoek">
          <div className="container">
            <span className="eyebrow">
              DE MEDISCHE BEOORDELING
            </span>

            <h2 className="sectionTitle">
              Wat wordt onderzocht tijdens een diabeteskeuring?
            </h2>

            <p className="intro">
              De inhoud van uw medische keuring hangt
              af van uw diabetes, behandeling en de
              informatie die het CBR verlangt.
            </p>

            <InformationCards items={assessment} />

            <div className="notice" style={{ marginTop: 30 }}>
              Niet alle genoemde onderdelen zijn
              noodzakelijk bij iedere diabeteskeuring.
              De specifieke CBR-verwijzing bepaalt
              welke informatie en onderzoeken nodig zijn.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow">
              HYPOGLYKEMIE EN AUTORIJDEN
            </span>

            <h2 className="sectionTitle">
              Waarom zijn lage glucosewaarden belangrijk?
            </h2>

            <p className="intro">
              Een hypoglykemie kan invloed hebben op
              uw concentratie, reactievermogen en
              bewustzijn. Daarom is dit een belangrijk
              aandachtspunt bij bepaalde medische
              rijgeschiktheidsbeoordelingen.
            </p>

            <div className="cards">
              <article className="card">
                <div className="cardIcon">01</div>
                <h3>Herkennen van hypoglykemieën</h3>
                <p>
                  Het tijdig herkennen van symptomen
                  van een lage bloedglucosewaarde
                  kan belangrijk zijn voor veilig
                  verkeersgedrag.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">02</div>
                <h3>Ernstige hypoglykemieën</h3>
                <p>
                  Hypoglykemieën waarbij hulp van
                  anderen noodzakelijk is, kunnen
                  relevant zijn voor de medische
                  beoordeling.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">03</div>
                <h3>Glucosemonitoring</h3>
                <p>
                  Afhankelijk van uw behandeling
                  kunnen glucosemetingen en
                  beschikbare sensorgegevens
                  relevante informatie geven.
                </p>
              </article>
            </div>

            <div className="notice" style={{ marginTop: 30 }}>
              <strong>Veiligheid:</strong>{" "}
              Ga niet autorijden bij een hypoglykemie
              of symptomen daarvan. Ontstaan deze
              klachten tijdens het rijden, stop dan
              zo snel mogelijk op een veilige plaats.
              Volg uw persoonlijke behandelafspraken
              en hervat het rijden pas wanneer dit
              medisch verantwoord is.
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container">
            <span className="eyebrow">
              DIABETESCOMPLICATIES
            </span>

            <h2 className="sectionTitle">
              Aanvullende medische aandachtspunten
            </h2>

            <p className="intro">
              Bepaalde complicaties van diabetes
              kunnen relevant zijn voor de
              beoordeling van uw rijgeschiktheid.
            </p>

            <div className="cards">
              <article className="card">
                <h3>Diabetische retinopathie</h3>
                <p>
                  Afwijkingen aan het netvlies
                  kunnen invloed hebben op het
                  gezichtsvermogen. Aanvullend
                  oogheelkundig onderzoek kan
                  noodzakelijk zijn.
                </p>
              </article>

              <article className="card">
                <h3>Diabetische neuropathie</h3>
                <p>
                  Zenuwschade kan in bepaalde
                  situaties invloed hebben op
                  het gevoel en lichamelijk
                  functioneren.
                </p>
              </article>

              <article className="card">
                <h3>Nierfunctiestoornissen</h3>
                <p>
                  Relevante nierfunctiestoornissen
                  en de gevolgen daarvan kunnen
                  onderdeel zijn van een
                  aanvullende medische beoordeling.
                </p>
              </article>

              <article className="card">
                <h3>Hart- en vaatziekten</h3>
                <p>
                  Bestaande cardiovasculaire
                  aandoeningen kunnen aanleiding
                  zijn voor aanvullende medische
                  informatie of specialistisch onderzoek.
                </p>
              </article>
            </div>

            <div className="notice" style={{ marginTop: 30 }}>
              Een diabetes rijbewijskeuring vervangt
              geen reguliere diabetescontrole bij uw
              huisarts, praktijkondersteuner,
              diabetesverpleegkundige of internist.
            </div>
          </div>
        </section>

        <section className="section" id="werkwijze">
          <div className="container">
            <span className="eyebrow">
              STAP VOOR STAP
            </span>

            <h2 className="sectionTitle">
              Hoe verloopt een diabetes rijbewijskeuring?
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

        <section className="section soft" id="voorbereiding">
          <div className="container">
            <span className="eyebrow">
              GOED VOORBEREID
            </span>

            <h2 className="sectionTitle">
              Wat neemt u mee naar uw diabeteskeuring?
            </h2>

            <p className="intro">
              Zorg ervoor dat de benodigde medische
              documenten en CBR-formulieren beschikbaar
              zijn tijdens uw afspraak.
            </p>

            <InformationCards items={preparation} />

            <div className="notice" style={{ marginTop: 30 }}>
              <strong>Let op:</strong>{" "}
              Stop of verander uw diabetesmedicatie
              of insuline niet op eigen initiatief.
              Verstuur medische documenten en
              ZorgDomein-codes niet via onbeveiligde
              e-mail.
            </div>
          </div>
        </section>

        <section className="section" id="tarieven">
          <div className="container">
            <span className="eyebrow">
              KOSTEN EN TARIEVEN
            </span>

            <h2 className="sectionTitle">
              Wat kost een diabetes rijbewijskeuring in Nijmegen?
            </h2>

            <div className="priceBox">
              <h3>Fysieke diabetes rijbewijskeuring</h3>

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

        <section className="section soft" id="praktijk">
          <div className="container">
            <span className="eyebrow">
              NIJMEGEN EN OMGEVING
            </span>

            <h2 className="sectionTitle">
              Uw diabeteskeuring dichtbij huis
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

        <section className="section" id="online-keuring">
          <div className="container">
            <span className="eyebrow">
              OOK ONLINE BESCHIKBAAR
            </span>

            <h2 className="sectionTitle">
              Kan uw diabeteskeuring ook online?
            </h2>

            <p className="intro">
              Voor geschikte medische CBR-verwijzingen
              bij diabetes kan een beoordeling via
              videoconsult mogelijk zijn. Vooraf wordt
              gecontroleerd of onderzoek op afstand
              geschikt is voor uw specifieke verwijzing.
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
                ONLINE CBR-KEURING BIJ DIABETES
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
                href="/cbr-keuring-diabetes"
                className="button"
                style={{ marginTop: 20 }}
              >
                Bekijk online diabeteskeuring →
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

        <section className="section soft">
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
          className="section"
          id="veelgestelde-vragen"
        >
          <div className="container">
            <span className="eyebrow">
              VEELGESTELDE VRAGEN
            </span>

            <h2 className="sectionTitle">
              Veelgestelde vragen over diabetes en uw rijbewijs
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
              Informatie over diabetes en rijbewijskeuringen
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
                <h3>Online diabeteskeuring</h3>
                <p>
                  Online medische beoordeling voor
                  geschikte CBR-verwijzingen bij diabetes.
                </p>

                <Link href="/cbr-keuring-diabetes">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>CBR</h3>
                <p>
                  Officiële informatie over diabetes,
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
            </div>
          </div>
        </section>

        <section className="appointment" id="afspraak">
          <div className="container appointmentInner">
            <div>
              <h2>
                Uw diabetes rijbewijskeuring in Nijmegen
              </h2>

              <p>
                {bookingAvailable
                  ? "Neem contact op om te bespreken of uw medische CBR-verwijzing bij KeurFit kan worden beoordeeld. Verstuur geen medische gegevens via gewone e-mail."
                  : "Fysieke diabeteskeuringen zijn momenteel nog niet beschikbaar. Bekijk ondertussen de mogelijkheden voor een online medische CBR-beoordeling."}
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
                href="/cbr-keuring-diabetes"
                className="button"
              >
                Bekijk online diabeteskeuring →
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
