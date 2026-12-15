import Image from "next/image";
import Link from "next/link";

const pageUrl = "https://keurfit.nl/cbr-keuring-kosten";

const title = "CBR-keuring kosten | Online rijbewijskeuring €49";

const description =
  "Wat kost een CBR-rijbewijskeuring? Bij KeurFit betaalt u €49 inclusief btw voor een geschikte online CBR-keuring. Gratis voorafgaande beoordeling door een BIG-geregistreerd arts.";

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
        alt: "Kosten online CBR-keuring bij KeurFit",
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
    question: "Wat kost een online CBR-keuring bij KeurFit?",
    answer:
      "Een online CBR-consult bij KeurFit kost €49 inclusief 21% btw. Dit tarief geldt voor aanvragen die geschikt zijn bevonden voor een online medische beoordeling.",
  },
  {
    question: "Is de voorafgaande beoordeling gratis?",
    answer:
      "Ja. U kunt vrijblijvend een aanvraag indienen. KeurFit beoordeelt vooraf of uw CBR-verwijzing geschikt is voor een videoconsult.",
  },
  {
    question: "Wanneer moet ik betalen?",
    answer:
      "U betaalt pas nadat uw aanvraag is goedgekeurd voor een online consult. U ontvangt hiervoor een betaallink per e-mail.",
  },
  {
    question: "Zijn de kosten van de Gezondheidsverklaring inbegrepen?",
    answer:
      "Nee. De Gezondheidsverklaring koopt u afzonderlijk bij het CBR. Het tarief van KeurFit heeft uitsluitend betrekking op het online medische consult en de bijbehorende rapportage voor zover deze kan worden afgerond.",
  },
  {
    question: "Zijn aanvullende onderzoeken inbegrepen?",
    answer:
      "Nee. Eventuele aanvullende onderzoeken, specialistische beoordelingen en andere externe kosten vallen buiten het tarief van KeurFit.",
  },
  {
    question: "Waarom verschillen de prijzen van CBR-keuringen?",
    answer:
      "De kosten zijn afhankelijk van het soort keuring, de benodigde onderzoeken, de tijdsduur en het type arts dat het CBR heeft voorgeschreven. Een specialistische beoordeling kan andere kosten met zich meebrengen dan een beoordeling door een algemeen keurend arts.",
  },
  {
    question: "Wat als mijn aanvraag niet geschikt is voor een online keuring?",
    answer:
      "Wanneer uw aanvraag vooraf niet geschikt wordt bevonden voor een videoconsult, ontvangt u geen betaalverzoek en betaalt u niets voor de voorafgaande beoordeling.",
  },
  {
    question: "Krijg ik een factuur van mijn keuring?",
    answer:
      "Ja. Na betaling en verwerking van uw afspraak ontvangt u een factuur per e-mail.",
  },
  {
    question: "Wordt een CBR-keuring vergoed door mijn zorgverzekering?",
    answer:
      "Rijbewijskeuringen worden doorgaans niet vergoed vanuit de basisverzekering. Eventuele vergoeding vanuit een aanvullende verzekering is afhankelijk van uw polisvoorwaarden. Informeer hiervoor bij uw zorgverzekeraar.",
  },
  {
    question: "Garandeert betaling dat mijn rijbewijs wordt verlengd?",
    answer:
      "Nee. U betaalt voor de medische beoordeling. Het CBR neemt uiteindelijk de beslissing over uw rijgeschiktheid.",
  },
];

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
          name: "CBR-keuring kosten",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Online CBR-rijbewijskeuring",
      serviceType: "Medische rijbewijskeuring",
      description:
        "Online medische CBR-beoordeling voor geschikte verwijzingen, na gratis voorafgaande beoordeling.",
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
        url: pageUrl,
      },
    },
  ],
};

