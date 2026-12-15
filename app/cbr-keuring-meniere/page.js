import Image from "next/image";
import Link from "next/link";

const pageUrl =
  "https://keurfit.nl/cbr-keuring-meniere";

const title =
  "CBR-keuring bij Ménière en duizeligheid";

const description =
  "Een CBR-keuring nodig vanwege de ziekte van Ménière, duizeligheid of evenwichtsproblemen? Laat uw verwijzing vooraf gratis beoordelen. Geschikt online CBR-consult bij KeurFit voor €49.";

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
        alt: "CBR-keuring Ménière bij KeurFit",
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
    title: "Ziekte van Ménière",
    text:
      "De ziekte van Ménière kan gepaard gaan met aanvallen van draaiduizeligheid, gehoorverlies, oorsuizen en een drukkend gevoel in het oor.",
  },
  {
    number: "02",
    title: "Draaiduizeligheid",
    text:
      "Bij draaiduizeligheid kan het gevoel ontstaan dat de omgeving draait. De oorzaak, ernst en voorspelbaarheid van de klachten zijn relevant voor veilig autorijden.",
  },
  {
    number: "03",
    title: "Evenwichtsstoornissen",
    text:
      "Problemen met het evenwicht kunnen verschillende oorzaken hebben. De invloed op het dagelijks functioneren en de rijvaardigheid kan relevant zijn.",
  },
  {
    number: "04",
    title: "BPPD",
    text:
      "Benigne paroxismale positieduizeligheid veroorzaakt doorgaans kortdurende draaiduizeligheid bij bepaalde hoofdbewegingen.",
  },
  {
    number: "05",
    title: "Vestibulaire migraine",
    text:
      "Bij vestibulaire migraine kunnen aanvallen van duizeligheid optreden, soms in combinatie met hoofdpijn of andere migraineverschijnselen.",
  },
  {
    number: "06",
    title: "Neuritis vestibularis",
    text:
      "Een aandoening van de evenwichtszenuw kan leiden tot langdurige draaiduizeligheid en problemen met het evenwicht.",
  },
  {
    number: "07",
    title: "Terugkerende duizeligheid",
    text:
      "Bij terugkerende duizeligheidsklachten zijn de onderliggende oorzaak, frequentie en omstandigheden van de klachten belangrijke aandachtspunten.",
  },
  {
    number: "08",
    title: "Gehoorproblemen",
    text:
      "Bij gehoorproblemen in combinatie met evenwichtsklachten kan aanvullende medische informatie relevant zijn.",
  },
  {
    number: "09",
    title: "Overige evenwichtsaandoeningen",
    text:
      "Ook andere aandoeningen van het evenwichtsorgaan kunnen aanleiding geven tot aanvullende medische informatie of specialistisch onderzoek.",
  },
];

