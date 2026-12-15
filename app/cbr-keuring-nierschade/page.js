import Image from "next/image";
import Link from "next/link";

const pageUrl =
  "https://keurfit.nl/cbr-keuring-nierschade";

const title =
  "CBR-keuring bij nierschade en nierziekten";

const description =
  "Een CBR-keuring nodig vanwege chronische nierschade, verminderde nierfunctie of een nierziekte? Laat uw verwijzing vooraf gratis beoordelen. Geschikt online CBR-consult bij KeurFit voor €49.";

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
        alt: "CBR-keuring bij nierschade - KeurFit",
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
    title: "Chronische nierschade",
    text: "Bij chronische nierschade kan de nierfunctie langdurig verminderd zijn. De ernst van de aandoening, eventuele klachten en complicaties kunnen relevant zijn voor de medische rijgeschiktheid.",
  },
  {
    title: "Verminderde nierfunctie",
    text: "Een verminderde nierfunctie kan verschillende oorzaken hebben. De actuele nierfunctie, het verloop en de gevolgen voor het dagelijks functioneren kunnen van belang zijn.",
  },
  {
    title: "Nierinsufficiëntie",
    text: "Bij ernstige nierinsufficiëntie kunnen onder andere vermoeidheid, concentratieproblemen en andere lichamelijke klachten optreden.",
  },
  {
    title: "Hemodialyse",
    text: "Bij hemodialyse kunnen de behandeling, bloeddrukschommelingen, vermoeidheid en eventuele klachten rondom dialysesessies relevant zijn voor veilig autorijden.",
  },
  {
    title: "Peritoneale dialyse",
    text: "Bij buikdialyse kunnen de algemene gezondheidstoestand, behandeling en eventuele complicaties relevant zijn voor de medische beoordeling.",
  },
  {
    title: "Niertransplantatie",
    text: "Na een niertransplantatie kunnen de stabiliteit van de nierfunctie, het herstel, medicijngebruik en eventuele complicaties relevant zijn.",
  },
];

const assessmentPoints = [
  {
    title: "Actuele nierfunctie",
    text: "Indien relevant kunnen bestaande laboratoriumuitslagen, zoals creatinine en eGFR, worden meegenomen in de gevraagde medische beoordeling.",
  },
  {
    title: "Verloop van de aandoening",
    text: "De medische voorgeschiedenis en de stabiliteit of achteruitgang van de nierfunctie kunnen van belang zijn.",
  },
  {
    title: "Klachten en complicaties",
    text: "Bijvoorbeeld vermoeidheid, duizeligheid, concentratieproblemen, bloedarmoede of andere relevante complicaties.",
  },
  {
    title: "Behandeling",
    text: "De huidige behandeling, eventuele dialyse, niertransplantatie en het resultaat van de behandeling.",
  },
  {
    title: "Medicijngebruik",
    text: "De gebruikte geneesmiddelen, doseringen en eventuele bijwerkingen die invloed kunnen hebben op veilig autorijden.",
  },
  {
    title: "Andere aandoeningen",
    text: "Bijkomende aandoeningen zoals diabetes, hoge bloeddruk en hart- en vaatziekten kunnen eveneens relevant zijn.",
  },
];

const preparationItems = [
  {
    title: "Geldig identiteitsbewijs",
    text: "Houd een geldig identiteitsbewijs gereed voor de identiteitscontrole.",
  },
  {
    title: "CBR-verwijzing",
    text: "Uw verwijzingsbrief, gevraagde artsenformulieren en bijbehorende ZorgDomein-codes.",
  },
  {
    title: "Actueel medicatieoverzicht",
    text: "Een overzicht van uw huidige geneesmiddelen, inclusief doseringen.",
  },
  {
    title: "Recente nierfunctiewaarden",
    text: "Beschikbare laboratoriumuitslagen, zoals creatinine en eGFR, voor zover relevant voor het gevraagde artsenformulier.",
  },
  {
    title: "Specialistische correspondentie",
    text: "Indien nodig, recente medische informatie van uw behandelend internist of nefroloog.",
  },
  {
    title: "Informatie over uw behandeling",
    text: "Relevante informatie over dialyse, een niertransplantatie of andere behandelingen.",
  },
];

