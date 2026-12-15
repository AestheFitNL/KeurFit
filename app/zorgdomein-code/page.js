import Image from "next/image";
import Link from "next/link";

const pageUrl = "https://keurfit.nl/zorgdomein-code";

const title = "ZorgDomein-code CBR | Online rijbewijskeuring";

const description =
  "Heeft u een ZorgDomein-code van het CBR ontvangen? Lees wat een ZD-code is, waar u deze vindt en hoe u een geschikte online CBR-keuring aanvraagt bij KeurFit voor €49.";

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
        alt: "ZorgDomein-code CBR - KeurFit",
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
          name: "ZorgDomein-code CBR",
          item: pageUrl,
        },
      ],
    },
  ],
};

const steps = [
  {
    title: "Vul uw Gezondheidsverklaring in",
    text: "U dient uw Gezondheidsverklaring in bij het CBR. Het CBR beoordeelt of aanvullende medische informatie nodig is.",
  },
  {
    title: "Ontvang uw CBR-verwijzing",
    text: "Wanneer aanvullende medische informatie nodig is, ontvangt u instructies van het CBR over de benodigde beoordeling.",
  },
  {
    title: "Controleer uw ZorgDomein-code",
    text: "Bekijk de verwijzingsbrief en controleer welke artsenformulieren en eventuele ZorgDomein-codes u heeft ontvangen.",
  },
  {
    title: "Dien uw aanvraag in bij KeurFit",
    text: "Vul het online intakeformulier in met de gevraagde informatie over uw CBR-verwijzing.",
  },
  {
    title: "Ontvang een gratis beoordeling",
    text: "Een arts controleert of de gevraagde beoordeling door KeurFit mag worden uitgevoerd en of een videoconsult mogelijk is.",
  },
  {
    title: "Betaal en plan uw afspraak",
    text: "Wanneer uw aanvraag geschikt is, ontvangt u de instructies voor uw afspraak en betaling van €49 inclusief btw.",
  },
  {
    title: "Persoonlijk videoconsult",
    text: "Tijdens het videoconsult bespreekt de arts de relevante medische informatie en voert de vereiste beoordeling uit voor zover dit op afstand mogelijk en toegestaan is.",
  },
  {
    title: "Medische rapportage",
    text: "Wanneer de beoordeling volledig kan worden afgerond, wordt het gevraagde artsenverslag via de daarvoor beschikbare route aan het CBR verstrekt.",
  },
];

const preparation = [
  {
    title: "Uw ZorgDomein-code",
    text: "Neem de code over uit de verwijzingsinformatie die u van het CBR heeft ontvangen.",
  },
  {
    title: "Uw CBR-verwijzingsbrief",
    text: "Controleer welke beoordeling het CBR vraagt en welk type arts deze moet uitvoeren.",
  },
  {
    title: "Geldig identiteitsbewijs",
    text: "Houd een geldig identiteitsbewijs beschikbaar voor de identiteitscontrole tijdens uw afspraak.",
  },
  {
    title: "Medicatieoverzicht",
    text: "Houd indien relevant een actueel overzicht van uw geneesmiddelen en doseringen beschikbaar.",
  },
  {
    title: "Medische informatie",
    text: "Zorg dat relevante bestaande medische informatie en onderzoeksuitslagen beschikbaar zijn wanneer deze noodzakelijk zijn.",
  },
  {
    title: "Camera en internetverbinding",
    text: "Gebruik voor het videoconsult een telefoon, tablet of computer met een werkende camera, microfoon en stabiele internetverbinding.",
  },
];

