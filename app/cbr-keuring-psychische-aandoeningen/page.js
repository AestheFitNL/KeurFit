import Image from "next/image";
import Link from "next/link";

const pageUrl =
  "https://keurfit.nl/cbr-keuring-psychische-aandoeningen";

const title =
  "CBR-keuring bij psychische aandoeningen";

const description =
  "Een CBR-keuring nodig vanwege een psychische aandoening? Laat uw verwijzing gratis vooraf beoordelen door KeurFit. Voor geschikte online CBR-consulten betaalt u €49.";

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
        alt: "CBR-keuring psychische aandoeningen bij KeurFit",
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

const conditions = [
  {
    number: "01",
    title: "ADHD en ADD",
    text:
      "Bij ADHD kunnen aandacht, concentratie, impulsiviteit en eventuele medicatie relevant zijn voor de beoordeling van de rijgeschiktheid.",
  },
  {
    number: "02",
    title: "Autismespectrumstoornis",
    text:
      "De beoordeling kan betrekking hebben op het dagelijks functioneren, informatieverwerking en eventuele bijkomende medische omstandigheden.",
  },
  {
    number: "03",
    title: "Depressie",
    text:
      "De ernst en het verloop van depressieve klachten, het dagelijks functioneren en eventuele medicatie kunnen relevant zijn voor de rijgeschiktheid.",
  },
  {
    number: "04",
    title: "Angststoornissen",
    text:
      "Angstklachten en paniekaanvallen kunnen in bepaalde situaties invloed hebben op het veilig besturen van een voertuig.",
  },
  {
    number: "05",
    title: "Bipolaire stoornis",
    text:
      "Het verloop van de aandoening, stabiliteit en behandeling zijn belangrijke aandachtspunten. Een specialistische beoordeling kan vereist zijn.",
  },
  {
    number: "06",
    title: "Psychotische aandoeningen",
    text:
      "Bij psychotische aandoeningen gelden specifieke medische rijgeschiktheidseisen. Volg de verwijzing van het CBR voor het vereiste specialistische onderzoek.",
  },
  {
    number: "07",
    title: "Posttraumatische stressstoornis",
    text:
      "Afhankelijk van de klachten kunnen concentratie, alertheid, slaap en eventuele medicatie relevant zijn voor de rijgeschiktheid.",
  },
  {
    number: "08",
    title: "Persoonlijkheidsstoornissen",
    text:
      "De medische beoordeling hangt af van de aard en ernst van de klachten, het functioneren en de toepasselijke rijgeschiktheidseisen.",
  },
  {
    number: "09",
    title: "Overige psychische aandoeningen",
    text:
      "Ook andere psychische klachten of combinaties van aandoeningen kunnen aanleiding geven tot aanvullende medische informatie.",
  },
];

const assessmentPoints = [
  {
    number: "01",
    title: "Medische voorgeschiedenis",
    text:
      "De aard van de aandoening, het ontstaan van de klachten en het verloop van de medische voorgeschiedenis.",
  },
  {
    number: "02",
    title: "Actuele klachten",
    text:
      "De aanwezigheid, ernst en invloed van actuele klachten op het dagelijks functioneren.",
  },
  {
    number: "03",
    title: "Behandeling",
    text:
      "De huidige behandeling en relevante informatie over eerdere behandelingen.",
  },
  {
    number: "04",
    title: "Medicijngebruik",
    text:
      "Het gebruik van geneesmiddelen, eventuele bijwerkingen en mogelijke gevolgen voor de rijvaardigheid.",
  },
  {
    number: "05",
    title: "Dagelijks functioneren",
    text:
      "Het functioneren in het dagelijks leven en eventuele beperkingen die relevant zijn voor veilig autorijden.",
  },
  {
    number: "06",
    title: "Aanvullende medische informatie",
    text:
      "Indien noodzakelijk, relevante informatie van behandelaars of aanvullende specialistische beoordelingen.",
  },
];