const steps = [
  {
    title: "Ontvang uw CBR-verwijzing",
    text: "Na beoordeling van uw Gezondheidsverklaring ontvangt u indien nodig een verwijzing voor aanvullende medische informatie.",
  },
  {
    title: "Controleer het gevraagde type arts",
    text: "Controleer of uw verwijzing een algemeen keurend arts of een medisch specialist voorschrijft.",
  },
  {
    title: "Dien uw aanvraag in",
    text: "Vul het intakeformulier van KeurFit in met de gevraagde informatie over uw verwijzing.",
  },
  {
    title: "Gratis voorafgaande beoordeling",
    text: "De arts controleert of de gevraagde beoordeling door KeurFit mag worden uitgevoerd en of een videoconsult verantwoord en toegestaan is.",
  },
  {
    title: "Betaal na goedkeuring",
    text: "Wanneer uw aanvraag geschikt is, ontvangt u een betaalverzoek voor het consult van €49 inclusief btw.",
  },
  {
    title: "Videoconsult en rapportage",
    text: "De arts voert de gevraagde medische beoordeling uit. Wanneer deze volledig kan worden afgerond, wordt het artsenverslag via de beschikbare route aan het CBR verstrekt.",
  },
];

const questions = [
  {
    question: "Mag ik autorijden met chronische nierschade?",
    answer: "Dat hangt af van uw medische situatie, de ernst van de nierschade, eventuele complicaties, behandeling en de toepasselijke rijgeschiktheidseisen. Chronische nierschade betekent niet automatisch dat u ongeschikt bent om te rijden.",
  },
  {
    question: "Heb ik bij een verminderde nierfunctie altijd een CBR-keuring nodig?",
    answer: "Niet iedereen met een verminderde nierfunctie heeft automatisch een medische rijbewijskeuring nodig. Uw medische situatie en de instructies van het CBR zijn bepalend.",
  },
  {
    question: "Kan een CBR-keuring bij nierschade online?",
    answer: "Een algemeen medisch videoconsult is uitsluitend mogelijk wanneer uw CBR-verwijzing, de toepasselijke eisen en uw medische situatie dit toelaten. Verplicht lichamelijk of specialistisch onderzoek kan niet worden vervangen door een videoconsult.",
  },
  {
    question: "Kan KeurFit een specialistische nierkeuring uitvoeren?",
    answer: "Nee. KeurFit biedt algemene medische beoordelingen door een BIG-geregistreerd arts. Wanneer het CBR een beoordeling door een internist, nefroloog of andere specialist verlangt, moet deze door een daarvoor bevoegde specialist worden uitgevoerd.",
  },
  {
    question: "Mag ik autorijden als ik dialyse krijg?",
    answer: "De rijgeschiktheid bij dialyse hangt af van uw medische situatie, eventuele klachten en de toepasselijke medische eisen. Bespreek met uw behandelend arts of en onder welke voorwaarden u veilig mag rijden.",
  },
  {
    question: "Mag ik direct na een dialysebehandeling autorijden?",
    answer: "Na dialyse kunnen vermoeidheid, duizeligheid en bloeddrukschommelingen optreden. Bestuur geen voertuig wanneer u klachten heeft die veilig rijden verhinderen. Volg de persoonlijke instructies van uw dialysecentrum en behandelend arts.",
  },
  {
    question: "Heb ik na een niertransplantatie een nieuwe CBR-keuring nodig?",
    answer: "Het CBR kan afhankelijk van uw medische situatie aanvullende informatie verlangen. De stabiliteit van uw nierfunctie, het herstel en eventuele complicaties kunnen relevant zijn.",
  },
  {
    question: "Moet ik mijn eGFR-waarde weten voor de keuring?",
    answer: "Dat hangt af van het gevraagde artsenformulier. Recente nierfunctiewaarden kunnen relevant zijn. De arts beoordeelt vooraf welke informatie noodzakelijk is.",
  },
  {
    question: "Wordt tijdens een online keuring bloedonderzoek uitgevoerd?",
    answer: "Nee. Tijdens een videoconsult wordt geen bloed afgenomen. Wanneer nieuw laboratoriumonderzoek noodzakelijk is, moet dit afzonderlijk worden uitgevoerd.",
  },
  {
    question: "Gelden dezelfde regels voor een vrachtwagenrijbewijs?",
    answer: "Voor rijbewijzen van groep 2, waaronder vrachtwagens en bussen, kunnen andere en strengere medische eisen gelden dan voor rijbewijzen van groep 1.",
  },
  {
    question: "Wat kost een geschikt online CBR-consult?",
    answer: "Een geschikt algemeen medisch online CBR-consult bij KeurFit kost €49 inclusief 21% btw. De voorafgaande beoordeling is gratis. Specialistisch onderzoek en aanvullend laboratoriumonderzoek zijn niet inbegrepen.",
  },
  {
    question: "Wat als mijn verwijzing niet geschikt is?",
    answer: "Wanneer uw aanvraag vooraf niet geschikt wordt bevonden voor een online consult bij KeurFit, ontvangt u geen betaalverzoek.",
  },
  {
    question: "Wie beslist uiteindelijk over mijn rijgeschiktheid?",
    answer: "De keurend arts rapporteert de relevante medische bevindingen. Het CBR neemt uiteindelijk de beslissing over uw rijgeschiktheid en eventuele voorwaarden of beperkingen.",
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
        name: "Chronische nierschade",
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
          name: "CBR-keuring nierschade",
          item: pageUrl,
        },
      ],
    },
  ],
};