const medicalPages = [
  {
    title: "Diabetes mellitus",
    text: "Informatie over diabetes, medicatie, hypoglykemieën en medische rijgeschiktheid.",
    href: "/cbr-keuring-diabetes",
  },
  {
    title: "Medicijngebruik",
    text: "Informatie over geneesmiddelen die relevant kunnen zijn voor veilig autorijden.",
    href: "/cbr-keuring-medicijngebruik",
  },
  {
    title: "Psychische aandoeningen",
    text: "Informatie over psychische aandoeningen en het gevraagde type keuringsarts.",
    href: "/cbr-keuring-psychische-aandoeningen",
  },
  {
    title: "Hart- en vaatziekten",
    text: "Informatie over medische rijgeschiktheid bij hart- en vaatziekten.",
    href: "/cbr-keuring-hart-en-vaatziekten",
  },
  {
    title: "Epilepsie",
    text: "Informatie over epilepsie en de mogelijke noodzaak van specialistische beoordeling.",
    href: "/cbr-keuring-epilepsie",
  },
  {
    title: "Ménière en duizeligheid",
    text: "Informatie over evenwichtsstoornissen, duizeligheid en rijgeschiktheid.",
    href: "/cbr-keuring-meniere",
  },
  {
    title: "Nierschade",
    text: "Informatie over nierziekten, verminderde nierfunctie en medische beoordelingen.",
    href: "/cbr-keuring-nierschade",
  },
];

