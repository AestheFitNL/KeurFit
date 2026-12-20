import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_BOOKING_ENABLED,
  PHYSICAL_PRACTICE,
} from "../../lib/physical-services";

const pageUrl =
  "https://keurfit.nl/medische-keuring-nijmegen";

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
    title: "Medische keuring Nijmegen",
    description:
      "Medische keuring in Nijmegen door een BIG-geregistreerd arts. Persoonlijke medische beoordelingen, rijbewijskeuringen en geschikte medische formulieren bij KeurFit.",
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: "Medische keuring Nijmegen | KeurFit",
      description:
        "Zorgvuldige en onafhankelijke medische keuringen door een BIG-geregistreerd arts in Nijmegen.",
      url: pageUrl,
      siteName: "KeurFit",
      locale: "nl_NL",
      type: "website",
      images: ["/keurfit-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Medische keuring Nijmegen | KeurFit",
      description:
        "Persoonlijke medische keuringen in Nijmegen.",
      images: ["/keurfit-logo.png"],
    },
  };
}

const services = [
  {
    icon: "01",
    title: "Rijbewijskeuringen",
    description:
      "Medische beoordelingen voor uw rijbewijs, afhankelijk van uw leeftijd, medische situatie en CBR-verwijzing.",
    href: "/rijbewijskeuring-nijmegen",
  },
  {
    icon: "75+",
    title: "75+ rijbewijskeuring",
    description:
      "Medische rijbewijskeuring voor bestuurders vanaf 75 jaar die hun rijbewijs willen verlengen.",
    href: "/75-plus-rijbewijskeuring-nijmegen",
  },
  {
    icon: "CBR",
    title: "Medische CBR-keuring",
    description:
      "Medische beoordelingen naar aanleiding van een CBR-verwijzing waarvoor een algemeen keurend arts volstaat.",
    href: "/cbr-keuring-nijmegen",
  },
  {
    icon: "04",
    title: "Medische artsenformulieren",
    description:
      "Beoordeling van geschikte medische formulieren, afhankelijk van het doel en de eisen van de aanvragende instantie.",
  },
  {
    icon: "05",
    title: "Aanvullende medische beoordeling",
    description:
      "Wanneer aanvullende medische informatie wordt gevraagd, bekijken we vooraf of de beoordeling bij KeurFit kan worden uitgevoerd.",
  },
  {
    icon: "06",
    title: "Online medische CBR-beoordeling",
    description:
      "Voor geschikte CBR-verwijzingen is een medische beoordeling via een persoonlijk videoconsult mogelijk.",
    href: "/online-cbr-keuring",
  },
];

const assessment = [
  {
    title: "Medische voorgeschiedenis",
    description:
      "De arts bespreekt relevante aandoeningen, eerdere behandelingen en uw huidige gezondheid.",
  },
  {
    title: "Actuele gezondheid",
    description:
      "Uw huidige klachten en eventuele lichamelijke beperkingen worden besproken voor zover deze relevant zijn voor de keuring.",
  },
  {
    title: "Medicijngebruik",
    description:
      "De arts bespreekt uw geneesmiddelen, doseringen en eventuele relevante bijwerkingen.",
  },
  {
    title: "Lichamelijk onderzoek",
    description:
      "Afhankelijk van het doel van de keuring kan lichamelijk onderzoek worden uitgevoerd.",
  },
  {
    title: "Medische metingen",
    description:
      "Wanneer dit vereist is en binnen de mogelijkheden van KeurFit valt, worden relevante medische metingen uitgevoerd.",
  },
  {
    title: "Medische rapportage",
    description:
      "De relevante bevindingen worden vastgelegd volgens de eisen van de betreffende medische beoordeling.",
  },
];

