import Image from "next/image";
import Link from "next/link";

const pageUrl =
  "https://keurfit.nl/hoe-werkt-online-cbr-keuring";

const title =
  "Hoe werkt een online CBR-keuring? Stappenplan";

const description =
  "Lees stap voor stap hoe een online CBR-rijbewijskeuring bij KeurFit werkt. Gratis voorafgaande beoordeling, persoonlijk videoconsult en een vast tarief van €49 voor geschikte verwijzingen.";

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
        url: "/keurfit-logo.png",
        alt: "Online CBR-keuring stappenplan - KeurFit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${title} | KeurFit`,
    description,
    images: ["/keurfit-logo.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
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
    },
    {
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
          name: "Hoe werkt een online CBR-keuring?",
          item: pageUrl,
        },
      ],
    },
  ],
};

const steps = [
  {
    title: "Vul uw Gezondheidsverklaring in",
    text: "Het traject begint bij het CBR. U vult uw Gezondheidsverklaring in. Het CBR beoordeelt vervolgens of aanvullende medische informatie nodig is.",
  },
  {
    title: "Ontvang uw CBR-verwijzing",
    text: "Wanneer aanvullende medische informatie nodig is, ontvangt u instructies van het CBR. Hierin staat welke medische beoordeling wordt gevraagd en welk type arts deze moet uitvoeren.",
  },
  {
    title: "Dien uw aanvraag in bij KeurFit",
    text: "Vul het online intakeformulier in. Vermeld de gevraagde informatie over uw verwijzing en eventuele ZorgDomein-code.",
  },
  {
    title: "Gratis voorafgaande beoordeling",
    text: "Een BIG-geregistreerd arts beoordeelt uw aanvraag. Er wordt gecontroleerd of de verwijzing geschikt is voor een algemeen medisch videoconsult en of beoordeling op afstand toegestaan en verantwoord is.",
  },
  {
    title: "Afspraak en betaling",
    text: "Wanneer uw aanvraag wordt goedgekeurd, ontvangt u verdere instructies over uw afspraak en betaling. Het tarief voor een geschikt online consult bedraagt €49 inclusief btw.",
  },
  {
    title: "Ontvang uw afspraakbevestiging",
    text: "Na afronding van de betaling ontvangt u een digitale afspraakbevestiging met de informatie die u nodig heeft voor het videoconsult.",
  },
  {
    title: "Persoonlijk videoconsult",
    text: "Tijdens uw afspraak bespreekt de arts de relevante medische informatie, controleert uw identiteit en voert de gevraagde beoordeling uit voor zover dit op afstand mogelijk is.",
  },
  {
    title: "Medische rapportage aan het CBR",
    text: "Wanneer de medische beoordeling volledig kan worden afgerond, verstrekt de arts het gevraagde artsenverslag via de daarvoor beschikbare route aan het CBR.",
  },
  {
    title: "Beslissing door het CBR",
    text: "Het CBR beoordeelt de ontvangen medische informatie en neemt uiteindelijk de beslissing over uw rijgeschiktheid. Indien nodig kan het CBR aanvullende informatie verlangen.",
  },
];

const preparation = [
  {
    title: "Geldig identiteitsbewijs",
    text: "Houd uw geldige paspoort, identiteitskaart of ander geaccepteerd identiteitsbewijs gereed voor de identiteitscontrole.",
  },
  {
    title: "CBR-verwijzingsbrief",
    text: "Zorg dat u de verwijzingsinformatie en de gevraagde medische formulieren bij de hand heeft.",
  },
  {
    title: "ZorgDomein-code",
    text: "Houd uw persoonlijke ZD-code beschikbaar wanneer u deze van het CBR heeft ontvangen.",
    href: "/zorgdomein-code",
  },
  {
    title: "Actueel medicatieoverzicht",
    text: "Zorg indien relevant voor een actueel overzicht van uw geneesmiddelen en de bijbehorende doseringen.",
  },
  {
    title: "Medische informatie",
    text: "Houd relevante bestaande medische informatie en onderzoeksuitslagen beschikbaar wanneer deze nodig zijn voor uw beoordeling.",
  },
  {
    title: "Geschikt apparaat",
    text: "Gebruik een telefoon, tablet, laptop of computer met een werkende camera en microfoon.",
  },
  {
    title: "Stabiele internetverbinding",
    text: "Controleer vooraf of uw internetverbinding voldoende stabiel is voor een videogesprek.",
  },
  {
    title: "Rustige en besloten ruimte",
    text: "Neem deel aan het videoconsult vanuit een rustige omgeving waarin u vertrouwelijke medische informatie kunt bespreken.",
  },
  {
    title: "Afspraakbevestiging",
    text: "Houd de ontvangen afspraakbevestiging en de link naar uw videoconsult bij de hand.",
  },
];

