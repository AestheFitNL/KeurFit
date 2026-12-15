import Image from "next/image";
import Link from "next/link";

const pageUrl =
  "https://keurfit.nl/cbr-keuring-epilepsie";

const title =
  "CBR-keuring bij epilepsie";

const description =
  "Een CBR-keuring nodig vanwege epilepsie? Lees meer over medische rijgeschiktheid en laat uw CBR-verwijzing vooraf gratis beoordelen. Geschikt online consult bij KeurFit voor €49.";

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
        alt: "CBR-keuring epilepsie bij KeurFit",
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

const assessmentPoints = [
  {
    number: "01",
    title: "Type epilepsie",
    text:
      "Het type epilepsie en de aard van de aanvallen kunnen relevant zijn voor de medische beoordeling van uw rijgeschiktheid.",
  },
  {
    number: "02",
    title: "Laatste epileptische aanval",
    text:
      "Het tijdstip van de laatste aanval en de periode waarin u aanvalsvrij bent geweest, zijn belangrijke aandachtspunten.",
  },
  {
    number: "03",
    title: "Bewustzijn tijdens aanvallen",
    text:
      "De invloed van aanvallen op het bewustzijn, de motoriek en het vermogen om veilig een voertuig te besturen.",
  },
  {
    number: "04",
    title: "Medicijngebruik",
    text:
      "Het gebruik van anti-epileptica, de dosering, eventuele bijwerkingen en recente wijzigingen in de behandeling.",
  },
  {
    number: "05",
    title: "Neurologische voorgeschiedenis",
    text:
      "Eerdere neurologische beoordelingen, relevante onderzoeksresultaten en informatie over het verloop van de aandoening.",
  },
  {
    number: "06",
    title: "Rijbewijscategorie",
    text:
      "De medische rijgeschiktheidseisen kunnen verschillen tussen personenauto's, motoren, vrachtwagens en bussen.",
  },
];

const situations = [
  {
    number: "01",
    title: "Een eerste epileptische aanval",
    text:
      "Na een eerste epileptische aanval kunnen rijbeperkingen en aanvullende neurologische beoordelingen noodzakelijk zijn. De oorzaak en omstandigheden van de aanval zijn relevant.",
  },
  {
    number: "02",
    title: "Bekende epilepsie",
    text:
      "Bij bestaande epilepsie kunnen het verloop van de aandoening, de behandeling en de duur van de aanvalsvrije periode relevant zijn.",
  },
  {
    number: "03",
    title: "Langdurig aanvalsvrij",
    text:
      "Ook wanneer u langere tijd geen aanvallen heeft gehad, kunnen medische voorwaarden gelden voor het verkrijgen of verlengen van uw rijbewijs.",
  },
  {
    number: "04",
    title: "Nachtelijke epileptische aanvallen",
    text:
      "Voor aanvallen die uitsluitend tijdens de slaap optreden, kunnen specifieke medische rijgeschiktheidseisen gelden.",
  },
  {
    number: "05",
    title: "Wijziging van medicatie",
    text:
      "Het afbouwen, stoppen of wijzigen van anti-epileptische medicatie kan gevolgen hebben voor de rijgeschiktheid.",
  },
  {
    number: "06",
    title: "Verlenging van het rijbewijs",
    text:
      "Bij verlenging van een rijbewijs met een beperkte medische geldigheidsduur kan het CBR opnieuw medische informatie opvragen.",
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
      "Uw verwijzingsbrief, gevraagde artsenformulieren en de bijbehorende ZorgDomein-codes.",
  },
  {
    title: "Actueel medicatieoverzicht",
    text:
      "Een overzicht van uw anti-epileptische medicatie en eventuele andere geneesmiddelen, inclusief doseringen.",
  },
  {
    title: "Informatie over aanvallen",
    text:
      "Relevante informatie over eerdere aanvallen, de laatste aanval en het verloop van uw aandoening.",
  },
  {
    title: "Neurologische correspondentie",
    text:
      "Indien relevant, recente medische brieven van uw behandelend neuroloog.",
  },
  {
    title: "Beschikbare onderzoeksuitslagen",
    text:
      "Relevante bestaande onderzoeksresultaten, zoals een EEG of andere neurologische onderzoeken, indien vereist.",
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
      "Controleer of het CBR een algemeen keurend arts of een neuroloog voorschrijft.",
  },
  {
    title: "Dien uw aanvraag in",
    text:
      "Wanneer uw verwijzing een algemeen arts toestaat, kunt u uw aanvraag bij KeurFit indienen.",
  },
  {
    title: "Gratis voorafgaande beoordeling",
    text:
      "De arts controleert of KeurFit de gevraagde beoordeling mag uitvoeren en of een videoconsult verantwoord en toegestaan is.",
  },
  {
    title: "Betaal na goedkeuring",
    text:
      "Wanneer uw aanvraag geschikt is, ontvangt u een betaallink voor het consult van €49 inclusief btw.",
  },
  {
    title: "Videoconsult en rapportage",
    text:
      "De arts voert de gevraagde algemene medische beoordeling uit. Wanneer deze volledig kan worden afgerond, wordt het artsenverslag via de beschikbare route aan het CBR verstrekt.",
  },
];

