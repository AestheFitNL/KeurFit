import Image from "next/image";
import Link from "next/link";

const pageUrl =
  "https://keurfit.nl/cbr-keuring-medicijngebruik";

const title =
  "CBR-keuring bij medicijngebruik | Online €49";

const description =
  "Een CBR-keuring nodig vanwege medicijngebruik? Laat uw verwijzing vooraf gratis beoordelen door KeurFit. Online videoconsult bij een BIG-geregistreerd arts voor geschikte verwijzingen. Tarief €49.";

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
        alt: "CBR-keuring medicijngebruik bij KeurFit",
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

const questions = [
  {
    question:
      "Mag ik autorijden als ik medicijnen gebruik?",
    answer:
      "Dat hangt af van het geneesmiddel, de dosering, de reden van gebruik, eventuele bijwerkingen en de toepasselijke rijgeschiktheidseisen. Sommige medicijnen hebben weinig invloed op de rijvaardigheid, terwijl andere middelen het reactievermogen, de concentratie of alertheid kunnen verminderen. Raadpleeg uw arts, apotheker en de actuele informatie over uw geneesmiddel.",
  },
  {
    question:
      "Wanneer vraagt het CBR een keuring vanwege medicijngebruik?",
    answer:
      "Het CBR kan aanvullende medische informatie opvragen wanneer uw medicijngebruik of de onderliggende aandoening relevant is voor uw rijgeschiktheid. U ontvangt dan informatie over de benodigde medische beoordeling en het type arts dat deze mag uitvoeren.",
  },
  {
    question:
      "Kan een CBR-keuring bij medicijngebruik online?",
    answer:
      "Bij geschikte verwijzingen kan een videoconsult worden overwogen. De specifieke CBR-verwijzing, de toepasselijke eisen, uw medische situatie en de noodzaak van lichamelijk onderzoek bepalen of dit mogelijk is. KeurFit beoordeelt iedere aanvraag vooraf.",
  },
  {
    question:
      "Kan ik met ADHD-medicatie een online CBR-keuring aanvragen?",
    answer:
      "U kunt uw verwijzing laten beoordelen. Zowel de onderliggende ADHD als het medicijngebruik kunnen relevant zijn voor de rijgeschiktheid. Wanneer het CBR een specialistische beoordeling verlangt, kan een algemeen medisch videoconsult deze niet vervangen.",
  },
  {
    question:
      "Mag ik autorijden met antidepressiva?",
    answer:
      "De invloed van antidepressiva op de rijvaardigheid verschilt per geneesmiddel en persoonlijke situatie. Ook de onderliggende aandoening, eventuele bijwerkingen en veranderingen in de behandeling zijn relevant. Raadpleeg uw arts of apotheker voor persoonlijk advies.",
  },
  {
    question:
      "Hoe zit het met slaapmiddelen en kalmeringsmiddelen?",
    answer:
      "Slaapmiddelen en kalmeringsmiddelen kunnen de alertheid en het reactievermogen verminderen. Voor sommige middelen gelden specifieke beperkingen voor autorijden. De regels verschillen per geneesmiddel, dosering en gebruikspatroon.",
  },
  {
    question:
      "Moet ik stoppen met mijn medicatie voor de keuring?",
    answer:
      "Nee. Verander of stop uw voorgeschreven medicatie niet op eigen initiatief vanwege een rijbewijskeuring. Bespreek eventuele wijzigingen altijd met uw behandelend arts.",
  },
  {
    question:
      "Heb ik een medicatieoverzicht nodig?",
    answer:
      "Een actueel medicatieoverzicht is belangrijk voor een zorgvuldige beoordeling. Houd informatie over de naam, dosering, gebruiksduur en eventuele bijwerkingen van uw medicijnen beschikbaar.",
  },
  {
    question:
      "Wat kost een online CBR-keuring bij medicijngebruik?",
    answer:
      "Een geschikt online CBR-consult bij KeurFit kost €49 inclusief 21% btw. De voorafgaande beoordeling van uw aanvraag is gratis. Eventuele aanvullende onderzoeken en specialistische beoordelingen zijn niet inbegrepen.",
  },
  {
    question:
      "Wat als ik meerdere medicijnen gebruik?",
    answer:
      "De arts kan beoordelen welke geneesmiddelen relevant zijn voor uw CBR-verwijzing. Ook mogelijke gecombineerde effecten, zoals verminderde alertheid of concentratie, kunnen belangrijk zijn.",
  },
  {
    question:
      "Wie beslist of ik mijn rijbewijs mag behouden?",
    answer:
      "De keurend arts rapporteert de relevante medische bevindingen. Het CBR neemt uiteindelijk de beslissing over uw rijgeschiktheid.",
  },
];