const consultationItems = [
  {
    title: "Identiteitscontrole",
    text: "De arts controleert uw identiteit. Wanneer betrouwbare identiteitscontrole op afstand niet mogelijk is, kan het consult niet op deze manier worden afgerond.",
  },
  {
    title: "Medische voorgeschiedenis",
    text: "De arts bespreekt de medische voorgeschiedenis voor zover deze relevant is voor het gevraagde CBR-artsenformulier.",
  },
  {
    title: "Actuele gezondheidstoestand",
    text: "Uw huidige klachten, behandeling en eventuele beperkingen worden besproken.",
  },
  {
    title: "Medicijngebruik",
    text: "Indien relevant bespreekt de arts uw geneesmiddelen, doseringen en mogelijke bijwerkingen.",
  },
  {
    title: "Beschikbare medische gegevens",
    text: "Relevante bestaande medische informatie kan worden meegenomen wanneer deze voldoende betrouwbaar en beschikbaar is.",
  },
  {
    title: "Medische verslaglegging",
    text: "De arts legt de relevante medische bevindingen vast voor het gevraagde artsenverslag.",
  },
];

const medicalPages = [
  {
    title: "CBR-keuring bij diabetes",
    text: "Diabetes, hypoglykemieën, behandeling en medische rijgeschiktheid.",
    href: "/cbr-keuring-diabetes",
  },
  {
    title: "CBR-keuring bij medicijngebruik",
    text: "Geneesmiddelen, bijwerkingen en veilig autorijden.",
    href: "/cbr-keuring-medicijngebruik",
  },
  {
    title: "CBR-keuring bij psychische aandoeningen",
    text: "Algemene medische beoordelingen en specialistische keuringen.",
    href: "/cbr-keuring-psychische-aandoeningen",
  },
  {
    title: "CBR-keuring bij hart- en vaatziekten",
    text: "Hart- en vaatziekten en medische rijgeschiktheid.",
    href: "/cbr-keuring-hart-en-vaatziekten",
  },
  {
    title: "CBR-keuring bij epilepsie",
    text: "Epilepsie en de mogelijke noodzaak van neurologische beoordeling.",
    href: "/cbr-keuring-epilepsie",
  },
  {
    title: "CBR-keuring bij Ménière",
    text: "Duizeligheid, evenwichtsstoornissen en rijgeschiktheid.",
    href: "/cbr-keuring-meniere",
  },
  {
    title: "CBR-keuring bij nierschade",
    text: "Nierziekten, nierfunctie en medische beoordelingen.",
    href: "/cbr-keuring-nierschade",
  },
];

