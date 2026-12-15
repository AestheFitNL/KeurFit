import Image from "next/image";
import Link from "next/link";

const pageUrl =
  "https://keurfit.nl/cbr-keuring-diabetes";

const title =
  "CBR-keuring bij diabetes mellitus | Online €49";

const description =
  "Een CBR-keuring nodig vanwege diabetes type 1 of type 2? KeurFit beoordeelt vooraf of een online medische beoordeling mogelijk is. BIG-geregistreerd arts. Tarief €49.";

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
        alt: "CBR-keuring diabetes bij KeurFit",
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
      "Mag ik autorijden als ik diabetes heb?",
    answer:
      "Diabetes betekent niet automatisch dat u niet mag autorijden. Uw rijgeschiktheid hangt onder andere af van uw behandeling, het risico op hypoglykemieën, eventuele complicaties en de toepasselijke rijgeschiktheidseisen. Het CBR neemt de uiteindelijke beslissing.",
  },
  {
    question:
      "Kan een CBR-keuring bij diabetes online?",
    answer:
      "Bij bepaalde verwijzingen kan een medische beoordeling via een videoconsult worden overwogen. Dit is afhankelijk van het gevraagde artsenformulier, uw medische situatie en de toepasselijke eisen. KeurFit beoordeelt vooraf of uw aanvraag geschikt is.",
  },
  {
    question:
      "Kan ik met diabetes type 1 een online keuring aanvragen?",
    answer:
      "U kunt een aanvraag indienen. De arts beoordeelt onder andere uw verwijzing, behandeling, eventuele hypoglykemieën en complicaties. Een online beoordeling is niet in alle situaties mogelijk.",
  },
  {
    question:
      "Kan ik met diabetes type 2 een online keuring aanvragen?",
    answer:
      "U kunt uw CBR-verwijzing laten beoordelen door KeurFit. De mogelijkheid van een videoconsult hangt af van uw medicatie, medische voorgeschiedenis, het gevraagde onderzoek en de CBR-eisen.",
  },
  {
    question:
      "Wat als ik insuline gebruik?",
    answer:
      "Insulinegebruik is relevante informatie bij de beoordeling van uw rijgeschiktheid. De arts besteedt onder andere aandacht aan het risico op hypoglykemieën en uw vermogen om deze tijdig te herkennen en te behandelen.",
  },
  {
    question:
      "Heb ik een recente HbA1c-waarde nodig?",
    answer:
      "Een recente HbA1c-waarde kan relevante aanvullende informatie zijn. Welke gegevens noodzakelijk zijn, hangt af van uw verwijzing en medische situatie. Een HbA1c-waarde alleen is niet voldoende om uw rijgeschiktheid vast te stellen.",
  },
  {
    question:
      "Moet ik ook naar een oogarts?",
    answer:
      "Wanneer het CBR een afzonderlijke oogheelkundige beoordeling verlangt, moet deze worden uitgevoerd door de daarvoor aangewezen zorgverlener. Een online consult bij KeurFit vervangt deze beoordeling niet.",
  },
  {
    question:
      "Wat kost een online CBR-keuring bij diabetes?",
    answer:
      "Een geschikt online CBR-consult bij KeurFit kost €49 inclusief 21% btw. De voorafgaande beoordeling van uw aanvraag is gratis. Eventuele aanvullende onderzoeken en specialistische beoordelingen zijn niet inbegrepen.",
  },
  {
    question:
      "Wat als ik toch lichamelijk onderzoek nodig heb?",
    answer:
      "Wanneer lichamelijk onderzoek noodzakelijk is, kan uw medische beoordeling niet volledig online worden afgerond. KeurFit beoordeelt vooraf of een videoconsult passend is.",
  },
  {
    question:
      "Wie beslist over de verlenging van mijn rijbewijs?",
    answer:
      "De keurend arts rapporteert de relevante medische bevindingen. Het CBR beslist uiteindelijk over uw rijgeschiktheid en eventuele voorwaarden of beperkingen.",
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
        name: "Diabetes mellitus",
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
          name: "CBR-keuring bij diabetes",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function CbrKeuringDiabetesPage() {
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
              CBR-keuring diabetes
            </p>

            <p className="eyebrow">
              KEURFIT / DIABETES EN RIJGESCHIKTHEID
            </p>

            <h1>
              CBR-keuring bij diabetes.
              <span>
                Indien geschikt, online.
              </span>
            </h1>

            <p className="lead">
              Heeft u diabetes mellitus type 1
              of type 2 en heeft het CBR u
              gevraagd om een medische
              beoordeling? Bij KeurFit kunt u
              uw aanvraag laten beoordelen
              voor een online videoconsult.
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

      {/* DIABETES EN RIJGESCHIKTHEID */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            DIABETES EN UW RIJBEWIJS
          </p>

          <h2 className="sectionTitle">
            Waarom vraagt het CBR een
            medische beoordeling bij diabetes?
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
              Diabetes mellitus is een chronische
              aandoening waarbij de regulatie
              van de bloedglucose is verstoord.
              Afhankelijk van de behandeling
              en eventuele complicaties kan
              diabetes invloed hebben op
              het veilig besturen van een
              motorvoertuig.
            </p>

            <p>
              Het hebben van diabetes betekent
              niet automatisch dat u
              ongeschikt bent om te rijden.
              Het CBR beoordeelt of u voldoet
              aan de medische eisen voor
              rijgeschiktheid.
            </p>

            <p>
              Wanneer het CBR aanvullende
              medische informatie nodig heeft,
              kunt u een verwijzing ontvangen
              voor een beoordeling door een
              arts of medisch specialist.
            </p>
          </div>

          <div className="cards"
            style={{ marginTop: "35px" }}
          >
            <article className="card">
              <div className="cardIcon">
                01
              </div>

              <h3>
                Diabetes type 1
              </h3>

              <p>
                Bij diabetes type 1 speelt
                insulinebehandeling een
                belangrijke rol. Bij de
                beoordeling wordt onder andere
                gekeken naar hypoglykemieën,
                herkenning van symptomen
                en eventuele complicaties.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                02
              </div>

              <h3>
                Diabetes type 2
              </h3>

              <p>
                Bij diabetes type 2 zijn
                onder andere de behandeling,
                gebruikte medicatie, het
                risico op hypoglykemieën en
                eventuele complicaties
                relevant voor de beoordeling.
              </p>
            </article>

            <article className="card">
              <div className="cardIcon">
                03
              </div>

              <h3>
                Diabetescomplicaties
              </h3>

              <p>
                Complicaties zoals
                oogafwijkingen, neuropathie
                en hart- en vaatziekten
                kunnen aanleiding geven tot
                aanvullende medische
                beoordelingen.
              </p>
            </article>
          </div>

          <div className="notice">
            <strong>Belangrijk:</strong>{" "}
            De medische eisen kunnen verschillen
            per rijbewijscategorie en persoonlijke
            situatie. Het CBR neemt de uiteindelijke
            beslissing over uw rijgeschiktheid.
          </div>
        </div>
      </section>

      {/* MEDISCHE BEOORDELING */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            MEDISCHE AANDACHTSPUNTEN
          </p>

          <h2 className="sectionTitle">
            Waar kijkt de keurend arts naar?
          </h2>

          <p className="intro">
            Tijdens een medische beoordeling
            bij diabetes kunnen verschillende
            onderwerpen aan bod komen.
            Welke informatie nodig is, hangt
            af van uw CBR-artsenformulier
            en medische situatie.
          </p>

          <div className="cards">
            {[
              {
                number: "01",
                title: "Type diabetes",
                text:
                  "Het type diabetes, de duur van de aandoening en het verloop van uw medische voorgeschiedenis.",
              },
              {
                number: "02",
                title: "Medicatie en behandeling",
                text:
                  "Het gebruik van insuline, glucoseverlagende tabletten, injecties en andere relevante medicatie.",
              },
              {
                number: "03",
                title: "Hypoglykemieën",
                text:
                  "Het voorkomen van lage bloedglucosewaarden, ernstige hypoglykemieën en eventuele situaties waarin hulp van anderen nodig was.",
              },
              {
                number: "04",
                title: "Herkenning van hypoglykemieën",
                text:
                  "Uw vermogen om symptomen van een lage bloedglucosewaarde tijdig te herkennen en hier adequaat op te reageren.",
              },
              {
                number: "05",
                title: "Glucoseregulatie",
                text:
                  "Beschikbare informatie over uw glucoseregulatie, zoals glucosemetingen en recente HbA1c-waarden, indien relevant.",
              },
              {
                number: "06",
                title: "Eventuele complicaties",
                text:
                  "Complicaties aan bijvoorbeeld de ogen, zenuwen, nieren, het hart of de bloedvaten die relevant kunnen zijn voor veilig autorijden.",
              },
            ].map((item) => (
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
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            ONLINE MEDISCHE BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Kan mijn diabeteskeuring online?
          </h2>

          <p className="intro">
            Of uw medische beoordeling via
            een videoconsult kan plaatsvinden,
            hangt af van de specifieke
            CBR-verwijzing, de toepasselijke
            eisen en uw persoonlijke
            medische situatie.
          </p>

          <div className="cards">
            <article className="card">
              <div className="cardIcon">
                01
              </div>

              <h3>
                Geschikt artsenformulier
              </h3>

              <p>
                Uw verwijzing moet geschikt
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
                informatie om de gevraagde
                medische beoordeling
                verantwoord uit te voeren.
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
            Twijfelt u of uw diabeteskeuring
            online mogelijk is? Dien uw
            aanvraag vrijblijvend in.
            KeurFit beoordeelt uw verwijzing
            voordat u een betaalverzoek ontvangt.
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

      {/* VOORBEREIDING */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            VOORBEREIDING OP UW KEURING
          </p>

          <h2 className="sectionTitle">
            Wat heeft u nodig voor een
            CBR-keuring bij diabetes?
          </h2>

          <p className="intro">
            Een goede voorbereiding helpt
            de arts om uw medische situatie
            zorgvuldig te beoordelen.
            Houd de onderstaande informatie
            beschikbaar voor zover deze
            relevant is voor uw verwijzing.
          </p>

          <div className="cards">
            {[
              {
                title: "Geldig identiteitsbewijs",
                text:
                  "Houd een geldig paspoort, identiteitskaart of ander geaccepteerd identiteitsbewijs gereed voor de identiteitscontrole.",
              },
              {
                title: "CBR-verwijzing",
                text:
                  "De verwijzingsbrief van het CBR, de gevraagde artsenformulieren en de bijbehorende ZorgDomein-codes.",
              },
              {
                title: "Actueel medicatieoverzicht",
                text:
                  "Een overzicht van uw huidige medicatie, inclusief eventuele insuline en andere glucoseverlagende middelen.",
              },
              {
                title: "Recente laboratoriumuitslagen",
                text:
                  "Bijvoorbeeld uw meest recente HbA1c-waarde en andere relevante onderzoeksresultaten, indien beschikbaar of vereist.",
              },
              {
                title: "Informatie over hypoglykemieën",
                text:
                  "Informatie over eventuele ernstige hypoglykemieën, herkenning van symptomen en eerdere medische incidenten.",
              },
              {
                title: "Medische correspondentie",
                text:
                  "Relevante informatie van uw huisarts, internist, diabetesverpleegkundige of andere behandelaar, indien nodig.",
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
            VAN AANVRAAG TOT BEOORDELING
          </p>

          <h2 className="sectionTitle">
            Hoe werkt een online
            diabeteskeuring bij KeurFit?
          </h2>

          <div className="steps">
            {[
              {
                title: "Ontvang uw CBR-verwijzing",
                text:
                  "Nadat het CBR uw Gezondheidsverklaring heeft beoordeeld, ontvangt u indien nodig een verwijzing voor aanvullende medische informatie.",
              },
              {
                title: "Dien uw aanvraag in",
                text:
                  "Vul het intakeformulier van KeurFit in met de gevraagde gegevens en informatie over uw verwijzing.",
              },
              {
                title: "Gratis voorafgaande beoordeling",
                text:
                  "De arts beoordeelt of uw aanvraag geschikt is voor een online videoconsult.",
              },
              {
                title: "Betaal na goedkeuring",
                text:
                  "Bij goedkeuring ontvangt u een betaallink voor het consult van €49.",
              },
              {
                title: "Persoonlijk videoconsult",
                text:
                  "Tijdens het consult bespreekt de arts uw diabetes, behandeling en andere relevante medische informatie.",
              },
              {
                title: "Rapportage aan het CBR",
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
            bij diabetes?
          </h2>

          <p className="intro">
            Bij KeurFit betaalt u een
            vast tarief voor een geschikt
            online CBR-consult.
            De voorafgaande beoordeling
            van uw aanvraag is gratis.
          </p>

          <div className="priceBox">
            <div>
              <h3>
                Voorafgaande beoordeling
              </h3>

              <p>
                Beoordeling van de
                geschiktheid van uw aanvraag.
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
            specialistische beoordelingen zijn
            niet inbegrepen.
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
            diabetes en CBR-keuringen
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

      {/* BRONNEN EN MEDISCHE INFORMATIE */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            BETROUWBARE INFORMATIE
          </p>

          <h2 className="sectionTitle">
            Meer informatie over
            diabetes en autorijden
          </h2>

          <p className="intro">
            De medische eisen voor
            rijgeschiktheid zijn vastgelegd
            in de toepasselijke regelgeving.
            Raadpleeg voor actuele informatie
            de onderstaande officiële bronnen.
          </p>

          <div className="cards">
            <article className="card">
              <h3>
                Centraal Bureau Rijvaardigheidsbewijzen
              </h3>

              <p>
                Informatie over de
                Gezondheidsverklaring,
                medische beoordelingen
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
                KeurFit online rijbewijskeuring
              </h3>

              <p>
                Meer informatie over onze
                werkwijze, voorwaarden
                en medische beoordelingen
                via videoconsult.
              </p>

              <Link href="/online-cbr-keuring">
                Bekijk onze werkwijze ↗
              </Link>
            </article>
          </div>

          <div className="notice">
            De informatie op deze pagina
            is algemeen van aard en vormt
            geen individuele beoordeling
            van uw rijgeschiktheid.
            Bij klachten of twijfel over
            veilig autorijden bespreekt u
            dit met uw behandelend arts.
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
              Laat uw diabeteskeuring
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

            <a href="#geschiktheid">
              Online geschiktheid
            </a>

            <a href="#veelgestelde-vragen">
              Veelgestelde vragen
            </a>

            <a
              href="https://www.cbr.nl/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Website CBR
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