const medicationGroups = [
  {
    number: "01",
    title: "ADHD-medicatie",
    text:
      "Bijvoorbeeld methylfenidaat, dexamfetamine, lisdexamfetamine en atomoxetine. Zowel de behandeling als de onderliggende aandoening kan relevant zijn voor de rijgeschiktheid.",
  },
  {
    number: "02",
    title: "Antidepressiva",
    text:
      "Geneesmiddelen tegen depressieve klachten en angststoornissen. De invloed op de rijvaardigheid verschilt per middel, behandeling en persoonlijke situatie.",
  },
  {
    number: "03",
    title: "Slaapmiddelen",
    text:
      "Geneesmiddelen die worden gebruikt bij slaapproblemen kunnen ook na het innemen invloed hebben op de alertheid en het reactievermogen.",
  },
  {
    number: "04",
    title: "Kalmeringsmiddelen",
    text:
      "Bijvoorbeeld benzodiazepinen. Afhankelijk van het middel en gebruik kunnen deze geneesmiddelen belangrijke gevolgen hebben voor veilig autorijden.",
  },
  {
    number: "05",
    title: "Sterke pijnstillers",
    text:
      "Onder andere opioïde pijnstillers kunnen invloed hebben op het bewustzijn, de concentratie en het reactievermogen.",
  },
  {
    number: "06",
    title: "Anti-epileptica",
    text:
      "Bij deze geneesmiddelen zijn zowel mogelijke bijwerkingen als de onderliggende neurologische aandoening relevant voor de beoordeling.",
  },
  {
    number: "07",
    title: "Antipsychotica",
    text:
      "De medische beoordeling kan betrekking hebben op de onderliggende aandoening, stabiliteit van de behandeling en mogelijke bijwerkingen.",
  },
  {
    number: "08",
    title: "Medicatie bij diabetes",
    text:
      "Bij bepaalde glucoseverlagende geneesmiddelen speelt het risico op hypoglykemieën een rol bij de beoordeling van de rijgeschiktheid.",
  },
  {
    number: "09",
    title: "Overige geneesmiddelen",
    text:
      "Ook andere geneesmiddelen en combinaties van medicijnen kunnen invloed hebben op de rijvaardigheid. De individuele situatie is bepalend.",
  },
];

const assessmentPoints = [
  {
    number: "01",
    title: "Naam en dosering",
    text:
      "Welke geneesmiddelen gebruikt u, in welke dosering en op welke momenten van de dag?",
  },
  {
    number: "02",
    title: "Reden van gebruik",
    text:
      "Voor welke medische aandoening is de medicatie voorgeschreven en hoe verloopt deze aandoening?",
  },
  {
    number: "03",
    title: "Duur van de behandeling",
    text:
      "Hoe lang gebruikt u de medicatie en zijn er recent wijzigingen geweest in het geneesmiddel of de dosering?",
  },
  {
    number: "04",
    title: "Bijwerkingen",
    text:
      "Ervaart u bijvoorbeeld slaperigheid, duizeligheid, concentratieproblemen, verminderd reactievermogen of andere relevante bijwerkingen?",
  },
  {
    number: "05",
    title: "Combinatie van medicijnen",
    text:
      "Gebruikt u meerdere geneesmiddelen die afzonderlijk of in combinatie invloed kunnen hebben op de rijvaardigheid?",
  },
  {
    number: "06",
    title: "Medische voorgeschiedenis",
    text:
      "Zijn er andere aandoeningen, klachten of medische omstandigheden die relevant zijn voor uw CBR-beoordeling?",
  },
];

const preparationItems = [
  {
    title: "Geldig identiteitsbewijs",
    text:
      "Houd een geldig identiteitsbewijs gereed voor de identiteitscontrole tijdens uw videoconsult.",
  },
  {
    title: "CBR-verwijzing",
    text:
      "Uw verwijzingsbrief, de gevraagde artsenformulieren en de bijbehorende ZorgDomein-codes.",
  },
  {
    title: "Actueel medicatieoverzicht",
    text:
      "Een overzicht van alle medicijnen die u gebruikt, inclusief de doseringen en gebruiksfrequentie.",
  },
  {
    title: "Informatie over uw behandeling",
    text:
      "Informatie over de reden van het medicijngebruik, de startdatum en eventuele recente wijzigingen.",
  },
  {
    title: "Eventuele bijwerkingen",
    text:
      "Informatie over bijwerkingen die u ervaart of eerder heeft ervaren tijdens het gebruik van uw medicatie.",
  },
  {
    title: "Medische correspondentie",
    text:
      "Relevante informatie van uw huisarts, specialist of andere behandelaar, indien nodig voor uw beoordeling.",
  },
];