const questions = [
  {
    question:
      "Mag ik autorijden als ik epilepsie heb?",
    answer:
      "Dat hangt af van onder andere het type epilepsie, de aard en frequentie van de aanvallen, de aanvalsvrije periode, behandeling en rijbewijscategorie. Voor epilepsie gelden specifieke wettelijke rijgeschiktheidseisen.",
  },
  {
    question:
      "Hoe lang mag ik niet autorijden na een epileptische aanval?",
    answer:
      "De toepasselijke rijbeperking hangt af van de aard van de aanval, de medische voorgeschiedenis en de rijbewijscategorie. Bestuur na een epileptische aanval geen voertuig totdat medisch is vastgesteld dat u weer mag rijden volgens de toepasselijke eisen.",
  },
  {
    question:
      "Kan een CBR-keuring bij epilepsie online?",
    answer:
      "Een algemeen medisch videoconsult is uitsluitend mogelijk wanneer het gevraagde artsenformulier, de toepasselijke CBR-eisen en de medische situatie dit toelaten. Een verplichte neurologische keuring kan niet door KeurFit worden vervangen.",
  },
  {
    question:
      "Kan KeurFit een neurologische keuring uitvoeren?",
    answer:
      "Nee. KeurFit biedt algemene medische beoordelingen door een BIG-geregistreerd arts. Wanneer het CBR een beoordeling door een neuroloog verlangt, moet deze door een daarvoor bevoegde specialist worden uitgevoerd.",
  },
  {
    question:
      "Heb ik een nieuwe keuring nodig als ik al jaren aanvalsvrij ben?",
    answer:
      "Het CBR kan bij een rijbewijsaanvraag of verlenging opnieuw medische informatie verlangen. Volg de instructies in uw persoonlijke CBR-verwijzing.",
  },
  {
    question:
      "Mag ik autorijden als ik anti-epileptica gebruik?",
    answer:
      "Zowel de onderliggende epilepsie als het medicijngebruik kan relevant zijn voor de rijgeschiktheid. Bespreek de toepasselijke voorwaarden en eventuele bijwerkingen met uw behandelend neuroloog.",
  },
  {
    question:
      "Mag ik stoppen met mijn medicatie voor de keuring?",
    answer:
      "Nee. Stop of wijzig anti-epileptische medicatie nooit op eigen initiatief vanwege een rijbewijskeuring. Bespreek veranderingen altijd met uw behandelend neuroloog.",
  },
  {
    question:
      "Gelden dezelfde regels voor een vrachtwagenrijbewijs?",
    answer:
      "Nee. Voor rijbewijzen van groep 2, waaronder vrachtwagens en bussen, gelden andere en doorgaans strengere medische eisen dan voor rijbewijzen van groep 1.",
  },
  {
    question:
      "Wordt tijdens een online keuring een EEG gemaakt?",
    answer:
      "Nee. Tijdens een videoconsult wordt geen EEG gemaakt. Wanneer een EEG of ander neurologisch onderzoek vereist is, moet dit afzonderlijk worden uitgevoerd.",
  },
  {
    question:
      "Wat kost een geschikt online CBR-consult?",
    answer:
      "Een geschikt algemeen medisch online CBR-consult bij KeurFit kost €49 inclusief 21% btw. De voorafgaande beoordeling is gratis. Een specialistische neurologische keuring is niet inbegrepen.",
  },
  {
    question:
      "Wat als mijn verwijzing niet geschikt is?",
    answer:
      "Wanneer uw aanvraag vooraf niet geschikt wordt bevonden voor een online consult bij KeurFit, ontvangt u geen betaalverzoek.",
  },
  {
    question:
      "Wie beslist uiteindelijk over mijn rijgeschiktheid?",
    answer:
      "De keurend arts rapporteert de relevante medische bevindingen. Het CBR neemt uiteindelijk de beslissing over uw rijgeschiktheid en eventuele voorwaarden of beperkingen.",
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
        "@type": "MedicalCondition",
        name: "Epilepsie",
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
          name: "CBR-keuring epilepsie",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function CbrKeuringEpilepsiePage() {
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
              CBR-keuring epilepsie
            </p>

            <p className="eyebrow">
              KEURFIT / EPILEPSIE EN RIJGESCHIKTHEID
            </p>

            <h1>
              CBR-keuring bij epilepsie.
              <span>
                Duidelijkheid over uw verwijzing.
              </span>
            </h1>

            <p className="lead">
              Heeft u epilepsie of heeft u
              een epileptische aanval gehad
              en vraagt het CBR om aanvullende
              medische informatie?
              Lees welke medische beoordeling
              nodig kan zijn.
            </p>

            <p
              style={{
                color: "#52665c",
                fontSize: "16px",
                lineHeight: 1.8,
                maxWidth: "580px",
              }}
            >
              Bij epilepsie kan een
              specialistische neurologische
              beoordeling vereist zijn.
              Wanneer uw CBR-verwijzing een
              algemeen keurend arts toestaat,
              kan KeurFit vooraf beoordelen
              of een videoconsult mogelijk is.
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
              Geen specialistische neurologische
              keuring. Alleen voor geschikte
              algemene CBR-verwijzingen.
            </p>
          </aside>
        </div>
      </section>

      {/* EPILEPSIE EN RIJGESCHIKTHEID */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            EPILEPSIE EN UW RIJBEWIJS
          </p>

          <h2 className="sectionTitle">
            Waarom vraagt het CBR een
            medische beoordeling bij epilepsie?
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
              Epilepsie is een neurologische
              aandoening waarbij epileptische
              aanvallen kunnen optreden.
              Afhankelijk van het type aanval
              kunnen het bewustzijn, de motoriek
              en andere functies tijdelijk
              worden beïnvloed.
            </p>

            <p>
              Een epileptische aanval tijdens
              het autorijden kan ernstige
              gevolgen hebben voor de
              verkeersveiligheid.
              Daarom gelden specifieke
              medische eisen voor de
              rijgeschiktheid bij epilepsie.
            </p>

            <p>
              Het hebben van epilepsie betekent
              niet automatisch dat iemand
              blijvend ongeschikt is om
              een voertuig te besturen.
              De toepasselijke voorwaarden
              hangen af van de individuele
              medische situatie.
            </p>

            <p>
              Het CBR kan aanvullende
              medische informatie of een
              specialistische neurologische
              beoordeling verlangen.
              In uw verwijzing staat welke
              beoordeling nodig is.
            </p>
          </div>

          <div className="notice">
            <strong>Belangrijk:</strong>{" "}
            Bestuur na een epileptische
            aanval geen voertuig totdat
            medisch is vastgesteld dat u
            volgens de toepasselijke
            rijgeschiktheidseisen weer
            mag rijden.
            Een afspraak bij KeurFit
            geeft geen toestemming
            om te rijden.
          </div>
        </div>
      </section>

      {/* MEDISCHE SITUATIES */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            NEUROLOGISCHE GEZONDHEID
          </p>

          <h2 className="sectionTitle">
            Wanneer kan epilepsie relevant
            zijn voor een CBR-beoordeling?
          </h2>

          <p className="intro">
            Verschillende medische situaties
            kunnen aanleiding geven tot
            aanvullende informatie of
            specialistisch onderzoek.
          </p>

          <div className="cards">
            {situations.map((item) => (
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
            Dit overzicht betekent niet
            dat KeurFit voor alle genoemde
            situaties een medische keuring
            kan uitvoeren.
            De specifieke CBR-verwijzing
            en wettelijke eisen zijn
            bepalend.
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
            Welke informatie is relevant
            bij epilepsie?
          </h2>

          <p className="intro">
            Bij de medische beoordeling
            van rijgeschiktheid kunnen
            verschillende aspecten van
            epilepsie en de behandeling
            worden meegenomen.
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

      {/* ALGEMEEN ARTS OF NEUROLOOG */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            HET JUISTE TYPE KEURINGSARTS
          </p>

          <h2 className="sectionTitle">
            Heb ik een keurend arts
            of neuroloog nodig?
          </h2>

          <p className="intro">
            Controleer altijd welk type
            arts in uw CBR-verwijzing
            wordt voorgeschreven.
            Bij epilepsie kunnen
            specialistische beoordelingen
            noodzakelijk zijn.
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
                Wanneer uw CBR-verwijzing
                een beoordeling door een
                algemeen arts toestaat,
                kan KeurFit controleren
                of een videoconsult
                mogelijk is.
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
                Neuroloog
              </h3>

              <p>
                Wanneer het CBR een
                neurologische keuring
                voorschrijft, moet deze
                door een daarvoor bevoegde
                neuroloog worden uitgevoerd.
                KeurFit biedt deze
                specialistische keuring
                niet aan.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                03
              </div>

              <h3>
                Aanvullend onderzoek
              </h3>

              <p>
                Soms is aanvullend
                neurologisch onderzoek
                noodzakelijk.
                Een videoconsult vervangt
                geen verplicht lichamelijk
                onderzoek, EEG of andere
                specialistische onderzoeken.
              </p>
            </article>
          </div>

          <div className="notice">
            Een ZorgDomein-code betekent
            niet automatisch dat iedere
            arts uw keuring mag uitvoeren.
            Het gevraagde type arts en
            de toepasselijke medische
            eisen blijven bepalend.
          </div>
        </div>
      </section>

      {/* RIJBEWIJSCATEGORIEEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            MEDISCHE RIJGESCHIKTHEIDSEISEN
          </p>

          <h2 className="sectionTitle">
            Epilepsie en verschillende
            rijbewijscategorieën
          </h2>

          <p className="intro">
            De medische eisen voor
            rijgeschiktheid bij epilepsie
            verschillen per rijbewijsgroep.
          </p>

          <div className="cards">
            <article className="card">
              <div className="cardIcon">
                01
              </div>

              <h3>
                Rijbewijs groep 1
              </h3>

              <p>
                Hieronder vallen onder
                andere rijbewijzen voor
                personenauto's en motoren.
                Bij epilepsie kunnen
                specifieke voorwaarden
                en aanvalsvrije perioden
                van toepassing zijn.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                02
              </div>

              <h3>
                Rijbewijs groep 2
              </h3>

              <p>
                Hieronder vallen onder
                andere rijbewijzen voor
                vrachtwagens en bussen.
                Voor deze categorieën
                gelden doorgaans strengere
                medische rijgeschiktheidseisen.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                03
              </div>

              <h3>
                Medische geldigheidsduur
              </h3>

              <p>
                Het CBR kan afhankelijk
                van de medische situatie
                een beperkte geldigheidsduur
                of andere voorwaarden
                aan de rijgeschiktheid
                verbinden.
              </p>
            </article>
          </div>

          <div className="notice">
            Raadpleeg voor de actuele
            voorwaarden en aanvalsvrije
            perioden de Regeling eisen
            geschiktheid 2000 en de
            informatie van het CBR.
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
            Kan mijn CBR-beoordeling
            bij epilepsie online?
          </h2>

          <p className="intro">
            KeurFit beoordeelt iedere
            aanvraag afzonderlijk.
            Een videoconsult is alleen
            mogelijk wanneer aan alle
            toepasselijke voorwaarden
            wordt voldaan.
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
                Uw verwijzing moet een
                beoordeling door een
                algemeen keurend arts
                toestaan.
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
                informatie om de gevraagde
                algemene medische beoordeling
                zorgvuldig uit te voeren.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                03
              </div>

              <h3>
                Beoordeling op afstand toegestaan
              </h3>

              <p>
                Een videoconsult moet
                volgens de toepasselijke
                eisen toegestaan en
                medisch verantwoord zijn.
                Verplicht neurologisch
                onderzoek kan niet
                worden vervangen.
              </p>
            </article>
          </div>

          <div className="notice">
            <strong>
              Gratis voorafgaande beoordeling:
            </strong>{" "}
            Wanneer uw verwijzing een
            algemeen arts toestaat,
            kunt u deze vrijblijvend
            laten beoordelen.
            U betaalt pas wanneer uw
            aanvraag geschikt is bevonden
            voor een online consult.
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

      {/* MEDICATIE */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            ANTI-EPILEPTICA EN VERKEERSVEILIGHEID
          </p>

          <h2 className="sectionTitle">
            Medicijngebruik bij epilepsie
          </h2>

          <p className="intro">
            Anti-epileptische geneesmiddelen
            worden gebruikt om epileptische
            aanvallen te voorkomen of
            te verminderen.
            Zowel de aandoening als de
            behandeling kan relevant zijn
            voor de rijgeschiktheid.
          </p>

          <div className="cards">
            {[
              {
                title: "Levetiracetam",
                text:
                  "De behandeling, controle van aanvallen en eventuele bijwerkingen kunnen relevant zijn voor de medische beoordeling.",
              },
              {
                title: "Lamotrigine",
                text:
                  "De reden van gebruik, dosering en eventuele bijwerkingen kunnen worden meegenomen in de beoordeling.",
              },
              {
                title: "Valproaat",
                text:
                  "Het verloop van de aandoening en de behandeling zijn relevante medische aandachtspunten.",
              },
              {
                title: "Carbamazepine",
                text:
                  "Bijwerkingen zoals duizeligheid of slaperigheid kunnen invloed hebben op veilig autorijden.",
              },
              {
                title: "Andere anti-epileptica",
                text:
                  "De invloed op de rijvaardigheid verschilt per geneesmiddel en persoonlijke situatie.",
              },
              {
                title: "Afbouwen van medicatie",
                text:
                  "Het afbouwen of stoppen van anti-epileptica kan gevolgen hebben voor het risico op aanvallen en de toepasselijke rijbeperkingen.",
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
              Stop niet zelfstandig met
              anti-epileptische medicatie.
            </strong>{" "}
            Bespreek wijzigingen in uw
            behandeling altijd met uw
            behandelend neuroloog.
            Volg de toepasselijke
            rijbeperkingen.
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

      {/* VEILIG AUTORIJDEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            EPILEPSIE EN VERKEERSVEILIGHEID
          </p>

          <h2 className="sectionTitle">
            Aandachtspunten bij epilepsie
            en autorijden
          </h2>

          <div className="cards">
            {[
              {
                title: "Nieuwe epileptische aanval",
                text:
                  "Bestuur geen voertuig na een nieuwe epileptische aanval. Laat uw medische situatie beoordelen en volg de toepasselijke rijbeperkingen.",
              },
              {
                title: "Slaaptekort",
                text:
                  "Slaaptekort kan bij sommige mensen met epilepsie het risico op aanvallen verhogen.",
              },
              {
                title: "Medicatie vergeten",
                text:
                  "Het niet volgens voorschrift innemen van anti-epileptica kan het risico op aanvallen verhogen. Volg het advies van uw behandelaar.",
              },
              {
                title: "Alcoholgebruik",
                text:
                  "Alcoholgebruik en veranderingen in het gebruik kunnen bij sommige mensen invloed hebben op het risico op epileptische aanvallen.",
              },
              {
                title: "Bijwerkingen van medicatie",
                text:
                  "Bestuur geen voertuig wanneer u door bijwerkingen onvoldoende alert bent of niet veilig kunt rijden.",
              },
              {
                title: "Medische veranderingen",
                text:
                  "Bespreek nieuwe aanvallen, veranderende klachten en wijzigingen in uw behandeling met uw behandelend neuroloog.",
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
            Een CBR-keuring is geen
            behandelconsult of spoedzorg.
            Bel 112 bij een epileptische
            aanval die vijf minuten of
            langer duurt, bij herhaalde
            aanvallen zonder herstel
            tussendoor of bij andere
            acute ernstige omstandigheden.
          </div>
        </div>
      </section>

      {/* VOORBEREIDING */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            VOORBEREIDING OP UW BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Welke informatie heeft u nodig?
          </h2>

          <p className="intro">
            Houd de onderstaande informatie
            beschikbaar voor zover deze
            relevant is voor uw
            CBR-verwijzing.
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
            Volg de instructies die u
            bij uw aanvraag ontvangt.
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
            Hoe werkt een geschikte
            online CBR-beoordeling?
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
            Wat kost een medische
            CBR-beoordeling bij KeurFit?
          </h2>

          <p className="intro">
            KeurFit hanteert een vast
            tarief voor geschikte algemene
            medische online CBR-consulten.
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
                algemeen medisch videoconsult.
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
            Het tarief van €49 geldt
            niet voor specialistische
            neurologische keuringen.
            Kosten van de Gezondheidsverklaring,
            EEG en andere aanvullende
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
            Veelgestelde vragen over
            epilepsie en CBR-keuringen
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
            Meer informatie over
            epilepsie en autorijden
          </h2>

          <p className="intro">
            Raadpleeg onderstaande bronnen
            voor actuele medische informatie
            en de toepasselijke eisen
            voor rijgeschiktheid.
          </p>

          <div className="cards">
            <article className="card">
              <h3>
                Centraal Bureau Rijvaardigheidsbewijzen
              </h3>

              <p>
                Officiële informatie over
                medische rijgeschiktheid,
                de Gezondheidsverklaring
                en rijbewijskeuringen.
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
                rijgeschiktheid, waaronder
                de voorwaarden bij epilepsie.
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
                EpilepsieNL
              </h3>

              <p>
                Informatie over epilepsie,
                behandeling en het dagelijks
                leven met epilepsie.
              </p>

              <a
                href="https://www.epilepsie.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Naar EpilepsieNL ↗
              </a>
            </article>

            <article className="card">
              <h3>
                Thuisarts.nl
              </h3>

              <p>
                Algemene medische informatie
                over epilepsie, aanvallen
                en behandeling.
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
                CBR-keuring bij medicijngebruik
              </h3>

              <p>
                Meer informatie over
                geneesmiddelen en de
                medische beoordeling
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
                Informatie over de
                werkwijze en voorwaarden
                van geschikte algemene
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
            geen neurologische diagnose,
            behandeladvies of individuele
            beoordeling van uw rijgeschiktheid.
            Bespreek uw persoonlijke
            medische situatie met uw
            behandelend neuroloog.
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
              Staat uw verwijzing een
              beoordeling door een algemeen
              arts toe? Dien vrijblijvend
              uw aanvraag in.
              Wanneer een online consult
              mogelijk is, betaalt u
              €49 inclusief btw.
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

            <Link href="/cbr-keuring-hart-en-vaatziekten">
              CBR-keuring hart- en vaatziekten
            </Link>

            <Link href="/cbr-keuring-epilepsie">
              CBR-keuring epilepsie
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