const assessmentPoints = [
  {
    number: "01",
    title: "Aard van de klachten",
    text:
      "De aard, ernst en vermoedelijke of vastgestelde oorzaak van uw duizeligheidsklachten.",
  },
  {
    number: "02",
    title: "Frequentie van aanvallen",
    text:
      "Hoe vaak aanvallen optreden, hoe lang deze duren en wanneer de laatste aanval heeft plaatsgevonden.",
  },
  {
    number: "03",
    title: "Voorspelbaarheid",
    text:
      "Of klachten plotseling optreden en of er vooraf herkenbare waarschuwingsverschijnselen aanwezig zijn.",
  },
  {
    number: "04",
    title: "Behandeling en medicatie",
    text:
      "De huidige behandeling, het effect daarvan en eventuele bijwerkingen van geneesmiddelen.",
  },
  {
    number: "05",
    title: "Dagelijks functioneren",
    text:
      "De invloed van de klachten op bewegen, concentratie, evenwicht en andere dagelijkse activiteiten.",
  },
  {
    number: "06",
    title: "Specialistische informatie",
    text:
      "Indien noodzakelijk, medische informatie van uw KNO-arts, neuroloog of andere behandelend arts.",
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
      "Uw verwijzingsbrief, gevraagde artsenformulieren en de bijbehorende ZorgDomein-codes.",
  },
  {
    title: "Actueel medicatieoverzicht",
    text:
      "Een overzicht van uw huidige geneesmiddelen, doseringen en eventuele bijwerkingen.",
  },
  {
    title: "Overzicht van uw klachten",
    text:
      "Informatie over de frequentie, duur en ernst van uw duizeligheidsaanvallen.",
  },
  {
    title: "Specialistische correspondentie",
    text:
      "Indien relevant, recente medische brieven van uw KNO-arts of neuroloog.",
  },
  {
    title: "Beschikbare onderzoeksuitslagen",
    text:
      "Relevante bestaande uitslagen van gehooronderzoek, evenwichtsonderzoek of andere medische onderzoeken.",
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
      "Controleer of uw verwijzing een algemeen keurend arts of een medisch specialist voorschrijft.",
  },
  {
    title: "Dien uw aanvraag in",
    text:
      "Vul het intakeformulier van KeurFit in met de gevraagde gegevens over uw CBR-verwijzing.",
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
      "De arts voert de gevraagde medische beoordeling uit. Wanneer deze volledig kan worden afgerond, wordt het artsenverslag via de beschikbare route aan het CBR verstrekt.",
  },
];