const questions = [
  {
    question: "Hoe werkt een online CBR-keuring?",
    answer: "U dient eerst een aanvraag in bij KeurFit. Een arts beoordeelt gratis of uw verwijzing geschikt is voor een videoconsult. Na goedkeuring volgt de afspraak en betaling. Tijdens het videoconsult wordt de gevraagde medische beoordeling uitgevoerd voor zover dit op afstand mogelijk en toegestaan is.",
  },
  {
    question: "Kan iedere CBR-keuring online plaatsvinden?",
    answer: "Nee. Alleen wanneer de verwijzing, toepasselijke onderzoekseisen en medische situatie dit toelaten, kan een beoordeling op afstand plaatsvinden. Verplicht lichamelijk of specialistisch onderzoek kan niet door een algemeen videoconsult worden vervangen.",
  },
  {
    question: "Heb ik eerst een verwijzing van het CBR nodig?",
    answer: "Voor de aangeboden medische CBR-beoordeling heeft u de relevante verwijzingsinformatie van het CBR nodig. Volg eerst de instructies die u na het indienen van uw Gezondheidsverklaring ontvangt.",
  },
  {
    question: "Wat kost een online CBR-keuring?",
    answer: "Een geschikt algemeen medisch online CBR-consult bij KeurFit kost €49 inclusief 21% btw. De voorafgaande beoordeling van uw aanvraag is gratis.",
  },
  {
    question: "Moet ik vooraf betalen?",
    answer: "U hoeft niet te betalen voordat uw aanvraag is beoordeeld. Wanneer uw verwijzing geschikt is bevonden, ontvangt u een betaalverzoek.",
  },
  {
    question: "Welke software wordt gebruikt voor het videoconsult?",
    answer: "KeurFit maakt gebruik van Zoom voor het videoconsult. U ontvangt de benodigde informatie en de persoonlijke vergaderlink bij uw afspraakbevestiging.",
  },
  {
    question: "Kan ik mijn telefoon gebruiken voor de keuring?",
    answer: "Ja, wanneer uw telefoon beschikt over een werkende camera, microfoon en voldoende stabiele internetverbinding. U kunt ook een geschikte tablet of computer gebruiken.",
  },
  {
    question: "Hoe lang duurt een online CBR-keuring?",
    answer: "De benodigde tijd hangt af van uw verwijzing en de medische informatie die moet worden beoordeeld. De arts moet voldoende tijd hebben om de gevraagde beoordeling zorgvuldig uit te voeren.",
  },
  {
    question: "Hoe snel kan ik een afspraak krijgen?",
    answer: "Dit hangt af van de beschikbare afspraken en de beoordeling van uw aanvraag. Na goedkeuring ontvangt u verdere informatie over de beschikbare mogelijkheden.",
  },
  {
    question: "Moet ik mijn identiteitsbewijs laten zien?",
    answer: "Ja. De arts moet uw identiteit betrouwbaar kunnen vaststellen. Houd daarom een geldig identiteitsbewijs beschikbaar tijdens het videoconsult.",
  },
  {
    question: "Moet ik mijn medische documenten vooraf mailen?",
    answer: "Volg de instructies die u bij uw aanvraag ontvangt. Verstuur geen medische documenten, identiteitsbewijzen of andere gevoelige persoonsgegevens via onbeveiligde e-mail.",
  },
  {
    question: "Wat gebeurt er als mijn aanvraag wordt afgewezen?",
    answer: "Wanneer uw aanvraag vooraf niet geschikt wordt bevonden voor een online consult bij KeurFit, ontvangt u geen betaalverzoek.",
  },
  {
    question: "Kan ik online een specialistische keuring krijgen?",
    answer: "KeurFit biedt algemene medische beoordelingen. Wanneer het CBR een beoordeling door een specifieke medisch specialist voorschrijft, moet deze door een daarvoor bevoegde specialist worden uitgevoerd.",
  },
  {
    question: "Kan tijdens het consult blijken dat aanvullend onderzoek nodig is?",
    answer: "Ja. Wanneer de beschikbare informatie onvoldoende blijkt of aanvullend onderzoek noodzakelijk is, kan de beoordeling mogelijk niet volledig online worden afgerond. De arts bespreekt dan de benodigde vervolgstappen.",
  },
  {
    question: "Krijg ik direct na het consult mijn rijbewijs?",
    answer: "Nee. De keurend arts verstrekt de gevraagde medische informatie. Het CBR beoordeelt deze informatie en neemt uiteindelijk de beslissing over uw medische rijgeschiktheid.",
  },
  {
    question: "Is KeurFit beschikbaar in heel Nederland?",
    answer: "Ja. Geschikte online videoconsulten kunnen vanuit heel Nederland worden aangevraagd. U hoeft voor een geschikt videoconsult niet naar een fysieke keuringslocatie te reizen.",
  },
];

