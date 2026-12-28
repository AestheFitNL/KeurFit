import Image from "next/image";
import Link from "next/link";

const pageUrl = "https://keurfit.nl/online-cbr-keuring";
const logo = "/keurfit-logo-v3.png";

const title = "Online CBR-rijbewijskeuring voor €49";

const description =
  "Vraag uw online CBR-rijbewijskeuring aan bij KeurFit. Videoconsult met een BIG-geregistreerd arts voor geschikte CBR-verwijzingen. Gratis voorafgaande beoordeling. Tarief €49 inclusief btw.";

export const metadata = {
  title,
  description,

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    title: `${title} | KeurFit`,
    description,
    url: pageUrl,
    siteName: "KeurFit",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url: logo,
        alt: "KeurFit online CBR-rijbewijskeuring",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${title} | KeurFit`,
    description,
    images: [logo],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const questions = [
  {
    question:
      "Kan ik mijn CBR-rijbewijskeuring online laten uitvoeren?",
    answer:
      "Sommige medische CBR-beoordelingen kunnen via een videoconsult plaatsvinden. Dit hangt af van uw verwijzing, het artsenformulier en de noodzaak van lichamelijk onderzoek. KeurFit beoordeelt iedere aanvraag vooraf.",
  },
  {
    question:
      "Wat kost een online CBR-rijbewijskeuring?",
    answer:
      "Een online CBR-consult bij KeurFit kost €49 inclusief 21% btw. De voorafgaande beoordeling van uw aanvraag is gratis. Eventuele externe kosten, zoals de Gezondheidsverklaring of aanvullend onderzoek, zijn niet inbegrepen.",
    href: "/cbr-keuring-kosten",
    linkText: "Meer informatie over de kosten",
  },
  {
    question:
      "Moet ik direct betalen?",
    answer:
      "Nee. U dient eerst een aanvraag in. Wanneer uw aanvraag geschikt is voor een online beoordeling, ontvangt u een betaallink. Uw afspraak wordt na betaling en bevestiging definitief.",
  },
  {
    question:
      "Kan ik vanuit heel Nederland een online keuring aanvragen?",
    answer:
      "Ja. Voor geschikte CBR-verwijzingen biedt KeurFit videoconsulten aan vanuit heel Nederland. U heeft een apparaat met camera, microfoon en internetverbinding nodig.",
  },
  {
    question:
      "Heb ik een ZorgDomein-code nodig?",
    answer:
      "U heeft de relevante CBR-verwijzing nodig. Wanneer het CBR ZorgDomein-codes heeft verstrekt, houdt u deze bij de hand. Daarmee kan de arts toegang krijgen tot de betreffende digitale formulieren.",
    href: "/zorgdomein-code",
    linkText: "Meer informatie over uw ZorgDomein-code",
  },
  {
    question:
      "Kan een rijbewijskeuring voor 75-plussers online?",
    answer:
      "Een standaard 75+-rijbewijskeuring vereist doorgaans lichamelijk onderzoek. KeurFit biedt deze standaardkeuring momenteel niet online aan.",
  },
  {
    question:
      "Wat gebeurt er als mijn aanvraag niet geschikt is?",
    answer:
      "Wanneer uw aanvraag niet geschikt is voor een videoconsult, wordt deze niet goedgekeurd voor een online afspraak. U betaalt dan niet voor het consult.",
  },
  {
    question:
      "Wie beslist of ik mijn rijbewijs mag behouden?",
    answer:
      "De arts voert de medische beoordeling uit en rapporteert de relevante bevindingen. Het CBR neemt de uiteindelijke beslissing over uw rijgeschiktheid.",
  },
];

const medicalTopics = [
  {
    title: "Diabetes mellitus",
    text:
      "Afhankelijk van het artsenformulier, de behandeling, eventuele complicaties en de noodzaak van lichamelijk onderzoek.",
    links: [
      {
        href: "/cbr-keuring-diabetes",
        label: "CBR-keuring bij diabetes",
      },
    ],
  },
  {
    title: "Medicijngebruik",
    text:
      "Een beoordeling van relevant medicijngebruik en mogelijke gevolgen voor de rijgeschiktheid.",
    links: [
      {
        href: "/cbr-keuring-medicijngebruik",
        label: "CBR-keuring bij medicijngebruik",
      },
    ],
  },
  {
    title: "Psychische aandoeningen",
    text:
      "Voor geschikte verwijzingen waarbij het CBR geen beoordeling door een specifieke specialist vereist.",
    links: [
      {
        href: "/cbr-keuring-psychische-aandoeningen",
        label: "CBR-keuring bij psychische aandoeningen",
      },
    ],
  },
  {
    title: "Hart- en vaatziekten",
    text:
      "Afhankelijk van de medische voorgeschiedenis, actuele klachten en beschikbare onderzoeksgegevens.",
    links: [
      {
        href: "/cbr-keuring-hart-en-vaatziekten",
        label: "CBR-keuring bij hart- en vaatziekten",
      },
    ],
  },
  {
    title: "Neurologische aandoeningen",
    text:
      "Bij bepaalde verwijzingen rondom bijvoorbeeld epileptische aanvallen of andere neurologische onderwerpen.",
    links: [
      {
        href: "/cbr-keuring-epilepsie",
        label: "CBR-keuring bij epilepsie",
      },
    ],
  },
  {
    title: "Overige aandoeningen",
    text:
      "Bijvoorbeeld chronische nierschade, flauwvallen of de ziekte van Ménière, afhankelijk van de verwijzing.",
    links: [
      {
        href: "/cbr-keuring-nierschade",
        label: "CBR-keuring bij nierschade",
      },
      {
        href: "/cbr-keuring-meniere",
        label: "CBR-keuring bij Ménière",
      },
    ],
  },
];

const informationLinks = [
  {
    href: "/cbr-keuring-kosten",
    title: "Kosten van een CBR-keuring",
    text:
      "Lees meer over het tarief van €49, de gratis voorafgaande beoordeling en eventuele externe kosten.",
  },
  {
    href: "/zorgdomein-code",
    title: "Uw ZorgDomein-code",
    text:
      "Lees waarvoor u een ZorgDomein-code nodig heeft bij uw medische CBR-beoordeling.",
  },
  {
    href: "/hoe-werkt-online-cbr-keuring",
    title: "Hoe werkt een online CBR-keuring?",
    text:
      "Bekijk alle stappen vanaf uw CBR-verwijzing tot het videoconsult en de medische rapportage.",
  },
];

const textLinkStyle = {
  display: "block",
  marginTop: "14px",
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: 1.6,
  color: "inherit",
  textDecoration: "underline",
  textUnderlineOffset: "4px",
};

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: "nl-NL",

      isPartOf: {
        "@id": "https://keurfit.nl/#website",
      },

      publisher: {
        "@id": "https://keurfit.nl/#organisatie",
      },

      about: {
        "@id": "https://keurfit.nl/#online-cbr-keuring",
      },

      mainEntity: {
        "@id": "https://keurfit.nl/#online-cbr-keuring",
      },

      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
    },

    {
      "@type": "Service",
      "@id": "https://keurfit.nl/#online-cbr-keuring",

      name: "Online CBR-rijbewijskeuring",

      serviceType:
        "Medische CBR-beoordeling via videoconsult",

      description:
        "Online medische CBR-beoordeling door een BIG-geregistreerd arts voor geschikte CBR-verwijzingen, na gratis voorafgaande beoordeling.",

      url: pageUrl,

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
          "€49 inclusief btw voor een geschikt online CBR-consult. Gratis voorafgaande beoordeling.",
      },
    },

    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,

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
          name: "Online CBR-keuring",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function OnlineCbrKeuringPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            structuredData
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* HEADER */}

      <header className="header">
        <div className="container nav">
          <Link
            href="/"
            className="brandLogo"
            aria-label="KeurFit homepage"
          >
            <Image
              src={logo}
              alt="KeurFit"
              width={220}
              height={220}
              priority
              className="headerLogo"
            />
          </Link>

          <nav aria-label="Hoofdnavigatie">
            <Link href="/">
              Home
            </Link>

            <a href="#geschiktheid">
              Voor wie?
            </a>

            <a href="#werkwijze">
              Werkwijze
            </a>

            <a href="#veelgestelde-vragen">
              Veelgestelde vragen
            </a>

            <Link
              href="/#afspraak"
              className="navButton"
            >
              Keuring aanvragen
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}

      <section className="hero heroLuxury">
        <div className="container heroGrid">
          <div className="heroCopy">
            <p
              style={{
                fontSize: "13px",
                color: "#66736b",
                marginBottom: "25px",
              }}
            >
              <Link href="/">Home</Link>
              {" / "}
              Online CBR-keuring
            </p>

            <p className="eyebrow">
              KEURFIT / ONLINE RIJBEWIJSKEURING
            </p>

            <h1>
              Online CBR-rijbewijskeuring.
              <span>
                Gewoon vanuit huis.
              </span>
            </h1>

            <p className="lead">
              Heeft u van het CBR een verwijzing
              ontvangen voor een medische beoordeling?
              Bij KeurFit kunt u voor geschikte
              artsenformulieren een online keuring
              aanvragen bij een BIG-geregistreerd arts.
            </p>

            <div className="buttons">
              <Link
                href="/#afspraak"
                className="button"
              >
                Vraag uw keuring aan
                <span aria-hidden="true">
                  ↗
                </span>
              </Link>

              <a
                href="#werkwijze"
                className="button secondary"
              >
                Zo werkt het
              </a>
            </div>

            <div className="trust">
              <span>
                BIG-geregistreerd arts
              </span>

              <span>
                Landelijk beschikbaar
              </span>

              <span>
                Voorafgaande beoordeling
              </span>
            </div>
          </div>

          {/* PRIJSKAART */}

          <aside
            style={{
              background: "#ffffff",
              border: "1px solid #dfe7df",
              borderRadius: "18px",
              padding: "clamp(24px, 4vw, 42px)",
              boxShadow:
                "0 20px 60px rgba(18, 60, 49, 0.06)",
              color: "#183a30",
            }}
          >
            <p className="eyebrow">
              ONLINE CBR-CONSULT
            </p>

            <p
              style={{
                fontSize: "18px",
                margin: "0",
                fontWeight: 600,
              }}
            >
              Slechts
            </p>

            <p
              style={{
                fontSize: "76px",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-4px",
                margin: "8px 0",
              }}
            >
              €49
            </p>

            <p
              style={{
                fontSize: "14px",
                color: "#66736b",
                margin: "0 0 25px",
              }}
            >
              Inclusief 21% btw
            </p>

            <div
              style={{
                borderTop: "1px solid #dfe7df",
                paddingTop: "24px",
              }}
            >
              {[
                "Gratis voorafgaande beoordeling",
                "Pas betalen na goedkeuring",
                "Persoonlijk videoconsult",
                "BIG-geregistreerd arts",
                "Beschikbaar in heel Nederland",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "15px",
                    fontSize: "15px",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "24px",
                      height: "24px",
                      flexShrink: 0,
                      borderRadius: "50%",
                      background: "#edf2eb",
                      color: "#183a30",
                      fontWeight: 700,
                    }}
                  >
                    ✓
                  </span>

                  {item}
                </div>
              ))}
            </div>

            <Link
              href="/#afspraak"
              className="button"
              style={{
                width: "100%",
                marginTop: "15px",
              }}
            >
              Online keuring aanvragen
            </Link>

            <p
              style={{
                fontSize: "12px",
                color: "#66736b",
                marginBottom: 0,
                marginTop: "15px",
                textAlign: "center",
              }}
            >
              Alleen voor geschikte CBR-verwijzingen.
            </p>

            <Link
              href="/cbr-keuring-kosten"
              style={{
                ...textLinkStyle,
                textAlign: "center",
              }}
            >
              Bekijk alle informatie over de kosten
            </Link>
          </aside>
        </div>
      </section>

      {/* GESCHIKTHEID */}

      <section
        id="geschiktheid"
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            MEDISCHE BEOORDELING OP AFSTAND
          </p>

          <h2 className="sectionTitle">
            Wanneer is een online CBR-keuring mogelijk?
          </h2>

          <p className="intro">
            Niet iedere rijbewijskeuring hoeft in
            een fysieke spreekkamer plaats te vinden.
            Bij bepaalde medische beoordelingen kan
            een videoconsult worden overwogen, mits
            de CBR-verwijzing dit toelaat en de arts
            voldoende informatie kan verzamelen
            zonder lichamelijk onderzoek.
          </p>

          <div className="cards">
            <article className="card">
              <div className="cardIcon">
                01
              </div>

              <h3>
                Geschikte verwijzing
              </h3>

              <p>
                Het CBR bepaalt welk type arts
                uw medische beoordeling mag
                uitvoeren. KeurFit behandelt
                aanvragen waarvoor een algemeen
                keurend arts bevoegd is.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                02
              </div>

              <h3>
                Medische geschiktheid
              </h3>

              <p>
                De arts beoordeelt of uw medische
                situatie voldoende betrouwbaar
                via een videoconsult kan worden
                onderzocht.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                03
              </div>

              <h3>
                Geen lichamelijk onderzoek
              </h3>

              <p>
                Wanneer lichamelijk onderzoek
                noodzakelijk is, kan de keuring
                niet volledig via een videoconsult
                worden afgerond.
              </p>
            </article>
          </div>

          <div className="notice">
            <strong>Belangrijk:</strong>{" "}
            Het ontvangen van een ZorgDomein-code
            betekent niet automatisch dat een
            online keuring mogelijk is.
            Iedere aanvraag wordt afzonderlijk
            beoordeeld.

            <Link
              href="/zorgdomein-code"
              style={textLinkStyle}
            >
              Lees meer over de ZorgDomein-code
            </Link>
          </div>
        </div>
      </section>

      {/* MEDISCHE ONDERWERPEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            CBR-ARTSENFORMULIEREN
          </p>

          <h2 className="sectionTitle">
            Voor welke medische onderwerpen?
          </h2>

          <p className="intro">
            Afhankelijk van uw verwijzing en
            medische situatie kan een online
            beoordeling worden overwogen bij
            verschillende medische onderwerpen.
          </p>

          <div className="cards">
            {medicalTopics.map((item) => (
              <article
                className="card"
                key={item.title}
              >
                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

                {item.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={textLinkStyle}
                  >
                    {link.label} →
                  </Link>
                ))}
              </article>
            ))}
          </div>

          <div className="notice">
            Deze voorbeelden betekenen niet dat
            iedere patiënt met een van deze
            aandoeningen online gekeurd kan worden.
            De specifieke CBR-verwijzing en
            medische beoordeling zijn bepalend.
          </div>
        </div>
      </section>

      {/* WERKWIJZE */}

      <section
        id="werkwijze"
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            VAN AANVRAAG TOT RAPPORTAGE
          </p>

          <h2 className="sectionTitle">
            Hoe werkt een online CBR-keuring?
          </h2>

          <Image
            src="/keurfit-online-stappenplan.png"
            alt="Stappenplan voor een online CBR-rijbewijskeuring bij KeurFit"
            width={2172}
            height={625}
            sizes="(max-width: 768px) 100vw, 1100px"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "12px",
              marginBottom: "35px",
            }}
          />

          <div className="steps">
            {[
              {
                title:
                  "Vul uw Gezondheidsverklaring in",
                text:
                  "Start bij het CBR. Na beoordeling ontvangt u informatie over de benodigde medische keuring.",
              },
              {
                title:
                  "Ontvang uw CBR-verwijzing",
                text:
                  "Controleer welk type arts nodig is en houd uw ZorgDomein-codes bij de hand.",
              },
              {
                title:
                  "Dien uw aanvraag in bij KeurFit",
                text:
                  "Wij beoordelen vooraf of uw aanvraag geschikt is voor een videoconsult.",
              },
              {
                title:
                  "Betaal na goedkeuring",
                text:
                  "Na goedkeuring ontvangt u een betaallink voor het consult van €49. Na betaling en bevestiging ontvangt u de afspraakgegevens.",
              },
              {
                title:
                  "Voer het videoconsult",
                text:
                  "De arts bespreekt uw medische situatie en beoordeelt de relevante informatie.",
              },
              {
                title:
                  "Rapportage aan het CBR",
                text:
                  "Wanneer de beoordeling volledig kan worden afgerond, wordt het artsenverslag via de beschikbare route aan het CBR verstrekt.",
              },
            ].map((item, index) => (
              <div
                className="step"
                key={item.title}
              >
                <span>
                  {index + 1}
                </span>

                <div>
                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="buttons">
            <Link
              href="/#afspraak"
              className="button"
            >
              Start uw aanvraag
            </Link>

            <a
              href="https://www.cbr.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="button secondary"
            >
              Naar de website van het CBR
            </a>
          </div>

          <Link
            href="/hoe-werkt-online-cbr-keuring"
            style={textLinkStyle}
          >
            Bekijk de uitgebreide uitleg over de online CBR-keuring →
          </Link>
        </div>
      </section>

      {/* VOORBEREIDING */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            GOED VOORBEREID
          </p>

          <h2 className="sectionTitle">
            Wat heeft u nodig voor uw online keuring?
          </h2>

          <div className="cards">
            {[
              {
                title: "Identiteitsbewijs",
                text:
                  "Houd een geldig identiteitsbewijs gereed voor de identiteitscontrole.",
              },
              {
                title: "CBR-verwijzing",
                text:
                  "Uw CBR-verwijzing, relevante artsenformulieren en alle bijbehorende ZorgDomein-codes.",
              },
              {
                title: "Medicatieoverzicht",
                text:
                  "Een actueel overzicht van de medicijnen die u gebruikt.",
              },
              {
                title: "Medische informatie",
                text:
                  "Indien relevant, recente medische brieven of onderzoeksuitslagen.",
              },
              {
                title: "Camera en microfoon",
                text:
                  "Een smartphone, tablet of computer met een werkende camera en microfoon.",
              },
              {
                title: "Rustige omgeving",
                text:
                  "Een rustige, besloten ruimte met een stabiele internetverbinding.",
              },
            ].map((item) => (
              <article
                className="card"
                key={item.title}
              >
                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VEELGESTELDE VRAGEN */}

      <section
        id="veelgestelde-vragen"
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            VEELGESTELDE VRAGEN
          </p>

          <h2 className="sectionTitle">
            Vragen over online CBR-keuringen
          </h2>

          <div className="faq">
            {questions.map((item) => (
              <details key={item.question}>
                <summary>
                  {item.question}
                </summary>

                <p>
                  {item.answer}
                </p>

                {item.href && (
                  <p>
                    <Link
                      href={item.href}
                      style={textLinkStyle}
                    >
                      {item.linkText} →
                    </Link>
                  </p>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* GERELATEERDE INFORMATIE */}

      <section
        id="meer-informatie"
        className="section soft"
      >
        <div className="container">
          <p className="eyebrow">
            MEER INFORMATIE
          </p>

          <h2 className="sectionTitle">
            Alles over uw online CBR-keuring
          </h2>

          <div className="cards">
            {informationLinks.map((item) => (
              <article
                className="card"
                key={item.href}
              >
                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

                <Link
                  href={item.href}
                  style={textLinkStyle}
                >
                  Lees meer →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AFSPRAAK AANVRAGEN */}

      <section className="section appointment">
        <div className="container appointmentInner">
          <div>
            <p className="eyebrow">
              KEURFIT / ONLINE KEURING
            </p>

            <h2 className="sectionTitle">
              Uw online CBR-keuring voor €49.
            </h2>

            <p
              style={{
                maxWidth: "650px",
                color: "#52665c",
              }}
            >
              Dien vrijblijvend uw aanvraag in.
              Wij beoordelen vooraf of uw
              CBR-verwijzing geschikt is voor
              een videoconsult.
              U betaalt pas na goedkeuring.
            </p>
          </div>

          <Link
            href="/#afspraak"
            className="button"
          >
            Vraag uw keuring aan
          </Link>
        </div>
      </section>

      {/* FOOTER */}

      <footer>
        <div className="container footer">
          <div>
            <Link
              href="/"
              className="footerWordmark"
              aria-label="KeurFit homepage"
            >
              <span className="footerWordmarkKeur">
                Keur
              </span>

              <span className="footerWordmarkFit">
                Fit
              </span>
            </Link>

            <p>
              Onderdeel van AestheFit
            </p>

            <p>
              Online medische CBR-beoordelingen
              voor geschikte verwijzingen in
              heel Nederland.
            </p>
          </div>

          <div>
            <strong>
              KeurFit
            </strong>

            <Link href="/">
              Home
            </Link>

            <Link href="/online-cbr-keuring">
              Online CBR-keuring
            </Link>

            <Link href="/#afspraak">
              Keuring aanvragen
            </Link>
          </div>

          <div>
            <strong>
              Informatie
            </strong>

            <a href="#geschiktheid">
              Geschiktheid
            </a>

            <a href="#werkwijze">
              Werkwijze
            </a>

            <a href="#veelgestelde-vragen">
              Veelgestelde vragen
            </a>

            <Link href="/cbr-keuring-kosten">
              Kosten CBR-keuring
            </Link>

            <Link href="/zorgdomein-code">
              ZorgDomein-code
            </Link>

            <Link href="/hoe-werkt-online-cbr-keuring">
              Hoe werkt het?
            </Link>
          </div>

          <div>
            <strong>
              Contact en voorwaarden
            </strong>

            <a href="mailto:info@keurfit.nl">
              info@keurfit.nl
            </a>

            <Link href="/privacy">
              Privacyverklaring
            </Link>

            <Link href="/algemene-voorwaarden">
              Algemene voorwaarden
            </Link>

            <Link href="/cookies">
              Cookiebeleid
            </Link>
          </div>
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} KeurFit
          — Onderdeel van AestheFit.
          Alle rechten voorbehouden.
        </div>
      </footer>

      <Link
        href="/#afspraak"
        className="mobileAppointment"
      >
        Online CBR-keuring aanvragen · €49
      </Link>
    </main>
  );
}
