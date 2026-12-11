
import Image from "next/image";
import HomepageIntake from "./components/HomepageIntake";

// SEO-metadata voor de homepage (Next.js App Router, servercomponent).
export const metadata = {
  metadataBase: new URL("https://keurfit.nl"),
  title: "Online CBR-rijbewijskeuring | Videoconsult Nederland | KeurFit",
  description: "Online CBR-rijbewijskeuring via videoconsult bij een BIG-geregistreerd arts. Bekijk welke medische indicaties in aanmerking komen. Uitsluitend voor CBR-formulieren die geschikt zijn voor beoordeling op afstand.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "KeurFit",
    title: "Online CBR-keuring via videoconsult | KeurFit",
    description: "CBR-keuring op afstand bij geschikte artsenformulieren. Voor geschikte CBR-artsenformulieren, na voorafgaande beoordeling.",
    url: "https://keurfit.nl/",
    images: [{ url: "/keurfit-logo.png", alt: "KeurFit online CBR-rijbewijskeuring" }],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://keurfit.nl/#organisatie",
  name: "KeurFit",
  url: "https://keurfit.nl/",
  logo: "https://keurfit.nl/keurfit-logo.png",
  description: "Online CBR-artsenformulieren via een beveiligd videoconsult, na beoordeling van de geschiktheid.",
  areaServed: { "@type": "Country", name: "Nederland" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Medische keuringen",
    itemListElement: [
      { "@type": "Offer", name: "Online CBR-rijbewijskeuring (na beoordeling van geschiktheid)", price: "49", priceCurrency: "EUR" }
    ],
  },
};