const preparationItems = [
  {
    title: "Geldig identiteitsbewijs",
    text:
      "Houd een geldig identiteitsbewijs gereed voor de identiteitscontrole.",
  },
  {
    title: "CBR-verwijzing",
    text:
      "Uw verwijzingsbrief, gevraagde artsenformulieren en bijbehorende ZorgDomein-codes.",
  },
  {
    title: "Actueel medicatieoverzicht",
    text:
      "Een overzicht van uw geneesmiddelen, doseringen en eventuele bijwerkingen.",
  },
  {
    title: "Informatie over uw behandeling",
    text:
      "Relevante informatie over uw huidige behandeling en het verloop van uw klachten.",
  },
  {
    title: "Medische correspondentie",
    text:
      "Indien nodig, relevante informatie van uw huisarts, psychiater of andere behandelaar.",
  },
  {
    title: "Rustige omgeving",
    text:
      "Een besloten ruimte waarin u vertrouwelijk met de arts kunt spreken, met een stabiele internetverbinding.",
  },
];

const steps = [
  {
    title: "Ontvang uw CBR-verwijzing",
    text:
      "Na beoordeling van uw Gezondheidsverklaring ontvangt u indien nodig een verwijzing voor aanvullende medische informatie.",
  },
  {
    title: "Controleer het gevraagde type arts",
    text:
      "In uw verwijzing staat welk type arts de medische beoordeling moet uitvoeren.",
  },
  {
    title: "Dien uw aanvraag in",
    text:
      "Vul het intakeformulier van KeurFit in met de gevraagde informatie over uw verwijzing.",
  },
  {
    title: "Gratis voorafgaande beoordeling",
    text:
      "De arts controleert of KeurFit uw beoordeling mag uitvoeren en of een videoconsult verantwoord en toegestaan is.",
  },
  {
    title: "Betaal na goedkeuring",
    text:
      "Wanneer uw aanvraag geschikt is, ontvangt u een betaallink voor het consult van €49 inclusief btw.",
  },
  {
    title: "Videoconsult en rapportage",
    text:
      "De arts voert de gevraagde medische beoordeling uit. Wanneer deze volledig kan worden afgerond, wordt het artsenverslag via de beschikbare route aan het CBR verstrekt.",
  },
];