const questions = [
  {
    question: "Wat is een ZorgDomein-code van het CBR?",
    answer: "Een ZorgDomein-code, ook wel ZD-code genoemd, is een code waarmee een bevoegde arts via ZorgDomein toegang kan krijgen tot het bijbehorende medische formulier of de verwijzing voor uw CBR-beoordeling.",
  },
  {
    question: "Waar vind ik mijn ZorgDomein-code?",
    answer: "Controleer de verwijzingsbrief en aanvullende instructies die u van het CBR heeft ontvangen. Deze documenten zijn doorgaans ook beschikbaar via Mijn CBR.",
  },
  {
    question: "Hoe ziet een ZD-code eruit?",
    answer: "Een ZorgDomein-code bestaat doorgaans uit de letters ZD gevolgd door cijfers. Neem de code exact over zoals deze in uw CBR-documenten staat.",
  },
  {
    question: "Is een ZorgDomein-code hetzelfde als mijn CBR-nummer?",
    answer: "Nee. Een ZorgDomein-code verwijst naar een medische verwijzing of formulier. Uw persoonlijke CBR-gegevens hebben een andere functie.",
  },
  {
    question: "Kan iedere arts mijn ZorgDomein-code gebruiken?",
    answer: "Nee. Het gevraagde type arts, de toegangsrechten binnen ZorgDomein en de toepasselijke medische eisen bepalen wie de beoordeling mag uitvoeren.",
  },
  {
    question: "Kan ik met een ZD-code online gekeurd worden?",
    answer: "Een ZorgDomein-code betekent niet automatisch dat een online keuring mogelijk is. KeurFit beoordeelt vooraf of uw verwijzing, medische situatie en de toepasselijke onderzoekseisen een videoconsult toelaten.",
  },
  {
    question: "Wat als ik meerdere ZorgDomein-codes heb ontvangen?",
    answer: "Het CBR kan meerdere medische formulieren of beoordelingen verlangen. Vermeld alle relevante verwijzingen bij uw aanvraag. KeurFit beoordeelt welke formulieren kunnen worden afgehandeld en informeert u vooraf over de mogelijkheden en kosten.",
  },
  {
    question: "Kan KeurFit een specialistisch CBR-formulier invullen?",
    answer: "Wanneer het CBR een beoordeling door een specifieke medisch specialist verlangt, moet deze door een daarvoor bevoegde specialist worden uitgevoerd. KeurFit biedt algemene medische beoordelingen en vervangt geen verplichte specialistische keuring.",
  },
  {
    question: "Wat als mijn ZorgDomein-code niet werkt?",
    answer: "Controleer eerst of u de code correct heeft overgenomen. Neem bij problemen met uw verwijzing contact op met het CBR. KeurFit kan tijdens de voorafgaande beoordeling aangeven wanneer een verwijzing niet bruikbaar blijkt.",
  },
  {
    question: "Wat als ik nog geen ZorgDomein-code heb?",
    answer: "Controleer eerst de instructies van het CBR. Wanneer u nog geen medische verwijzing heeft ontvangen, kan het nodig zijn om de beoordeling van uw Gezondheidsverklaring af te wachten.",
  },
  {
    question: "Moet ik zelf een ZorgDomein-account aanmaken?",
    answer: "Voor het invullen van een medisch CBR-formulier door een arts hoeft u doorgaans zelf geen professioneel ZorgDomein-account aan te maken. De bevoegde arts gebruikt de daarvoor beschikbare omgeving.",
  },
  {
    question: "Moet ik mijn medische formulier zelf opsturen?",
    answer: "Wanneer de beoordeling digitaal via ZorgDomein kan worden afgerond, kan de bevoegde arts de medische rapportage via de beschikbare route verstrekken. Volg altijd de specifieke instructies van het CBR.",
  },
  {
    question: "Wat kost een online CBR-keuring met een ZD-code?",
    answer: "Een geschikt algemeen medisch online CBR-consult bij KeurFit kost €49 inclusief 21% btw. De voorafgaande beoordeling is gratis. Eventuele aanvullende of specialistische onderzoeken zijn niet inbegrepen.",
  },
  {
    question: "Moet ik betalen voordat mijn code is beoordeeld?",
    answer: "Nee. Bij KeurFit wordt uw aanvraag eerst gratis beoordeeld. U ontvangt pas een betaalverzoek wanneer uw aanvraag geschikt is bevonden.",
  },
  {
    question: "Kan ik mijn ZorgDomein-code per e-mail versturen?",
    answer: "Een ZorgDomein-code kan betrekking hebben op vertrouwelijke medische informatie. Deel uw code uitsluitend via de daarvoor bestemde aanvraagroute en verstuur geen medische gegevens via onbeveiligde e-mail.",
  },
  {
    question: "Wie beslist of ik mijn rijbewijs krijg?",
    answer: "De keurend arts verstrekt de gevraagde medische informatie. Het CBR neemt uiteindelijk de beslissing over uw medische rijgeschiktheid.",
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

export default function ZorgDomeinCodePage() {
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
              ZorgDomein-code CBR
            </p>

            <p className="eyebrow">
              KEURFIT / ZORGDOMEIN EN CBR
            </p>

            <h1>
              ZorgDomein-code ontvangen?
              <span>
                Regel uw CBR-keuring online.
              </span>
            </h1>

            <p className="lead">
              Heeft u een ZorgDomein-code
              van het CBR ontvangen en
              bent u op zoek naar een
              keurend arts?
              Laat uw verwijzing gratis
              beoordelen door KeurFit.
            </p>

            <p
              style={{
                color: "#52665c",
                fontSize: "16px",
                lineHeight: 1.8,
                maxWidth: "580px",
              }}
            >
              Voor geschikte algemene
              medische CBR-verwijzingen
              bieden wij een persoonlijk
              videoconsult bij een
              BIG-geregistreerd arts.
              U hoeft daarvoor niet
              naar een keuringslocatie
              te reizen.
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
                href="#wat-is-een-zd-code"
                className="button secondary"
              >
                Wat is een ZD-code?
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
                "0 25px 65px rgba(18, 60, 49, 0.16)",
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

            <p
              style={{
                fontSize: "19px",
                fontWeight: 500,
                margin: 0,
              }}
            >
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
                "Controle van uw CBR-verwijzing",
                "Persoonlijk videoconsult",
                "BIG-geregistreerd arts",
                "Pas betalen na goedkeuring",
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
              Uitsluitend voor geschikte
              algemene medische CBR-verwijzingen.
            </p>
          </aside>
        </div>
      </section>

      {/* WAT IS EEN ZD-CODE */}

      <section
        id="wat-is-een-zd-code"
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            UW CBR-VERWIJZING
          </p>

          <h2 className="sectionTitle">
            Wat is een ZorgDomein-code?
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
              Een ZorgDomein-code,
              ook wel ZD-code genoemd,
              is een code die gebruikt
              kan worden bij de digitale
              medische beoordeling
              voor het CBR.
            </p>

            <p>
              Wanneer het CBR na
              beoordeling van uw
              Gezondheidsverklaring
              aanvullende medische
              informatie nodig heeft,
              ontvangt u instructies
              over de benodigde beoordeling.
            </p>

            <p>
              Met de bijbehorende
              ZorgDomein-code kan een
              bevoegde arts toegang
              krijgen tot het betreffende
              medische formulier of
              de verwijzing.
            </p>

            <p>
              De arts verzamelt de
              gevraagde medische
              informatie en kan deze,
              wanneer de beoordeling
              volledig is afgerond,
              via de beschikbare digitale
              route aan het CBR verstrekken.
            </p>
          </div>

          <div className="notice">
            <strong>Belangrijk:</strong>{" "}
            Een ZorgDomein-code is geen
            bewijs van rijgeschiktheid
            en betekent niet automatisch
            dat uw keuring online
            kan plaatsvinden.
          </div>
        </div>
      </section>

      {/* VOORBEELD ZD-CODE */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            UW ZD-CODE HERKENNEN
          </p>

          <h2 className="sectionTitle">
            Hoe ziet een ZorgDomein-code eruit?
          </h2>

          <p className="intro">
            Een ZorgDomein-code bestaat
            doorgaans uit de letters ZD
            gevolgd door cijfers.
            Gebruik altijd de exacte code
            die in uw CBR-verwijzing staat.
          </p>

          <div
            style={{
              maxWidth: "650px",
              margin: "35px auto",
              padding: "clamp(25px, 5vw, 45px)",
              background: "#ffffff",
              border: "1px solid #d5e2d8",
              borderRadius: "20px",
              textAlign: "center",
              boxShadow:
                "0 15px 40px rgba(18,60,49,0.06)",
            }}
          >
            <p
              style={{
                fontSize: "12px",
                letterSpacing: "2px",
                fontWeight: 700,
                color: "#66736b",
                marginBottom: "20px",
              }}
            >
              FICTIEF VOORBEELD
            </p>

            <div
              style={{
                background: "#edf3ee",
                border: "1px solid #cdded1",
                borderRadius: "12px",
                padding: "25px 15px",
                fontSize: "clamp(24px, 5vw, 42px)",
                fontWeight: 700,
                letterSpacing: "3px",
                color: "#183a30",
              }}
            >
              ZDXXXXXXXX
            </div>

            <p
              style={{
                color: "#66736b",
                fontSize: "14px",
                marginTop: "20px",
                marginBottom: 0,
                lineHeight: 1.7,
              }}
            >
              Dit is uitsluitend een
              illustratie en geen geldige
              ZorgDomein-code.
              De exacte code vindt u
              in uw eigen CBR-documenten.
            </p>
          </div>

          <div className="notice">
            Deel uw persoonlijke
            ZorgDomein-code niet openbaar.
            Gebruik uitsluitend de
            daarvoor bestemde aanvraagroute.
          </div>
        </div>
      </section>

      {/* WAAR VIND IK MIJN CODE */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            ZORGDOMEIN-CODE OPZOEKEN
          </p>

          <h2 className="sectionTitle">
            Waar vind ik mijn ZD-code
            van het CBR?
          </h2>

          <p className="intro">
            Heeft u een verwijzing ontvangen
            maar weet u niet waar uw
            ZorgDomein-code staat?
            Controleer de volgende
            informatiebronnen.
          </p>

          <InformationCards
            numbered
            items={[
              {
                title: "Mijn CBR",
                text: "Log in bij Mijn CBR en controleer de berichten en documenten die betrekking hebben op uw Gezondheidsverklaring.",
              },
              {
                title: "Uw verwijzingsbrief",
                text: "Bekijk de verwijzingsbrief waarin het CBR aangeeft welke medische beoordeling of aanvullende informatie nodig is.",
              },
              {
                title: "Aanvullende instructies",
                text: "Controleer eventuele bijlagen en aanvullende instructies bij uw verwijzing.",
              },
            ]}
          />

          <div className="buttons">
            <a
              href="https://mijn.cbr.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="button secondary"
            >
              Naar Mijn CBR ↗
            </a>
          </div>

          <div className="notice">
            Kunt u uw code niet vinden?
            Neem dan contact op met
            het CBR om te controleren
            welke verwijzing voor u
            beschikbaar is.
          </div>
        </div>
      </section>

      {/* ONLINE KEURING */}

      <section
        id="geschiktheid"
        className="section soft"
      >
        <div className="container">
          <p className="eyebrow">
            ONLINE MEDISCHE BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Kan ik met mijn ZorgDomein-code
            online gekeurd worden?
          </h2>

          <p className="intro">
            Niet iedere ZorgDomein-code
            is geschikt voor een
            online medische keuring.
            KeurFit controleert uw
            aanvraag vooraf.
          </p>

          <InformationCards
            numbered
            items={[
              {
                title: "Het juiste type arts",
                text: "Uw verwijzing moet een beoordeling door een algemeen keurend arts toestaan.",
              },
              {
                title: "Geschikt artsenformulier",
                text: "Het gevraagde formulier moet volledig en verantwoord kunnen worden afgehandeld binnen de aangeboden dienstverlening.",
              },
              {
                title: "Voldoende medische informatie",
                text: "De arts moet beschikken over voldoende betrouwbare informatie om de gevraagde beoordeling uit te voeren.",
              },
              {
                title: "Geen noodzakelijk fysiek onderzoek",
                text: "Wanneer lichamelijk onderzoek of aanvullende fysieke metingen noodzakelijk zijn, kan een videoconsult deze niet vervangen.",
              },
              {
                title: "Geen verplichte specialistische keuring",
                text: "Een beoordeling door bijvoorbeeld een neuroloog, psychiater, cardioloog of andere voorgeschreven specialist kan niet door KeurFit worden vervangen.",
              },
              {
                title: "Beoordeling op afstand toegestaan",
                text: "Een videoconsult moet passen binnen de toepasselijke CBR-eisen, professionele normen en medische omstandigheden.",
              },
            ]}
          />

          <div className="notice">
            <strong>
              Twijfelt u over uw verwijzing?
            </strong>{" "}
            Dien uw aanvraag gratis in.
            U betaalt pas wanneer uw
            aanvraag geschikt is bevonden.
          </div>

          <div className="buttons">
            <Link
              href="/#afspraak"
              className="button"
            >
              Laat uw verwijzing beoordelen
            </Link>

            <Link
              href="/online-cbr-keuring"
              className="button secondary"
            >
              Meer over online keuringen
            </Link>
          </div>
        </div>
      </section>

      {/* VERSCHILLENDE VERWIJZINGEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            CBR-ARTSENFORMULIEREN
          </p>

          <h2 className="sectionTitle">
            Voor welke aandoeningen
            kan het CBR een verwijzing sturen?
          </h2>

          <p className="intro">
            Het CBR kan bij verschillende
            medische aandoeningen
            aanvullende informatie
            verlangen.
            Lees hieronder meer over
            de betreffende medische
            onderwerpen.
          </p>

          <InformationCards
            items={medicalPages}
          />

          <div className="notice">
            De genoemde aandoeningen
            betekenen niet automatisch
            dat een online beoordeling
            bij KeurFit mogelijk is.
            De specifieke verwijzing
            en onderzoekseisen zijn bepalend.
          </div>
        </div>
      </section>

      {/* MEERDERE ZD-CODES */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            MEERDERE CBR-VERWIJZINGEN
          </p>

          <h2 className="sectionTitle">
            Heeft u meerdere ZorgDomein-codes?
          </h2>

          <p className="intro">
            Het kan voorkomen dat
            het CBR voor verschillende
            medische onderwerpen
            aanvullende informatie
            nodig heeft.
          </p>

          <InformationCards
            numbered
            items={[
              {
                title: "Meerdere aandoeningen",
                text: "Wanneer u meerdere aandoeningen heeft, kan het CBR verschillende medische formulieren verlangen.",
              },
              {
                title: "Verschillende keuringsartsen",
                text: "Voor sommige formulieren kan een algemeen arts voldoende zijn, terwijl voor andere formulieren een specialist noodzakelijk is.",
              },
              {
                title: "Voorafgaande beoordeling",
                text: "KeurFit controleert welke beoordelingen binnen de aangeboden dienstverlening kunnen worden uitgevoerd.",
              },
            ]}
          />

          <div className="notice">
            Vermeld bij uw aanvraag
            alle relevante verwijzingen.
            Het tarief van €49 geldt
            voor een geschikt algemeen
            medisch online consult.
            Bij meerdere formulieren
            wordt vooraf duidelijk gemaakt
            welke beoordeling mogelijk is
            en welke kosten van toepassing zijn.
          </div>
        </div>
      </section>

      {/* WERKWIJZE */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            VAN ZD-CODE TOT MEDISCHE RAPPORTAGE
          </p>

          <h2 className="sectionTitle">
            Hoe werkt een CBR-keuring
            met een ZorgDomein-code?
          </h2>

          <p className="intro">
            Van uw Gezondheidsverklaring
            tot de medische rapportage:
            hieronder leest u welke
            stappen u doorloopt.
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
          </div>
        </div>
      </section>

      {/* VOORBEREIDING */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            GOED VOORBEREID OP UW AFSPRAAK
          </p>

          <h2 className="sectionTitle">
            Wat heeft u nodig voor
            uw online CBR-keuring?
          </h2>

          <p className="intro">
            Houd de onderstaande
            informatie beschikbaar,
            voor zover deze relevant
            is voor uw verwijzing.
          </p>

          <InformationCards
            items={preparation}
          />

          <div className="notice">
            Verstuur geen medische
            documenten, identiteitsbewijzen
            of andere gevoelige
            persoonsgegevens via
            onbeveiligde e-mail.
            Volg de instructies die
            u bij uw aanvraag ontvangt.
          </div>
        </div>
      </section>

      {/* PROBLEMEN MET DE CODE */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            HULP BIJ UW CBR-VERWIJZING
          </p>

          <h2 className="sectionTitle">
            Wat als mijn ZorgDomein-code
            niet werkt?
          </h2>

          <InformationCards
            numbered
            items={[
              {
                title: "Controleer de invoer",
                text: "Controleer of u de code exact heeft overgenomen uit uw CBR-verwijzing.",
              },
              {
                title: "Controleer uw documenten",
                text: "Bekijk of u de juiste verwijzing gebruikt en of er inmiddels nieuwe instructies van het CBR beschikbaar zijn.",
              },
              {
                title: "Eerder gebruikte verwijzing",
                text: "Wanneer een arts eerder met uw verwijzing heeft gewerkt, kan de status van het formulier relevant zijn.",
              },
              {
                title: "Onjuiste verwijzing",
                text: "Het kan voorkomen dat de verwijzing bedoeld is voor een ander type arts dan de arts die u heeft gekozen.",
              },
              {
                title: "Nog geen verwijzing ontvangen",
                text: "Wanneer het CBR uw Gezondheidsverklaring nog beoordeelt, kan het nodig zijn om verdere instructies af te wachten.",
              },
              {
                title: "Contact opnemen met het CBR",
                text: "Neem bij onduidelijkheid over de geldigheid of inhoud van uw verwijzing contact op met het CBR.",
              },
            ]}
          />

          <div className="notice">
            KeurFit kan niet zelfstandig
            een nieuwe CBR-verwijzing
            of ZorgDomein-code namens
            het CBR verstrekken.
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
            Wat kost een CBR-keuring
            met een ZorgDomein-code?
          </h2>

          <p className="intro">
            Bij KeurFit wordt uw aanvraag
            eerst gratis beoordeeld.
            Wanneer een algemeen medisch
            online consult mogelijk is,
            ontvangt u een betaalverzoek.
          </p>

          <div className="priceBox">
            <div>
              <h3>
                Voorafgaande beoordeling
              </h3>

              <p>
                Controle van uw aanvraag
                en de geschiktheid van
                uw CBR-verwijzing.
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
              <h3>
                Online CBR-rijbewijskeuring
              </h3>

              <p>
                Geschikt algemeen medisch
                videoconsult bij een
                BIG-geregistreerd arts.
                Inclusief 21% btw.
              </p>
            </div>

            <strong
              style={{
                fontSize: "32px",
              }}
            >
              €49
            </strong>
          </div>

          <div className="notice">
            Kosten van de
            Gezondheidsverklaring,
            specialistische keuringen
            en eventuele aanvullende
            onderzoeken zijn niet inbegrepen.
          </div>

          <div className="buttons">
            <Link
              href="/#afspraak"
              className="button"
            >
              Laat uw verwijzing beoordelen
            </Link>

            <Link
              href="/cbr-keuring-kosten"
              className="button secondary"
            >
              Bekijk alle kosteninformatie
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
            Veelgestelde vragen over
            ZorgDomein-codes en CBR-keuringen
          </h2>

          <div className="faq">
            {questions.map((item) => (
              <details key={item.question}>
                <summary>
                  {item.question}
                </summary>

                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICIELE INFORMATIE */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            BETROUWBARE INFORMATIE
          </p>

          <h2 className="sectionTitle">
            Meer informatie over
            ZorgDomein en het CBR
          </h2>

          <div className="cards">
            <article className="card">
              <h3>CBR</h3>

              <p>
                Officiële informatie over
                rijgeschiktheid,
                Gezondheidsverklaringen
                en medische beoordelingen.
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
                CBR-documenten,
                berichten en verwijzingen.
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
              <h3>ZorgDomein</h3>

              <p>
                Informatie over digitale
                verwijzingen en communicatie
                tussen zorgprofessionals.
              </p>

              <a
                href="https://zorgdomein.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Naar ZorgDomein ↗
              </a>
            </article>

            <article className="card">
              <h3>
                Regeling eisen geschiktheid 2000
              </h3>

              <p>
                Nederlandse regelgeving
                over medische eisen
                voor rijgeschiktheid.
              </p>

              <a
                href="https://wetten.overheid.nl/BWBR0011362/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bekijk de regelgeving ↗
              </a>
            </article>

            <article className="card">
              <h3>
                Online CBR-keuring
              </h3>

              <p>
                Lees meer over de
                mogelijkheden en voorwaarden
                van een online medische
                CBR-beoordeling bij KeurFit.
              </p>

              <Link href="/online-cbr-keuring">
                Bekijk onze werkwijze ↗
              </Link>
            </article>

            <article className="card">
              <h3>
                Kosten van een CBR-keuring
              </h3>

              <p>
                Meer informatie over
                het tarief van KeurFit
                en mogelijke aanvullende
                kosten binnen het CBR-traject.
              </p>

              <Link href="/cbr-keuring-kosten">
                Bekijk de tarieven ↗
              </Link>
            </article>
          </div>

          <div className="notice">
            KeurFit is een zelfstandige
            medische dienstverlener
            en maakt geen onderdeel
            uit van het CBR of ZorgDomein.
            Het CBR neemt uiteindelijk
            de beslissing over uw
            medische rijgeschiktheid.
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
              ZorgDomein-code ontvangen?
              Laat uw verwijzing beoordelen.
            </h2>

            <p
              style={{
                maxWidth: "650px",
                color: "#52665c",
                lineHeight: 1.8,
              }}
            >
              Dien vrijblijvend uw
              aanvraag in bij KeurFit.
              Een BIG-geregistreerd arts
              controleert vooraf of
              uw verwijzing geschikt
              is voor een online consult.
              U betaalt pas na goedkeuring.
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
        Laat uw CBR-verwijzing beoordelen
      </Link>
    </main>
  );
}