const preparation = [
  {
    title: "Geldig identiteitsbewijs",
    description:
      "Neem een geldig identiteitsbewijs mee naar uw afspraak.",
  },
  {
    title: "Medische formulieren",
    description:
      "Neem alle formulieren mee die door de arts moeten worden beoordeeld of ingevuld.",
  },
  {
    title: "Verwijzing of aanvraag",
    description:
      "Neem de brief of aanvraag mee van de instantie die om de medische keuring vraagt.",
  },
  {
    title: "Medicatieoverzicht",
    description:
      "Neem een actueel overzicht van uw geneesmiddelen en doseringen mee.",
  },
  {
    title: "Bril of contactlenzen",
    description:
      "Neem uw bril of contactlenzen mee wanneer deze relevant zijn voor de beoordeling.",
  },
  {
    title: "Aanvullende documenten",
    description:
      "Neem relevante medische documenten mee wanneer deze vooraf zijn gevraagd.",
  },
];

const steps = [
  {
    title: "Bepaal welke keuring u nodig heeft",
    description:
      "Controleer welke medische beoordeling of verklaring door de betreffende instantie wordt gevraagd.",
  },
  {
    title: "Laat uw aanvraag beoordelen",
    description:
      "Vooraf wordt bekeken of de gevraagde medische beoordeling binnen de bevoegdheden en mogelijkheden van KeurFit valt.",
  },
  {
    title: "Ontvang informatie over de keuring",
    description:
      "U ontvangt informatie over de benodigde documenten, de kosten en de voorbereiding.",
  },
  {
    title: "Maak een afspraak",
    description:
      "Wanneer de fysieke dienstverlening beschikbaar is, kunt u een afspraak aanvragen voor een geschikte medische keuring.",
  },
  {
    title: "Medische beoordeling",
    description:
      "De arts bespreekt uw gezondheid en voert de noodzakelijke onderzoeken uit voor zover deze binnen de mogelijkheden van KeurFit vallen.",
  },
  {
    title: "Medische rapportage",
    description:
      "De medische bevindingen worden volgens de geldende procedure vastgelegd en indien van toepassing aangeleverd bij de betreffende instantie.",
  },
];