const priceBenefits = [
  "Gratis beoordeling van uw aanvraag",
  "Persoonlijk videoconsult",
  "BIG-geregistreerd arts",
  "Pas betalen na goedkeuring",
  "Digitale afspraakbevestiging",
  "Beschikbaar in heel Nederland",
];

const relatedPages = [
  {
    title: "CBR-keuring bij diabetes",
    href: "/cbr-keuring-diabetes",
    text: "Meer informatie over diabetes en medische rijgeschiktheid.",
  },
  {
    title: "CBR-keuring bij hart- en vaatziekten",
    href: "/cbr-keuring-hart-en-vaatziekten",
    text: "Informatie over hart- en vaatziekten en CBR-beoordelingen.",
  },
  {
    title: "CBR-keuring bij medicijngebruik",
    href: "/cbr-keuring-medicijngebruik",
    text: "Lees meer over geneesmiddelen en veilig autorijden.",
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

export default function CbrKeuringNierschadePage() {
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
              CBR-keuring nierschade
            </p>

            <p className="eyebrow">
              KEURFIT / NIERZIEKTEN EN RIJGESCHIKTHEID
            </p>

            <h1>
              CBR-keuring bij nierschade.
              <span>
                Duidelijkheid over uw verwijzing.
              </span>
            </h1>

            <p className="lead">
              Heeft u chronische nierschade,
              een verminderde nierfunctie
              of een andere nierziekte en
              vraagt het CBR om aanvullende
              medische informatie?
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
              controleert of uw verwijzing
              geschikt is voor een algemeen
              medisch videoconsult.
              Een verplichte specialistische
              beoordeling kan niet door
              KeurFit worden vervangen.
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
                href="#geschiktheid"
                className="button secondary"
              >
                Wanneer is dit mogelijk?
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
              {priceBenefits.map((item) => (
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
              Alleen voor geschikte algemene
              medische CBR-verwijzingen.
              Geen specialistische nierkeuring.
            </p>
          </aside>
        </div>
      </section>

      {/* NIERSCHADE EN RIJGESCHIKTHEID */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            NIERFUNCTIE EN UW RIJBEWIJS
          </p>

          <h2 className="sectionTitle">
            Waarom kan nierschade relevant
            zijn voor een CBR-keuring?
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
              De nieren spelen een belangrijke
              rol bij het verwijderen van
              afvalstoffen, het reguleren
              van de vochtbalans en het
              handhaven van verschillende
              lichaamsfuncties.
            </p>

            <p>
              Bij chronische nierschade kan
              de nierfunctie langdurig
              verminderd zijn. Afhankelijk
              van de ernst van de aandoening
              kunnen klachten zoals
              vermoeidheid, duizeligheid
              en concentratieproblemen
              optreden.
            </p>

            <p>
              Deze klachten en eventuele
              complicaties kunnen invloed
              hebben op het vermogen om
              veilig een voertuig te besturen.
              Ook de behandeling en
              bijkomende aandoeningen
              kunnen relevant zijn.
            </p>

            <p>
              Het hebben van een nierziekte
              betekent niet automatisch
              dat iemand medisch ongeschikt
              is om te rijden. De individuele
              medische situatie en de
              toepasselijke rijgeschiktheidseisen
              zijn bepalend.
            </p>

            <p>
              Wanneer het CBR aanvullende
              medische informatie nodig
              heeft, ontvangt u een verwijzing
              waarin staat welke beoordeling
              noodzakelijk is.
            </p>
          </div>

          <div className="notice">
            <strong>Belangrijk:</strong>{" "}
            Bestuur geen voertuig wanneer
            u door duizeligheid, ernstige
            vermoeidheid, concentratieproblemen
            of andere klachten niet veilig
            kunt rijden.
          </div>
        </div>
      </section>

      {/* NIERAANDOENINGEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            NIERZIEKTEN EN MEDISCHE BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Welke nierziekten kunnen
            relevant zijn?
          </h2>

          <p className="intro">
            Verschillende nieraandoeningen
            en behandelingen kunnen
            aanleiding geven tot aanvullende
            medische informatie over
            uw rijgeschiktheid.
          </p>

          <InformationCards
            items={conditions}
            numbered
          />

          <div className="notice">
            Dit overzicht betekent niet
            dat KeurFit voor alle genoemde
            aandoeningen een online
            medische keuring kan uitvoeren.
            Uw CBR-verwijzing en de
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
            Welke medische informatie
            noodzakelijk is, hangt af
            van uw aandoening en het
            gevraagde CBR-artsenformulier.
          </p>

          <InformationCards
            items={assessmentPoints}
            numbered
          />
        </div>
      </section>

      {/* NIERFUNCTIEWAARDEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            LABORATORIUMONDERZOEK
          </p>

          <h2 className="sectionTitle">
            Creatinine, eGFR en uw
            CBR-beoordeling
          </h2>

          <p className="intro">
            Bij nierziekten kunnen
            bestaande laboratoriumuitslagen
            belangrijke informatie geven
            over de nierfunctie en het
            verloop van de aandoening.
          </p>

          <InformationCards
            numbered
            items={[
              {
                title: "Creatinine",
                text: "Creatinine is een afvalstof waarvan de concentratie in het bloed wordt gebruikt bij de beoordeling van de nierfunctie.",
              },
              {
                title: "eGFR",
                text: "De geschatte glomerulaire filtratiesnelheid geeft een schatting van het vermogen van de nieren om het bloed te filteren.",
              },
              {
                title: "Albuminurie",
                text: "Albumine in de urine kan een aanwijzing zijn voor nierschade. De betekenis hangt af van de overige medische bevindingen.",
              },
              {
                title: "Elektrolyten",
                text: "Afwijkingen in bijvoorbeeld kalium en natrium kunnen bij nierziekten voorkomen en zijn afhankelijk van de situatie medisch relevant.",
              },
              {
                title: "Hemoglobine",
                text: "Bij chronische nierziekten kan bloedarmoede optreden. Dit kan onder andere bijdragen aan vermoeidheid.",
              },
              {
                title: "Verloop van de waarden",
                text: "Niet alleen een afzonderlijke laboratoriumwaarde, maar ook het verloop en de klinische toestand kunnen relevant zijn.",
              },
            ]}
          />

          <div className="notice">
            Een afzonderlijke eGFR-waarde
            bepaalt niet zelfstandig
            uw rijgeschiktheid.
            De volledige medische situatie
            en toepasselijke eisen moeten
            worden meegenomen.
            Tijdens een videoconsult
            wordt geen bloedonderzoek uitgevoerd.
          </div>
        </div>
      </section>

      {/* DIALYSE */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            DIALYSE EN VERKEERSVEILIGHEID
          </p>

          <h2 className="sectionTitle">
            Autorijden wanneer u dialyse krijgt
          </h2>

          <p className="intro">
            Bij dialyse kunnen zowel
            de onderliggende nierziekte
            als de gevolgen van de
            behandeling van belang
            zijn voor veilig autorijden.
          </p>

          <InformationCards
            items={[
              {
                title: "Vermoeidheid",
                text: "Sommige patiënten ervaren na dialyse aanzienlijke vermoeidheid. Dit kan invloed hebben op alertheid en concentratie.",
              },
              {
                title: "Bloeddrukschommelingen",
                text: "Tijdens of na hemodialyse kunnen bloeddrukschommelingen optreden, soms in combinatie met duizeligheid of een gevoel van zwakte.",
              },
              {
                title: "Algemene gezondheid",
                text: "Bijkomende aandoeningen, medicatie en de algemene lichamelijke conditie kunnen eveneens van belang zijn.",
              },
            ]}
          />

          <div className="notice">
            Bespreek met uw behandelend
            nefroloog en dialysecentrum
            of autorijden in uw situatie
            verantwoord is. Volg hun
            persoonlijke instructies
            en de toepasselijke
            rijgeschiktheidseisen.
          </div>
        </div>
      </section>

      {/* NIERTRANSPLANTATIE */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            RIJGESCHIKTHEID NA TRANSPLANTATIE
          </p>

          <h2 className="sectionTitle">
            CBR-keuring na een niertransplantatie
          </h2>

          <p className="intro">
            Na een niertransplantatie
            kunnen het herstel,
            de functie van de
            getransplanteerde nier
            en de behandeling relevant
            zijn voor de medische
            beoordeling.
          </p>

          <InformationCards
            numbered
            items={[
              {
                title: "Herstel na de operatie",
                text: "Het lichamelijke herstel en eventuele postoperatieve beperkingen zijn relevant voor het hervatten van dagelijkse activiteiten.",
              },
              {
                title: "Stabiliteit van de nierfunctie",
                text: "Het verloop van de nierfunctie en eventuele complicaties kunnen onderdeel zijn van de gevraagde medische informatie.",
              },
              {
                title: "Immunosuppressieve medicatie",
                text: "Na een niertransplantatie worden doorgaans geneesmiddelen gebruikt om afstoting te voorkomen. Eventuele bijwerkingen kunnen relevant zijn.",
              },
            ]}
          />

          <div className="notice">
            Volg na een niertransplantatie
            altijd de instructies van
            uw behandelend transplantatieteam
            over het hervatten van autorijden.
          </div>
        </div>
      </section>

      {/* TYPE KEURINGSARTS */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            HET JUISTE TYPE KEURINGSARTS
          </p>

          <h2 className="sectionTitle">
            Heb ik een keurend arts
            of nefroloog nodig?
          </h2>

          <p className="intro">
            Controleer altijd welk
            type arts in uw CBR-verwijzing
            wordt voorgeschreven.
          </p>

          <InformationCards
            numbered
            items={[
              {
                title: "Algemeen keurend arts",
                text: "Wanneer uw CBR-verwijzing een beoordeling door een algemeen arts toestaat, kan KeurFit controleren of een videoconsult mogelijk is.",
              },
              {
                title: "Internist of nefroloog",
                text: "Wanneer het CBR een specialistische beoordeling voorschrijft, moet deze door een daarvoor bevoegde specialist worden uitgevoerd. KeurFit biedt deze specialistische keuring niet aan.",
              },
              {
                title: "Aanvullend onderzoek",
                text: "Wanneer lichamelijk onderzoek, nieuw laboratoriumonderzoek of andere aanvullende onderzoeken vereist zijn, kunnen deze niet door een videoconsult worden vervangen.",
              },
            ]}
          />

          <div className="notice">
            Een ZorgDomein-code betekent
            niet automatisch dat iedere
            arts uw keuring mag uitvoeren.
            Het gevraagde type arts en
            de toepasselijke onderzoekseisen
            blijven bepalend.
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
            Kan mijn CBR-keuring bij
            nierschade online?
          </h2>

          <p className="intro">
            KeurFit beoordeelt iedere
            aanvraag afzonderlijk voordat
            u een betaalverzoek ontvangt.
          </p>

          <InformationCards
            numbered
            items={[
              {
                title: "Geschikte CBR-verwijzing",
                text: "Uw verwijzing moet een beoordeling door een algemeen keurend arts toestaan.",
              },
              {
                title: "Voldoende medische informatie",
                text: "De arts moet beschikken over voldoende betrouwbare medische informatie, waaronder relevante bestaande onderzoeksuitslagen indien noodzakelijk.",
              },
              {
                title: "Beoordeling op afstand toegestaan",
                text: "Een videoconsult moet volgens de toepasselijke eisen toegestaan en medisch verantwoord zijn. Verplicht lichamelijk of specialistisch onderzoek kan niet worden vervangen.",
              },
            ]}
          />

          <div className="notice">
            <strong>
              Gratis voorafgaande beoordeling:
            </strong>{" "}
            Twijfelt u of uw verwijzing
            geschikt is voor een online
            consult? Dien vrijblijvend
            uw aanvraag in.
            U betaalt pas na goedkeuring.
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

      {/* BIJKOMENDE AANDOENINGEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            NIERZIEKTEN EN ALGEMENE GEZONDHEID
          </p>

          <h2 className="sectionTitle">
            Nierschade in combinatie
            met andere aandoeningen
          </h2>

          <p className="intro">
            Chronische nierschade komt
            regelmatig voor in combinatie
            met andere aandoeningen.
            Deze kunnen eveneens relevant
            zijn voor de beoordeling
            van uw rijgeschiktheid.
          </p>

          <InformationCards
            items={[
              {
                title: "Diabetes mellitus",
                text: "Diabetes kan een oorzaak zijn van chronische nierschade. Ook de behandeling van diabetes en het risico op hypoglykemieën kunnen relevant zijn.",
                href: "/cbr-keuring-diabetes",
              },
              {
                title: "Hoge bloeddruk",
                text: "Hoge bloeddruk kan zowel een oorzaak als een gevolg zijn van nierschade. De behandeling en eventuele complicaties kunnen relevant zijn.",
                href: "/cbr-keuring-hart-en-vaatziekten",
              },
              {
                title: "Hart- en vaatziekten",
                text: "Bij bijkomende hart- en vaatziekten kunnen aanvullende medische eisen en beoordelingen van toepassing zijn.",
                href: "/cbr-keuring-hart-en-vaatziekten",
              },
            ]}
          />
        </div>
      </section>

      {/* MEDICATIE */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            MEDICATIE EN VERKEERSVEILIGHEID
          </p>

          <h2 className="sectionTitle">
            Medicijngebruik bij nierziekten
          </h2>

          <p className="intro">
            Bij nierziekten worden
            verschillende geneesmiddelen
            gebruikt. De nierfunctie kan
            bij bepaalde geneesmiddelen
            invloed hebben op de verwerking
            ervan door het lichaam.
          </p>

          <InformationCards
            items={[
              {
                title: "Bloeddrukverlagende medicatie",
                text: "Sommige bloeddrukverlagende geneesmiddelen kunnen duizeligheid veroorzaken, bijvoorbeeld bij het opstaan of na een dosiswijziging.",
              },
              {
                title: "Diuretica",
                text: "Plasmiddelen kunnen invloed hebben op de vochtbalans en bloeddruk. Eventuele klachten kunnen relevant zijn voor veilig autorijden.",
              },
              {
                title: "Diabetesmedicatie",
                text: "Bij bepaalde diabetesmedicatie kan een verminderde nierfunctie invloed hebben op het risico op hypoglykemieën.",
              },
              {
                title: "Immunosuppressiva",
                text: "Na een niertransplantatie kunnen geneesmiddelen tegen afstoting verschillende bijwerkingen veroorzaken.",
              },
              {
                title: "Pijnstillers",
                text: "Bepaalde pijnstillers kunnen de alertheid verminderen. Daarnaast kunnen bij nierziekten specifieke aandachtspunten voor medicijngebruik gelden.",
              },
              {
                title: "Combinatie van geneesmiddelen",
                text: "Bij gebruik van meerdere geneesmiddelen kunnen gecombineerde bijwerkingen en wisselwerkingen relevant zijn.",
              },
            ]}
          />

          <div className="notice">
            <strong>
              Wijzig uw medicatie niet zelfstandig.
            </strong>{" "}
            Bespreek vragen over doseringen,
            nierfunctie, bijwerkingen en
            veilig autorijden met uw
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

      {/* RIJBEWIJSCATEGORIEEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            MEDISCHE RIJGESCHIKTHEIDSEISEN
          </p>

          <h2 className="sectionTitle">
            Nierschade en verschillende
            rijbewijscategorieën
          </h2>

          <InformationCards
            numbered
            items={[
              {
                title: "Personenauto en motor",
                text: "Voor rijbewijzen van groep 1 kunnen medische voorwaarden gelden afhankelijk van de nierziekte, behandeling en eventuele complicaties.",
              },
              {
                title: "Vrachtwagen en bus",
                text: "Voor rijbewijzen van groep 2 kunnen strengere medische rijgeschiktheidseisen gelden. Aanvullende medische informatie of specialistisch onderzoek kan noodzakelijk zijn.",
              },
              {
                title: "Verlenging van uw rijbewijs",
                text: "Bij verlenging van een rijbewijs met een beperkte medische geldigheidsduur kan het CBR opnieuw medische informatie verlangen.",
              },
            ]}
          />

          <div className="notice">
            Raadpleeg de actuele
            Regeling eisen geschiktheid
            2000 en de informatie van
            het CBR voor de voorwaarden
            die op uw situatie van
            toepassing zijn.
          </div>
        </div>
      </section>

      {/* VOORBEREIDING */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            VOORBEREIDING OP UW BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Welke informatie heeft u nodig?
          </h2>

          <p className="intro">
            Houd de onderstaande
            informatie beschikbaar
            voor zover deze relevant
            is voor uw CBR-verwijzing.
          </p>

          <InformationCards
            items={preparationItems}
          />

          <div className="notice">
            Verstuur geen medische
            documenten of gevoelige
            persoonsgegevens via
            onbeveiligde e-mail.
            Volg de instructies die
            u bij uw aanvraag ontvangt.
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
            Hoe werkt een geschikte
            online CBR-beoordeling?
          </h2>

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

      {/* TARIEVEN */}

      <section className="section soft">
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
            Het tarief van €49 geldt
            niet voor specialistische
            nierkeuringen.
            Kosten van de Gezondheidsverklaring,
            laboratoriumonderzoek en andere
            aanvullende onderzoeken zijn
            niet inbegrepen.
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
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            VEELGESTELDE VRAGEN
          </p>

          <h2 className="sectionTitle">
            Veelgestelde vragen over
            nierschade en CBR-keuringen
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

      {/* GERELATEERDE PAGINA'S */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            GERELATEERDE MEDISCHE INFORMATIE
          </p>

          <h2 className="sectionTitle">
            Lees ook over andere
            CBR-beoordelingen
          </h2>

          <InformationCards
            items={relatedPages}
          />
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
            nierziekten en rijgeschiktheid
          </h2>

          <p className="intro">
            Raadpleeg onderstaande bronnen
            voor actuele medische informatie
            en de toepasselijke eisen
            voor rijgeschiktheid.
          </p>

          <div className="cards">
            <article className="card">
              <h3>CBR</h3>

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
                Nederlandse regelgeving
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
              <h3>Nierstichting</h3>

              <p>
                Informatie over nierziekten,
                chronische nierschade,
                dialyse en niertransplantatie.
              </p>

              <a
                href="https://nierstichting.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Naar de Nierstichting ↗
              </a>
            </article>

            <article className="card">
              <h3>Nieren.nl</h3>

              <p>
                Informatie over nierziekten,
                behandelingen en het
                dagelijks leven met
                een nierziekte.
              </p>

              <a
                href="https://www.nieren.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Naar Nieren.nl ↗
              </a>
            </article>

            <article className="card">
              <h3>Thuisarts.nl</h3>

              <p>
                Algemene medische informatie
                over chronische nierschade
                en andere gezondheidsproblemen.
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
                Online CBR-rijbewijskeuring
              </h3>

              <p>
                Informatie over de werkwijze
                en voorwaarden van geschikte
                algemene medische videoconsulten.
              </p>

              <Link href="/online-cbr-keuring">
                Bekijk onze werkwijze ↗
              </Link>
            </article>
          </div>

          <div className="notice">
            De informatie op deze pagina
            is algemeen van aard en vormt
            geen medische diagnose,
            behandeladvies of individuele
            beoordeling van uw rijgeschiktheid.
            Een CBR-keuring is geen
            behandelconsult of spoedzorg.
            Bespreek uw persoonlijke
            medische situatie met uw
            behandelend arts.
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

            <Link href="/#afspraak">
              Keuring aanvragen
            </Link>
          </div>

          <div>
            <strong>Medische informatie</strong>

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

            <Link href="/cbr-keuring-meniere">
              CBR-keuring Ménière
            </Link>

            <Link href="/cbr-keuring-nierschade">
              CBR-keuring nierschade
            </Link>

            <a href="#veelgestelde-vragen">
              Veelgestelde vragen
            </a>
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
