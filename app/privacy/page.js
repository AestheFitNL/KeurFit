import Image from "next/image";

export const metadata = {
  title: "Privacyverklaring",
  description:
    "Privacyverklaring van KeurFit over de verwerking, bescherming en bewaring van persoonsgegevens en medische gegevens bij online CBR-rijbewijskeuringen.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacyverklaring | KeurFit",
    description:
      "Informatie over privacy, medische persoonsgegevens en gegevensbescherming bij KeurFit.",
    url: "https://keurfit.nl/privacy",
    type: "website",
    locale: "nl_NL",
    siteName: "KeurFit",
  },
};

export default function PrivacyPage() {
  return (
    <main>
      <header className="header">
        <div className="container nav">
          <a
            href="/"
            className="brandLogo"
            aria-label="KeurFit home"
          >
            <Image
              src="/keurfit-logo.png"
              alt="KeurFit"
              width={220}
              height={220}
              className="headerLogo"
            />
          </a>

          <nav>
            <a href="/">← Terug naar KeurFit</a>
          </nav>
        </div>
      </header>

      <section className="section">
        <div className="container legalPage">
          <p className="eyebrow">
            JURIDISCHE INFORMATIE
          </p>

          <h1 className="sectionTitle">
            Privacyverklaring
          </h1>

          <p className="intro">
            KeurFit hecht grote waarde aan de bescherming van
            uw privacy en medische persoonsgegevens. Wij gaan
            zorgvuldig en vertrouwelijk om met de informatie
            die u aan ons verstrekt. In deze privacyverklaring
            leggen wij uit welke persoonsgegevens wij verwerken,
            voor welke doeleinden wij dit doen, met wie gegevens
            kunnen worden gedeeld, hoe lang wij gegevens bewaren
            en welke rechten u heeft.
          </p>

          <div className="legalContent">
            <h2>1. Verwerkingsverantwoordelijke</h2>

            <p>
              KeurFit is een handelsnaam waaronder AestheFit
              medische keuringen en medische beoordelingen
              aanbiedt. AestheFit is verantwoordelijk voor
              de verwerking van persoonsgegevens die binnen
              de eigen dienstverlening van KeurFit plaatsvindt.
            </p>

            <p>
              <strong>Handelsnaam:</strong> KeurFit
              <br />

              <strong>Onderneming:</strong> AestheFit
              <br />

              <strong>KvK-nummer:</strong> 99164752
              <br />

              <strong>BTW-id:</strong> NL005374477B91
              <br />

              <strong>E-mailadres:</strong>{" "}
              <a href="mailto:info@keurfit.nl">
                info@keurfit.nl
              </a>
              <br />

              <strong>Website:</strong>{" "}
              <a href="https://keurfit.nl">
                www.keurfit.nl
              </a>
            </p>

            <p>
              De medische dienstverlening wordt uitgevoerd
              door een BIG-geregistreerd arts, die gebonden
              is aan de toepasselijke professionele
              geheimhoudingsverplichtingen.
            </p>

            <p>
              Voor vragen over deze privacyverklaring of
              de verwerking van uw persoonsgegevens kunt
              u contact opnemen via{" "}
              <a href="mailto:info@keurfit.nl">
                info@keurfit.nl
              </a>.
            </p>

            <h2>2. Toepasselijkheid van deze privacyverklaring</h2>

            <p>
              Deze privacyverklaring is van toepassing op
              de verwerking van persoonsgegevens in het
              kader van de dienstverlening van KeurFit.
            </p>

            <p>
              Hieronder vallen onder andere:
            </p>

            <ul>
              <li>Het bezoeken van de website.</li>

              <li>
                Het indienen van een aanvraag voor een
                online medische keuring.
              </li>

              <li>
                Het beoordelen van een intakeaanvraag.
              </li>

              <li>
                Het plannen en bevestigen van afspraken.
              </li>

              <li>
                Het uitvoeren van online CBR-keuringen.
              </li>

              <li>
                Het verwerken van medische informatie.
              </li>

              <li>
                Het opstellen van medische rapportages.
              </li>

              <li>
                Betalingen en financiële administratie.
              </li>

              <li>
                Communicatie met cliënten.
              </li>

              <li>
                Het behandelen van vragen, verzoeken
                en klachten.
              </li>
            </ul>

            <p>
              Externe organisaties die zelfstandig
              verantwoordelijk zijn voor de verwerking
              van persoonsgegevens kunnen eigen
              privacyverklaringen hanteren.
            </p>

            <h2>3. Welke persoonsgegevens verwerken wij?</h2>

            <p>
              Welke persoonsgegevens worden verwerkt,
              hangt af van uw aanvraag, de aard van
              de medische beoordeling en de informatie
              die daarvoor noodzakelijk is.
            </p>

            <h3>3.1 Persoonlijke gegevens</h3>

            <ul>
              <li>Voornaam en achternaam.</li>

              <li>Geboortedatum.</li>

              <li>Geslacht, indien relevant.</li>

              <li>Adresgegevens, indien noodzakelijk.</li>

              <li>E-mailadres.</li>

              <li>Telefoonnummer.</li>

              <li>
                Overige identificerende gegevens voor
                zover deze noodzakelijk en toegestaan zijn.
              </li>
            </ul>

            <h3>3.2 Aanvraag- en afspraakgegevens</h3>

            <ul>
              <li>Datum van uw aanvraag.</li>

              <li>Type aangevraagde medische keuring.</li>

              <li>Voorkeuren voor een afspraak.</li>

              <li>Datum en tijdstip van uw afspraak.</li>

              <li>Status van uw aanvraag.</li>

              <li>Status van uw afspraak.</li>

              <li>Correspondentie over uw aanvraag.</li>

              <li>
                Technische gegevens die nodig zijn
                voor deelname aan het videoconsult.
              </li>
            </ul>

            <h3>3.3 Medische persoonsgegevens</h3>

            <p>
              Afhankelijk van de medische beoordeling
              kunnen wij onder andere de volgende
              gezondheidsgegevens verwerken:
            </p>

            <ul>
              <li>Medische voorgeschiedenis.</li>

              <li>Relevante diagnoses en aandoeningen.</li>

              <li>Huidige en eerdere klachten.</li>

              <li>Medicatiegebruik.</li>

              <li>Relevante medische behandelingen.</li>

              <li>Uitslagen van medische onderzoeken.</li>

              <li>
                Informatie over lichamelijk of aanvullend
                onderzoek, indien relevant.
              </li>

              <li>
                Informatie uit gezondheidsvragenlijsten.
              </li>

              <li>
                Relevante correspondentie van andere
                zorgverleners.
              </li>

              <li>
                Medische bevindingen tijdens het
                videoconsult.
              </li>

              <li>
                Medische conclusies en rapportages.
              </li>
            </ul>

            <h3>3.4 CBR-gegevens</h3>

            <ul>
              <li>CBR-verwijzingen.</li>

              <li>ZorgDomein-codes.</li>

              <li>CBR-artsenformulieren.</li>

              <li>
                Gegevens over het doel van de
                medische beoordeling.
              </li>

              <li>
                Informatie die noodzakelijk is
                voor de medische rapportage.
              </li>
            </ul>

            <h3>3.5 Financiële en administratieve gegevens</h3>

            <ul>
              <li>Het overeengekomen consulttarief.</li>

              <li>Betaalstatus.</li>

              <li>Betalingsreferenties.</li>

              <li>Transactienummers.</li>

              <li>Factuurgegevens.</li>

              <li>Datum van betaling.</li>

              <li>Eventuele terugbetalingen.</li>

              <li>
                Overige gegevens die noodzakelijk
                zijn voor de financiële administratie.
              </li>
            </ul>

            <h3>3.6 Technische gegevens</h3>

            <p>
              Bij het bezoeken en gebruiken van de website
              kunnen technische gegevens worden verwerkt,
              waaronder:
            </p>

            <ul>
              <li>IP-adres.</li>

              <li>Type browser.</li>

              <li>Besturingssysteem.</li>

              <li>Type apparaat.</li>

              <li>Datum en tijdstip van een verzoek.</li>

              <li>Technische foutmeldingen.</li>

              <li>Beveiligings- en toegangslogboeken.</li>

              <li>
                Gegevens die noodzakelijk zijn voor
                de technische werking van de website.
              </li>
            </ul>

            <h2>4. Hoe verkrijgen wij uw persoonsgegevens?</h2>

            <p>
              Wij verkrijgen persoonsgegevens voornamelijk
              rechtstreeks van u, bijvoorbeeld wanneer u:
            </p>

            <ul>
              <li>Een intakeformulier invult.</li>

              <li>Een afspraak aanvraagt.</li>

              <li>Contact met ons opneemt.</li>

              <li>Een betaling verricht.</li>

              <li>Deelneemt aan een videoconsult.</li>

              <li>Medische documenten verstrekt.</li>

              <li>Een vraag of klacht indient.</li>
            </ul>

            <p>
              Daarnaast kunnen wij, wanneer dit noodzakelijk
              en rechtmatig is, informatie verkrijgen via
              ZorgDomein, het CBR, andere betrokken
              zorgverleners of externe dienstverleners.
            </p>

            <p>
              Wanneer voor het opvragen van medische
              informatie uw toestemming noodzakelijk is,
              wordt deze vooraf gevraagd.
            </p>

            <h2>5. Bijzondere persoonsgegevens</h2>

            <p>
              Gezondheidsgegevens zijn bijzondere
              persoonsgegevens in de zin van artikel 9
              van de Algemene verordening
              gegevensbescherming (AVG).
            </p>

            <p>
              Voor de verwerking van gezondheidsgegevens
              gelden aanvullende wettelijke voorwaarden
              en waarborgen.
            </p>

            <p>
              KeurFit verwerkt gezondheidsgegevens
              uitsluitend voor zover dit noodzakelijk
              en rechtmatig is voor onder andere:
            </p>

            <ul>
              <li>
                De voorafgaande medische beoordeling
                van een aanvraag.
              </li>

              <li>
                Het uitvoeren van een medische keuring.
              </li>

              <li>
                Het beoordelen van medische informatie.
              </li>

              <li>
                Medische verslaglegging.
              </li>

              <li>
                Het opstellen van een medische rapportage.
              </li>

              <li>
                Het nakomen van toepasselijke wettelijke
                en professionele verplichtingen.
              </li>
            </ul>

            <p>
              Medische gegevens worden niet gebruikt
              voor gepersonaliseerde advertenties of
              verkocht aan commerciële partijen.
            </p>

            <h2>6. Rechtsgrondslagen voor verwerking</h2>

            <p>
              KeurFit verwerkt persoonsgegevens uitsluitend
              wanneer daarvoor een geldige rechtsgrondslag
              bestaat.
            </p>

            <p>
              Afhankelijk van het doel van de verwerking
              kunnen wij gebruikmaken van de volgende
              rechtsgrondslagen uit artikel 6 AVG.
            </p>

            <h3>6.1 Uitvoering van een overeenkomst</h3>

            <p>
              Artikel 6, eerste lid, onder b, AVG.
              Persoonsgegevens kunnen worden verwerkt
              wanneer dit noodzakelijk is voor het
              uitvoeren van een overeenkomst met u of
              voor het nemen van maatregelen op uw
              verzoek voorafgaand aan het sluiten
              van een overeenkomst.
            </p>

            <p>
              Dit kan bijvoorbeeld betrekking hebben
              op het beoordelen van een aanvraag,
              plannen van een afspraak en uitvoeren
              van de overeengekomen dienstverlening.
            </p>

            <h3>6.2 Wettelijke verplichting</h3>

            <p>
              Artikel 6, eerste lid, onder c, AVG.
              Bepaalde persoonsgegevens worden verwerkt
              wanneer dit noodzakelijk is om te voldoen
              aan een wettelijke verplichting.
            </p>

            <p>
              Hieronder kunnen verplichtingen vallen
              op het gebied van medische verslaglegging,
              financiële administratie, identificatie
              en toepasselijke zorgwetgeving.
            </p>

            <h3>6.3 Gerechtvaardigd belang</h3>

            <p>
              Artikel 6, eerste lid, onder f, AVG.
              Persoonsgegevens kunnen worden verwerkt
              wanneer dit noodzakelijk is voor een
              gerechtvaardigd belang van KeurFit of
              een derde, mits uw belangen en
              fundamentele rechten niet zwaarder wegen.
            </p>

            <p>
              Dit kan bijvoorbeeld betrekking hebben op
              websitebeveiliging, fraudepreventie,
              bescherming van systemen, behandeling
              van juridische aanspraken en verbetering
              van de technische dienstverlening.
            </p>

            <h3>6.4 Toestemming</h3>

            <p>
              Artikel 6, eerste lid, onder a, AVG.
              Wanneer voor een specifieke verwerking
              uw toestemming noodzakelijk is, wordt
              deze vooraf gevraagd.
            </p>

            <p>
              U kunt gegeven toestemming te allen
              tijde intrekken. Intrekking heeft geen
              gevolgen voor de rechtmatigheid van
              verwerkingen die vóór de intrekking
              hebben plaatsgevonden.
            </p>

            <h3>6.5 Aanvullende grondslag voor gezondheidsgegevens</h3>

            <p>
              Naast een rechtsgrondslag uit artikel 6 AVG
              is voor de verwerking van gezondheidsgegevens
              een toepasselijke uitzondering op het
              verwerkingsverbod uit artikel 9 AVG vereist.
            </p>

            <p>
              Voor medische beoordelingen kan onder
              meer artikel 9, tweede lid, onder h, AVG
              van toepassing zijn, voor zover de
              verwerking noodzakelijk is voor de
              betreffende medische dienstverlening
              en plaatsvindt onder de verantwoordelijkheid
              van een beroepsbeoefenaar met een
              toepasselijke geheimhoudingsplicht.
            </p>

            <p>
              Daarnaast kunnen andere wettelijke
              uitzonderingen van toepassing zijn,
              bijvoorbeeld wanneer uitdrukkelijke
              toestemming vereist is of verwerking
              noodzakelijk is voor de instelling,
              uitoefening of onderbouwing van een
              rechtsvordering.
            </p>

            <h2>7. Doeleinden van de gegevensverwerking</h2>

            <p>
              Wij verwerken persoonsgegevens voor
              specifieke en gerechtvaardigde doeleinden,
              waaronder:
            </p>

            <ul>
              <li>
                Het ontvangen en beoordelen van
                intakeaanvragen.
              </li>

              <li>
                Het beoordelen van de geschiktheid
                voor een online medische keuring.
              </li>

              <li>
                Het plannen en bevestigen van afspraken.
              </li>

              <li>
                Het vaststellen van uw identiteit.
              </li>

              <li>
                Het uitvoeren van medische beoordelingen.
              </li>

              <li>
                Het verwerken van CBR-artsenformulieren.
              </li>

              <li>
                Het opstellen en verstrekken van
                medische rapportages.
              </li>

              <li>
                Het voeren van noodzakelijke
                medische verslaglegging.
              </li>

              <li>
                Het verwerken van betalingen
                en terugbetalingen.
              </li>

              <li>
                Het voeren van de financiële
                administratie.
              </li>

              <li>
                Het versturen van afspraakbevestigingen,
                betaallinks en praktische instructies.
              </li>

              <li>
                Het beantwoorden van vragen en
                behandelen van klachten.
              </li>

              <li>
                Het beveiligen en onderhouden van
                de website en administratieve systemen.
              </li>

              <li>
                Het voldoen aan toepasselijke
                wettelijke verplichtingen.
              </li>

              <li>
                Het beschermen van gerechtvaardigde
                juridische belangen.
              </li>
            </ul>

            <h2>8. Intakeformulier en online aanvragen</h2>

            <p>
              Wanneer u via onze website een aanvraag
              voor een online CBR-keuring indient,
              verwerken wij de gegevens die noodzakelijk
              zijn om uw aanvraag te beoordelen.
            </p>

            <p>
              Uw aanvraag wordt gebruikt om vast te
              stellen of de gevraagde medische
              beoordeling geschikt is voor een
              videoconsult.
            </p>

            <p>
              De aanvraag wordt inhoudelijk beoordeeld
              door een arts. Een aanvraag leidt niet
              automatisch tot een medische goedkeuring
              of definitieve afspraak.
            </p>

            <p>
              Indien uw aanvraag geschikt wordt geacht,
              kunnen uw gegevens worden gebruikt voor
              het plannen van de afspraak, het aanmaken
              van een betalingsverzoek en het versturen
              van de benodigde bevestigingen.
            </p>

            <p>
              Wij vragen u uitsluitend informatie te
              verstrekken die relevant is voor de
              aangevraagde medische beoordeling.
            </p>

            <h2>9. Identiteitscontrole en BSN</h2>

            <p>
              Voor een zorgvuldige medische beoordeling
              kan het noodzakelijk zijn uw identiteit
              vast te stellen.
            </p>

            <p>
              Tijdens het videoconsult kan de arts u
              verzoeken een geldig identiteitsbewijs
              te tonen.
            </p>

            <p>
              Gegevens van identiteitsdocumenten worden
              uitsluitend verwerkt voor zover dit
              noodzakelijk en wettelijk toegestaan is.
            </p>

            <p>
              KeurFit maakt niet standaard een volledige
              kopie van uw identiteitsbewijs.
            </p>

            <p>
              Het burgerservicenummer (BSN) wordt
              uitsluitend verwerkt wanneer daarvoor
              een specifieke wettelijke bevoegdheid
              of verplichting bestaat.
            </p>

            <p>
              Wij verzoeken u geen kopieën van
              identiteitsbewijzen of BSN-gegevens
              via gewone e-mail te versturen,
              tenzij hiervoor een passende en
              rechtmatige procedure is afgesproken.
            </p>

            <h2>10. Medische verslaglegging</h2>

            <p>
              De arts legt de medische informatie
              en bevindingen vast die noodzakelijk
              zijn voor een zorgvuldige uitvoering
              en verantwoording van de medische
              beoordeling.
            </p>

            <p>
              Voor medische keuringen kunnen andere
              wettelijke regels gelden dan voor een
              reguliere geneeskundige
              behandelingsovereenkomst.
            </p>

            <p>
              De aard en omvang van de medische
              verslaglegging worden daarom afgestemd
              op het doel van de keuring en de
              toepasselijke wettelijke en
              professionele verplichtingen.
            </p>

            <p>
              Medische verslaglegging wordt niet
              gebruikt voor commerciële doeleinden
              die losstaan van de oorspronkelijke
              medische beoordeling.
            </p>

            <h2>11. Medische rapportage aan het CBR</h2>

            <p>
              Wanneer u een medische beoordeling
              aanvraagt in het kader van een
              CBR-verwijzing, kan het noodzakelijk
              zijn medische informatie aan het CBR
              te verstrekken.
            </p>

            <p>
              De keurend arts verwerkt uitsluitend
              de medische informatie die relevant
              en noodzakelijk is voor het betreffende
              artsenformulier en het doel van
              de beoordeling.
            </p>

            <p>
              Indien van toepassing vindt de
              rapportage plaats via ZorgDomein
              of een andere daarvoor toegestane route.
            </p>

            <p>
              Voorafgaand aan de verstrekking wordt
              rekening gehouden met de toepasselijke
              wettelijke regels, het medisch
              beroepsgeheim en eventuele vereisten
              voor toestemming, inzage of andere
              rechten van de cliënt.
            </p>

            <p>
              Het CBR verwerkt de ontvangen informatie
              voor zijn eigen wettelijke taken en
              is voor die verwerking zelfstandig
              verwerkingsverantwoordelijke.
            </p>

            <p>
              Meer informatie over de verwerking
              van persoonsgegevens door het CBR
              vindt u op{" "}
              <a
                href="https://www.cbr.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.cbr.nl
              </a>.
            </p>

            <h2>12. Medisch beroepsgeheim</h2>

            <p>
              De arts is gebonden aan het medisch
              beroepsgeheim en de toepasselijke
              professionele geheimhoudingsverplichtingen.
            </p>

            <p>
              Medische informatie wordt uitsluitend
              toegankelijk gemaakt voor personen
              die deze informatie nodig hebben
              voor hun rechtmatige werkzaamheden.
            </p>

            <p>
              Medische gegevens worden niet zonder
              geldige grondslag verstrekt aan
              werkgevers, familieleden, verzekeraars
              of andere derden.
            </p>

            <p>
              Wanneer verstrekking aan een derde
              noodzakelijk is, wordt beoordeeld
              of deze verstrekking rechtmatig is
              en verenigbaar is met het medisch
              beroepsgeheim.
            </p>

            <h2>13. Externe dienstverleners</h2>

            <p>
              Voor de technische en administratieve
              uitvoering van onze dienstverlening
              maakt KeurFit gebruik van externe
              dienstverleners.
            </p>

            <p>
              Afhankelijk van hun werkzaamheden
              kunnen deze organisaties optreden
              als verwerker, subverwerker of
              zelfstandig verwerkingsverantwoordelijke.
            </p>

            <p>
              Wanneer een dienstverlener namens
              KeurFit persoonsgegevens verwerkt,
              moeten de toepasselijke verplichtingen
              uit artikel 28 AVG worden nageleefd.
            </p>

            <h3>13.1 Google Firebase</h3>

            <p>
              KeurFit gebruikt Google Firebase voor
              onderdelen van de digitale infrastructuur,
              waaronder het verwerken en beheren van
              aanvragen, afspraken en administratieve
              gegevens.
            </p>

            <p>
              Afhankelijk van de gebruikte functies
              kunnen onder andere contactgegevens,
              aanvraaggegevens, afspraakgegevens,
              betaalstatussen en technische gegevens
              binnen deze infrastructuur worden verwerkt.
            </p>

            <p>
              Voor zover binnen een aanvraag
              gezondheidsgegevens worden verstrekt,
              kunnen ook deze gegevens onderdeel
              zijn van de verwerking.
            </p>

            <p>
              Meer informatie over privacy bij Firebase:
              {" "}
              <a
                href="https://firebase.google.com/support/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Firebase Privacy and Security
              </a>.
            </p>

            <h3>13.2 Vercel</h3>

            <p>
              De website van KeurFit wordt gehost
              via Vercel.
            </p>

            <p>
              Vercel kan technische gegevens verwerken
              die noodzakelijk zijn voor het beschikbaar
              stellen, beveiligen en functioneren
              van de website.
            </p>

            <p>
              Wanneer u gebruikmaakt van een
              intakeformulier of andere online
              functionaliteit, kunnen de betreffende
              gegevens via de technische infrastructuur
              van de website worden verwerkt.
            </p>

            <p>
              Meer informatie:
              {" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacyverklaring van Vercel
              </a>.
            </p>

            <h3>13.3 Mollie</h3>

            <p>
              Voor online betalingen maakt KeurFit
              gebruik van Mollie.
            </p>

            <p>
              Mollie verwerkt persoonsgegevens die
              noodzakelijk zijn voor het uitvoeren,
              controleren en administreren van
              betalingen en eventuele terugbetalingen.
            </p>

            <p>
              KeurFit ontvangt onder andere informatie
              over de betaalstatus, betalingsreferentie,
              het betaalde bedrag en de datum van betaling.
            </p>

            <p>
              Volledige betaalkaartgegevens en
              persoonlijke inloggegevens van uw bank
              worden niet door KeurFit opgevraagd
              of opgeslagen.
            </p>

            <p>
              Omdat KeurFit onderdeel is van AestheFit,
              kan de naam AestheFit zichtbaar zijn
              tijdens het betalingsproces of op
              betalingsbevestigingen.
            </p>

            <p>
              Meer informatie:
              {" "}
              <a
                href="https://www.mollie.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacyverklaring van Mollie
              </a>.
            </p>

            <h3>13.4 Zoom</h3>

            <p>
              KeurFit gebruikt Zoom voor het
              organiseren en uitvoeren van
              medische videoconsulten.
            </p>

            <p>
              Bij het gebruik van Zoom kunnen
              onder andere de volgende gegevens
              worden verwerkt:
            </p>

            <ul>
              <li>Naam of weergegeven deelnemersnaam.</li>

              <li>Vergaderidentificatie.</li>

              <li>Datum en tijdstip van het consult.</li>

              <li>Technische verbindingsgegevens.</li>

              <li>IP-adres en apparaatgegevens.</li>

              <li>
                Audio- en videogegevens die nodig
                zijn voor het videoconsult.
              </li>
            </ul>

            <p>
              Tijdens een medisch videoconsult
              kunnen gezondheidsgegevens via de
              videoverbinding worden besproken.
            </p>

            <p>
              KeurFit maakt niet standaard
              opnamen van videoconsulten.
            </p>

            <p>
              Omdat KeurFit onderdeel is van
              AestheFit, kan de naam AestheFit
              zichtbaar zijn in de digitale
              vergaderomgeving.
            </p>

            <p>
              Meer informatie:
              {" "}
              <a
                href="https://www.zoom.com/en/trust/privacy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacyverklaring van Zoom
              </a>.
            </p>

            <h3>13.5 ZorgDomein</h3>

            <p>
              KeurFit kan gebruikmaken van ZorgDomein
              voor het raadplegen en verwerken van
              digitale CBR-artsenformulieren en
              het verstrekken van medische rapportages.
            </p>

            <p>
              Hierbij kunnen identificerende gegevens,
              ZorgDomein-codes, medische informatie
              en relevante keuringsbevindingen
              worden verwerkt.
            </p>

            <p>
              Meer informatie over ZorgDomein:
              {" "}
              <a
                href="https://zorgdomein.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.zorgdomein.com
              </a>.
            </p>

            <h3>13.6 Zakelijke e-maildienstverlening</h3>

            <p>
              Voor zakelijke e-mailcommunicatie
              maakt KeurFit gebruik van externe
              e-mailinfrastructuur, waaronder
              mijn.host.
            </p>

            <p>
              Hierbij kunnen contactgegevens,
              e-mailadressen, berichtinhoud en
              technische gegevens worden verwerkt.
            </p>

            <p>
              E-mail wordt onder andere gebruikt
              voor ontvangstbevestigingen,
              afspraakbevestigingen, betaallinks,
              praktische instructies en het
              beantwoorden van vragen.
            </p>

            <p>
              Meer informatie:
              {" "}
              <a
                href="https://mijn.host/"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.mijn.host
              </a>.
            </p>

            <h2>14. Verstrekking aan andere ontvangers</h2>

            <p>
              Naast de genoemde dienstverleners
              kunnen persoonsgegevens, wanneer
              noodzakelijk en rechtmatig, worden
              verstrekt aan:
            </p>

            <ul>
              <li>Het CBR.</li>

              <li>
                Andere betrokken zorgverleners,
                indien noodzakelijk voor de
                medische beoordeling.
              </li>

              <li>
                Financiële en administratieve
                dienstverleners.
              </li>

              <li>
                Juridische adviseurs of
                beroepsaansprakelijkheidsverzekeraars,
                voor zover noodzakelijk en toegestaan.
              </li>

              <li>
                Bevoegde toezichthouders.
              </li>

              <li>
                Overheidsinstanties wanneer
                verstrekking wettelijk verplicht is.
              </li>

              <li>
                Andere ontvangers wanneer daarvoor
                een geldige rechtsgrondslag bestaat.
              </li>
            </ul>

            <p>
              Bij verstrekking van medische gegevens
              wordt steeds rekening gehouden met
              het medisch beroepsgeheim en de
              toepasselijke wettelijke voorwaarden.
            </p>

            <p>
              KeurFit verkoopt uw persoonsgegevens
              niet aan derden.
            </p>

            <h2>15. Internationale doorgifte van persoonsgegevens</h2>

            <p>
              Sommige technische dienstverleners
              maken gebruik van internationale
              infrastructuur of zijn gevestigd
              buiten de Europese Economische
              Ruimte (EER).
            </p>

            <p>
              Hierdoor kan het voorkomen dat
              persoonsgegevens buiten de EER
              worden verwerkt of vanuit een
              derde land toegankelijk zijn.
            </p>

            <p>
              Internationale doorgifte mag uitsluitend
              plaatsvinden wanneer wordt voldaan
              aan de toepasselijke vereisten
              uit hoofdstuk V AVG.
            </p>

            <p>
              Afhankelijk van de betreffende
              dienstverlener en verwerking kunnen
              passende waarborgen bestaan uit:
            </p>

            <ul>
              <li>
                Een adequaatheidsbesluit van de
                Europese Commissie.
              </li>

              <li>
                Toepasselijke standaardcontractbepalingen
                van de Europese Commissie.
              </li>

              <li>
                Deelname aan een toepasselijk en
                geldig adequaatheidsmechanisme,
                zoals het EU-US Data Privacy Framework.
              </li>

              <li>
                Aanvullende technische,
                organisatorische en contractuele
                beschermingsmaatregelen.
              </li>
            </ul>

            <p>
              Welke waarborgen van toepassing zijn,
              hangt af van de specifieke verwerking,
              de gebruikte dienst en de betreffende
              ontvanger.
            </p>

            <p>
              U kunt via info@keurfit.nl informatie
              opvragen over de toepasselijke
              doorgiftewaarborgen.
            </p>

            <h2>16. Bewaartermijnen</h2>

            <p>
              KeurFit bewaart persoonsgegevens
              niet langer dan noodzakelijk voor
              het doel waarvoor deze zijn verzameld,
              tenzij een langere bewaartermijn
              wettelijk verplicht of anderszins
              rechtmatig noodzakelijk is.
            </p>

            <h3>16.1 Medische gegevens en keuringsdossiers</h3>

            <p>
              Voor medische gegevens gelden
              bewaartermijnen die afhankelijk
              zijn van de aard van de medische
              dienstverlening en de toepasselijke
              wettelijke verplichtingen.
            </p>

            <p>
              Wanneer de wettelijke bewaartermijn
              voor een medisch dossier van toepassing
              is, bedraagt deze in beginsel twintig
              jaar vanaf de laatste wijziging in
              het dossier, of langer wanneer dit
              redelijkerwijs uit de zorg van een
              goed hulpverlener voortvloeit.
            </p>

            <p>
              Voor medische keuringen buiten een
              reguliere geneeskundige
              behandelingsovereenkomst kunnen
              afwijkende bewaartermijnen gelden.
            </p>

            <p>
              In dat geval worden gegevens bewaard
              zolang dit noodzakelijk is voor het
              doel van de keuring en de toepasselijke
              wettelijke en professionele verplichtingen.
            </p>

            <h3>16.2 Niet-doorgezette aanvragen</h3>

            <p>
              Gegevens van aanvragen die niet leiden
              tot een definitieve afspraak worden
              uitsluitend bewaard zolang dit
              noodzakelijk is voor de beoordeling
              en afhandeling van de aanvraag,
              eventuele vervolgcommunicatie en
              toepasselijke wettelijke verplichtingen.
            </p>

            <p>
              Wanneer verdere bewaring niet
              noodzakelijk is, worden de gegevens
              verwijderd of geanonimiseerd.
            </p>

            <h3>16.3 Afspraak- en communicatiegegevens</h3>

            <p>
              Administratieve afspraakgegevens en
              correspondentie worden bewaard zolang
              dit noodzakelijk is voor de uitvoering
              en administratieve afhandeling van
              de dienstverlening.
            </p>

            <p>
              Wanneer correspondentie onderdeel
              vormt van een medisch dossier,
              kan daarvoor de toepasselijke
              medische bewaartermijn gelden.
            </p>

            <h3>16.4 Financiële administratie</h3>

            <p>
              Gegevens die onderdeel vormen van
              de wettelijk verplichte fiscale
              basisadministratie worden in beginsel
              gedurende zeven jaar bewaard.
            </p>

            <p>
              Andere wettelijke bewaartermijnen
              worden toegepast wanneer deze
              voor specifieke gegevens gelden.
            </p>

            <h3>16.5 Technische gegevens</h3>

            <p>
              Technische gegevens en logboeken
              worden bewaard zolang dit noodzakelijk
              is voor de werking, beveiliging,
              controle en het onderhoud van
              de betreffende systemen.
            </p>

            <p>
              De bewaartermijn kan mede afhankelijk
              zijn van de gebruikte dienstverlener,
              de technische configuratie en
              eventuele beveiligingsincidenten.
            </p>

            <h3>16.6 Klachten en juridische aanspraken</h3>

            <p>
              Gegevens die betrekking hebben op
              klachten, incidenten of juridische
              aanspraken kunnen langer worden
              bewaard wanneer dit noodzakelijk
              is voor de afhandeling daarvan
              of voor de bescherming van
              gerechtvaardigde juridische belangen.
            </p>

            <h2>17. Beveiliging van persoonsgegevens</h2>

            <p>
              KeurFit is verantwoordelijk voor het
              treffen van passende technische en
              organisatorische maatregelen om
              persoonsgegevens te beschermen
              overeenkomstig artikel 32 AVG.
            </p>

            <p>
              Bij de keuze en toepassing van
              beveiligingsmaatregelen wordt rekening
              gehouden met de aard van de gegevens,
              de risico's van de verwerking en
              de stand van de techniek.
            </p>

            <p>
              Relevante beveiligingsmaatregelen
              kunnen onder andere bestaan uit:
            </p>

            <ul>
              <li>
                Versleutelde verbindingen voor
                gegevensoverdracht.
              </li>

              <li>
                Beveiligde toegang tot
                administratieve systemen.
              </li>

              <li>
                Beperking van toegangsrechten.
              </li>

              <li>
                Authenticatie van bevoegde gebruikers.
              </li>

              <li>
                Geheimhoudingsverplichtingen.
              </li>

              <li>
                Beveiligingsupdates en technisch onderhoud.
              </li>

              <li>
                Controle op ongeoorloofde toegang.
              </li>

              <li>
                Passende afspraken met externe
                dienstverleners.
              </li>

              <li>
                Procedures voor het behandelen
                van beveiligingsincidenten.
              </li>
            </ul>

            <p>
              Ondanks beveiligingsmaatregelen kan
              geen enkel digitaal systeem absolute
              veiligheid garanderen.
            </p>

            <p>
              Wanneer u vermoedt dat persoonsgegevens
              onjuist worden gebruikt of dat sprake
              is van een beveiligingsincident,
              verzoeken wij u contact op te nemen
              via info@keurfit.nl.
            </p>

            <h2>18. Datalekken</h2>

            <p>
              Wanneer sprake is van een inbreuk
              in verband met persoonsgegevens,
              wordt beoordeeld welke maatregelen
              noodzakelijk zijn om de gevolgen
              daarvan te beperken.
            </p>

            <p>
              Indien een datalek op grond van
              de AVG gemeld moet worden bij
              de Autoriteit Persoonsgegevens,
              wordt deze melding binnen de
              toepasselijke wettelijke termijn gedaan.
            </p>

            <p>
              Wanneer een datalek waarschijnlijk
              een hoog risico inhoudt voor uw
              rechten en vrijheden, wordt u
              hierover geïnformeerd voor zover
              dit wettelijk vereist is.
            </p>

            <h2>19. Privacy tijdens videoconsulten</h2>

            <p>
              Tijdens een videoconsult kunnen
              medische persoonsgegevens worden
              besproken en verwerkt.
            </p>

            <p>
              Wij verzoeken u het videoconsult
              te voeren vanuit een rustige en
              besloten omgeving, zodat anderen
              niet onbedoeld kennis kunnen nemen
              van vertrouwelijke informatie.
            </p>

            <p>
              Deel de persoonlijke vergaderlink
              niet met anderen, tenzij dit
              vooraf met KeurFit is afgestemd.
            </p>

            <p>
              Wanneer een derde persoon aanwezig
              is tijdens het videoconsult,
              wordt dit met de arts besproken.
            </p>

            <p>
              KeurFit maakt niet standaard
              audio- of video-opnamen van
              medische consulten.
            </p>

            <p>
              Indien in een uitzonderlijke
              situatie een opname noodzakelijk
              wordt geacht, wordt vooraf
              beoordeeld of deze verwerking
              rechtmatig is en wordt u
              hierover geïnformeerd.
            </p>

            <h2>20. Communicatie per e-mail</h2>

            <p>
              KeurFit gebruikt e-mail voor
              praktische en administratieve
              communicatie over aanvragen,
              afspraken en betalingen.
            </p>

            <p>
              E-mailberichten kunnen onder
              andere betrekking hebben op:
            </p>

            <ul>
              <li>Ontvangst van uw aanvraag.</li>

              <li>
                De beoordeling van uw aanvraag.
              </li>

              <li>Betaallinks.</li>

              <li>Afspraakbevestigingen.</li>

              <li>Links voor videoconsulten.</li>

              <li>Praktische instructies.</li>

              <li>
                Wijzigingen of annuleringen
                van afspraken.
              </li>

              <li>
                Antwoorden op vragen of klachten.
              </li>
            </ul>

            <p>
              Gewone e-mail is niet altijd
              geschikt voor het versturen van
              uitgebreide medische gegevens.
            </p>

            <p>
              Wij verzoeken u daarom geen
              onnodige medische dossiers,
              identiteitsdocumenten of andere
              gevoelige persoonsgegevens via
              gewone e-mail te versturen.
            </p>

            <p>
              Wanneer aanvullende medische
              informatie noodzakelijk is,
              kan KeurFit instructies geven
              voor een passende wijze van
              aanlevering.
            </p>

            <h2>21. Geautomatiseerde verwerking en besluitvorming</h2>

            <p>
              KeurFit maakt gebruik van
              geautomatiseerde technische
              processen voor onderdelen van
              de administratieve dienstverlening.
            </p>

            <p>
              Hieronder kunnen vallen:
            </p>

            <ul>
              <li>
                Het registreren van aanvragen.
              </li>

              <li>
                Het verwerken van betaalstatussen.
              </li>

              <li>
                Het versturen van bevestigingen.
              </li>

              <li>
                Het aanmaken van digitale
                vergadergegevens.
              </li>

              <li>
                Het administratief bevestigen
                van afspraken.
              </li>
            </ul>

            <p>
              De inhoudelijke medische beoordeling
              en beoordeling van de geschiktheid
              voor een online keuring worden
              uitgevoerd door een arts.
            </p>

            <p>
              KeurFit neemt geen uitsluitend
              geautomatiseerde medische besluiten
              met rechtsgevolgen of vergelijkbare
              aanzienlijke gevolgen voor de cliënt
              in de zin van artikel 22 AVG.
            </p>

            <p>
              Het CBR neemt zelfstandig de
              uiteindelijke beslissing over
              uw rijgeschiktheid.
            </p>

            <h2>22. Cookies en vergelijkbare technieken</h2>

            <p>
              De website van KeurFit kan gebruikmaken
              van cookies, lokale browseropslag
              en andere vergelijkbare technische
              voorzieningen.
            </p>

            <p>
              Deze technieken kunnen noodzakelijk
              zijn voor het functioneren, beveiligen
              en correct weergeven van de website
              en de online functionaliteiten.
            </p>

            <p>
              Wanneer voor het gebruik van bepaalde
              cookies of vergelijkbare technieken
              toestemming vereist is, moet deze
              vooraf worden verkregen.
            </p>

            <p>
              Meer informatie vindt u in ons{" "}
              <a href="/cookies">
                cookiebeleid
              </a>.
            </p>

            <h2>23. Uw rechten onder de AVG</h2>

            <p>
              U heeft op grond van de AVG verschillende
              rechten met betrekking tot de verwerking
              van uw persoonsgegevens.
            </p>

            <h3>23.1 Recht op inzage</h3>

            <p>
              U kunt verzoeken om inzage in de
              persoonsgegevens die wij over u
              verwerken en informatie ontvangen
              over de betreffende verwerking.
            </p>

            <h3>23.2 Recht op rectificatie</h3>

            <p>
              U kunt verzoeken om correctie van
              onjuiste persoonsgegevens of
              aanvulling van onvolledige gegevens.
            </p>

            <p>
              Een verzoek tot correctie van
              medische gegevens betekent niet
              automatisch dat een professioneel
              medisch oordeel moet worden gewijzigd.
            </p>

            <h3>23.3 Recht op verwijdering</h3>

            <p>
              U kunt in bepaalde situaties
              verzoeken om verwijdering van
              uw persoonsgegevens.
            </p>

            <p>
              Dit recht is niet absoluut.
              Wettelijke bewaarplichten,
              medische dossierverplichtingen
              en andere toepasselijke uitzonderingen
              kunnen aan verwijdering in de weg staan.
            </p>

            <h3>23.4 Recht op beperking van verwerking</h3>

            <p>
              U kunt onder de daarvoor geldende
              wettelijke voorwaarden verzoeken
              om beperking van de verwerking
              van uw persoonsgegevens.
            </p>

            <h3>23.5 Recht op dataportabiliteit</h3>

            <p>
              Wanneer dit recht van toepassing
              is, kunt u verzoeken bepaalde
              persoonsgegevens te ontvangen in
              een gestructureerd, gangbaar en
              machineleesbaar formaat.
            </p>

            <h3>23.6 Recht van bezwaar</h3>

            <p>
              U kunt bezwaar maken tegen
              verwerkingen die plaatsvinden
              op basis van een gerechtvaardigd
              belang, voor zover dit recht
              van toepassing is.
            </p>

            <h3>23.7 Recht op intrekking van toestemming</h3>

            <p>
              Wanneer een verwerking is gebaseerd
              op uw toestemming, kunt u deze
              toestemming te allen tijde intrekken.
            </p>

            <p>
              Het intrekken van toestemming
              maakt eerdere rechtmatige
              verwerkingen niet onrechtmatig.
            </p>

            <h2>24. Rechten met betrekking tot medische gegevens</h2>

            <p>
              Naast de algemene rechten uit
              de AVG kunnen voor medische
              gegevens aanvullende rechten
              en verplichtingen gelden.
            </p>

            <p>
              Afhankelijk van de aard van
              de medische beoordeling kunnen
              deze onder andere betrekking
              hebben op:
            </p>

            <ul>
              <li>
                Inzage in medische verslaglegging.
              </li>

              <li>
                Het ontvangen van een afschrift.
              </li>

              <li>
                Correctie van feitelijke onjuistheden.
              </li>

              <li>
                Het toevoegen van een eigen verklaring.
              </li>

              <li>
                Verzoeken tot vernietiging van
                medische gegevens.
              </li>

              <li>
                Rechten met betrekking tot de
                verstrekking van medische rapportages.
              </li>
            </ul>

            <p>
              Bij medische keuringen kunnen
              specifieke wettelijke uitzonderingen
              of afwijkende regels gelden.
            </p>

            <p>
              KeurFit beoordeelt dergelijke
              verzoeken aan de hand van de
              toepasselijke wetgeving en de
              aard van de betreffende keuring.
            </p>

            <h2>25. Uitoefenen van uw privacyrechten</h2>

            <p>
              U kunt een verzoek met betrekking
              tot uw persoonsgegevens indienen via:
            </p>

            <p>
              <strong>
                <a href="mailto:info@keurfit.nl">
                  info@keurfit.nl
                </a>
              </strong>
            </p>

            <p>
              Vermeld duidelijk op welk recht
              of welke gegevens uw verzoek
              betrekking heeft.
            </p>

            <p>
              Om te voorkomen dat persoonsgegevens
              aan onbevoegde personen worden
              verstrekt, kan KeurFit aanvullende
              informatie vragen om uw identiteit
              vast te stellen.
            </p>

            <p>
              Wij vragen hierbij niet meer
              gegevens dan noodzakelijk is.
            </p>

            <p>
              In beginsel ontvangt u binnen
              één maand na ontvangst van uw
              verzoek een reactie.
            </p>

            <p>
              Indien dit vanwege de complexiteit
              of het aantal verzoeken noodzakelijk
              is, kan deze termijn overeenkomstig
              de AVG met maximaal twee maanden
              worden verlengd.
            </p>

            <p>
              U wordt binnen de oorspronkelijke
              termijn geïnformeerd over een
              eventuele verlenging en de reden
              daarvoor.
            </p>

            <p>
              De behandeling van een verzoek
              is in beginsel kosteloos, behoudens
              de wettelijke uitzonderingen.
            </p>

            <h2>26. Verplichte en vrijwillige gegevensverstrekking</h2>

            <p>
              Bepaalde persoonsgegevens zijn
              noodzakelijk voor het beoordelen
              van uw aanvraag, het uitvoeren
              van een medische keuring of
              het nakomen van wettelijke
              verplichtingen.
            </p>

            <p>
              Wanneer u noodzakelijke gegevens
              niet verstrekt, kan het voorkomen
              dat wij uw aanvraag niet kunnen
              beoordelen, geen afspraak kunnen
              bevestigen of de medische keuring
              niet volledig kunnen uitvoeren.
            </p>

            <p>
              Gegevens die niet noodzakelijk
              zijn voor de dienstverlening
              worden niet verplicht opgevraagd.
            </p>

            <h2>27. Klachten over privacy</h2>

            <p>
              Heeft u vragen of bent u niet
              tevreden over de wijze waarop
              KeurFit met uw persoonsgegevens
              omgaat? Neem dan contact met ons op.
            </p>

            <p>
              U kunt uw privacyvraag of klacht
              indienen via{" "}
              <a href="mailto:info@keurfit.nl">
                info@keurfit.nl
              </a>.
            </p>

            <p>
              Wij behandelen uw klacht zorgvuldig
              en vertrouwelijk.
            </p>

            <p>
              Meer informatie over onze interne
              klachtenprocedure vindt u in de{" "}
              <a href="/algemene-voorwaarden">
                algemene voorwaarden
              </a>.
            </p>

            <p>
              U heeft daarnaast het recht
              rechtstreeks een klacht in te
              dienen bij de Autoriteit
              Persoonsgegevens.
            </p>

            <p>
              Meer informatie:
              {" "}
              <a
                href="https://autoriteitpersoonsgegevens.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.autoriteitpersoonsgegevens.nl
              </a>.
            </p>

            <h2>28. Externe websites</h2>

            <p>
              Onze website kan links bevatten
              naar websites van externe organisaties,
              waaronder het CBR, ZorgDomein,
              betaaldienstverleners en andere
              relevante instanties.
            </p>

            <p>
              Deze privacyverklaring is niet
              automatisch van toepassing op
              de zelfstandige gegevensverwerking
              door deze externe organisaties.
            </p>

            <p>
              Wij adviseren u de betreffende
              privacyverklaringen te raadplegen
              wanneer u gebruikmaakt van
              externe websites of diensten.
            </p>

            <h2>29. Wijzigingen van deze privacyverklaring</h2>

            <p>
              KeurFit kan deze privacyverklaring
              aanpassen wanneer onze dienstverlening,
              technische systemen, externe
              dienstverleners of toepasselijke
              wet- en regelgeving veranderen.
            </p>

            <p>
              De meest actuele versie wordt
              gepubliceerd op onze website.
            </p>

            <p>
              Wanneer een wijziging wezenlijke
              gevolgen heeft voor de verwerking
              van uw persoonsgegevens, wordt
              u hierover geïnformeerd voor zover
              dit wettelijk vereist is.
            </p>

            <h2>30. Contactgegevens</h2>

            <p>
              Heeft u vragen over deze
              privacyverklaring, de verwerking
              van uw persoonsgegevens of uw
              privacyrechten? Neem dan contact
              met ons op.
            </p>

            <p>
              <strong>KeurFit</strong>
              <br />

              Onderdeel van AestheFit
              <br />

              KvK-nummer: 99164752
              <br />

              BTW-id: NL005374477B91
              <br />

              E-mail:{" "}
              <a href="mailto:info@keurfit.nl">
                info@keurfit.nl
              </a>
              <br />

              Website:{" "}
              <a href="https://keurfit.nl">
                www.keurfit.nl
              </a>
            </p>

            <p className="legalDate">
              <strong>Versie: december 2026</strong>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