// Vul hier je zakelijke WhatsApp-nummer in, inclusief landcode en zonder + of spaties.
// Voorbeeldformaat: 31612345678. Laat leeg totdat je het nummer hebt ingevuld.
// Zet pas op true nadat de online dienst, triage, betaling en beveiligde videolink
// in SimplyBook daadwerkelijk zijn ingericht en juridisch/professioneel getoetst.
const ONLINE_BOOKING_READY = false;
// Bewaar alle bestaande onderdelen, maar toon ze pas wanneer de praktijk opent.
const PHYSICAL_SERVICES_ENABLED = false;
const WHATSAPP_NUMBER = "";
const SPOED_BERICHT = encodeURIComponent(
  "Hallo KeurFit, ik wil graag een spoedkeuring aanvragen. Type keuring (geen combikeuring): ... Gewenste datum: ... Aantal ZorgDomein-codes (indien van toepassing): ..."
);
const SPOED_LINK = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${SPOED_BERICHT}`
  : null;

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      {/* HEADER */}

      <header className="header">
        <div className="container nav">
          <a href="/" className="brandLogo" aria-label="KeurFit home">
            <Image
              src="/keurfit-logo.png"
              alt="KeurFit Rijbewijskeuringen"
              width={220}
              height={220}
              priority
              className="headerLogo"
            />
          </a>

          <nav>
            <a href="#online-keuring">Online keuring</a>
            <a href="#online-voorbereiding">Voorbereiding</a>
            <a href="#online-faq">Veelgestelde vragen</a>
            <a href="#afspraak">Afspraak maken</a>
          </nav>
        </div>
      </header>

      {/* HERO — moderne, luxe KeurFit-signatuur */}
      <section className="hero heroLuxury">
        <div className="container heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">KEURFIT / MEDISCHE KEURINGEN</p>
            <h1>Medische keuringen. <span>Goed geregeld.</span></h1>
            <p className="lead">Online CBR-rijbewijskeuringen via een persoonlijk videoconsult. Voor geschikte artsenformulieren beoordeelt een BIG-geregistreerd arts vooraf of onderzoek op afstand mogelijk is.</p>
            <div className="buttons">
              <a href="#online-keuring" className="button">Ontdek de online keuring <span aria-hidden="true">↗</span></a>
              <a href="#online-voorbereiding" className="button secondary">Zo werkt het <span aria-hidden="true">→</span></a>
            </div>

          </div>
          <div className="heroEditorial" aria-label="KeurFit logo">
            <div className="heroEditorialCenter">
              <div className="heroEmblem">
                <Image src="/keurfit-logo.png" alt="KeurFit" width={560} height={560} priority className="heroLogo" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ONLINE CBR-KEURING: ACTIEVE INFORMATIE, BOEKEN PAS NA INRICHTING */}

      {/* VISUEEL STAPPENPLAN ONLINE KEURING */}
      <section
        id="online-stappenplan"
        className="section"
        aria-labelledby="stappenplan-titel"
      >
        <div className="container">
          <p className="eyebrow">IN VIJF STAPPEN</p>

          <h2 id="stappenplan-titel" className="sectionTitle">
            Hoe werkt een online CBR-rijbewijskeuring?
          </h2>

          <p className="intro">
            Van uw Gezondheidsverklaring tot de beoordeling door het CBR.
            Een online consult is alleen mogelijk wanneer het formulier
            en de medische situatie daarvoor geschikt zijn.
          </p>

          <Image
            src="/keurfit-online-stappenplan.png"
            alt="Vijf stappen: Gezondheidsverklaring invullen,
            ZorgDomein-code ontvangen, afspraak plannen bij KeurFit,
            videogesprek met de arts en beoordeling door het CBR."
            width={2172}
            height={625}
            sizes="(max-width: 768px) 100vw, 1100px"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "18px",
            }}
          />

          <div className="buttons" style={{ marginTop: "24px" }}>
            <a href="#afspraak" className="button">
              Bekijk de mogelijkheden voor een online keuring
            </a>
          </div>
        </div>
      </section>

      <section id="online-keuring" className="section soft">
        <div className="container">
          <p className="eyebrow">NIEUW BIJ KEURFIT · LANDELIJK</p>
          <h2 className="sectionTitle">Online CBR-rijbewijskeuring via videoconsult</h2>
          <p className="intro">
            Heeft het CBR u gevraagd een artsenformulier te laten invullen?
            Sommige medische beoordelingen kunnen op afstand plaatsvinden,
            als de verwijzing een algemeen keurend arts toestaat en lichamelijk
            onderzoek niet noodzakelijk is. Wij beoordelen dit vooraf per aanvraag.
          </p>
          <div className="cards">
            <article className="card">
              <div className="cardIcon">1</div>
              <h3>Voor welke onderwerpen?</h3>
              <p>Een online beoordeling kan afhankelijk van het CBR-formulier worden overwogen bij:</p>
              <ul>
                <li>Psychische aandoeningen</li>
                <li>Diabetes mellitus zonder neurologische schade</li>
                <li>Hart- en vaatziekten</li>
                <li>Epileptische aanvallen</li>
                <li>Ziekte van Ménière</li>
                <li>Chronische nierschade</li>
                <li>Flauwvallen</li>
                <li>Misvorming van hersenbloedvaten</li>
                <li>Medicijngebruik</li>
              </ul>
              <p><strong>Deze lijst is indicatief:</strong> niet elke aandoening of verwijzing is geschikt voor een videoconsult.</p>
            </article>
            <article className="card">
              <div className="cardIcon">2</div>
              <h3>Wanneer niet online?</h3>
              <p>Geen volledige online keuring voor:</p>
              <ul>
                <li>Standaard rijbewijskeuringen vanaf 75 jaar</li>
                <li>Combi-rijbewijskeuringen 75+</li>
                <li>Groot rijbewijs en taxipas</li>
                <li>Verwijzingen die een medisch specialist vereisen</li>
                <li>Situaties waarin lichamelijk onderzoek noodzakelijk is</li>
              </ul>
              <p>Als het videoconsult onvoldoende is, kan aanvullend onderzoek of een verwijzing nodig zijn.</p>
            </article>
            <article className="card">
              <div className="cardIcon">3</div>
              <h3>Zo bereidt u zich voor</h3>
              <ol>
                <li>Vul eerst uw Gezondheidsverklaring in bij het CBR.</li>
                <li>Controleer of uw verwijzing een algemeen keurend arts vraagt.</li>
                <li>Houd alle ZorgDomein-codes en CBR-documenten gereed.</li>
                <li>Zorg voor een identiteitsbewijs en actueel medicatieoverzicht.</li>
                <li>Gebruik een rustige ruimte met camera, microfoon en internet.</li>
              </ol>
              <p>Na een geschikte beoordeling kan het artsenverslag via ZorgDomein aan het CBR worden verstrekt. Het CBR beslist over de rijgeschiktheid.</p>
            </article>
          </div>
          <div className="notice" style={{ marginTop: "24px" }}>
            <strong>Online consult: tarief €49.</strong> De online afspraakmogelijkheid
            wordt geactiveerd zodra de benodigde intake, veilige videoverbinding en
            administratieve inrichting gereed zijn. Tot die tijd kunt u nog niet online boeken.
          </div>
          {ONLINE_BOOKING_READY && (
            <div className="buttons" style={{ marginTop: "20px" }}>
              <a href="#afspraak" className="button">Plan een online CBR-keuring</a>
            </div>
          )}
        </div>
      </section>

      {/* Bewaard voor de latere opening; nu niet gerenderd. */}
      {PHYSICAL_SERVICES_ENABLED && (
        <>
          <section id="fysiek-binnenkort" className="section">
            <div className="container">
              <p className="eyebrow">BINNENKORT IN NIJMEGEN</p>
              <h2 className="sectionTitle">Fysieke keuringen: binnenkort beschikbaar</h2>
              <p className="intro">
                De informatie en tarieven voor rijbewijskeuringen 75+, sportkeuringen,
                KNAF-keuringen en verzekeringskeuringen blijven hieronder staan.
                Deze afspraken zijn momenteel nog niet boekbaar bij KeurFit.
              </p>
            </div>
          </section>

          {/* RIJBEWIJSKEURINGEN */}

          <section id="rijbewijskeuringen" className="section">
            <div className="container">
              <p className="eyebrow">RIJBEWIJSKEURINGEN</p>

              <h2 className="sectionTitle">
                Rijbewijskeuring in Nijmegen: 75+, CBR en medische keuringen
              </h2>

              <p className="intro">
                Zoekt u een rijbewijskeuring in Nijmegen? KeurFit verzorgt onder meer
                de rijbewijskeuring voor 75-plussers en medische CBR-keuringen
                voor bestuurders jonger dan 75 jaar. U kunt eenvoudig online boeken.
                De verwijzing van het CBR bepaalt welk type arts uw keuring mag uitvoeren.
              </p>

              <div className="cards">
                <article className="card">
                  <div className="cardIcon">75</div>

                  <h3>75+ rijbewijskeuring</h3>

                  <p>
                    Moet u uw rijbewijs verlengen vanaf 75 jaar? Boek uw
                    rijbewijskeuring 75+ in Nijmegen bij KeurFit.
                  </p>

                  <strong>15 minuten · €55 </strong>
                  <p><strong>Heeft u 3 of meer ZorgDomein-codes?</strong> Boek dan de combikeuring van €75 (20 minuten).</p>

                  <br />

                  <a href="#voorbereiding-75">
                    Bekijk voorbereiding →
                  </a>
                  <div className="buttons" style={{ marginTop: "20px" }}>
                    <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
                  </div>
                </article>

                <article className="card">
                  <div className="cardIcon">3+</div>
                  <h3>Combi-rijbewijskeuring 75+</h3>
                  <p>Heeft u voor uw rijbewijskeuring 75+ drie of meer ZorgDomein-codes van het CBR ontvangen? Kies dan deze combikeuring.</p>
                  <strong>20 minuten · €75</strong>
                  <p>Boek deze combikeuring in plaats van de standaard 75+-keuring.</p>
                  <a href="#voorbereiding-75">Bekijk voorbereiding →</a>
                  <div className="buttons" style={{ marginTop: "20px" }}>
                    <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
                  </div>
                </article>

                <article className="card">
                  <div className="cardIcon">M</div>

                  <h3>Medische rijbewijskeuring tot 75 jaar</h3>

                  <p>
                    Medische rijbewijskeuring in Nijmegen voor bestuurders jonger dan 75 jaar
                    met een CBR-verwijzing voor een algemeen keurend arts.
                  </p>

                  <strong>15 minuten · €55</strong>

                  <br />

                  <a href="#voorbereiding-tot75">
                    Bekijk voorbereiding →
                  </a>
                  <div className="buttons" style={{ marginTop: "20px" }}>
                    <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
                  </div>
                </article>
              </div>

              <div className="notice">
                <strong>Let op:</strong> vraagt het CBR expliciet om een
                psychiater, neuroloog, oogarts, cardioloog, bedrijfsarts of
                andere specifieke specialist, dan moet de beoordeling door
                die arts worden uitgevoerd.
              </div>
            </div>
          </section>

          {/* OVERIGE KEURINGEN */}

          <section id="overige-keuringen" className="section soft">
            <div className="container">
              <p className="eyebrow">OVERIGE MEDISCHE KEURINGEN</p>

              <h2 className="sectionTitle">
                Sportkeuring, KNAF-keuring en verzekeringskeuring in Nijmegen
              </h2>

              <p className="intro">
                Naast rijbewijskeuringen kunt u bij KeurFit terecht voor
                basis sportkeuringen, KNAF-keuringen en
                verzekeringskeuringen.
              </p>

              <div className="cards">
                <article className="card">
                  <div className="cardIcon">S</div>

                  <h3>Basis sportkeuring</h3>

                  <p>
                    Medische basisbeoordeling voorafgaand aan sport,
                    sportdeelname of een sportevenement.
                  </p>

                  <strong>15 minuten · €60</strong>

                  <br />

                  <a href="#voorbereiding-sport">
                    Bekijk voorbereiding →
                  </a>
                  <div className="buttons" style={{ marginTop: "20px" }}>
                    <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
                  </div>
                </article>

                <article className="card">
                  <div className="cardIcon">K</div>

                  <h3>KNAF-keuring</h3>

                  <p>
                    Medische keuring voor deelname aan de autosport en de
                    aanvraag van een KNAF-licentie.
                  </p>

                  <strong>15 minuten · €60</strong>

                  <br />

                  <a href="#voorbereiding-knaf">
                    Bekijk voorbereiding →
                  </a>
                  <div className="buttons" style={{ marginTop: "20px" }}>
                    <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
                  </div>
                </article>

                <article className="card">
                  <div className="cardIcon">V</div>

                  <h3>Verzekeringskeuring</h3>

                  <p>
                    Medische keuring in het kader van een verzekering,
                    afhankelijk van de gevraagde beoordeling.
                  </p>

                  <strong>30 minuten</strong>

                  <br />

                  <a href="#voorbereiding-verzekering">
                    Bekijk voorbereiding →
                  </a>
                  <div className="buttons" style={{ marginTop: "20px" }}>
                    <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* CBR STAPPENPLAN */}

          <section id="voorbereiding" className="section">
            <div className="container">
              <p className="eyebrow">RIJBEWIJSKEURING</p>

              <h2 className="sectionTitle">
                Zo werkt uw rijbewijskeuring
              </h2>

              <p className="intro">
                Voor een rijbewijskeuring via het CBR doorloopt u eerst een
                aantal stappen. Zo voorkomt u dat tijdens de afspraak
                documenten of gegevens ontbreken.
              </p>

              <div className="steps">
                <div className="step">
                  <span>1</span>

                  <div>
                    <h3>Vul de Gezondheidsverklaring in</h3>

                    <p>
                      Start via Mijn CBR en vul daar uw Gezondheidsverklaring
                      in. Het CBR bepaalt vervolgens welke medische
                      beoordeling nodig is.
                    </p>

                    <a
                      href="https://www.cbr.nl/nl/rijbewijs-houden/nl/gezondheidsverklaring"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Naar informatie over de Gezondheidsverklaring →
                    </a>
                  </div>
                </div>

                <div className="step">
                  <span>2</span>

                  <div>
                    <h3>Ontvang uw verwijzing</h3>

                    <p>
                      Na beoordeling van uw Gezondheidsverklaring ontvangt u
                      van het CBR informatie over de benodigde keuring en,
                      indien van toepassing, ZorgDomein-code(s).
                    </p>
                  </div>
                </div>

                <div className="step">
                  <span>3</span>

                  <div>
                    <h3>Plan uw afspraak</h3>

                    <p>
                      Vervolgens kunt u een afspraak bij KeurFit plannen.
                      Kies direct online een beschikbaar moment in onze agenda.
                    </p>
                  </div>
                </div>

                <div className="step">
                  <span>4</span>

                  <div>
                    <h3>Bereid uw keuring voor</h3>

                    <p>
                      Controleer hieronder wat u voor uw type keuring moet
                      meenemen. Zo kunnen we de keuring tijdens uw afspraak
                      zo volledig mogelijk uitvoeren.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* WAT MOET U MEENEMEN */}

          <section className="section soft">
            <div className="container">
              <p className="eyebrow">GOED VOORBEREID</p>

              <h2 className="sectionTitle">
                Wat moet u meenemen?
              </h2>

              <p className="intro">
                De voorbereiding verschilt per keuring. Bekijk hieronder
                wat u voor uw afspraak nodig heeft.
              </p>

              {/* 75+ ALTIJD OPEN */}

              <div
                id="voorbereiding-75"
                className="card preparationOpen"
                style={{ marginBottom: "18px" }}
              >
                <div className="cardIcon">75</div>

                <h3>75+ rijbewijskeuring</h3>

                <p>
                  Heeft u de Gezondheidsverklaring ingevuld en heeft het CBR
                  u verwezen voor een 75+ keuring? Neem dan het volgende mee:
                </p>

                <ul>
                  <li>
                    <strong>Geldig identiteitsbewijs:</strong> paspoort,
                    ID-kaart of rijbewijs.
                  </li>

                  <li>
                    <strong>Alle ZorgDomein-codes van het CBR.</strong> Deze ontvangt
                    u nadat u de Gezondheidsverklaring heeft ingevuld en het
                    CBR uw aanvraag heeft verwerkt.
                  </li>

                  <li>
                    <strong>Actueel medicatieoverzicht van de apotheek.</strong>{" "}
                    Neem dit ook mee wanneer u op dit moment geen medicijnen
                    gebruikt.
                  </li>

                  <li>
                    <strong>Een kleine hoeveelheid verse urine.</strong> Vang
                    deze maximaal 2 uur vóór uw afspraak op en neem de urine
                    mee in een schoon, goed afgesloten potje.
                  </li>

                  <li>
                    <strong>Bril of contactlenzen</strong> wanneer u deze
                    gebruikt. Draagt u contactlenzen? Neem dan ook de sterkte
                    van uw lenzen mee.
                  </li>

                  <li>
                    <strong>Relevante medische informatie,</strong> bijvoorbeeld
                    een recente brief van uw behandelend specialist.
                  </li>
                </ul>
                <div className="buttons" style={{ marginTop: "20px" }}>
                  <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
                </div>
              </div>

              {/* TOT 75 INKLAPBAAR */}

              <details
                id="voorbereiding-tot75"
                className="preparationDetails"
              >
                <summary>
                  <div className="preparationSummaryLeft">
                    <div className="cardIcon">M</div>

                    <div>
                      <h3>Medische rijbewijskeuring tot 75 jaar</h3>
                      <p>Bekijk wat u moet meenemen</p>
                    </div>
                  </div>

                  <span className="preparationPlus">+</span>
                </summary>

                <div className="preparationContent">
                  <p>
                    Bent u door het CBR verwezen voor een medische
                    beoordeling? Neem dan het volgende mee:
                  </p>

                  <ol>
                    <li>
                      <strong>Geldig identiteitsbewijs.</strong>
                    </li>

                    <li>
                      <strong>
                        CBR-verwijsbrief met alle ZorgDomein-codes
                      </strong>{" "}
                      en eventuele papieren formulieren.
                    </li>

                    <li>
                      <strong>Actueel medicatieoverzicht</strong> als u
                      medicijnen gebruikt.
                    </li>

                    <li>
                      <strong>Bril of contactlenzen.</strong> Bij
                      contactlenzen neemt u ook de sterkte mee.
                    </li>

                    <li>
                      <strong>Relevante medische informatie,</strong>{" "}
                      bijvoorbeeld een recente specialistenbrief.
                    </li>
                  </ol>

                  <div className="notice">
                    <strong>Controleer uw CBR-verwijzing.</strong> Heeft u
                    meerdere ZorgDomein-codes ontvangen? Neem deze allemaal
                    mee.
                  </div>
                </div>
              </details>

              {/* SPORT INKLAPBAAR */}

              <details
                id="voorbereiding-sport"
                className="preparationDetails"
              >
                <summary>
                  <div className="preparationSummaryLeft">
                    <div className="cardIcon">S</div>

                    <div>
                      <h3>Basis sportkeuring</h3>
                      <p>Bekijk voorbereiding en download het formulier</p>
                    </div>
                  </div>

                  <span className="preparationPlus">+</span>
                </summary>

                <div className="preparationContent">
                  <p>
                    Voor de basis sportkeuring vragen we u vooraf onze
                    gezondheidsverklaring in te vullen. Download het
                    formulier, vul het thuis in en neem het ingevuld mee
                    naar uw afspraak.

                  </p>

                  <div className="buttons">
                    <a
                      href="/KeurFit-Gezondheidsverklaring-Sportkeuring.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button"
                    >
                      Download gezondheidsverklaring
                    </a>
                  </div>

                  <h3>Neem daarnaast mee:</h3>

              <ul>
                <li>
                  <strong>
                    Het volledig ingevulde KeurFit-formulier.
                  </strong>
                </li>

                <li>
                  <strong>Een geldig identiteitsbewijs.</strong>
                </li>

                <li>
                  <strong>Een actueel medicatieoverzicht.</strong>
                </li>

                <li>
                  <strong>Een kleine hoeveelheid verse urine.</strong>{" "}
                  Neem deze mee in een schoon en goed afgesloten potje.
                </li>

                <li>
                  <strong>Bril of contactlenzen</strong> indien van
                  toepassing. Bij contactlenzen bij voorkeur ook de
                  sterkte.
                </li>

                <li>
                  <strong>Relevante medische informatie,</strong>{" "}
                  bijvoorbeeld een recente brief van een behandelend
                  specialist.
                </li>
              </ul>

              <p>
                Heeft de sportbond, organisator of andere instantie een
                eigen medisch formulier? Neem dit dan ook mee naar de
                afspraak.
              </p>
            </div>
          </details>

          {/* KNAF INKLAPBAAR */}

          <details
            id="voorbereiding-knaf"
            className="preparationDetails"
          >
            <summary>
              <div className="preparationSummaryLeft">
                <div className="cardIcon">K</div>

                <div>
                  <h3>KNAF-keuring</h3>
                  <p>Bekijk voorbereiding en download het KNAF-formulier</p>
                </div>
              </div>

              <span className="preparationPlus">+</span>
            </summary>

            <div className="preparationContent">
              <p>
                Voor een KNAF-keuring gebruikt u het officiële
                KNAF-keuringsformulier. Download het formulier vooraf en
                vul het gedeelte dat voor de aanvrager/deelnemer bestemd
                is alvast thuis in.
              </p>

              <div className="buttons">
                <a
                  href="https://anyday-alaska-01.ams3.cdn.digitaloceanspaces.com/knaf/media/KNAF/2026/Keuringsformulier-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button"
                >
                  Download KNAF-keuringsformulier 2026
                </a>
              </div>

              <h3>Neem naar de afspraak mee:</h3>

              <ul>
                <li>
                  <strong>Het KNAF-keuringsformulier.</strong> Vul uw
                  eigen gedeelte vooraf zo volledig mogelijk in.
                </li>

                <li>
                  <strong>Een geldig identiteitsbewijs.</strong>
                </li>

                <li>
                  <strong>Een actueel medicatieoverzicht.</strong>
                </li>

                <li>
                  <strong>Een kleine hoeveelheid verse urine.</strong>{" "}
                  Neem deze mee in een schoon en goed afgesloten potje.
                </li>

                <li>
                  <strong>Bril of contactlenzen</strong> indien van
                  toepassing. Bij contactlenzen bij voorkeur ook de
                  sterkte.
                </li>

                <li>
                  <strong>Relevante medische informatie</strong> wanneer
                  dit voor de keuring van belang kan zijn.
                </li>
              </ul>

              <div className="notice">
                <strong>Let op:</strong> afhankelijk van het type
                KNAF-licentie kunnen aanvullende onderzoeken of
                documenten nodig zijn. Controleer daarom vooraf de eisen
                die voor uw licentie gelden.
              </div>
            </div>
          </details>

          {/* VERZEKERING INKLAPBAAR */}

          <details
            id="voorbereiding-verzekering"
            className="preparationDetails"
          >
            <summary>
              <div className="preparationSummaryLeft">
                <div className="cardIcon">V</div>

                <div>
                  <h3>Verzekeringskeuring</h3>
                  <p>Bekijk wat u moet meenemen</p>
                </div>
              </div>

              <span className="preparationPlus">+</span>
            </summary>

            <div className="preparationContent">
              <p>
                Bij een verzekeringskeuring bepaalt de verzekeraar welke
                informatie en onderzoeken nodig zijn.
              </p>

              <ul>
                <li>
                  <strong>Een geldig identiteitsbewijs.</strong>
                </li>

                <li>
                  <strong>
                    Alle formulieren en documenten van uw verzekeraar.
                  </strong>
                </li>

                <li>
                  <strong>Een actueel medicatieoverzicht</strong> indien
                  relevant voor de gevraagde keuring.
                </li>

                <li>
                  <strong>Relevante medische informatie</strong> wanneer
                  de verzekeraar hierom vraagt.
                </li>
              </ul>

              <p>
                Controleer vooraf goed welke formulieren uw verzekeraar
                heeft meegestuurd en neem deze mee naar de afspraak.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* CBR */}

      <section className="section dark">
        <div className="container">
          <p className="eyebrow light">CBR-KEURING</p>

          <h2 className="sectionTitle">
            Het CBR beslist over uw rijgeschiktheid
          </h2>

          <p
            className="intro"
            style={{ color: "#c7d9d1" }}
          >
            KeurFit verricht de medische beoordeling en rapporteert de
            relevante bevindingen. Het CBR neemt daarna de uiteindelijke
            beslissing over uw rijgeschiktheid.
          </p>
        </div>
      </section>

      {/* SPOEDKEURINGEN */}
      <section id="spoedkeuring" className="section soft">
        <div className="container">
          <p className="eyebrow">SPOEDKEURINGEN</p>
          <h2 className="sectionTitle">Spoedkeuring in Nijmegen: soms nog dezelfde dag</h2>
          <p className="intro">
            Spoedkeuringen op locatie zijn momenteel nog niet beschikbaar.
            Zodra de fysieke praktijk opent, vindt u hier de mogelijkheden.
          </p>
          <div className="card" style={{ maxWidth: "780px" }}>
            <h3>Spoedkeuringen: nog niet boekbaar</h3>
            <ul>
              <li>Standaard rijbewijskeuring 75+: vanaf €80 (geen combikeuring)</li>
              <li>Medische rijbewijskeuring tot 75 jaar: vanaf €80</li>
              <li>Basis sportkeuring of KNAF-keuring: vanaf €85</li>
            </ul>
            <p>
              Stuur via WhatsApp het type keuring, de gewenste datum en,
              bij een CBR-keuring, het aantal ZorgDomein-codes. Voor drie of meer codes is uitsluitend de reguliere combikeuring beschikbaar. Wij laten
              weten of een afspraak mogelijk is en bevestigen vooraf het tarief.
            </p>
            {false && SPOED_LINK ? (
              <div className="buttons" style={{ marginTop: "20px" }}>
                <a href={SPOED_LINK} className="button" target="_blank" rel="noopener noreferrer">
                  Vraag een spoedkeuring aan via WhatsApp
                </a>
              </div>
            ) : (
              <p><strong>Let op:</strong> spoedafspraken zijn nog niet beschikbaar.</p>
            )}
            <p style={{ marginTop: "16px", fontSize: "0.9rem" }}>
              Een afspraak is pas definitief na onze bevestiging. Een spoedkeuring
              versnelt niet automatisch de besluitvorming door het CBR.
            </p>
          </div>
        </div>
      </section>

      {/* TARIEVEN */}

      <section id="tarieven" className="section">
        <div className="container">
          <p className="eyebrow">TARIEVEN</p>

          <h2 className="sectionTitle">
            Kosten rijbewijskeuring en medische keuring in Nijmegen
          </h2>

          <p className="intro">
            Alle vermelde tarieven zijn consumentenprijzen inclusief btw,
            voor zover btw van toepassing is.
          </p>

          <div className="cards">
            <article className="card priceCard">
              <p className="smallTitle">RIJBEWIJSKEURING</p>

              <h3>75+ rijbewijskeuring</h3>

              <p className="price">€55</p>

              <p>15 minuten · 1–2 ZorgDomein-codes</p>

              <a href="#voorbereiding-75">
                Bekijk voorbereiding →
              </a>
              <div className="buttons" style={{ marginTop: "20px" }}>
                <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
              </div>
            </article>

            <article className="card priceCard">
              <p className="smallTitle">COMBI-RIJBEWIJSKEURING 75+</p>
              <h3>3 of meer ZorgDomein-codes</h3>
              <p className="price">€75</p>
              <p>20 minuten</p>
              <a href="#voorbereiding-75">Bekijk voorbereiding →</a>
              <div className="buttons" style={{ marginTop: "20px" }}>
                <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
              </div>
            </article>

            <article className="card priceCard featuredPrice">
              <p className="smallTitle">RIJBEWIJSKEURING</p>

              <h3>Medische keuring tot 75 jaar</h3>

              <p className="price">€55</p>

              <p>15 minuten</p>

              <a href="#voorbereiding-tot75">
                Bekijk voorbereiding →
              </a>
              <div className="buttons" style={{ marginTop: "20px" }}>
                <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
              </div>
            </article>

            <article className="card priceCard">
              <p className="smallTitle">SPORT</p>

              <h3>Basis sportkeuring</h3>

              <p className="price">€60</p>

              <p>15 minuten</p>

              <a href="#voorbereiding-sport">
                Bekijk voorbereiding →
              </a>
              <div className="buttons" style={{ marginTop: "20px" }}>
                <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
              </div>
            </article>

            <article className="card priceCard">
              <p className="smallTitle">AUTOSPORT</p>

              <h3>KNAF-keuring</h3>

              <p className="price">€60</p>

              <p>15 minuten</p>

              <a href="#voorbereiding-knaf">
                Bekijk voorbereiding →
              </a>
              <div className="buttons" style={{ marginTop: "20px" }}>
                <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
              </div>
            </article>
          </div>
          <div className="buttons" style={{ marginTop: "30px" }}>
            <a href="#fysiek-binnenkort" className="button secondary">Fysieke afspraken binnenkort</a>
          </div>
        </div>
      </section>

      {/* FAQ */}

      <section id="faq" className="section soft">
        <div className="container">
          <p className="eyebrow">VEELGESTELDE VRAGEN</p>

          <h2 className="sectionTitle">
            Veelgestelde vragen
          </h2>

          <div className="faq">
            <details>
              <summary>
                Wat moet ik meenemen naar een 75+ rijbewijskeuring?
              </summary>

              <p>
                Neem een geldig identiteitsbewijs, al uw ZorgDomein-codes,
                een actueel medicatieoverzicht van de apotheek, een
                kleine hoeveelheid verse urine van maximaal 2 uur oud,
                uw bril of gegevens over de sterkte van uw contactlenzen
                en relevante medische informatie mee. Neem het
                medicatieoverzicht ook mee wanneer u geen medicijnen
                gebruikt.
              </p>
            </details>

            <details>
              <summary>Wat als ik 3 of meer ZorgDomein-codes heb?</summary>
              <p>
                Boek dan de combi-rijbewijskeuring 75+ van €75 (20 minuten)
                in plaats van de standaard 75+-keuring van €55 (15 minuten).
                Neem alle ontvangen ZorgDomein-codes mee.
              </p>
            </details>

            <details>
              <summary>
                Waar krijg ik mijn ZorgDomein-code?
              </summary>

              <p>
                U start met het invullen van de Gezondheidsverklaring
                bij het CBR. Wanneer een medische keuring nodig is,
                ontvangt u van het CBR de benodigde verwijzing en
                ZorgDomein-code(s).
              </p>
            </details>

            <details>
              <summary>
                Wat moet ik meenemen als ik jonger ben dan 75 jaar?
              </summary>

              <p>
                Neem een geldig identiteitsbewijs, de volledige
                CBR-verwijsbrief met alle ZorgDomein-codes en eventuele
                papieren formulieren mee. Gebruikt u medicijnen? Neem
                dan ook een actueel medicatieoverzicht mee. Daarnaast
                neemt u uw bril of contactlenzen, de sterkte van uw
                lenzen en relevante medische informatie mee.
              </p>
            </details>

            <details>
              <summary>
                Moet ik urine meenemen?
              </summary>

              <p>
                Voor de 75+ rijbewijskeuring vragen we u een kleine
                hoeveelheid verse urine mee te nemen die maximaal 2 uur
                vóór de afspraak is opgevangen. Ook voor de basis
                sportkeuring en KNAF-keuring vragen we u verse urine
                mee te nemen.
              </p>
            </details>

            <details>
              <summary>
                Moet ik voor de sportkeuring vooraf een formulier invullen?
              </summary>

              <p>
                Ja. Download de KeurFit Gezondheidsverklaring voor de
                basis sportkeuring, vul deze vooraf volledig in en neem
                het formulier mee naar uw afspraak.
              </p>
            </details>

            <details>
              <summary>
                Welk formulier heb ik nodig voor een KNAF-keuring?
              </summary>

              <p>
                Gebruik het officiële KNAF-keuringsformulier voor 2026.
                Download het formulier vooraf en vul het gedeelte voor
                de aanvrager/deelnemer thuis alvast zo volledig mogelijk
                in. Neem het formulier vervolgens mee naar de keuring.
              </p>
            </details>

            <details>
              <summary>
                Hoe lang duurt een rijbewijskeuring?
              </summary>

              <p>
                Een standaard rijbewijskeuring duurt ongeveer 15 minuten.
                Voor de combi-rijbewijskeuring 75+ met drie of meer ZorgDomein-codes
                reserveren we 20 minuten.
              </p>
            </details>

            <details>
              <summary>
                Wie beslist uiteindelijk of ik rijgeschikt ben?
              </summary>

              <p>
                Het CBR neemt de uiteindelijke beslissing over uw
                rijgeschiktheid. KeurFit voert de medische beoordeling
                uit en rapporteert de relevante bevindingen.
              </p>
            </details>
          </div>
        </div>
      </section>

        </>
      )}

      <section id="online-voorbereiding" className="section">
        <div className="container">
          <p className="eyebrow">ZO WERKT HET</p>
          <h2 className="sectionTitle">Een online CBR-keuring aanvragen</h2>
          <div className="steps">
            <div className="step"><span>1</span><div><h3>Ontvang uw CBR-verwijzing</h3><p>Vul de Gezondheidsverklaring in via het CBR en wacht op uw verwijzing en eventuele ZorgDomein-code.</p></div></div>
            <div className="step"><span>2</span><div><h3>Laat uw formulier beoordelen</h3><p>Niet ieder artsenformulier kan online. Wij controleren of een algemeen keurend arts bevoegd is en of lichamelijk onderzoek achterwege kan blijven.</p></div></div>
            <div className="step"><span>3</span><div><h3>Videoconsult</h3><p>Als de aanvraag geschikt is, vindt het consult plaats via een beveiligde videoverbinding. Houd uw identiteitsbewijs, verwijzing en medicatieoverzicht gereed.</p></div></div>
            <div className="step"><span>4</span><div><h3>Rapportage aan het CBR</h3><p>De arts verwerkt de bevindingen via de daarvoor beschikbare route. Het CBR beslist over uw rijgeschiktheid.</p></div></div>
          </div>
        </div>
      </section>

      <section id="online-faq" className="section soft">
        <div className="container">
          <p className="eyebrow">VEELGESTELDE VRAGEN</p>
          <h2 className="sectionTitle">Veelgestelde vragen over online CBR-keuringen</h2>
          <div className="faq">
            <details><summary>Kan iedere CBR-keuring via videoconsult?</summary><p>Nee. Dat hangt af van de verwijzing, het type artsenformulier en de vraag of lichamelijk onderzoek noodzakelijk is. Wij beoordelen dit vooraf.</p></details>
            <details><summary>Kan ik een online CBR-keuring aanvragen vanuit heel Nederland?</summary><p>Ja, voor aanvragen die geschikt zijn voor een videoconsult. U hoeft daarvoor niet naar een spreekkamer te reizen.</p></details>
            <details><summary>Wat heb ik nodig voor een online keuring?</summary><p>Uw CBR-verwijzing, alle relevante ZorgDomein-codes, een geldig identiteitsbewijs, een actueel medicatieoverzicht en een apparaat met camera en microfoon.</p></details>
            <details><summary>Wie beslist of ik mijn rijbewijs mag houden?</summary><p>Het CBR neemt de uiteindelijke beslissing over uw rijgeschiktheid. De keurend arts verstrekt een medische beoordeling.</p></details>
          </div>
        </div>
      </section>

    {/* AFSPRAAK MAKEN */}

<section id="afspraak" className="section appointment">
  <div className="container">
    <p className="eyebrow">AFSPRAAK MAKEN</p>

    <h2 className="sectionTitle">
      Plan uw afspraak bij KeurFit
    </h2>

    <p className="intro">
      Vraag hieronder uw online CBR-keuring aan. Wij beoordelen eerst of uw
      verwijzing geschikt is voor een videoconsult. Het tarief bedraagt €49
      wanneer uw aanvraag wordt goedgekeurd.
    </p>

    <HomepageIntake />
  </div>
</section>

      {/* Bestaande lokale SEO-informatie blijft in de code voor later. */}
      {PHYSICAL_SERVICES_ENABLED && (
        <>
      {/* AANVULLENDE VEELGESTELDE ZOEKVRAGEN */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">INFORMATIE OVER MEDISCHE KEURINGEN</p>
          <h2 className="sectionTitle">Veelgestelde vragen over een rijbewijskeuring in Nijmegen</h2>
          <div className="faq">
            <details>
              <summary>Wat kost een rijbewijskeuring 75+ in Nijmegen?</summary>
              <p>Bij KeurFit kost een standaard rijbewijskeuring 75+ €55 en duurt deze ongeveer 15 minuten. Heeft u drie of meer ZorgDomein-codes, dan boekt u de combikeuring van €75 en 20 minuten.</p>
            </details>
            <details>
              <summary>Kan ik snel een CBR-keuring in Nijmegen plannen?</summary>
              <p>Online CBR-keuringen worden voorbereid. Fysieke afspraken en spoedkeuringen in Nijmegen zijn nog niet boekbaar.</p>
            </details>
            <details>
              <summary>Kan ik een CBR-keuring laten uitvoeren zonder verwijzing?</summary>
              <p>Voor een CBR-keuring is de informatie in uw CBR-verwijzing leidend. Controleer eerst welke keuring en welk type arts het CBR vraagt. Het CBR beslist uiteindelijk over uw rijgeschiktheid.</p>
            </details>
          </div>
        </div>
      </section>

        </>
      )}

      {/* FOOTER */}

      <footer>
        <div className="container footer">
          {/* KEURFIT */}

          <div>
            <a href="/" className="footerWordmark" aria-label="KeurFit — naar de homepage">
              <span className="footerWordmarkKeur">Keur</span><span className="footerWordmarkFit">Fit</span>
            </a>

            <p>
              Online CBR-rijbewijskeuringen via videoconsult door een
              BIG-geregistreerd arts, voor geschikte aanvragen in heel Nederland.
            </p>
          </div>

          {/* BEDRIJFSGEGEVENS */}

          <div>
            <strong>KeurFit</strong>

            <p>Onderdeel van AestheFit</p>
            <p>KVK: 99164752</p>
            <p>BTW-id: NL005374477B91</p>
            {PHYSICAL_SERVICES_ENABLED && <p>Nijmegen</p>}
          </div>

          {/* NAVIGATIE */}

          <div>
            <strong>Navigatie</strong>

            <a href="#online-keuring">Online CBR-keuring</a>
            <a href="#online-voorbereiding">Voorbereiding</a>
            <a href="#online-faq">Veelgestelde vragen</a>
            <a href="#afspraak">Afspraak maken</a>
            {PHYSICAL_SERVICES_ENABLED && (
              <>
                <a href="#rijbewijskeuringen">Rijbewijskeuringen</a>
                <a href="#overige-keuringen">Overige keuringen</a>
                <a href="#tarieven">Tarieven</a>
                <a href="#spoedkeuring">Spoedkeuringen</a>
              </>
            )}
          </div>

          {/* INFORMATIE */}

          <div>
            <strong>Informatie</strong>

            <a href="/privacy">
              Privacyverklaring
            </a>

            <a href="/algemene-voorwaarden">
              Algemene voorwaarden
            </a>

            <a href="/klachtenregeling">
              Klachtenregeling
            </a>

            <a href="/cookies">
              Cookiebeleid
            </a>
          </div>
        </div>

        <div className="copyright">
          © 2026 KeurFit · onderdeel van AestheFit
        </div>
      </footer>
    </main>
  );
}
