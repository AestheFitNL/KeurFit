import Image from "next/image";
import Link from "next/link";

const pageUrl =
  "https://keurfit.nl/cbr-keuring-hart-en-vaatziekten";

const title =
  "CBR-keuring bij hart- en vaatziekten";

const description =
  "Een CBR-keuring nodig vanwege een hartaandoening of vaatziekte? Laat uw verwijzing gratis vooraf beoordelen door KeurFit. Geschikt online CBR-consult voor €49 inclusief btw.";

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
        alt: "CBR-keuring hart- en vaatziekten bij KeurFit",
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
    title: "Hoge bloeddruk",
    text:
      "Bij hypertensie kunnen de ernst van de aandoening, behandeling, bloeddrukwaarden en eventuele complicaties relevant zijn voor de medische beoordeling.",
  },
  {
    number: "02",
    title: "Hartritmestoornissen",
    text:
      "Bij hartritmestoornissen wordt onder andere gekeken naar klachten, behandeling en het risico op plotseling bewustzijnsverlies.",
  },
  {
    number: "03",
    title: "Doorgemaakt hartinfarct",
    text:
      "Na een hartinfarct kunnen het herstel, de hartfunctie, resterende klachten en de toepasselijke rijgeschiktheidseisen van belang zijn.",
  },
  {
    number: "04",
    title: "Angina pectoris",
    text:
      "Bij pijn op de borst door een verminderde doorbloeding van het hart zijn onder andere de ernst, stabiliteit en behandeling van de klachten relevant.",
  },
  {
    number: "05",
    title: "Hartfalen",
    text:
      "Bij hartfalen kunnen de inspanningstolerantie, ernst van de klachten, hartfunctie en behandeling relevant zijn voor de rijgeschiktheid.",
  },
  {
    number: "06",
    title: "Pacemaker",
    text:
      "Bij een pacemaker kunnen de reden van implantatie, het functioneren van het apparaat en eventuele resterende klachten van belang zijn.",
  },
  {
    number: "07",
    title: "ICD",
    text:
      "Voor personen met een implanteerbare cardioverter-defibrillator gelden specifieke rijgeschiktheidseisen. Specialistische informatie kan noodzakelijk zijn.",
  },
  {
    number: "08",
    title: "Hartklepaandoeningen",
    text:
      "De ernst van de hartklepafwijking, eventuele klachten, behandeling en beschikbare cardiologische informatie kunnen relevant zijn.",
  },
  {
    number: "09",
    title: "Overige vaatziekten",
    text:
      "Ook andere aandoeningen van hart en bloedvaten kunnen aanleiding geven tot aanvullende medische informatie of specialistisch onderzoek.",
  },
];