function InformationCards({ items, numbered = false }) {
  return (
    <div className="cards">
      {items.map((item, index) => (
        <article className="card" key={item.title}>
          {numbered && (
            <div className="cardIcon">
              {String(index + 1).padStart(2, "0")}
            </div>
          )}

          <h3>{item.title}</h3>
          <p>{item.text}</p>

          {item.href && (
            <Link href={item.href}>
              Lees meer ↗
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}

export default function HoeWerktOnlineCbrKeuringPage() {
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

            <Link href="/online-cbr-keuring">
              Online keuring
            </Link>

            <Link href="/cbr-keuring-kosten">
              Tarieven
            </Link>

            <a href="#stappenplan">
              Werkwijze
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
              Hoe werkt een online CBR-keuring?
            </p>

            <p className="eyebrow">
              KEURFIT / VAN AANVRAAG TOT BEOORDELING
            </p>

            <h1>
              Hoe werkt een online CBR-keuring?
              <span>
                Van aanvraag tot videoconsult.
              </span>
            </h1>

            <p className="lead">
              Een medische CBR-beoordeling
              hoeft niet altijd op een
              fysieke locatie plaats te vinden.
              Bij geschikte verwijzingen
              kan een persoonlijk videoconsult
              mogelijk zijn.
            </p>

            <p
              style={{
                color: "#52665c",
                fontSize: "16px",
                lineHeight: 1.8,
                maxWidth: "580px",
              }}
            >
              Bij KeurFit wordt uw aanvraag
              eerst gratis beoordeeld.
              Wanneer uw verwijzing geschikt
              is voor een online consult,
              ontvangt u verdere instructies
              voor uw afspraak en betaling.
            </p>

            <div className="buttons">
              <Link
                href="/#afspraak"
                className="button"
              >
                Laat uw verwijzing beoordelen
                <span aria-hidden="true">↗</span>
              </Link>

              <a
                href="#stappenplan"
                className="button secondary"
              >
                Bekijk het stappenplan
              </a>
            </div>

            <div className="trust">
              <span>BIG-geregistreerd arts</span>
              <span>Gratis voorafgaande beoordeling</span>
              <span>Heel Nederland</span>
            </div>
          </div>

          {/* PRIJSKAART */}

          <aside
            style={{
              background:
                "linear-gradient(145deg, #173e32, #102f28)",
              color: "#ffffff",
              borderRadius: "18px",
              padding: "clamp(25px, 4vw, 45px)",
              border: "1px solid #476657",
              boxShadow:
                "0 25px 65px rgba(18,60,49,0.16)",
            }}
          >
            <p
              style={{
                color: "#c5d5c9",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "2px",
                margin: "0 0 25px",
              }}
            >
              ONLINE CBR-RIJBEWIJSKEURING
            </p>

            <p style={{ fontSize: "19px", margin: 0 }}>
              Slechts
            </p>

            <div
              style={{
                fontSize: "clamp(70px, 8vw, 94px)",
                fontWeight: 650,
                letterSpacing: "-5px",
                lineHeight: 1.1,
                margin: "8px 0",
              }}
            >
              €49
            </div>

            <p
              style={{
                fontSize: "14px",
                color: "#c5d5c9",
                margin: "0 0 28px",
              }}
            >
              Inclusief 21% btw
            </p>

            <div
              style={{
                borderTop:
                  "1px solid rgba(255,255,255,0.18)",
                paddingTop: "24px",
              }}
            >
              {[
                "Gratis beoordeling van uw aanvraag",
                "Pas betalen na goedkeuring",
                "Persoonlijk videoconsult",
                "BIG-geregistreerd arts",
                "Digitale afspraakbevestiging",
                "Beschikbaar in heel Nederland",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "16px",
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
                      background:
                        "rgba(255,255,255,0.12)",
                      color: "#dce9df",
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
                marginTop: "18px",
                background: "#ffffff",
                borderColor: "#ffffff",
              }}
            >
              <span style={{ color: "#173e32" }}>
                Start uw aanvraag
              </span>
            </Link>

            <p
              style={{
                fontSize: "12px",
                color: "#c5d5c9",
                textAlign: "center",
                marginBottom: 0,
                marginTop: "18px",
              }}
            >
              Alleen voor geschikte algemene
              medische CBR-verwijzingen.
            </p>
          </aside>
        </div>
      </section>

      {/* UITLEG */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            MEDISCHE RIJGESCHIKTHEID
          </p>

          <h2 className="sectionTitle">
            Wat is een online CBR-keuring?
          </h2>

          <div
            style={{
              maxWidth: "850px",
              color: "#52665c",
              fontSize: "16px",
              lineHeight: 1.9,
            }}
          >
            <p>
              Een online CBR-keuring is
              een medische beoordeling
              waarbij het gesprek met
              de keurend arts via een
              videoverbinding plaatsvindt.
            </p>

            <p>
              Wanneer het CBR aanvullende
              medische informatie nodig
              heeft, kan het een verwijzing
              voor een medische beoordeling
              verstrekken.
            </p>

            <p>
              Bij sommige verwijzingen
              kan een beoordeling op afstand
              mogelijk zijn. Dit hangt af
              van de gevraagde medische
              informatie, de onderzoekseisen
              en uw persoonlijke medische
              situatie.
            </p>

            <p>
              Een videoconsult vervangt
              geen verplicht lichamelijk
              onderzoek of specialistische
              beoordeling.
            </p>

            <p>
              De keurend arts verstrekt
              de gevraagde medische informatie.
              Het CBR beslist uiteindelijk
              over uw rijgeschiktheid.
            </p>
          </div>

          <div className="notice">
            <strong>Belangrijk:</strong>{" "}
            Niet iedere CBR-verwijzing is
            geschikt voor een online keuring.
            Daarom beoordeelt KeurFit iedere
            aanvraag vooraf.
          </div>
        </div>
      </section>

      {/* STAPPENPLAN */}

      <section
        id="stappenplan"
        className="section soft"
      >
        <div className="container">
          <p className="eyebrow">
            STAP VOOR STAP
          </p>

          <h2 className="sectionTitle">
            Van Gezondheidsverklaring
            tot medische beoordeling
          </h2>

          <p className="intro">
            Hieronder leest u hoe het
            volledige traject verloopt,
            vanaf uw Gezondheidsverklaring
            tot de uiteindelijke beslissing
            van het CBR.
          </p>

          <div className="steps">
            {steps.map((item, index) => (
              <div
                className="step"
                key={item.title}
              >
                <span>{index + 1}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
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

            <Link
              href="/zorgdomein-code"
              className="button secondary"
            >
              Meer over uw ZorgDomein-code
            </Link>
          </div>
        </div>
      </section>

      {/* GRATIS BEOORDELING */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            EERST CONTROLEREN, DAN BETALEN
          </p>

          <h2 className="sectionTitle">
            Waarom beoordelen wij
            uw aanvraag vooraf?
          </h2>

          <p className="intro">
            KeurFit controleert vooraf
            of de gevraagde beoordeling
            binnen de aangeboden medische
            dienstverlening kan worden uitgevoerd.
          </p>

          <InformationCards
            numbered
            items={[
              {
                title: "Het juiste type arts",
                text: "Wij controleren of uw verwijzing een beoordeling door een algemeen keurend arts toestaat.",
              },
              {
                title: "De gevraagde medische beoordeling",
                text: "Wij bekijken welke medische informatie en onderzoeken het CBR verlangt.",
              },
              {
                title: "Geschiktheid voor een videoconsult",
                text: "Wij beoordelen of de gevraagde beoordeling op afstand toegestaan en medisch verantwoord kan plaatsvinden.",
              },
              {
                title: "Beschikbare medische informatie",
                text: "Wij bekijken of de benodigde medische informatie beschikbaar kan zijn voor het consult.",
              },
              {
                title: "Aanvullend onderzoek",
                text: "Wanneer verplicht lichamelijk of specialistisch onderzoek nodig is, kan dit niet door een algemeen videoconsult worden vervangen.",
              },
              {
                title: "Duidelijkheid vóór betaling",
                text: "U ontvangt pas een betaalverzoek wanneer uw aanvraag geschikt is bevonden.",
              },
            ]}
          />

          <div className="notice">
            Een voorafgaande goedkeuring
            van uw aanvraag betekent niet
            dat u automatisch medisch
            rijgeschikt wordt verklaard.
            De uiteindelijke beslissing
            ligt bij het CBR.
          </div>
        </div>
      </section>

      {/* ONLINE OF FYSIEK */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            ONLINE EN FYSIEKE KEURINGEN
          </p>

          <h2 className="sectionTitle">
            Wat is het verschil tussen
            een online en fysieke CBR-keuring?
          </h2>

          <div className="twoColumns">
            <article className="card">
              <h3>Online videoconsult</h3>

              <p>
                Een persoonlijk gesprek
                met een arts via een
                videoverbinding.
              </p>

              <ul
                style={{
                  lineHeight: 2,
                  paddingLeft: "20px",
                  color: "#52665c",
                }}
              >
                <li>Geen reis naar een keuringslocatie.</li>
                <li>Medische anamnese via video.</li>
                <li>Identiteitscontrole op afstand.</li>
                <li>Beoordeling van relevante medische informatie.</li>
                <li>Alleen bij geschikte verwijzingen.</li>
              </ul>
            </article>

            <article className="card">
              <h3>Fysieke medische keuring</h3>

              <p>
                Een medische beoordeling
                waarbij u persoonlijk
                aanwezig bent op een
                keuringslocatie.
              </p>

              <ul
                style={{
                  lineHeight: 2,
                  paddingLeft: "20px",
                  color: "#52665c",
                }}
              >
                <li>Persoonlijke aanwezigheid.</li>
                <li>Lichamelijk onderzoek indien vereist.</li>
                <li>Fysieke metingen indien vereist.</li>
                <li>Aanvullende onderzoeken indien nodig.</li>
                <li>Specialistische beoordeling indien voorgeschreven.</li>
              </ul>
            </article>
          </div>

          <div className="notice">
            Een online beoordeling is
            geen vervanging voor verplicht
            lichamelijk onderzoek.
            De inhoud van uw CBR-verwijzing
            en de toepasselijke eisen
            bepalen welke beoordeling nodig is.
          </div>
        </div>
      </section>

      {/* VOORBEREIDING */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            VOORBEREIDING OP UW AFSPRAAK
          </p>

          <h2 className="sectionTitle">
            Wat heeft u nodig voor
            uw online CBR-keuring?
          </h2>

          <p className="intro">
            Met een goede voorbereiding
            kan de arts de gevraagde
            medische informatie zo
            zorgvuldig mogelijk beoordelen.
          </p>

          <InformationCards items={preparation} />

          <div className="notice">
            Verstuur geen medische documenten,
            identiteitsbewijzen of andere
            gevoelige persoonsgegevens via
            onbeveiligde e-mail.
            Volg de instructies die u bij
            uw aanvraag ontvangt.
          </div>
        </div>
      </section>

      {/* VIDEOCONSULT */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            UW PERSOONLIJKE VIDEOCONSULT
          </p>

          <h2 className="sectionTitle">
            Hoe neemt u deel aan
            het online consult?
          </h2>

          <p className="intro">
            KeurFit maakt gebruik van Zoom
            voor het persoonlijke videoconsult.
            Na afronding van uw afspraak
            ontvangt u de benodigde informatie
            en de vergaderlink.
          </p>

          <InformationCards
            numbered
            items={[
              {
                title: "Open uw afspraakbevestiging",
                text: "Controleer de datum en het tijdstip van uw afspraak. In de bevestiging vindt u de informatie voor deelname aan het videoconsult.",
              },
              {
                title: "Open de Zoom-link",
                text: "Gebruik de persoonlijke vergaderlink uit uw afspraakbevestiging.",
              },
              {
                title: "Controleer camera en microfoon",
                text: "Geef indien nodig toestemming voor het gebruik van uw camera en microfoon.",
              },
              {
                title: "Houd uw documenten gereed",
                text: "Zorg dat uw identiteitsbewijs, CBR-verwijzing en relevante medische informatie beschikbaar zijn.",
              },
              {
                title: "Neem deel vanuit een besloten ruimte",
                text: "Kies een rustige ruimte waarin u vertrouwelijke medische informatie kunt bespreken.",
              },
              {
                title: "Start uw gesprek met de arts",
                text: "De arts voert de identiteitscontrole uit en bespreekt de gevraagde medische informatie.",
              },
            ]}
          />

          <div className="notice">
            Deel uw persoonlijke
            vergaderlink niet openbaar.
            Neem bij technische problemen
            contact op met KeurFit via
            info@keurfit.nl, zonder gevoelige
            medische gegevens mee te sturen.
          </div>
        </div>
      </section>

      {/* INHOUD CONSULT */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            ZORGVULDIGE MEDISCHE BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Wat gebeurt er tijdens
            het videoconsult?
          </h2>

          <p className="intro">
            De inhoud van het consult
            wordt bepaald door de
            medische informatie die
            het CBR heeft gevraagd.
          </p>

          <InformationCards
            items={consultationItems}
            numbered
          />

          <div className="notice">
            Een medische CBR-beoordeling
            is geen regulier behandelconsult.
            Voor behandeling van klachten,
            wijziging van medicatie of
            andere medische zorg kunt u
            terecht bij uw behandelend arts.
          </div>
        </div>
      </section>

      {/* NA DE KEURING */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            NA UW MEDISCHE BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Wat gebeurt er na
            de online CBR-keuring?
          </h2>

          <InformationCards
            numbered
            items={[
              {
                title: "Afronding van het artsenverslag",
                text: "Wanneer de gevraagde medische beoordeling volledig kan worden afgerond, verwerkt de arts de relevante medische bevindingen.",
              },
              {
                title: "Verstrekking aan het CBR",
                text: "Het gevraagde artsenverslag wordt via de daarvoor beschikbare route aan het CBR verstrekt.",
              },
              {
                title: "Beoordeling door het CBR",
                text: "Het CBR beoordeelt de ontvangen medische informatie in combinatie met de toepasselijke rijgeschiktheidseisen.",
              },
              {
                title: "Eventuele aanvullende informatie",
                text: "Het CBR kan indien nodig aanvullende medische informatie, een specialistische beoordeling of ander onderzoek verlangen.",
              },
              {
                title: "Beslissing over rijgeschiktheid",
                text: "Het CBR neemt uiteindelijk de beslissing over uw medische rijgeschiktheid en eventuele voorwaarden of beperkingen.",
              },
              {
                title: "Verdere instructies",
                text: "Volg de verdere instructies van het CBR over uw rijbewijsaanvraag of verlenging.",
              },
            ]}
          />

          <div className="notice">
            KeurFit geeft geen rijbewijzen uit
            en kan geen positieve beslissing
            of specifieke verwerkingstermijn
            van het CBR garanderen.
          </div>

          <div className="buttons">
            <a
              href="https://mijn.cbr.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="button secondary"
            >
              Bekijk uw dossier in Mijn CBR ↗
            </a>
          </div>
        </div>
      </section>

      {/* MEDISCHE ONDERWERPEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            MEDISCHE INFORMATIE
          </p>

          <h2 className="sectionTitle">
            CBR-keuringen bij
            verschillende aandoeningen
          </h2>

          <p className="intro">
            Het CBR kan bij verschillende
            medische aandoeningen aanvullende
            informatie verlangen.
            Lees meer over de betreffende
            medische onderwerpen.
          </p>

          <InformationCards items={medicalPages} />

          <div className="notice">
            Dit overzicht betekent niet
            dat alle genoemde aandoeningen
            online gekeurd kunnen worden.
            Uw specifieke verwijzing en
            onderzoekseisen zijn bepalend.
          </div>
        </div>
      </section>

      {/* TARIEVEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            DUIDELIJKE TARIEVEN
          </p>

          <h2 className="sectionTitle">
            Wat kost een online
            CBR-keuring bij KeurFit?
          </h2>

          <p className="intro">
            U betaalt pas nadat uw
            aanvraag geschikt is bevonden
            voor een online consult.
          </p>

          <div className="priceBox">
            <div>
              <h3>Voorafgaande beoordeling</h3>

              <p>
                Controle van de geschiktheid
                van uw CBR-verwijzing.
              </p>
            </div>

            <strong>Gratis</strong>
          </div>

          <div
            className="priceBox"
            style={{
              background: "#edf2eb",
              borderColor: "#b9cec1",
            }}
          >
            <div>
              <h3>Online CBR-rijbewijskeuring</h3>

              <p>
                Geschikt algemeen medisch
                videoconsult bij een
                BIG-geregistreerd arts.
                Inclusief 21% btw.
              </p>
            </div>

            <strong style={{ fontSize: "32px" }}>
              €49
            </strong>
          </div>

          <div className="notice">
            Kosten van de Gezondheidsverklaring,
            specialistische keuringen en
            eventuele aanvullende onderzoeken
            zijn niet inbegrepen.
          </div>

          <div className="buttons">
            <Link
              href="/#afspraak"
              className="button"
            >
              Laat uw aanvraag beoordelen
            </Link>

            <Link
              href="/cbr-keuring-kosten"
              className="button secondary"
            >
              Meer informatie over kosten
            </Link>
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
            Alles over de werkwijze
            van een online CBR-keuring
          </h2>

          <div className="faq">
            {questions.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* GERELATEERDE INFORMATIE */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            MEER INFORMATIE
          </p>

          <h2 className="sectionTitle">
            Handige informatie
            voor uw CBR-traject
          </h2>

          <div className="cards">
            <article className="card">
              <h3>Online CBR-keuring</h3>

              <p>
                Lees meer over de mogelijkheden
                en voorwaarden van een online
                medische CBR-beoordeling.
              </p>

              <Link href="/online-cbr-keuring">
                Lees meer ↗
              </Link>
            </article>

            <article className="card">
              <h3>ZorgDomein-code</h3>

              <p>
                Lees wat een ZD-code is,
                waar u deze vindt en
                waarvoor deze wordt gebruikt.
              </p>

              <Link href="/zorgdomein-code">
                Lees meer ↗
              </Link>
            </article>

            <article className="card">
              <h3>CBR-keuring kosten</h3>

              <p>
                Meer informatie over het
                tarief van KeurFit en
                eventuele aanvullende kosten.
              </p>

              <Link href="/cbr-keuring-kosten">
                Lees meer ↗
              </Link>
            </article>

            <article className="card">
              <h3>CBR</h3>

              <p>
                Officiële informatie over
                rijgeschiktheid en
                medische beoordelingen.
              </p>

              <a
                href="https://www.cbr.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Naar het CBR ↗
              </a>
            </article>

            <article className="card">
              <h3>Mijn CBR</h3>

              <p>
                Bekijk uw persoonlijke
                CBR-documenten, berichten
                en verwijzingen.
              </p>

              <a
                href="https://mijn.cbr.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Naar Mijn CBR ↗
              </a>
            </article>

            <article className="card">
              <h3>Medische rijgeschiktheidseisen</h3>

              <p>
                De Nederlandse regelgeving
                over medische geschiktheid
                voor het besturen van
                motorvoertuigen.
              </p>

              <a
                href="https://wetten.overheid.nl/BWBR0011362/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bekijk de regelgeving ↗
              </a>
            </article>
          </div>

          <div className="notice">
            KeurFit is een zelfstandige
            medische dienstverlener en
            maakt geen onderdeel uit
            van het CBR.
            Het CBR beslist uiteindelijk
            over uw medische rijgeschiktheid.
          </div>
        </div>
      </section>

      {/* AFSPRAAK */}

      <section className="section appointment">
        <div className="container appointmentInner">
          <div>
            <p className="eyebrow">
              KEURFIT / ONLINE CBR-KEURING
            </p>

            <h2 className="sectionTitle">
              Klaar om uw CBR-keuring
              aan te vragen?
            </h2>

            <p
              style={{
                maxWidth: "650px",
                color: "#52665c",
                lineHeight: 1.8,
              }}
            >
              Laat uw CBR-verwijzing
              vrijblijvend beoordelen.
              Wanneer uw aanvraag geschikt
              is voor een online consult,
              betaalt u €49 inclusief btw.
              Gewoon vanuit uw eigen huis.
            </p>
          </div>

          <Link
            href="/#afspraak"
            className="button"
          >
            Start uw aanvraag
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

            <p>Onderdeel van AestheFit</p>

            <p>
              Online medische CBR-beoordelingen
              voor geschikte verwijzingen
              in heel Nederland.
            </p>
          </div>

          <div>
            <strong>KeurFit</strong>

            <Link href="/">Home</Link>

            <Link href="/online-cbr-keuring">
              Online CBR-keuring
            </Link>

            <Link href="/cbr-keuring-kosten">
              CBR-keuring kosten
            </Link>

            <Link href="/zorgdomein-code">
              ZorgDomein-code
            </Link>

            <Link href="/hoe-werkt-online-cbr-keuring">
              Hoe werkt het?
            </Link>

            <Link href="/#afspraak">
              Keuring aanvragen
            </Link>
          </div>

          <div>
            <strong>Medische informatie</strong>

            {medicalPages.map((item) => (
              <Link
                key={item.href}
                href={item.href}
              >
                {item.title}
              </Link>
            ))}
          </div>

          <div>
            <strong>Contact en voorwaarden</strong>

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
        Vraag uw online CBR-keuring aan · €49
      </Link>
    </main>
  );
}