const faqs = [
  {
    question: "Wat is een medische keuring?",
    answer:
      "Een medische keuring is een beoordeling door een arts waarbij relevante medische informatie wordt verzameld voor een specifiek doel, bijvoorbeeld het beoordelen van uw rijgeschiktheid.",
  },
  {
    question:
      "Welke medische keuringen kan ik bij KeurFit laten uitvoeren?",
    answer:
      "KeurFit richt zich op rijbewijskeuringen en geschikte medische beoordelingen waarvoor een algemeen keurend arts volstaat. Vooraf wordt gecontroleerd of de gevraagde beoordeling kan worden uitgevoerd.",
  },
  {
    question:
      "Wat kost een medische keuring in Nijmegen?",
    answer:
      "De definitieve tarieven worden gepubliceerd zodra de fysieke praktijk beschikbaar is. De kosten kunnen afhankelijk zijn van het type keuring en de vereiste onderzoeken.",
  },
  {
    question:
      "Hoe lang duurt een medische keuring?",
    answer:
      "De duur van de afspraak hangt af van het doel van de keuring, uw medische situatie en de onderzoeken die noodzakelijk zijn.",
  },
  {
    question:
      "Heb ik een verwijzing nodig voor een medische keuring?",
    answer:
      "Dit hangt af van het type keuring. Wanneer een instantie om een medische beoordeling vraagt, is het belangrijk dat de aanvraag en bijbehorende formulieren beschikbaar zijn.",
  },
  {
    question:
      "Kan iedere medische verklaring door KeurFit worden ingevuld?",
    answer:
      "Nee. Sommige verklaringen moeten door een specifiek bevoegde arts of medisch specialist worden opgesteld. Vooraf wordt beoordeeld of KeurFit de betreffende verklaring mag en kan invullen.",
  },
  {
    question:
      "Wat moet ik meenemen naar mijn medische keuring?",
    answer:
      "Neem uw identiteitsbewijs, de aanvraag, relevante medische formulieren, een actueel medicatieoverzicht en eventuele gevraagde hulpmiddelen mee.",
  },
  {
    question:
      "Moet ik nuchter zijn voor mijn medische keuring?",
    answer:
      "Dit hangt af van de onderzoeken die nodig zijn. Volg de specifieke instructies die u voorafgaand aan uw afspraak ontvangt.",
  },
  {
    question:
      "Mag ik mijn medicijnen blijven gebruiken?",
    answer:
      "Stop of verander uw medicatie niet op eigen initiatief. Bespreek eventuele vragen over uw behandeling met uw behandelend arts.",
  },
  {
    question:
      "Is een medische keuring hetzelfde als een behandeling?",
    answer:
      "Nee. Een medische keuring heeft een specifiek beoordelingsdoel en vervangt geen reguliere medische behandeling of controle bij uw huisarts of specialist.",
  },
  {
    question:
      "Kan een medische keuring ook online plaatsvinden?",
    answer:
      "Voor geschikte medische CBR-verwijzingen kan een online beoordeling mogelijk zijn. Wanneer lichamelijk onderzoek noodzakelijk is, kan een fysieke afspraak vereist zijn.",
  },
  {
    question:
      "Wordt mijn medische keuring vergoed?",
    answer:
      "Of een medische keuring wordt vergoed, hangt af van het doel van de keuring en de voorwaarden van uw verzekering of opdrachtgever. Controleer dit vooraf bij de betreffende partij.",
  },
  {
    question:
      "Hoe worden mijn medische gegevens verwerkt?",
    answer:
      "Medische gegevens worden vertrouwelijk behandeld. Alleen gegevens die noodzakelijk zijn voor de betreffende beoordeling worden verwerkt en volgens de geldende regels verstrekt.",
  },
  {
    question:
      "Waar bevindt de praktijk zich in Nijmegen?",
    answer:
      "Het definitieve praktijkadres en informatie over bereikbaarheid worden gepubliceerd zodra de fysieke praktijk beschikbaar is.",
  },
  {
    question:
      "Kan ik zonder afspraak langskomen?",
    answer:
      "Fysieke medische keuringen vinden uitsluitend plaats op een vooraf bevestigde afspraak, zodra de dienstverlening beschikbaar is.",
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

export default function MedischeKeuringNijmegenPage() {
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
    name: "Medische keuring Nijmegen",
    description:
      "Informatie over medische keuringen door een BIG-geregistreerd arts in Nijmegen.",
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
                Medische keuring Nijmegen
              </p>

              <span className="eyebrow">
                MEDISCHE KEURINGEN NIJMEGEN
              </span>

              <h1>
                Medische keuring in Nijmegen.
                <span>
                  {" "}
                  Zorgvuldig en persoonlijk.
                </span>
              </h1>

              <p className="lead">
                Heeft u een medische keuring
                of beoordeling door een arts
                nodig? Bij KeurFit staan
                persoonlijke aandacht,
                onafhankelijkheid en
                zorgvuldigheid centraal.
              </p>

              <p
                style={{
                  color: "#52665c",
                  lineHeight: 1.8,
                  maxWidth: 580,
                }}
              >
                Vooraf wordt bekeken welke
                medische beoordeling u nodig
                heeft en of deze binnen de
                mogelijkheden van KeurFit valt.
                Zo weet u waar u aan toe bent.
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
                  ✓ Onafhankelijke beoordeling
                </span>

                <span>
                  ✓ Persoonlijke aandacht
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
                Uw medische keuring.
                Goed geregeld.
              </h2>

              {[
                "Persoonlijk contact met een arts",
                "Voorafgaande beoordeling",
                "Zorgvuldig medisch onderzoek",
                "Duidelijke informatie over kosten",
                "Vertrouwelijke gegevensverwerking",
                "Onafhankelijke medische rapportage",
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
              MEDISCHE DIENSTVERLENING
            </span>

            <h2 className="sectionTitle">
              Welke medische keuring
              heeft u nodig?
            </h2>

            <p className="intro">
              Een medische keuring kan
              verschillende doelen hebben.
              De inhoud van de beoordeling
              hangt af van de aanvraag en
              de eisen van de betreffende
              instantie.
            </p>

            <InformationCards items={services} />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              <strong>Belangrijk:</strong>{" "}
              Niet iedere medische keuring
              kan door een algemeen keurend
              arts worden uitgevoerd. Sommige
              beoordelingen vereisen een
              specifieke registratie,
              bevoegdheid of medisch specialist.
              Vooraf wordt gecontroleerd of
              KeurFit uw aanvraag kan behandelen.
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
              Wat gebeurt er tijdens
              een medische keuring?
            </h2>

            <p className="intro">
              De arts verzamelt de medische
              informatie die noodzakelijk
              is voor het specifieke doel
              van uw keuring. De inhoud
              verschilt per aanvraag.
            </p>

            <InformationCards
              items={assessment}
            />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              Niet alle genoemde onderzoeken
              zijn onderdeel van iedere
              medische keuring. De vereiste
              onderzoeken worden vooraf
              vastgesteld.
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
              Hoe verloopt uw medische keuring?
            </h2>

            <p className="intro">
              Een duidelijke procedure,
              vanaf uw eerste aanvraag
              tot de medische rapportage.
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
              Wat neemt u mee naar
              uw medische keuring?
            </h2>

            <p className="intro">
              Zorg ervoor dat de benodigde
              documenten en hulpmiddelen
              beschikbaar zijn tijdens
              uw afspraak.
            </p>

            <InformationCards
              items={preparation}
            />

            <div
              className="notice"
              style={{ marginTop: 30 }}
            >
              <strong>Privacy:</strong>{" "}
              Verstuur medische documenten
              en andere gevoelige gegevens
              niet via onbeveiligde e-mail.
              Gebruik uitsluitend de daarvoor
              aangegeven veilige procedure.
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow">
              WAAROM KEURFIT?
            </span>

            <h2 className="sectionTitle">
              Zorgvuldigheid staat centraal
            </h2>

            <div className="cards">
              <article className="card">
                <div className="cardIcon">
                  01
                </div>

                <h3>
                  BIG-geregistreerd arts
                </h3>

                <p>
                  Uw medische beoordeling
                  wordt uitgevoerd door
                  een BIG-geregistreerd arts,
                  binnen de geldende
                  professionele bevoegdheden.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">
                  02
                </div>

                <h3>
                  Onafhankelijke beoordeling
                </h3>

                <p>
                  De medische beoordeling
                  wordt onafhankelijk
                  uitgevoerd, met aandacht
                  voor de relevante medische
                  feiten en geldende eisen.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">
                  03
                </div>

                <h3>
                  Persoonlijke aandacht
                </h3>

                <p>
                  Er is aandacht voor uw
                  medische situatie, uw
                  vragen en het doel van
                  de gevraagde keuring.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">
                  04
                </div>

                <h3>
                  Duidelijke communicatie
                </h3>

                <p>
                  U ontvangt informatie
                  over de voorbereiding,
                  de kosten en het verloop
                  van uw medische beoordeling.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">
                  05
                </div>

                <h3>
                  Vertrouwelijkheid
                </h3>

                <p>
                  Uw medische gegevens
                  worden vertrouwelijk
                  behandeld en uitsluitend
                  verwerkt voor zover dit
                  noodzakelijk is.
                </p>
              </article>

              <article className="card">
                <div className="cardIcon">
                  06
                </div>

                <h3>
                  Zorgvuldige rapportage
                </h3>

                <p>
                  De relevante medische
                  bevindingen worden
                  vastgelegd volgens de
                  eisen van de betreffende
                  beoordeling.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container twoColumns">
            <div>
              <span className="eyebrow">
                ONAFHANKELIJKE GENEESKUNDE
              </span>

              <h2 className="sectionTitle">
                Een medische keuring is
                geen medische behandeling
              </h2>
            </div>

            <div className="aboutText">
              <p>
                Een medische keuring heeft
                een specifiek beoordelingsdoel.
                De arts verzamelt medische
                informatie die relevant is
                voor de betreffende aanvraag.
              </p>

              <p>
                Een medische keuring vervangt
                geen behandeling of reguliere
                medische controle bij uw
                huisarts of medisch specialist.
              </p>

              <p>
                Wanneer tijdens een keuring
                medische bevindingen worden
                vastgesteld die verdere
                beoordeling vereisen, kan
                de arts adviseren contact op
                te nemen met uw behandelend
                arts.
              </p>

              <p>
                Bij medische CBR-keuringen
                neemt het CBR de uiteindelijke
                beslissing over uw
                rijgeschiktheid.
              </p>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="tarieven"
        >
          <div className="container">
            <span className="eyebrow">
              KOSTEN EN TARIEVEN
            </span>

            <h2 className="sectionTitle">
              Wat kost een medische
              keuring in Nijmegen?
            </h2>

            <p className="intro">
              De kosten van een medische
              keuring zijn afhankelijk van
              het type beoordeling en de
              onderzoeken die noodzakelijk
              zijn.
            </p>

            <div className="priceBox">
              <h3>
                Fysieke medische keuringen
              </h3>

              <p>
                De definitieve tarieven
                worden bekendgemaakt zodra
                de fysieke praktijk
                beschikbaar is.
              </p>

              <p>
                Voorafgaand aan uw afspraak
                wordt duidelijk gemaakt
                welke kosten van toepassing
                zijn op uw medische keuring.
              </p>

              <p>
                Eventuele externe onderzoeken
                of kosten van andere instanties
                kunnen afzonderlijk in rekening
                worden gebracht.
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
          className="section soft"
          id="praktijk"
        >
          <div className="container">
            <span className="eyebrow">
              NIJMEGEN EN OMGEVING
            </span>

            <h2 className="sectionTitle">
              Medische keuring dichtbij huis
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
                <h3>Bereikbaarheid</h3>

                <p>
                  Informatie over openbaar
                  vervoer en bereikbaarheid
                  wordt gepubliceerd zodra
                  de locatie definitief is.
                </p>
              </article>

              <article className="card">
                <h3>Parkeergelegenheid</h3>

                <p>
                  Informatie over parkeren
                  bij of in de omgeving van
                  de praktijk volgt zodra
                  het praktijkadres bekend is.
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
                <h3>Openingstijden</h3>

                <p>
                  De openingstijden worden
                  bekendgemaakt zodra de
                  fysieke dienstverlening
                  beschikbaar is.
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

        <section
          className="section"
          id="online-keuring"
        >
          <div className="container">
            <span className="eyebrow">
              ONLINE MEDISCHE BEOORDELING
            </span>

            <h2 className="sectionTitle">
              Een medische CBR-keuring
              vanuit uw eigen huis
            </h2>

            <p className="intro">
              Voor geschikte medische
              CBR-verwijzingen biedt
              KeurFit ook online
              beoordelingen aan via
              een persoonlijk videoconsult.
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
              Het tarief van €49 geldt
              uitsluitend voor geschikte
              online CBR-beoordelingen.
              Niet iedere medische keuring
              kan op afstand worden
              uitgevoerd.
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
              medische keuringen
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
              Informatie over uw medische keuring
            </h2>

            <div className="cards">
              <article className="card">
                <h3>
                  Rijbewijskeuring Nijmegen
                </h3>

                <p>
                  Informatie over medische
                  rijbewijskeuringen in Nijmegen.
                </p>

                <Link href="/rijbewijskeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>
                  75+ rijbewijskeuring
                </h3>

                <p>
                  Alles over uw medische
                  keuring voor het verlengen
                  van uw rijbewijs vanaf 75 jaar.
                </p>

                <Link href="/75-plus-rijbewijskeuring-nijmegen">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>
                  CBR-keuring Nijmegen
                </h3>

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
                <h3>
                  Online CBR-keuring
                </h3>

                <p>
                  Medische beoordeling via
                  videoconsult voor geschikte
                  CBR-verwijzingen.
                </p>

                <Link href="/online-cbr-keuring">
                  Lees meer →
                </Link>
              </article>

              <article className="card">
                <h3>BIG-register</h3>

                <p>
                  Informatie over de registratie
                  van zorgverleners in Nederland.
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
                <h3>CBR</h3>

                <p>
                  Officiële informatie over
                  medische rijgeschiktheid
                  en rijbewijskeuringen.
                </p>

                <a
                  href="https://www.cbr.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bezoek het CBR →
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
                Uw medische keuring
                in Nijmegen
              </h2>

              <p>
                {bookingAvailable
                  ? "Neem contact op om te bespreken of uw medische keuring bij KeurFit kan worden uitgevoerd."
                  : "Fysieke medische keuringen zijn momenteel nog niet beschikbaar. Bekijk ondertussen de mogelijkheden voor een online CBR-beoordeling."}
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

            <Link href="/medische-keuring-nijmegen">
              Medische keuring Nijmegen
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