export default function CbrKeuringKostenPage() {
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

            <a href="#tarieven">
              Tarieven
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
              CBR-keuring kosten
            </p>

            <p className="eyebrow">
              KEURFIT / TRANSPARANTE TARIEVEN
            </p>

            <h1>
              Wat kost een CBR-keuring?
              <span>
                Online voor €49.
              </span>
            </h1>

            <p className="lead">
              Heeft u een medische keuring nodig
              voor uw rijbewijs? Bij KeurFit betaalt
              u €49 inclusief btw voor een geschikte
              online CBR-rijbewijskeuring bij een
              BIG-geregistreerd arts.
            </p>

            <p
              style={{
                color: "#52665c",
                fontSize: "16px",
                lineHeight: 1.8,
                maxWidth: "580px",
              }}
            >
              Wij beoordelen uw aanvraag vooraf
              kosteloos. U betaalt pas wanneer
              uw aanvraag geschikt is bevonden
              voor een online consult.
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
                href="#tarieven"
                className="button secondary"
              >
                Bekijk het tarief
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
                Landelijk beschikbaar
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
                "Persoonlijk videoconsult",
                "BIG-geregistreerd arts",
                "Bijbehorende medische rapportage",
                "Digitale factuur",
                "Geen reis naar een keuringslocatie",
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
                Vraag uw online keuring aan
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
              U betaalt pas na goedkeuring
              van uw aanvraag.
            </p>
          </aside>
        </div>
      </section>

      {/* TARIEVEN */}

      <section
        id="tarieven"
        className="section"
      >
        <div className="container">
          <p className="eyebrow">
            DUIDELIJKHEID OVER UW KOSTEN
          </p>

          <h2 className="sectionTitle">
            Kosten van een online CBR-keuring
          </h2>

          <p className="intro">
            De totale kosten van een
            rijbewijsaanvraag kunnen uit
            verschillende onderdelen bestaan.
            Hieronder ziet u welke kosten
            betrekking hebben op KeurFit
            en welke kosten afzonderlijk
            in rekening kunnen worden gebracht.
          </p>

          <div
            style={{
              maxWidth: "900px",
              border: "1px solid #dfe7df",
              borderRadius: "14px",
              overflow: "hidden",
              background: "#ffffff",
            }}
          >
            {[
              {
                title:
                  "Voorafgaande beoordeling",
                description:
                  "Controle of uw aanvraag geschikt is voor een online consult.",
                price: "Gratis",
                featured: false,
              },
              {
                title:
                  "Online CBR-rijbewijskeuring",
                description:
                  "Videoconsult en bijbehorende medische rapportage, voor zover deze kan worden afgerond.",
                price: "€49",
                featured: true,
              },
              {
                title:
                  "Gezondheidsverklaring CBR",
                description:
                  "Afzonderlijk aan te schaffen bij het CBR.",
                price: "Apart",
                featured: false,
              },
              {
                title:
                  "Aanvullend medisch onderzoek",
                description:
                  "Alleen wanneer dit nodig is voor uw beoordeling.",
                price: "Variabel",
                featured: false,
              },
              {
                title:
                  "Specialistische keuring",
                description:
                  "Wanneer het CBR een specifieke medisch specialist voorschrijft.",
                price: "Variabel",
                featured: false,
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="priceBox"
                style={{
                  maxWidth: "none",
                  border: "none",
                  borderRadius: 0,
                  borderBottom:
                    index === 4
                      ? "none"
                      : "1px solid #e4e9e3",
                  margin: 0,
                  padding: "24px",
                  background: item.featured
                    ? "#edf2eb"
                    : "#ffffff",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "17px",
                      color: "#173e32",
                      marginBottom: "5px",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p>
                    {item.description}
                  </p>
                </div>

                <strong
                  style={{
                    fontSize: item.featured
                      ? "30px"
                      : "18px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.price}
                </strong>
              </div>
            ))}
          </div>

          <div
            className="notice"
            style={{
              maxWidth: "900px",
            }}
          >
            <strong>Goed om te weten:</strong>{" "}
            Het tarief van €49 geldt voor
            het online consult bij KeurFit.
            Kosten van het CBR, de gemeente,
            andere zorgverleners en eventuele
            aanvullende onderzoeken zijn
            niet inbegrepen.
          </div>
        </div>
      </section>

      {/* WAT IS INBEGREPEN */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            MEDISCHE DIENSTVERLENING
          </p>

          <h2 className="sectionTitle">
            Wat krijgt u voor €49?
          </h2>

          <p className="intro">
            Een persoonlijke medische beoordeling
            door een BIG-geregistreerd arts,
            zonder dat u voor een geschikt
            videoconsult naar een fysieke
            keuringslocatie hoeft te reizen.
          </p>

          <div className="cards">
            {[
              {
                number: "01",
                title:
                  "Voorafgaande beoordeling",
                text:
                  "Wij controleren uw aanvraag en beoordelen of een online consult mogelijk is voordat u betaalt.",
              },
              {
                number: "02",
                title:
                  "Persoonlijk videoconsult",
                text:
                  "Tijdens het consult bespreekt de arts uw medische voorgeschiedenis en de informatie die relevant is voor uw CBR-verwijzing.",
              },
              {
                number: "03",
                title:
                  "Medische beoordeling",
                text:
                  "De arts beoordeelt uw situatie aan de hand van de relevante medische informatie en het gevraagde artsenformulier.",
              },
              {
                number: "04",
                title:
                  "Rapportage aan het CBR",
                text:
                  "Wanneer de beoordeling volledig kan worden afgerond, wordt het artsenverslag via de beschikbare route aan het CBR verstrekt.",
              },
              {
                number: "05",
                title:
                  "Digitale afspraakbevestiging",
                text:
                  "Na betaling en verwerking ontvangt u de afspraakgegevens en de link voor uw videoconsult per e-mail.",
              },
              {
                number: "06",
                title:
                  "Digitale factuur",
                text:
                  "U ontvangt een factuur van uw online medische consult voor uw eigen administratie.",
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

      {/* WAAROM VERSCHILLEN DE KOSTEN */}

      <section className="section">
        <div className="container">
          <p className="eyebrow">
            INFORMATIE OVER RIJBEWIJSKEURINGEN
          </p>

          <h2 className="sectionTitle">
            Waarom verschillen de kosten
            van CBR-keuringen?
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
              Niet iedere medische
              rijbewijskeuring is hetzelfde.
              De benodigde beoordeling hangt
              af van uw gezondheidssituatie,
              het type rijbewijs en de
              verwijzing die u van het CBR
              heeft ontvangen.
            </p>

            <p>
              Sommige beoordelingen vereisen
              lichamelijk onderzoek, een
              oogonderzoek of aanvullende
              medische informatie. Andere
              verwijzingen vereisen een
              beoordeling door een specifieke
              medisch specialist.
            </p>

            <p>
              De kosten kunnen daarom
              verschillen tussen verschillende
              soorten keuringen en aanbieders.
              Bij KeurFit hanteren wij een
              vast tarief van €49 voor onze
              geschikte online CBR-consulten.
            </p>

            <h3
              style={{
                color: "#173e32",
                fontSize: "24px",
                marginTop: "35px",
              }}
            >
              Is een online CBR-keuring
              geschikt voor mij?
            </h3>

            <p>
              Een online beoordeling is alleen
              mogelijk wanneer de verwijzing,
              de toepasselijke eisen en uw
              medische situatie dit toelaten.
              Een ZorgDomein-code alleen is
              hiervoor niet voldoende.
            </p>

            <p>
              Lees meer over de voorwaarden
              en de werkwijze op onze pagina
              over{" "}
              <Link
                href="/online-cbr-keuring"
                style={{
                  color: "#173e32",
                  fontWeight: 700,
                  textUnderlineOffset: "4px",
                }}
              >
                online CBR-rijbewijskeuringen
              </Link>
              .
            </p>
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

      {/* BETAALPROCES */}

      <section className="section soft">
        <div className="container">
          <p className="eyebrow">
            EENVOUDIG EN OVERZICHTELIJK
          </p>

          <h2 className="sectionTitle">
            Wanneer betaalt u voor uw keuring?
          </h2>

          <p className="intro">
            Bij KeurFit hoeft u niet direct
            te betalen wanneer u een aanvraag
            indient. Wij beoordelen eerst of
            een online consult geschikt is.
          </p>

          <div className="steps">
            {[
              {
                title:
                  "Dien uw aanvraag in",
                text:
                  "Vul het online intakeformulier in met de gevraagde gegevens en uw CBR-verwijzing.",
              },
              {
                title:
                  "Gratis voorafgaande beoordeling",
                text:
                  "De arts beoordeelt of uw aanvraag geschikt is voor een videoconsult.",
              },
              {
                title:
                  "Ontvang uw betaallink",
                text:
                  "Wanneer uw aanvraag wordt goedgekeurd, ontvangt u een betaallink voor het consult van €49.",
              },
              {
                title:
                  "Ontvang uw afspraakbevestiging",
                text:
                  "Na betaling en verwerking ontvangt u de afspraakgegevens, de videolink en uw factuur.",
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
            de kosten van CBR-keuringen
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

          <p
            style={{
              marginTop: "30px",
              color: "#64746a",
              fontSize: "14px",
              maxWidth: "850px",
            }}
          >
            Voor actuele tarieven van de
            Gezondheidsverklaring en informatie
            over de rijgeschiktheidsprocedure
            verwijzen wij u naar de officiële{" "}
            <a
              href="https://www.cbr.nl/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#173e32",
                fontWeight: 700,
              }}
            >
              website van het CBR
            </a>
            .
          </p>
        </div>
      </section>

      {/* AFSPRAAK */}

      <section className="section appointment">
        <div className="container appointmentInner">
          <div>
            <p className="eyebrow">
              KEURFIT / ONLINE RIJBEWIJSKEURING
            </p>

            <h2 className="sectionTitle">
              Uw online CBR-keuring
              voor slechts €49.
            </h2>

            <p
              style={{
                maxWidth: "650px",
                color: "#52665c",
                lineHeight: 1.8,
              }}
            >
              Dien vrijblijvend uw aanvraag in.
              Wij beoordelen vooraf of een
              videoconsult mogelijk is.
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
              Informatie
            </strong>

            <a href="#tarieven">
              Tarieven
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