const questions = [
  {
    question:
      "Mag ik autorijden met een psychische aandoening?",
    answer:
      "Een psychische aandoening betekent niet automatisch dat u ongeschikt bent om te rijden. De medische eisen hangen af van de specifieke aandoening, de ernst van de klachten, de behandeling en de rijbewijscategorie. Het CBR neemt de uiteindelijke beslissing over uw rijgeschiktheid.",
  },
  {
    question:
      "Kan een CBR-keuring bij psychische klachten online?",
    answer:
      "Alleen wanneer de toepasselijke CBR-eisen, het gevraagde type arts en de medische situatie een beoordeling op afstand toelaten. KeurFit beoordeelt iedere aanvraag vooraf.",
  },
  {
    question:
      "Kan KeurFit een psychiatrische keuring uitvoeren?",
    answer:
      "Nee. Wanneer het CBR een beoordeling door een psychiater voorschrijft, moet deze worden uitgevoerd door een daarvoor bevoegde psychiater. KeurFit biedt beoordelingen door een algemeen keurend arts en vervangt geen verplichte psychiatrische keuring.",
  },
  {
    question:
      "Heb ik bij ADHD altijd een CBR-keuring nodig?",
    answer:
      "Niet iedere persoon met ADHD heeft automatisch dezelfde medische beoordeling nodig. Raadpleeg de actuele informatie van het CBR en volg de instructies die u bij uw rijbewijsaanvraag ontvangt.",
  },
  {
    question:
      "Kan ik met autisme een online keuring aanvragen?",
    answer:
      "U kunt uw verwijzing vooraf laten beoordelen. Wanneer het CBR een specialistische beoordeling verlangt, kan KeurFit deze niet vervangen.",
  },
  {
    question:
      "Heeft antidepressivagebruik invloed op mijn rijbewijs?",
    answer:
      "Zowel de onderliggende aandoening als het medicijngebruik kan relevant zijn voor de rijgeschiktheid. De invloed verschilt per geneesmiddel en persoonlijke situatie.",
  },
  {
    question:
      "Moet ik stoppen met mijn medicatie voor de keuring?",
    answer:
      "Nee. Stop of verander uw voorgeschreven medicatie niet op eigen initiatief vanwege een rijbewijskeuring. Bespreek wijzigingen altijd met uw behandelend arts.",
  },
  {
    question:
      "Is het videoconsult vertrouwelijk?",
    answer:
      "De arts behandelt uw medische informatie vertrouwelijk. Informatie wordt verwerkt voor de medische beoordeling en rapportage volgens de toepasselijke wettelijke verplichtingen en de privacyverklaring van KeurFit.",
  },
  {
    question:
      "Wat kost een geschikte online CBR-keuring?",
    answer:
      "Een geschikt online CBR-consult bij KeurFit kost €49 inclusief 21% btw. De voorafgaande beoordeling is gratis. Een eventuele afzonderlijke psychiatrische of andere specialistische keuring is niet inbegrepen.",
  },
  {
    question:
      "Wat als mijn verwijzing niet geschikt is?",
    answer:
      "Wanneer uw aanvraag vooraf niet geschikt wordt bevonden voor een online consult bij KeurFit, ontvangt u geen betaalverzoek.",
  },
  {
    question:
      "Wie beslist uiteindelijk over mijn rijbewijs?",
    answer:
      "De keurend arts rapporteert de relevante medische bevindingen. Het CBR neemt de uiteindelijke beslissing over uw rijgeschiktheid.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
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
        "@type": "Thing",
        name: "Psychische aandoeningen en rijgeschiktheid",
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
          name: "CBR-keuring psychische aandoeningen",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function CbrKeuringPsychischeAandoeningenPage() {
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
            <Link href="/">
              Home
            </Link>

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
              CBR-keuring psychische aandoeningen
            </p>

            <p className="eyebrow">
              KEURFIT / PSYCHISCHE GEZONDHEID
            </p>

            <h1>
              CBR-keuring bij psychische aandoeningen.
              <span>
                Zorgvuldig en persoonlijk.
              </span>
            </h1>

            <p className="lead">
              Heeft het CBR u gevraagd om een
              aanvullende medische beoordeling
              vanwege psychische klachten of
              een psychische aandoening?
              Laat uw verwijzing vooraf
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
              Een BIG-geregistreerd arts
              beoordeelt of uw verwijzing
              geschikt is voor een algemeen
              medisch videoconsult.
              Een verplichte psychiatrische
              keuring kan niet door KeurFit
              worden vervangen.
            </p>

            <div className="buttons">
              <Link
                href="/#afspraak"
                className="button"
              >
                Laat uw verwijzing beoordelen
                <span aria-hidden="true">
                  ↗
                </span>
              </Link>

              <a
                href="#geschiktheid"
                className="button secondary"
              >
                Wanneer is dit mogelijk?
              </a>
            </div>

            <div className="trust">
              <span>
                BIG-geregistreerd arts
              </span>

              <span>
                Gratis voorafgaande beoordeling
              </span>

              <span>
                Heel Nederland
              </span>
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
              ALGEMEEN MEDISCH CBR-CONSULT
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
                "Persoonlijk videoconsult",
                "BIG-geregistreerd arts",
                "Vertrouwelijke medische beoordeling",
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
                Laat uw aanvraag beoordelen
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
              Geen psychiatrische keuring.
              Alleen voor geschikte CBR-verwijzingen.
            </p>
          </aside>
        </div>
      </section>

      {/* PSYCHISCHE GEZONDHEID */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            PSYCHISCHE GEZONDHEID EN UW RIJBEWIJS
          </p>

          <h2 className="sectionTitle">
            Waarom vraagt het CBR een medische
            beoordeling bij psychische aandoeningen?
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
              Psychische aandoeningen kunnen
              in bepaalde situaties invloed
              hebben op vaardigheden die
              belangrijk zijn voor veilig
              autorijden. Denk bijvoorbeeld
              aan concentratie, alertheid,
              informatieverwerking en
              het beoordelen van verkeerssituaties.
            </p>

            <p>
              Een psychische diagnose betekent
              niet automatisch dat iemand
              ongeschikt is om een voertuig
              te besturen.
              De medische situatie en de
              toepasselijke rijgeschiktheidseisen
              zijn bepalend.
            </p>

            <p>
              Het CBR kan aanvullende medische
              informatie opvragen om te
              beoordelen of u voldoet aan
              de eisen voor rijgeschiktheid.
              In uw verwijzing staat welke
              beoordeling noodzakelijk is.
            </p>

            <p>
              Afhankelijk van de aandoening
              en de geldende eisen kan een
              beoordeling door een psychiater
              of andere medisch specialist
              noodzakelijk zijn.
            </p>
          </div>

          <div className="notice">
            <strong>Belangrijk:</strong>{" "}
            KeurFit biedt geen psychiatrische
            specialistische keuringen aan.
            Het gevraagde type arts in uw
            CBR-verwijzing is bepalend.
          </div>
        </div>
      </section>

      {/* AANDOENINGEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            MEDISCHE INFORMATIE
          </p>

          <h2 className="sectionTitle">
            Psychische aandoeningen en rijgeschiktheid
          </h2>

          <p className="intro">
            Hieronder vindt u voorbeelden van
            psychische aandoeningen die relevant
            kunnen zijn voor een medische
            beoordeling van de rijgeschiktheid.
            Dit is geen overzicht van aandoeningen
            waarvoor KeurFit automatisch een
            keuring kan uitvoeren.
          </p>

          <div className="cards">
            {conditions.map((item) => (
              <article
                className="card"
                key={item.number}
              >
                <div className="cardIcon">
                  {item.number}
                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div className="notice">
            De specifieke medische eisen
            verschillen per aandoening,
            rijbewijscategorie en persoonlijke
            situatie. Raadpleeg de actuele
            informatie van het CBR.
          </div>
        </div>
      </section>

      {/* ALGEMEEN ARTS OF PSYCHIATER */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            HET JUISTE TYPE KEURINGSARTS
          </p>

          <h2 className="sectionTitle">
            Heb ik een keurend arts of
            een psychiater nodig?
          </h2>

          <p className="intro">
            Het is belangrijk om vooraf te
            controleren welk type medische
            beoordeling het CBR van u verlangt.
          </p>

          <div className="cards">
            <article className="card">
              <div className="cardIcon">
                01
              </div>

              <h3>
                Algemeen keurend arts
              </h3>

              <p>
                Wanneer uw verwijzing een
                beoordeling door een algemeen
                arts toestaat, kan KeurFit
                controleren of een online
                videoconsult mogelijk is.
              </p>

              <Link href="/#afspraak">
                Laat uw verwijzing beoordelen ↗
              </Link>
            </article>

            <article className="card">
              <div className="cardIcon">
                02
              </div>

              <h3>
                Psychiater
              </h3>

              <p>
                Wanneer het CBR een beoordeling
                door een psychiater verlangt,
                moet u een afspraak maken bij
                een daarvoor bevoegde specialist.
                KeurFit biedt deze keuring niet aan.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                03
              </div>

              <h3>
                Aanvullende informatie
              </h3>

              <p>
                Soms vraagt het CBR aanvullende
                medische informatie of een
                afzonderlijk onderzoek.
                Volg in dat geval de specifieke
                instructies in uw verwijzing.
              </p>
            </article>
          </div>

          <div className="notice">
            Een ZorgDomein-code betekent niet
            automatisch dat iedere arts uw
            keuring mag uitvoeren.
            Controleer altijd het gevraagde
            type arts.
          </div>
        </div>
      </section>

      {/* MEDISCHE BEOORDELING */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            ZORGVULDIGE MEDISCHE BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Welke informatie kan relevant zijn?
          </h2>

          <p className="intro">
            Welke medische informatie nodig
            is, hangt af van de aandoening
            en het gevraagde artsenformulier.
          </p>

          <div className="cards">
            {assessmentPoints.map((item) => (
              <article
                className="card"
                key={item.number}
              >
                <div className="cardIcon">
                  {item.number}
                </div>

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

      {/* MEDICATIE */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            MEDICATIE EN VERKEERSVEILIGHEID
          </p>

          <h2 className="sectionTitle">
            Medicijngebruik bij psychische aandoeningen
          </h2>

          <p className="intro">
            Geneesmiddelen die worden gebruikt
            bij psychische aandoeningen kunnen
            invloed hebben op de rijvaardigheid.
            Dit verschilt per geneesmiddel,
            dosering en persoonlijke situatie.
          </p>

          <div className="cards">
            {[
              {
                title: "ADHD-medicatie",
                text:
                  "Zowel de onderliggende ADHD als de werking en eventuele bijwerkingen van medicatie kunnen relevant zijn.",
              },
              {
                title: "Antidepressiva",
                text:
                  "De invloed op de rijvaardigheid verschilt per geneesmiddel en kan veranderen tijdens de behandeling.",
              },
              {
                title: "Kalmeringsmiddelen",
                text:
                  "Sommige kalmeringsmiddelen kunnen de alertheid, concentratie en reactiesnelheid verminderen.",
              },
              {
                title: "Antipsychotica",
                text:
                  "De onderliggende aandoening, stabiliteit en eventuele bijwerkingen zijn relevante medische aandachtspunten.",
              },
              {
                title: "Stemmingsstabilisatoren",
                text:
                  "Afhankelijk van het middel kunnen de werking, bijwerkingen en medische situatie relevant zijn.",
              },
              {
                title: "Combinatie van medicijnen",
                text:
                  "Bij gebruik van meerdere geneesmiddelen kunnen gecombineerde effecten belangrijk zijn voor veilig autorijden.",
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

          <div className="notice">
            <strong>
              Stop niet zelfstandig met uw medicatie.
            </strong>{" "}
            Bespreek vragen over uw behandeling
            en veilig autorijden met uw
            behandelend arts of apotheker.
          </div>

          <div className="buttons">
            <Link
              href="/cbr-keuring-medicijngebruik"
              className="button secondary"
            >
              Meer over CBR-keuring bij medicijngebruik
            </Link>
          </div>
        </div>
      </section>

      {/* ONLINE GESCHIKTHEID */}

      <section
        id="geschiktheid"
        className="section soft"
      >
        <div className="container">
          <p className="eyebrow">
            ONLINE MEDISCHE BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Wanneer is een online beoordeling mogelijk?
          </h2>

          <p className="intro">
            KeurFit beoordeelt iedere aanvraag
            afzonderlijk voordat u een
            betaalverzoek ontvangt.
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
                Het CBR moet een beoordeling
                door een algemeen keurend
                arts toestaan.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                02
              </div>

              <h3>
                Voldoende medische informatie
              </h3>

              <p>
                De arts moet beschikken over
                voldoende betrouwbare informatie
                om de gevraagde beoordeling
                zorgvuldig uit te voeren.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                03
              </div>

              <h3>
                Geschikt voor videoconsult
              </h3>

              <p>
                De beoordeling op afstand moet
                toegestaan en medisch verantwoord
                zijn. Noodzakelijk lichamelijk
                of specialistisch onderzoek
                kan niet worden vervangen.
              </p>
            </article>
          </div>

          <div className="notice">
            <strong>
              Gratis voorafgaande beoordeling:
            </strong>{" "}
            Twijfelt u over uw verwijzing?
            Laat deze vrijblijvend beoordelen.
            Wanneer KeurFit uw keuring niet
            kan uitvoeren, ontvangt u geen
            betaalverzoek.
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

      {/* VOORBEREIDING */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            VOORBEREIDING OP UW CONSULT
          </p>

          <h2 className="sectionTitle">
            Wat heeft u nodig voor uw beoordeling?
          </h2>

          <p className="intro">
            Houd de onderstaande informatie
            beschikbaar voor zover deze
            relevant is voor uw verwijzing.
          </p>

          <div className="cards">
            {preparationItems.map((item) => (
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

          <div className="notice">
            Verstuur geen medische documenten
            of gevoelige persoonsgegevens
            via onbeveiligde e-mail.
            Volg de instructies die u bij
            uw aanvraag ontvangt.
          </div>
        </div>
      </section>

      {/* WERKWIJZE */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            VAN AANVRAAG TOT RAPPORTAGE
          </p>

          <h2 className="sectionTitle">
            Hoe werkt een online CBR-beoordeling?
          </h2>

          <div className="steps">
            {steps.map((item, index) => (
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
          </div>
        </div>
      </section>

      {/* TARIEVEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            DUIDELIJKE TARIEVEN
          </p>

          <h2 className="sectionTitle">
            Wat kost een online medische CBR-keuring?
          </h2>

          <p className="intro">
            Bij KeurFit hanteren wij een
            vast tarief voor geschikte
            algemene medische CBR-consulten.
            De voorafgaande beoordeling
            is gratis.
          </p>

          <div className="priceBox">
            <div>
              <h3>
                Voorafgaande beoordeling
              </h3>

              <p>
                Controle van de geschiktheid
                van uw CBR-verwijzing.
              </p>
            </div>

            <strong>
              Gratis
            </strong>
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
            Het tarief van €49 geldt niet
            voor psychiatrische keuringen.
            Kosten van de Gezondheidsverklaring,
            aanvullende onderzoeken en
            specialistische beoordelingen
            zijn niet inbegrepen.
          </div>

          <div className="buttons">
            <Link
              href="/#afspraak"
              className="button"
            >
              Keuring aanvragen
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
        className="section soft"
      >
        <div className="container">
          <p className="eyebrow">
            VEELGESTELDE VRAGEN
          </p>

          <h2 className="sectionTitle">
            Veelgestelde vragen over psychische
            aandoeningen en CBR-keuringen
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
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* BRONNEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            BETROUWBARE INFORMATIE
          </p>

          <h2 className="sectionTitle">
            Meer informatie over psychische
            gezondheid en autorijden
          </h2>

          <div className="cards">
            <article className="card">
              <h3>
                Centraal Bureau Rijvaardigheidsbewijzen
              </h3>

              <p>
                Officiële informatie over
                medische beoordelingen,
                de Gezondheidsverklaring
                en rijgeschiktheid.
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
              <h3>
                Regeling eisen geschiktheid 2000
              </h3>

              <p>
                De Nederlandse regelgeving
                met medische eisen voor
                het besturen van motorvoertuigen.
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
                Thuisarts.nl
              </h3>

              <p>
                Algemene medische informatie
                over psychische klachten,
                aandoeningen en behandelingen.
              </p>

              <a
                href="https://www.thuisarts.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Naar Thuisarts.nl ↗
              </a>
            </article>

            <article className="card">
              <h3>
                Apotheek.nl
              </h3>

              <p>
                Informatie over geneesmiddelen,
                mogelijke bijwerkingen en
                aandachtspunten bij autorijden.
              </p>

              <a
                href="https://www.apotheek.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Naar Apotheek.nl ↗
              </a>
            </article>

            <article className="card">
              <h3>
                CBR-keuring bij medicijngebruik
              </h3>

              <p>
                Meer informatie over medicatie
                en de medische beoordeling
                van rijgeschiktheid.
              </p>

              <Link href="/cbr-keuring-medicijngebruik">
                Lees meer over medicijngebruik ↗
              </Link>
            </article>

            <article className="card">
              <h3>
                Online CBR-rijbewijskeuring
              </h3>

              <p>
                Informatie over onze werkwijze,
                voorwaarden en geschikte
                medische videoconsulten.
              </p>

              <Link href="/online-cbr-keuring">
                Bekijk onze werkwijze ↗
              </Link>
            </article>
          </div>

          <div className="notice">
            De informatie op deze pagina
            is algemeen van aard en vormt
            geen psychiatrische diagnose,
            behandeladvies of individuele
            beoordeling van uw rijgeschiktheid.
            Bespreek medische klachten met
            uw behandelend arts.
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
              Laat uw CBR-verwijzing
              vooraf beoordelen.
            </h2>

            <p
              style={{
                maxWidth: "650px",
                color: "#52665c",
                lineHeight: 1.8,
              }}
            >
              Dien vrijblijvend uw aanvraag in.
              Wanneer een algemeen medisch
              videoconsult bij KeurFit mogelijk
              is, betaalt u €49 inclusief btw.
            </p>
          </div>

          <Link
            href="/#afspraak"
            className="button"
          >
            Vraag uw beoordeling aan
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
              voor geschikte verwijzingen
              in heel Nederland.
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

            <Link href="/cbr-keuring-kosten">
              CBR-keuring kosten
            </Link>

            <Link href="/#afspraak">
              Keuring aanvragen
            </Link>
          </div>

          <div>
            <strong>
              Medische informatie
            </strong>

            <Link href="/cbr-keuring-diabetes">
              CBR-keuring diabetes
            </Link>

            <Link href="/cbr-keuring-medicijngebruik">
              CBR-keuring medicijngebruik
            </Link>

            <Link href="/cbr-keuring-psychische-aandoeningen">
              CBR-keuring psychische aandoeningen
            </Link>

            <a href="#veelgestelde-vragen">
              Veelgestelde vragen
            </a>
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
        Laat uw CBR-verwijzing beoordelen
      </Link>
    </main>
  );
}