const steps = [
  {
    title: "Ontvang uw CBR-verwijzing",
    text:
      "Na beoordeling van uw Gezondheidsverklaring ontvangt u indien nodig een verwijzing voor aanvullende medische informatie.",
  },
  {
    title: "Dien uw aanvraag in",
    text:
      "Vul het intakeformulier van KeurFit in met de gevraagde gegevens en informatie over uw CBR-verwijzing.",
  },
  {
    title: "Gratis voorafgaande beoordeling",
    text:
      "De arts beoordeelt of uw aanvraag geschikt is voor een online videoconsult.",
  },
  {
    title: "Betaal na goedkeuring",
    text:
      "Wanneer uw aanvraag geschikt is, ontvangt u een betaallink voor het consult van €49 inclusief btw.",
  },
  {
    title: "Persoonlijk videoconsult",
    text:
      "Tijdens het consult bespreekt de arts uw medicijngebruik, medische voorgeschiedenis en andere relevante informatie.",
  },
  {
    title: "Medische rapportage",
    text:
      "Wanneer de beoordeling volledig kan worden afgerond, wordt het artsenverslag via de beschikbare route aan het CBR verstrekt.",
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
        name: "Medicijngebruik en medische rijgeschiktheid",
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
          name: "CBR-keuring medicijngebruik",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function CbrKeuringMedicijngebruikPage() {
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
              CBR-keuring medicijngebruik
            </p>

            <p className="eyebrow">
              KEURFIT / MEDICATIE EN RIJGESCHIKTHEID
            </p>

            <h1>
              CBR-keuring bij medicijngebruik.
              <span>
                Indien geschikt, online.
              </span>
            </h1>

            <p className="lead">
              Gebruikt u medicijnen en heeft
              het CBR u gevraagd om een
              aanvullende medische beoordeling?
              Bij KeurFit kunt u uw verwijzing
              laten beoordelen voor een
              online videoconsult.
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
              beoordeelt vooraf of uw
              CBR-verwijzing en medische
              situatie geschikt zijn voor
              een beoordeling op afstand.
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
              ONLINE CBR-CONSULT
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
                "Pas betalen na goedkeuring",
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
                Vraag uw keuring aan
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
              Alleen voor geschikte CBR-verwijzingen.
            </p>
          </aside>
        </div>
      </section>

      {/* MEDICIJNGEBRUIK EN RIJGESCHIKTHEID */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            MEDICATIE EN UW RIJBEWIJS
          </p>

          <h2 className="sectionTitle">
            Waarom vraagt het CBR een
            keuring bij medicijngebruik?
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
              Sommige geneesmiddelen kunnen
              invloed hebben op de vaardigheden
              die nodig zijn om veilig een
              motorvoertuig te besturen.
              Denk hierbij aan concentratie,
              alertheid, coördinatie en
              reactievermogen.
            </p>

            <p>
              De invloed van medicatie op
              de rijvaardigheid verschilt
              per geneesmiddel, dosering,
              gebruiksduur en persoonlijke
              situatie.
            </p>

            <p>
              Ook de aandoening waarvoor
              u medicijnen gebruikt, kan
              relevant zijn voor uw
              rijgeschiktheid. Het CBR kan
              daarom aanvullende medische
              informatie opvragen.
            </p>

            <p>
              Wanneer u een verwijzing
              ontvangt, staat daarin welke
              medische beoordeling nodig is
              en door welk type arts deze
              mag worden uitgevoerd.
            </p>
          </div>

          <div className="notice">
            <strong>Belangrijk:</strong>{" "}
            Het gebruik van medicijnen betekent
            niet automatisch dat u ongeschikt
            bent om te rijden. Omgekeerd
            betekent een geldig rijbewijs
            niet dat u onder alle omstandigheden
            veilig kunt autorijden.
            Volg de adviezen van uw arts
            en apotheker.
          </div>
        </div>
      </section>

      {/* MEDICATIEGROEPEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            MEDISCHE AANDACHTSPUNTEN
          </p>

          <h2 className="sectionTitle">
            Welke medicijnen kunnen relevant
            zijn voor een CBR-keuring?
          </h2>

          <p className="intro">
            Verschillende groepen geneesmiddelen
            kunnen relevant zijn bij een
            medische beoordeling van de
            rijgeschiktheid. Hieronder vindt
            u enkele voorbeelden.
          </p>

          <div className="cards">
            {medicationGroups.map((item) => (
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

                {item.number === "08" && (
                  <Link href="/cbr-keuring-diabetes">
                    Meer over CBR-keuring bij diabetes
                    ↗
                  </Link>
                )}
              </article>
            ))}
          </div>

          <div className="notice">
            Deze voorbeelden betekenen niet
            dat iedereen die deze medicijnen
            gebruikt een CBR-keuring nodig
            heeft of online gekeurd kan worden.
            Uw specifieke verwijzing en de
            toepasselijke medische eisen
            zijn bepalend.
          </div>
        </div>
      </section>

      {/* MEDISCHE BEOORDELING */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            ZORGVULDIGE MEDISCHE BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Waar kijkt de keurend arts naar?
          </h2>

          <p className="intro">
            Tijdens een medische beoordeling
            kunnen verschillende aspecten
            van uw medicijngebruik en
            gezondheid worden besproken.
            Welke informatie nodig is,
            hangt af van uw CBR-verwijzing.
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
            Kan mijn CBR-keuring vanwege
            medicijngebruik online?
          </h2>

          <p className="intro">
            Bij geschikte verwijzingen kan
            een beoordeling via een
            videoconsult worden overwogen.
            KeurFit beoordeelt vooraf of
            dit in uw situatie mogelijk is.
          </p>

          <div className="cards">
            <article className="card">
              <div className="cardIcon">
                01
              </div>

              <h3>
                Geschikte CBR-verwijzing
              </h3>

              <p>
                De verwijzing moet geschikt
                zijn voor een beoordeling
                door een algemeen keurend
                arts. Een verplichte
                specialistische beoordeling
                kan niet door KeurFit
                worden vervangen.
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
                De arts moet beschikken
                over voldoende betrouwbare
                informatie over uw behandeling,
                medicijngebruik en relevante
                medische voorgeschiedenis.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                03
              </div>

              <h3>
                Geen noodzakelijk
                lichamelijk onderzoek
              </h3>

              <p>
                Wanneer lichamelijk onderzoek
                of aanvullend onderzoek
                noodzakelijk is, kan de
                beoordeling niet volledig
                via een videoconsult
                plaatsvinden.
              </p>
            </article>
          </div>

          <div className="notice">
            <strong>Gratis voorafgaande beoordeling:</strong>{" "}
            Heeft u een CBR-verwijzing ontvangen
            vanwege medicijngebruik? Dien uw
            aanvraag vrijblijvend in.
            U betaalt pas wanneer uw aanvraag
            geschikt is bevonden voor
            een online consult.
          </div>

          <div className="buttons">
            <Link
              href="/#afspraak"
              className="button"
            >
              Laat uw aanvraag beoordelen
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

      {/* VEILIG AUTORIJDEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            MEDICIJNEN EN VERKEERSVEILIGHEID
          </p>

          <h2 className="sectionTitle">
            Waar moet u op letten bij
            autorijden met medicijnen?
          </h2>

          <p className="intro">
            Medicijngebruik vraagt soms
            om extra aandacht voor de
            verkeersveiligheid. De onderstaande
            informatie is algemeen van aard.
          </p>

          <div className="cards">
            {[
              {
                title: "Start van een behandeling",
                text:
                  "Bij het starten van een nieuw geneesmiddel kunnen bijwerkingen optreden. Vraag uw arts of apotheker welke beperkingen voor autorijden gelden.",
              },
              {
                title: "Wijziging van de dosering",
                text:
                  "Een verandering in de dosering kan invloed hebben op de werking en bijwerkingen van een geneesmiddel.",
              },
              {
                title: "Slaperigheid en duizeligheid",
                text:
                  "Bestuur geen voertuig wanneer u door medicatie of klachten onvoldoende alert bent of niet veilig kunt rijden.",
              },
              {
                title: "Combinatie met alcohol",
                text:
                  "Alcohol kan de versuffende werking van bepaalde geneesmiddelen versterken en de rijvaardigheid verder verminderen.",
              },
              {
                title: "Meerdere geneesmiddelen",
                text:
                  "Sommige medicijnen kunnen elkaars bijwerkingen versterken. Bespreek uw volledige medicatieoverzicht met uw arts of apotheker.",
              },
              {
                title: "Informatie over uw medicatie",
                text:
                  "Raadpleeg de bijsluiter en actuele geneesmiddelspecifieke informatie over autorijden. Volg eventuele rijbeperkingen.",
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
            <strong>Stop niet zelfstandig met medicatie.</strong>{" "}
            Verander uw behandeling niet
            vanwege een rijbewijskeuring
            zonder overleg met uw
            behandelend arts.
            Een CBR-keuring is geen
            behandelconsult.
          </div>
        </div>
      </section>

      {/* VOORBEREIDING */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            VOORBEREIDING OP UW KEURING
          </p>

          <h2 className="sectionTitle">
            Wat heeft u nodig voor uw
            medische beoordeling?
          </h2>

          <p className="intro">
            Houd de relevante informatie
            beschikbaar voor uw videoconsult.
            Welke documenten daadwerkelijk
            nodig zijn, hangt af van
            uw CBR-verwijzing.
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

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            VAN AANVRAAG TOT RAPPORTAGE
          </p>

          <h2 className="sectionTitle">
            Hoe werkt een online CBR-keuring
            bij medicijngebruik?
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

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            DUIDELIJKE TARIEVEN
          </p>

          <h2 className="sectionTitle">
            Wat kost een CBR-keuring
            bij medicijngebruik?
          </h2>

          <p className="intro">
            Bij KeurFit hanteren wij een
            vast tarief voor geschikte
            online CBR-consulten.
            De voorafgaande beoordeling
            van uw aanvraag is gratis.
          </p>

          <div className="priceBox">
            <div>
              <h3>
                Voorafgaande beoordeling
              </h3>

              <p>
                Controle of uw verwijzing
                geschikt is voor een
                online consult.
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
                Videoconsult bij een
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

          <p
            style={{
              maxWidth: "850px",
              color: "#64746a",
              fontSize: "14px",
              lineHeight: 1.8,
            }}
          >
            Kosten van de Gezondheidsverklaring,
            aanvullende onderzoeken en eventuele
            specialistische beoordelingen
            zijn niet inbegrepen.
          </p>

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
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            VEELGESTELDE VRAGEN
          </p>

          <h2 className="sectionTitle">
            Veelgestelde vragen over
            medicijngebruik en CBR-keuringen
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

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            BETROUWBARE INFORMATIE
          </p>

          <h2 className="sectionTitle">
            Meer informatie over medicijnen
            en autorijden
          </h2>

          <p className="intro">
            Voor actuele informatie over
            geneesmiddelen, verkeersveiligheid
            en de medische eisen voor
            rijgeschiktheid kunt u
            onderstaande bronnen raadplegen.
          </p>

          <div className="cards">
            <article className="card">
              <h3>
                Centraal Bureau Rijvaardigheidsbewijzen
              </h3>

              <p>
                Informatie over medische
                beoordelingen, de
                Gezondheidsverklaring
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
                Rij veilig met medicijnen
              </h3>

              <p>
                Geneesmiddelspecifieke
                informatie over de invloed
                van medicijnen op de
                rijvaardigheid.
              </p>

              <a
                href="https://www.rijveiligmetmedicijnen.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bekijk medicatie-informatie ↗
              </a>
            </article>

            <article className="card">
              <h3>
                Apotheek.nl
              </h3>

              <p>
                Informatie over geneesmiddelen,
                mogelijke bijwerkingen
                en aandachtspunten bij
                deelname aan het verkeer.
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
                Regeling eisen geschiktheid 2000
              </h3>

              <p>
                De Nederlandse regelgeving
                met medische eisen voor
                het besturen van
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

            <article className="card">
              <h3>
                Online CBR-rijbewijskeuring
              </h3>

              <p>
                Meer informatie over de
                werkwijze en voorwaarden
                van online medische
                beoordelingen bij KeurFit.
              </p>

              <Link href="/online-cbr-keuring">
                Bekijk onze werkwijze ↗
              </Link>
            </article>

            <article className="card">
              <h3>
                CBR-keuring bij diabetes
              </h3>

              <p>
                Informatie over diabetes,
                glucoseverlagende medicatie
                en medische beoordelingen
                voor het rijbewijs.
              </p>

              <Link href="/cbr-keuring-diabetes">
                Lees meer over diabetes ↗
              </Link>
            </article>
          </div>

          <div className="notice">
            De informatie op deze pagina
            is algemeen van aard en vormt
            geen persoonlijk medicatieadvies
            of individuele beoordeling
            van uw rijgeschiktheid.
            Bespreek vragen over uw
            behandeling met uw arts
            of apotheker.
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
              Wanneer een online beoordeling
              mogelijk is, betaalt u €49
              inclusief btw voor uw consult.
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

            <a href="#geschiktheid">
              Online geschiktheid
            </a>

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
        Online CBR-keuring aanvragen · €49
      </Link>
    </main>
  );
}