const questions = [
  {
    question:
      "Mag ik autorijden met de ziekte van Ménière?",
    answer:
      "Dat hangt af van uw klachten, de frequentie en voorspelbaarheid van aanvallen, de behandeling en de toepasselijke medische rijgeschiktheidseisen. Bestuur geen voertuig wanneer u duizelig bent of niet veilig kunt rijden.",
  },
  {
    question:
      "Kan ik een CBR-keuring bij Ménière online doen?",
    answer:
      "Een algemeen medisch videoconsult is uitsluitend mogelijk wanneer uw CBR-verwijzing, de toepasselijke eisen en uw medische situatie dit toelaten. Een verplichte specialistische keuring kan niet door KeurFit worden vervangen.",
  },
  {
    question:
      "Kan KeurFit een KNO-keuring uitvoeren?",
    answer:
      "Nee. KeurFit biedt algemene medische beoordelingen door een BIG-geregistreerd arts. Wanneer het CBR een beoordeling door een KNO-arts verlangt, moet deze door een daarvoor bevoegde specialist worden uitgevoerd.",
  },
  {
    question:
      "Heeft draaiduizeligheid gevolgen voor mijn rijbewijs?",
    answer:
      "Draaiduizeligheid kan gevolgen hebben voor veilig autorijden. De onderliggende oorzaak, ernst, frequentie en voorspelbaarheid van de klachten zijn belangrijk voor de medische beoordeling.",
  },
  {
    question:
      "Mag ik rijden tussen twee Ménière-aanvallen?",
    answer:
      "Het ontbreken van klachten tussen aanvallen betekent niet automatisch dat u voldoet aan de medische rijgeschiktheidseisen. Bespreek het risico op nieuwe aanvallen en eventuele rijbeperkingen met uw behandelend arts.",
  },
  {
    question:
      "Heb ik bij BPPD altijd een CBR-keuring nodig?",
    answer:
      "Niet iedere persoon met BPPD heeft automatisch een CBR-keuring nodig. De medische situatie en de instructies die u van het CBR ontvangt, zijn bepalend.",
  },
  {
    question:
      "Wordt tijdens een online keuring mijn evenwicht onderzocht?",
    answer:
      "Een videoconsult vervangt geen noodzakelijk lichamelijk onderzoek of specialistisch evenwichtsonderzoek. Wanneer dergelijk onderzoek vereist is, moet dit afzonderlijk worden uitgevoerd.",
  },
  {
    question:
      "Wordt tijdens het videoconsult een gehoortest uitgevoerd?",
    answer:
      "Nee. KeurFit voert tijdens een videoconsult geen formeel audiometrisch onderzoek uit. Wanneer een gehoortest vereist is, moet deze afzonderlijk plaatsvinden.",
  },
  {
    question:
      "Heeft medicatie tegen duizeligheid invloed op autorijden?",
    answer:
      "Dat verschilt per geneesmiddel. Sommige medicijnen kunnen slaperigheid of verminderde alertheid veroorzaken. Bespreek eventuele rijbeperkingen met uw arts of apotheker.",
  },
  {
    question:
      "Wat kost een geschikt online CBR-consult?",
    answer:
      "Een geschikt algemeen medisch online CBR-consult bij KeurFit kost €49 inclusief 21% btw. De voorafgaande beoordeling is gratis. Specialistische beoordelingen en aanvullende onderzoeken zijn niet inbegrepen.",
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
      "De keurend arts rapporteert de relevante medische bevindingen. Het CBR neemt uiteindelijk de beslissing over uw rijgeschiktheid.",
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
        name: "Ziekte van Ménière",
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
          name: "CBR-keuring Ménière",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function CbrKeuringMenierePage() {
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
              CBR-keuring Ménière
            </p>

            <p className="eyebrow">
              KEURFIT / MÉNIÈRE EN RIJGESCHIKTHEID
            </p>

            <h1>
              CBR-keuring bij Ménière
              en duizeligheid.
              <span>
                Duidelijkheid over uw verwijzing.
              </span>
            </h1>

            <p className="lead">
              Heeft u de ziekte van Ménière,
              last van draaiduizeligheid
              of een evenwichtsstoornis
              en vraagt het CBR om
              aanvullende medische informatie?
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
              Een verplichte beoordeling
              door een KNO-arts of andere
              medisch specialist kan niet
              door KeurFit worden vervangen.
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
              Geen specialistische KNO-keuring.
              Alleen voor geschikte algemene
              medische CBR-verwijzingen.
            </p>
          </aside>
        </div>
      </section>

      {/* MÉNIÈRE EN RIJGESCHIKTHEID */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            EVENWICHT EN UW RIJBEWIJS
          </p>

          <h2 className="sectionTitle">
            Waarom vraagt het CBR een
            medische beoordeling bij Ménière?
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
              De ziekte van Ménière is
              een aandoening van het
              binnenoor waarbij aanvallen
              van draaiduizeligheid,
              gehoorverlies en oorsuizen
              kunnen optreden.
            </p>

            <p>
              Vooral plotselinge aanvallen
              van draaiduizeligheid kunnen
              gevolgen hebben voor de
              veiligheid tijdens het
              besturen van een voertuig.
            </p>

            <p>
              Bij de medische beoordeling
              van rijgeschiktheid kunnen
              de ernst, frequentie,
              voorspelbaarheid en duur
              van aanvallen van belang zijn.
              Ook het verloop van de
              behandeling kan relevant zijn.
            </p>

            <p>
              Het CBR kan aanvullende
              medische informatie of
              specialistisch onderzoek
              verlangen. In uw verwijzing
              staat welke beoordeling
              noodzakelijk is.
            </p>
          </div>

          <div className="notice">
            <strong>Belangrijk:</strong>{" "}
            Bestuur geen voertuig tijdens
            een aanval van draaiduizeligheid
            of wanneer u door uw klachten
            niet veilig kunt rijden.
            Bespreek ook eventuele
            rijbeperkingen tussen aanvallen
            met uw behandelend arts.
          </div>
        </div>
      </section>

      {/* AANDOENINGEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            DUIZELIGHEID EN EVENWICHT
          </p>

          <h2 className="sectionTitle">
            Welke aandoeningen kunnen
            relevant zijn voor een CBR-keuring?
          </h2>

          <p className="intro">
            Verschillende aandoeningen
            kunnen duizeligheid of
            evenwichtsproblemen veroorzaken.
            Hieronder vindt u enkele
            voorbeelden die relevant
            kunnen zijn voor een medische
            beoordeling van rijgeschiktheid.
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
            Dit overzicht betekent niet
            dat KeurFit voor alle genoemde
            aandoeningen een online
            medische keuring kan uitvoeren.
            Uw specifieke CBR-verwijzing
            en medische situatie zijn bepalend.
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

      {/* TYPE KEURINGSARTS */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            HET JUISTE TYPE KEURINGSARTS
          </p>

          <h2 className="sectionTitle">
            Heb ik een keurend arts
            of KNO-arts nodig?
          </h2>

          <p className="intro">
            Controleer altijd welk type
            arts in uw CBR-verwijzing
            wordt voorgeschreven.
            Bij evenwichtsaandoeningen
            kan specialistische beoordeling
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
                KNO-arts
              </h3>

              <p>
                Wanneer het CBR een
                beoordeling door een
                KNO-arts voorschrijft,
                moet deze door een
                daarvoor bevoegde
                specialist worden uitgevoerd.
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
                Neuroloog of aanvullend onderzoek
              </h3>

              <p>
                Afhankelijk van de oorzaak
                van uw klachten kan
                neurologisch onderzoek,
                gehooronderzoek of
                evenwichtsonderzoek
                noodzakelijk zijn.
                Een videoconsult vervangt
                deze onderzoeken niet.
              </p>
            </article>
          </div>

          <div className="notice">
            Een ZorgDomein-code betekent
            niet automatisch dat iedere
            arts uw keuring mag uitvoeren.
            Het gevraagde type arts en
            de medische onderzoekseisen
            blijven bepalend.
          </div>
        </div>
      </section>

      {/* ONLINE GESCHIKTHEID */}

      <section
        id="geschiktheid"
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            ONLINE MEDISCHE BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Kan mijn CBR-keuring bij
            Ménière online?
          </h2>

          <p className="intro">
            KeurFit beoordeelt iedere
            aanvraag afzonderlijk voordat
            u een betaalverzoek ontvangt.
            Een videoconsult is uitsluitend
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
                informatie over uw klachten,
                aandoening en behandeling.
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
                Verplicht lichamelijk
                of specialistisch onderzoek
                kan niet worden vervangen.
              </p>
            </article>
          </div>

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

      {/* MEDICATIE */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            MEDICATIE EN VERKEERSVEILIGHEID
          </p>

          <h2 className="sectionTitle">
            Medicijngebruik bij Ménière
            en duizeligheid
          </h2>

          <p className="intro">
            Zowel de onderliggende
            aandoening als het gebruik
            van geneesmiddelen kan
            relevant zijn voor veilig
            autorijden.
          </p>

          <div className="cards">
            {[
              {
                title: "Betahistine",
                text:
                  "Betahistine wordt onder andere voorgeschreven bij klachten die samenhangen met de ziekte van Ménière. Ook de onderliggende duizeligheidsklachten blijven relevant voor de rijgeschiktheid.",
              },
              {
                title: "Medicatie tegen misselijkheid",
                text:
                  "Sommige geneesmiddelen tegen misselijkheid kunnen slaperigheid of andere bijwerkingen veroorzaken die relevant zijn voor autorijden.",
              },
              {
                title: "Antihistaminica",
                text:
                  "Bepaalde antihistaminica kunnen de alertheid en reactiesnelheid verminderen.",
              },
              {
                title: "Kalmeringsmiddelen",
                text:
                  "Sommige kalmeringsmiddelen kunnen invloed hebben op concentratie, alertheid en rijvaardigheid.",
              },
              {
                title: "Migrainebehandeling",
                text:
                  "Bij vestibulaire migraine kunnen zowel de aandoening als de gebruikte geneesmiddelen relevant zijn voor de medische beoordeling.",
              },
              {
                title: "Combinatie van medicijnen",
                text:
                  "Bij gebruik van meerdere geneesmiddelen kunnen gecombineerde bijwerkingen belangrijk zijn voor veilig autorijden.",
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
            Bespreek vragen over uw
            behandeling, bijwerkingen
            en veilig autorijden met
            uw behandelend arts of apotheker.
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

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            DUIZELIGHEID EN VERKEERSVEILIGHEID
          </p>

          <h2 className="sectionTitle">
            Wanneer is autorijden
            mogelijk niet verantwoord?
          </h2>

          <div className="cards">
            {[
              {
                title: "Plotselinge draaiduizeligheid",
                text:
                  "Bestuur geen voertuig tijdens een aanval van draaiduizeligheid. Onverwachte aanvallen kunnen een risico vormen voor de verkeersveiligheid.",
              },
              {
                title: "Onvoorspelbare aanvallen",
                text:
                  "Wanneer aanvallen zonder waarschuwing optreden, is het belangrijk om eventuele rijbeperkingen met uw behandelend arts te bespreken.",
              },
              {
                title: "Aanhoudende evenwichtsproblemen",
                text:
                  "Aanhoudende problemen met het evenwicht kunnen invloed hebben op het vermogen om veilig een voertuig te besturen.",
              },
              {
                title: "Bijwerkingen van medicatie",
                text:
                  "Bestuur geen voertuig wanneer geneesmiddelen uw alertheid, concentratie of reactiesnelheid zodanig beïnvloeden dat u niet veilig kunt rijden.",
              },
              {
                title: "Nieuwe of veranderende klachten",
                text:
                  "Laat nieuwe of toenemende duizeligheidsklachten medisch beoordelen voordat u weer gaat rijden.",
              },
              {
                title: "Medische rijbeperkingen",
                text:
                  "Volg de toepasselijke medische rijgeschiktheidseisen en de instructies van uw behandelend arts en het CBR.",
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
            Bij plotselinge duizeligheid
            in combinatie met bijvoorbeeld
            een scheve mond, krachtsverlies
            of spraakproblemen kan sprake
            zijn van een beroerte.
            Bel in dat geval direct 112.
          </div>
        </div>
      </section>

      {/* RIJBEWIJSCATEGORIEEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            MEDISCHE RIJGESCHIKTHEIDSEISEN
          </p>

          <h2 className="sectionTitle">
            Ménière en verschillende
            rijbewijscategorieën
          </h2>

          <div className="cards">
            <article className="card">
              <div className="cardIcon">
                01
              </div>

              <h3>
                Personenauto en motor
              </h3>

              <p>
                Voor rijbewijzen van
                groep 1 kunnen specifieke
                medische voorwaarden
                gelden bij duizeligheids-
                en evenwichtsaandoeningen.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                02
              </div>

              <h3>
                Vrachtwagen en bus
              </h3>

              <p>
                Voor rijbewijzen van
                groep 2 gelden doorgaans
                strengere medische
                rijgeschiktheidseisen.
                Specialistisch onderzoek
                kan noodzakelijk zijn.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                03
              </div>

              <h3>
                Verlenging van uw rijbewijs
              </h3>

              <p>
                Bij verlenging van een
                rijbewijs met een beperkte
                medische geldigheidsduur
                kan het CBR opnieuw
                medische informatie
                verlangen.
              </p>
            </article>
          </div>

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
            KNO-keuringen.
            Kosten van de Gezondheidsverklaring,
            gehooronderzoek,
            evenwichtsonderzoek en andere
            aanvullende onderzoeken
            zijn niet inbegrepen.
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
            Ménière, duizeligheid
            en CBR-keuringen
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
            Ménière en autorijden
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
                over de ziekte van Ménière,
                duizeligheid en behandeling.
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
                bijwerkingen en aandachtspunten
                bij autorijden.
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
            geen medische diagnose,
            behandeladvies of individuele
            beoordeling van uw rijgeschiktheid.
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
              beoordeling door een
              algemeen arts toe?
              Dien vrijblijvend uw
              aanvraag in.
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

            <Link href="/cbr-keuring-meniere">
              CBR-keuring Ménière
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