const assessmentPoints = [
  {
    number: "01",
    title: "Medische voorgeschiedenis",
    text:
      "De aard van uw hart- of vaatziekte, eerdere medische gebeurtenissen, ziekenhuisopnames en uitgevoerde behandelingen.",
  },
  {
    number: "02",
    title: "Actuele klachten",
    text:
      "Bijvoorbeeld pijn op de borst, kortademigheid, hartkloppingen, duizeligheid of andere klachten die relevant zijn voor veilig autorijden.",
  },
  {
    number: "03",
    title: "Bewustzijnsverlies",
    text:
      "Eventuele episodes van flauwvallen of bewustzijnsverlies en de medische beoordeling van de onderliggende oorzaak.",
  },
  {
    number: "04",
    title: "Medicatie en behandeling",
    text:
      "Uw huidige medicatie, eerdere ingrepen, eventuele bijwerkingen en het verloop van uw behandeling.",
  },
  {
    number: "05",
    title: "Beschikbare onderzoeksresultaten",
    text:
      "Indien relevant, bestaande informatie over bloeddrukmetingen, ECG, echocardiografie of andere cardiologische onderzoeken.",
  },
  {
    number: "06",
    title: "Specialistische informatie",
    text:
      "Wanneer noodzakelijk, informatie van uw behandelend cardioloog of een afzonderlijke beoordeling door een medisch specialist.",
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
      "Een overzicht van uw huidige medicatie, inclusief de doseringen en eventuele bijwerkingen.",
  },
  {
    title: "Cardiologische correspondentie",
    text:
      "Indien relevant, recente medische brieven van uw cardioloog of andere behandelend arts.",
  },
  {
    title: "Beschikbare onderzoeksuitslagen",
    text:
      "Relevante bestaande onderzoeksuitslagen, zoals bloeddrukmetingen, een ECG of echocardiografie, indien beschikbaar of vereist.",
  },
  {
    title: "Informatie over eerdere behandelingen",
    text:
      "Gegevens over eventuele operaties, dotterbehandelingen, pacemakerimplantaties of andere relevante medische ingrepen.",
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
      "Controleer of uw verwijzing een beoordeling door een algemeen arts of een medisch specialist voorschrijft.",
  },
  {
    title: "Dien uw aanvraag in",
    text:
      "Vul het intakeformulier van KeurFit in met de gevraagde gegevens en informatie over uw CBR-verwijzing.",
  },
  {
    title: "Gratis voorafgaande beoordeling",
    text:
      "De arts beoordeelt of uw verwijzing geschikt is voor een online videoconsult en of de beoordeling op afstand verantwoord en toegestaan is.",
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
      "Mag ik autorijden met een hartaandoening?",
    answer:
      "Een hartaandoening betekent niet automatisch dat u ongeschikt bent om te rijden. De medische eisen hangen af van de specifieke aandoening, klachten, behandeling en rijbewijscategorie. Het CBR neemt de uiteindelijke beslissing over uw rijgeschiktheid.",
  },
  {
    question:
      "Kan een CBR-keuring bij hart- en vaatziekten online?",
    answer:
      "Alleen wanneer de toepasselijke eisen, het gevraagde type arts en uw medische situatie een beoordeling op afstand toelaten. KeurFit beoordeelt iedere aanvraag vooraf.",
  },
  {
    question:
      "Kan ik met hoge bloeddruk een online CBR-keuring aanvragen?",
    answer:
      "U kunt uw CBR-verwijzing laten beoordelen. Of een videoconsult mogelijk is, hangt onder andere af van het gevraagde artsenformulier, de beschikbare medische informatie en de noodzaak van lichamelijk onderzoek of aanvullende metingen.",
  },
  {
    question:
      "Kan ik na een hartinfarct mijn rijbewijs behouden?",
    answer:
      "Dat hangt af van uw herstel, medische situatie, rijbewijscategorie en de toepasselijke rijgeschiktheidseisen. Na een hartinfarct kunnen specifieke rijbeperkingen gelden. Volg het advies van uw behandelend cardioloog en de instructies van het CBR.",
  },
  {
    question:
      "Kan ik autorijden met een pacemaker?",
    answer:
      "De aanwezigheid van een pacemaker betekent niet automatisch dat u niet mag autorijden. Er kunnen specifieke medische voorwaarden en rijbeperkingen gelden, afhankelijk van uw situatie en rijbewijscategorie.",
  },
  {
    question:
      "Kan KeurFit een ICD-keuring uitvoeren?",
    answer:
      "Voor een ICD gelden specifieke medische rijgeschiktheidseisen. Wanneer het CBR een cardiologische beoordeling of specialistisch onderzoek verlangt, kan KeurFit deze niet vervangen.",
  },
  {
    question:
      "Kan KeurFit een cardiologische keuring uitvoeren?",
    answer:
      "Nee. KeurFit biedt algemene medische beoordelingen door een BIG-geregistreerd arts. Een verplichte beoordeling door een cardioloog moet door een daarvoor bevoegde specialist worden uitgevoerd.",
  },
  {
    question:
      "Wordt tijdens een online keuring een ECG gemaakt?",
    answer:
      "Nee. Tijdens een videoconsult wordt geen ECG gemaakt. Wanneer een ECG, lichamelijk onderzoek of andere aanvullende meting noodzakelijk is, moet deze afzonderlijk worden uitgevoerd.",
  },
  {
    question:
      "Moet ik stoppen met mijn hartmedicatie voor de keuring?",
    answer:
      "Nee. Stop of verander uw voorgeschreven medicatie niet op eigen initiatief. Bespreek eventuele wijzigingen altijd met uw behandelend arts.",
  },
  {
    question:
      "Wat kost een online CBR-keuring bij hart- en vaatziekten?",
    answer:
      "Een geschikt online CBR-consult bij KeurFit kost €49 inclusief 21% btw. De voorafgaande beoordeling is gratis. Eventuele cardiologische onderzoeken en specialistische beoordelingen zijn niet inbegrepen.",
  },
  {
    question:
      "Wat als mijn aanvraag niet geschikt is?",
    answer:
      "Wanneer uw aanvraag vooraf niet geschikt wordt bevonden voor een online consult bij KeurFit, ontvangt u geen betaalverzoek.",
  },
  {
    question:
      "Wie beslist uiteindelijk over mijn rijbewijs?",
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
        name: "Hart- en vaatziekten",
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
          name: "CBR-keuring hart- en vaatziekten",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function CbrKeuringHartEnVaatziektenPage() {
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
              CBR-keuring hart- en vaatziekten
            </p>

            <p className="eyebrow">
              KEURFIT / HART- EN VAATZIEKTEN
            </p>

            <h1>
              CBR-keuring bij hart- en vaatziekten.
              <span>
                Indien geschikt, online.
              </span>
            </h1>

            <p className="lead">
              Heeft u een hartaandoening of
              vaatziekte en heeft het CBR
              u gevraagd om een aanvullende
              medische beoordeling?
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
              beoordeelt vooraf of uw
              CBR-verwijzing geschikt is
              voor een algemeen medisch
              videoconsult.
              Een verplichte cardiologische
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
              ONLINE MEDISCH CBR-CONSULT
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
              Geen specialistische cardiologische
              keuring. Alleen voor geschikte
              CBR-verwijzingen.
            </p>
          </aside>
        </div>
      </section>

      {/* HART- EN VAATZIEKTEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            HARTGEZONDHEID EN UW RIJBEWIJS
          </p>

          <h2 className="sectionTitle">
            Waarom vraagt het CBR een keuring
            bij hart- en vaatziekten?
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
              Hart- en vaatziekten kunnen
              in bepaalde situaties invloed
              hebben op het veilig besturen
              van een motorvoertuig.
              Sommige aandoeningen kunnen
              bijvoorbeeld leiden tot
              duizeligheid, verminderd
              inspanningsvermogen of
              plotseling bewustzijnsverlies.
            </p>

            <p>
              Een cardiovasculaire aandoening
              betekent niet automatisch dat
              u ongeschikt bent om te rijden.
              De aard en ernst van de aandoening,
              uw behandeling en de toepasselijke
              medische eisen zijn bepalend.
            </p>

            <p>
              Wanneer het CBR aanvullende
              medische informatie nodig heeft,
              ontvangt u een verwijzing.
              Hierin staat welke medische
              beoordeling noodzakelijk is
              en welk type arts deze
              mag uitvoeren.
            </p>

            <p>
              Afhankelijk van uw aandoening
              kan een beoordeling door
              een algemeen arts voldoende
              zijn, terwijl in andere situaties
              specialistische cardiologische
              informatie of aanvullend
              onderzoek noodzakelijk is.
            </p>
          </div>

          <div className="notice">
            <strong>Belangrijk:</strong>{" "}
            De medische eisen kunnen verschillen
            tussen rijbewijzen voor personenauto's
            en motoren enerzijds en rijbewijzen
            voor vrachtwagens en bussen anderzijds.
            Het CBR neemt de uiteindelijke
            beslissing over uw rijgeschiktheid.
          </div>
        </div>
      </section>

      {/* AANDOENINGEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            CARDIOVASCULAIRE AANDOENINGEN
          </p>

          <h2 className="sectionTitle">
            Welke hart- en vaatziekten kunnen
            relevant zijn voor uw CBR-keuring?
          </h2>

          <p className="intro">
            Hieronder vindt u voorbeelden
            van aandoeningen die relevant
            kunnen zijn voor een medische
            beoordeling van de rijgeschiktheid.
            Dit betekent niet dat al deze
            aandoeningen online gekeurd
            kunnen worden.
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
            De specifieke CBR-verwijzing,
            medische regelgeving en uw
            persoonlijke gezondheidssituatie
            bepalen welke beoordeling nodig is.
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
            van uw cardiovasculaire gezondheid
            worden besproken. Welke informatie
            noodzakelijk is, hangt af van
            uw CBR-artsenformulier.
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

      {/* ALGEMEEN ARTS OF CARDIOLOOG */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            HET JUISTE TYPE KEURINGSARTS
          </p>

          <h2 className="sectionTitle">
            Heb ik een keurend arts
            of cardioloog nodig?
          </h2>

          <p className="intro">
            Het is belangrijk om vooraf
            te controleren welk type
            medische beoordeling het
            CBR van u verlangt.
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
                Cardioloog
              </h3>

              <p>
                Wanneer het CBR een beoordeling
                door een cardioloog voorschrijft,
                moet deze door een daarvoor
                bevoegde specialist worden
                uitgevoerd.
                KeurFit biedt deze
                specialistische keuring niet aan.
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
                Soms zijn lichamelijk onderzoek,
                bloeddrukmetingen, een ECG
                of andere cardiologische
                onderzoeken noodzakelijk.
                Een videoconsult vervangt
                deze onderzoeken niet.
              </p>
            </article>
          </div>

          <div className="notice">
            Een ZorgDomein-code betekent
            niet automatisch dat een
            beoordeling online kan worden
            uitgevoerd. Het gevraagde
            type arts en de medische
            onderzoekseisen blijven bepalend.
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
            hart- en vaatziekten online?
          </h2>

          <p className="intro">
            KeurFit beoordeelt iedere
            aanvraag afzonderlijk voordat
            u een betaalverzoek ontvangt.
            Een videoconsult is alleen
            mogelijk wanneer aan de
            toepasselijke eisen wordt voldaan.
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
                informatie over uw aandoening,
                behandeling en relevante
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
                of aanvullende metingen
                noodzakelijk zijn, kan
                de beoordeling niet volledig
                via een videoconsult
                plaatsvinden.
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
            MEDICATIE EN RIJGESCHIKTHEID
          </p>

          <h2 className="sectionTitle">
            Medicijngebruik bij hart- en vaatziekten
          </h2>

          <p className="intro">
            Bij een medische beoordeling
            kunnen zowel uw cardiovasculaire
            aandoening als uw medicijngebruik
            relevant zijn voor de rijgeschiktheid.
          </p>

          <div className="cards">
            {[
              {
                title: "Bloeddrukverlagende medicatie",
                text:
                  "Bij bepaalde bloeddrukverlagende geneesmiddelen kunnen bijwerkingen zoals duizeligheid relevant zijn voor veilig autorijden.",
              },
              {
                title: "Bètablokkers",
                text:
                  "De reden van gebruik, werking en eventuele bijwerkingen kunnen relevant zijn voor de medische beoordeling.",
              },
              {
                title: "Anti-aritmica",
                text:
                  "Zowel de onderliggende hartritmestoornis als de behandeling en eventuele bijwerkingen kunnen van belang zijn.",
              },
              {
                title: "Antistollingsmiddelen",
                text:
                  "De reden van het gebruik en eventuele bijkomende medische omstandigheden kunnen relevant zijn.",
              },
              {
                title: "Diuretica",
                text:
                  "De onderliggende aandoening, behandeling en eventuele bijwerkingen kunnen worden meegenomen in de beoordeling.",
              },
              {
                title: "Combinatie van medicijnen",
                text:
                  "Bij gebruik van meerdere geneesmiddelen kunnen gecombineerde effecten relevant zijn voor de rijvaardigheid.",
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

      {/* VEILIG AUTORIJDEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            HARTGEZONDHEID EN VERKEERSVEILIGHEID
          </p>

          <h2 className="sectionTitle">
            Wanneer moet u extra voorzichtig zijn
            met autorijden?
          </h2>

          <p className="intro">
            Bepaalde cardiovasculaire klachten
            kunnen gevolgen hebben voor
            uw veiligheid in het verkeer.
            Bespreek nieuwe of veranderende
            klachten met uw behandelend arts.
          </p>

          <div className="cards">
            {[
              {
                title: "Duizeligheid en flauwvallen",
                text:
                  "Bestuur geen voertuig wanneer u last heeft van onverklaard bewustzijnsverlies of klachten waardoor u niet veilig kunt rijden. Laat deze klachten medisch beoordelen.",
              },
              {
                title: "Pijn op de borst",
                text:
                  "Nieuwe, toenemende of aanhoudende pijn op de borst vraagt om medische beoordeling. Bij vermoeden van een hartinfarct belt u 112 en rijdt u niet zelf.",
              },
              {
                title: "Nieuwe hartritmestoornissen",
                text:
                  "Hartritmestoornissen met duizeligheid, bewustzijnsverlies of andere relevante klachten kunnen gevolgen hebben voor veilig autorijden.",
              },
              {
                title: "Recente medische ingreep",
                text:
                  "Na bepaalde cardiologische ingrepen kunnen tijdelijke rijbeperkingen gelden. Volg de instructies van uw behandelend arts.",
              },
              {
                title: "Verandering van medicatie",
                text:
                  "Een wijziging van uw medicatie kan invloed hebben op uw klachten of bijwerkingen. Bespreek eventuele rijbeperkingen met uw arts.",
              },
              {
                title: "Verminderde inspanningstolerantie",
                text:
                  "Bij toenemende kortademigheid, vermoeidheid of andere nieuwe klachten is beoordeling door uw behandelend arts belangrijk.",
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
            Neem bij acute ernstige klachten,
            zoals een vermoedelijk hartinfarct,
            direct contact op met 112.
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
            Houd de onderstaande informatie
            beschikbaar voor zover deze
            relevant is voor uw CBR-verwijzing.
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

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            VAN AANVRAAG TOT RAPPORTAGE
          </p>

          <h2 className="sectionTitle">
            Hoe werkt een online CBR-keuring
            bij KeurFit?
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
            bij hart- en vaatziekten?
          </h2>

          <p className="intro">
            Bij KeurFit hanteren wij een
            vast tarief voor geschikte
            algemene medische CBR-consulten.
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
            voor specialistische cardiologische
            keuringen. Kosten van de
            Gezondheidsverklaring, ECG,
            echocardiografie en andere
            aanvullende onderzoeken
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
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            VEELGESTELDE VRAGEN
          </p>

          <h2 className="sectionTitle">
            Veelgestelde vragen over
            hart- en vaatziekten en CBR-keuringen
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
            Meer informatie over
            hart- en vaatziekten en autorijden
          </h2>

          <p className="intro">
            Raadpleeg voor actuele informatie
            over cardiovasculaire aandoeningen
            en de medische eisen voor
            rijgeschiktheid onderstaande bronnen.
          </p>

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
                Hartstichting
              </h3>

              <p>
                Algemene informatie over
                hart- en vaatziekten,
                symptomen en behandelingen.
              </p>

              <a
                href="https://www.hartstichting.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Naar de Hartstichting ↗
              </a>
            </article>

            <article className="card">
              <h3>
                Thuisarts.nl
              </h3>

              <p>
                Medische informatie over
                cardiovasculaire aandoeningen
                en veelvoorkomende klachten.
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
                CBR-keuring bij diabetes
              </h3>

              <p>
                Meer informatie over diabetes,
                medische complicaties en
                rijgeschiktheid.
              </p>

              <Link href="/cbr-keuring-diabetes">
                Lees meer over diabetes ↗
              </Link>
            </article>

            <article className="card">
              <h3>
                CBR-keuring bij medicijngebruik
              </h3>

              <p>
                Informatie over geneesmiddelen,
                mogelijke bijwerkingen en
                medische rijgeschiktheid.
              </p>

              <Link href="/cbr-keuring-medicijngebruik">
                Lees meer over medicijngebruik ↗
              </Link>
            </article>
          </div>

          <div className="notice">
            De informatie op deze pagina
            is algemeen van aard en vormt
            geen cardiologische diagnose,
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

            <Link href="/cbr-keuring-hart-en-vaatziekten">
              CBR-keuring hart- en vaatziekten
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
