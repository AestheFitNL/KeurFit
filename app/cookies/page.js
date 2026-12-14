import Image from "next/image";

export const metadata = {
  title: "Cookiebeleid",
  description:
    "Lees hoe KeurFit cookies, lokale browseropslag en vergelijkbare technieken gebruikt voor de website, online aanvragen, afspraken en medische dienstverlening.",
  alternates: {
    canonical: "/cookies",
  },
  openGraph: {
    title: "Cookiebeleid | KeurFit",
    description:
      "Informatie over cookies, browseropslag, externe diensten en privacy bij KeurFit.",
    url: "https://keurfit.nl/cookies",
    type: "website",
    locale: "nl_NL",
    siteName: "KeurFit",
  },
};

export default function CookiebeleidPage() {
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
            Cookiebeleid
          </h1>

          <p className="intro">
            KeurFit vindt het belangrijk dat u weet welke
            technische gegevens worden verwerkt wanneer u
            onze website bezoekt of gebruikmaakt van onze
            online dienstverlening. In dit cookiebeleid
            leggen wij uit wat cookies en vergelijkbare
            technieken zijn, waarvoor deze kunnen worden
            gebruikt en welke mogelijkheden u heeft om
            uw privacyvoorkeuren te beheren.
          </p>

          <div className="legalContent">
            <h2>1. Over KeurFit</h2>

            <p>
              KeurFit is een handelsnaam waaronder AestheFit
              online medische keuringen en medische
              beoordelingen aanbiedt.
            </p>

            <p>
              Dit cookiebeleid heeft betrekking op het
              gebruik van de website van KeurFit en de
              technische voorzieningen die worden gebruikt
              voor onze online dienstverlening.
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

              <strong>Website:</strong>{" "}
              <a href="https://keurfit.nl">
                www.keurfit.nl
              </a>
              <br />

              <strong>E-mailadres:</strong>{" "}
              <a href="mailto:info@keurfit.nl">
                info@keurfit.nl
              </a>
            </p>

            <h2>2. Wat zijn cookies?</h2>

            <p>
              Cookies zijn kleine tekstbestanden die door
              een website of online dienst op uw computer,
              smartphone, tablet of ander apparaat kunnen
              worden opgeslagen.
            </p>

            <p>
              Cookies kunnen informatie bevatten die bij
              een volgend bezoek of tijdens het gebruik
              van een website opnieuw kan worden uitgelezen.
            </p>

            <p>
              Cookies kunnen verschillende doeleinden
              hebben, waaronder:
            </p>

            <ul>
              <li>
                Het correct laten functioneren van
                een website.
              </li>

              <li>
                Het onthouden van technische instellingen.
              </li>

              <li>
                Het beveiligen van digitale diensten.
              </li>

              <li>
                Het ondersteunen van inlogfunctionaliteiten.
              </li>

              <li>
                Het meten van websitegebruik.
              </li>

              <li>
                Het onthouden van privacyvoorkeuren.
              </li>
            </ul>

            <p>
              Niet iedere website maakt gebruik van
              alle soorten cookies. Het gebruik hangt
              af van de technische inrichting en de
              aangeboden functionaliteiten.
            </p>

            <h2>3. Vergelijkbare technische voorzieningen</h2>

            <p>
              Naast cookies bestaan andere technieken
              waarmee informatie op een apparaat kan
              worden opgeslagen of uitgelezen.
            </p>

            <p>
              Hieronder vallen onder andere:
            </p>

            <ul>
              <li>
                Lokale browseropslag, ook wel
                localStorage genoemd.
              </li>

              <li>
                Tijdelijke browseropslag, ook wel
                sessionStorage genoemd.
              </li>

              <li>
                IndexedDB en andere vormen van
                browsergebonden gegevensopslag.
              </li>

              <li>
                Technische sessie-identificatie.
              </li>

              <li>
                Andere vergelijkbare technieken
                voor websitefunctionaliteit.
              </li>
            </ul>

            <p>
              Voor dergelijke technieken kunnen dezelfde
              wettelijke voorwaarden gelden als voor
              cookies, afhankelijk van het doel en de
              wijze waarop deze worden gebruikt.
            </p>

            <h2>4. Wettelijk kader</h2>

            <p>
              Het gebruik van cookies en vergelijkbare
              technieken wordt onder andere geregeld
              door de Telecommunicatiewet en de Algemene
              verordening gegevensbescherming (AVG).
            </p>

            <p>
              Artikel 11.7a van de Telecommunicatiewet
              bevat regels voor het opslaan en uitlezen
              van informatie op apparaten van gebruikers.
            </p>

            <p>
              Voor bepaalde technisch noodzakelijke
              toepassingen is voorafgaande toestemming
              niet vereist.
            </p>

            <p>
              Wanneer cookies of vergelijkbare technieken
              worden gebruikt waarvoor toestemming
              wettelijk verplicht is, wordt deze
              toestemming vooraf gevraagd.
            </p>

            <p>
              Wanneer bij het gebruik van cookies
              persoonsgegevens worden verwerkt,
              zijn daarnaast de toepasselijke
              bepalingen van de AVG van toepassing.
            </p>

            <h2>5. Functionele en noodzakelijke cookies</h2>

            <p>
              Functionele cookies en vergelijkbare
              technieken ondersteunen de technische
              werking van een website of een door
              de gebruiker aangevraagde dienst.
            </p>

            <p>
              Binnen de technische omgeving van KeurFit
              kunnen dergelijke voorzieningen onder
              andere worden gebruikt voor:
            </p>

            <ul>
              <li>
                Het correct functioneren van de website.
              </li>

              <li>
                Het ondersteunen van online formulieren.
              </li>

              <li>
                Het beveiligen van technische sessies.
              </li>

              <li>
                Het ondersteunen van authenticatie.
              </li>

              <li>
                Het beheren van toegangsrechten.
              </li>

              <li>
                Het ondersteunen van de beveiligde
                beheeromgeving.
              </li>

              <li>
                Het onthouden van noodzakelijke
                technische instellingen.
              </li>
            </ul>

            <p>
              Voor zover deze technieken strikt
              noodzakelijk zijn voor de door u
              gevraagde dienstverlening, is hiervoor
              in beginsel geen voorafgaande
              toestemming vereist.
            </p>

            <h2>6. Analytische cookies</h2>

            <p>
              Analytische cookies en vergelijkbare
              technieken kunnen worden gebruikt om
              inzicht te verkrijgen in het functioneren
              en gebruik van een website.
            </p>

            <p>
              Hierbij kan bijvoorbeeld informatie
              worden verzameld over:
            </p>

            <ul>
              <li>Het aantal websitebezoeken.</li>

              <li>Bezochte pagina's.</li>

              <li>De algemene herkomst van bezoekers.</li>

              <li>De technische prestaties van de website.</li>

              <li>Laadtijden en technische foutmeldingen.</li>

              <li>Het algemene gebruik van functionaliteiten.</li>
            </ul>

            <p>
              Wanneer KeurFit analytische diensten inzet,
              wordt beoordeeld welke gegevens daarbij
              worden verwerkt, welke gevolgen dit heeft
              voor uw privacy en of voorafgaande
              toestemming noodzakelijk is.
            </p>

            <p>
              Analytische technieken waarvoor wettelijk
              toestemming vereist is, mogen uitsluitend
              worden geactiveerd nadat u hiervoor
              toestemming heeft gegeven.
            </p>

            <p>
              Voor analytische toepassingen die geen
              of slechts geringe gevolgen hebben voor
              uw privacy, kan onder de daarvoor
              geldende wettelijke voorwaarden een
              uitzondering op het toestemmingsvereiste
              van toepassing zijn.
            </p>

            <h2>7. Marketingcookies en tracking</h2>

            <p>
              Marketingcookies en trackingtechnieken
              kunnen worden gebruikt om het gedrag
              van bezoekers over verschillende
              websites of diensten te volgen.
            </p>

            <p>
              Dergelijke technieken kunnen onder andere
              worden ingezet voor gepersonaliseerde
              advertenties, advertentiemeting en
              het opstellen van gebruikersprofielen.
            </p>

            <p>
              KeurFit gebruikt medische persoonsgegevens
              niet voor gepersonaliseerde advertenties
              of commerciële gebruikersprofielen.
            </p>

            <p>
              Marketingcookies en andere trackingtechnieken
              waarvoor toestemming verplicht is, mogen
              niet worden geactiveerd zonder voorafgaande
              geldige toestemming.
            </p>

            <p>
              Indien KeurFit in de toekomst gebruikmaakt
              van dergelijke technieken, wordt dit
              cookiebeleid vooraf aangepast en wordt
              waar nodig een passende
              toestemmingsvoorziening aangeboden.
            </p>

            <h2>8. Cookies van KeurFit en externe partijen</h2>

            <p>
              Er wordt onderscheid gemaakt tussen
              cookies van de bezochte website zelf
              en cookies die afkomstig zijn van
              externe dienstverleners.
            </p>

            <h3>8.1 First-party cookies</h3>

            <p>
              First-party cookies worden geplaatst
              vanuit het domein van de website
              die u bezoekt.
            </p>

            <p>
              Deze cookies kunnen bijvoorbeeld worden
              gebruikt voor technische instellingen,
              sessiebeheer en websitefunctionaliteit.
            </p>

            <h3>8.2 Third-party cookies</h3>

            <p>
              Third-party cookies zijn afkomstig van
              een ander domein dan de website die
              u rechtstreeks bezoekt.
            </p>

            <p>
              Externe dienstverleners kunnen eigen
              cookies of vergelijkbare technieken
              gebruiken wanneer hun diensten worden
              geopend of geïntegreerd.
            </p>

            <p>
              Het enkele gebruik van een externe
              dienstverlener betekent niet automatisch
              dat deze cookies op de website van
              KeurFit plaatst.
            </p>

            <h2>9. Externe technische dienstverleners</h2>

            <p>
              KeurFit maakt voor verschillende
              onderdelen van de online dienstverlening
              gebruik van externe technische diensten.
            </p>

            <p>
              Afhankelijk van de gebruikte functies
              en de wijze waarop deze diensten
              worden geopend, kunnen cookies,
              browseropslag of andere technische
              gegevensverwerkingen plaatsvinden.
            </p>

            <h3>9.1 Google Firebase</h3>

            <p>
              KeurFit gebruikt Google Firebase voor
              onderdelen van de digitale infrastructuur,
              waaronder het verwerken en beheren van
              aanvragen, afspraken en administratieve
              gegevens.
            </p>

            <p>
              Firebase kan, afhankelijk van de gebruikte
              functies, technische voorzieningen gebruiken
              voor authenticatie, sessiebeheer en
              communicatie met de digitale infrastructuur.
            </p>

            <p>
              Binnen de beveiligde beheeromgeving
              kunnen browsergebonden technieken
              worden gebruikt om de toegang van
              bevoegde gebruikers te ondersteunen.
            </p>

            <p>
              Het gebruik van Firebase betekent niet
              automatisch dat Google Analytics of
              advertentietracking is geactiveerd.
            </p>

            <p>
              Meer informatie over privacy en beveiliging
              bij Firebase vindt u op{" "}
              <a
                href="https://firebase.google.com/support/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Firebase Privacy and Security
              </a>.
            </p>

            <h3>9.2 Vercel</h3>

            <p>
              De website van KeurFit wordt gehost
              via Vercel.
            </p>

            <p>
              Bij het bezoeken van de website kunnen
              technische gegevens worden verwerkt
              voor het beschikbaar stellen, beveiligen
              en correct functioneren van de website.
            </p>

            <p>
              Hierbij kan het onder andere gaan om
              IP-adressen, technische verzoekgegevens,
              foutmeldingen en beveiligingsinformatie.
            </p>

            <p>
              Het verwerken van technische gegevens
              door een hostingdienst betekent niet
              automatisch dat cookies op uw apparaat
              worden geplaatst.
            </p>

            <p>
              Meer informatie vindt u in de{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                privacyverklaring van Vercel
              </a>.
            </p>

            <h3>9.3 Mollie</h3>

            <p>
              Voor het verwerken van online betalingen
              maakt KeurFit gebruik van Mollie.
            </p>

            <p>
              Nadat uw aanvraag voor een online
              medische beoordeling is goedgekeurd,
              kunt u een betaallink ontvangen waarmee
              u naar de betaalomgeving wordt geleid.
            </p>

            <p>
              Binnen de externe betaalomgeving kunnen
              Mollie en betrokken betaaldienstverleners
              cookies of vergelijkbare technieken
              gebruiken voor onder andere:
            </p>

            <ul>
              <li>
                Het uitvoeren van betalingen.
              </li>

              <li>
                Het beveiligen van betaaltransacties.
              </li>

              <li>
                Het ondersteunen van betaalfunctionaliteiten.
              </li>

              <li>
                Het voorkomen en opsporen van fraude.
              </li>

              <li>
                Het beheren van technische betaalsessies.
              </li>
            </ul>

            <p>
              Deze technieken kunnen onderdeel zijn
              van de externe betaalomgeving en
              vallen niet automatisch onder de
              cookie-instellingen van KeurFit.
            </p>

            <p>
              Meer informatie vindt u in de{" "}
              <a
                href="https://www.mollie.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                privacyverklaring van Mollie
              </a>.
            </p>

            <h3>9.4 Zoom</h3>

            <p>
              KeurFit maakt gebruik van Zoom voor
              het organiseren en uitvoeren van
              online medische videoconsulten.
            </p>

            <p>
              Nadat uw afspraak definitief is
              bevestigd, ontvangt u informatie
              waarmee u kunt deelnemen aan het
              videoconsult.
            </p>

            <p>
              Wanneer u de externe Zoom-omgeving
              opent, kunnen daar cookies,
              browseropslag en andere technische
              voorzieningen worden gebruikt.
            </p>

            <p>
              Deze voorzieningen kunnen onder
              andere betrekking hebben op:
            </p>

            <ul>
              <li>
                Het deelnemen aan een videoconsult.
              </li>

              <li>
                Het beheren van technische sessies.
              </li>

              <li>
                Het ondersteunen van audio en video.
              </li>

              <li>
                Het onthouden van apparaatinstellingen.
              </li>

              <li>
                Het beveiligen van de verbinding.
              </li>
            </ul>

            <p>
              Wanneer u gebruikmaakt van de
              Zoom-applicatie of website, kunnen
              de eigen privacy- en cookievoorwaarden
              van Zoom van toepassing zijn.
            </p>

            <p>
              Meer informatie vindt u op de{" "}
              <a
                href="https://www.zoom.com/en/trust/privacy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                privacywebsite van Zoom
              </a>.
            </p>

            <h3>9.5 ZorgDomein en het CBR</h3>

            <p>
              Binnen de medische dienstverlening
              kan KeurFit gebruikmaken van
              ZorgDomein voor het verwerken
              van digitale CBR-artsenformulieren.
            </p>

            <p>
              Wanneer u zelfstandig de website
              van ZorgDomein of het CBR bezoekt,
              kunnen deze organisaties eigen
              cookies en vergelijkbare technieken
              gebruiken.
            </p>

            <p>
              Deze externe websites vallen niet
              onder het rechtstreekse beheer
              van KeurFit.
            </p>

            <p>
              Meer informatie vindt u op{" "}
              <a
                href="https://zorgdomein.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                ZorgDomein
              </a>{" "}
              en het{" "}
              <a
                href="https://www.cbr.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CBR
              </a>.
            </p>

            <h2>10. Technische gegevens en serverlogboeken</h2>

            <p>
              Naast cookies kunnen bij het bezoeken
              van een website technische gegevens
              worden verwerkt zonder dat hiervoor
              informatie op uw apparaat wordt
              opgeslagen of uitgelezen.
            </p>

            <p>
              Hierbij kan het onder andere gaan om:
            </p>

            <ul>
              <li>IP-adressen.</li>

              <li>Datum en tijdstip van een verzoek.</li>

              <li>Technische verzoekgegevens.</li>

              <li>Browser- en apparaatinformatie.</li>

              <li>Technische foutmeldingen.</li>

              <li>Beveiligingsmeldingen.</li>

              <li>Serverlogboeken.</li>
            </ul>

            <p>
              Deze gegevens kunnen noodzakelijk zijn
              voor het functioneren, onderhouden en
              beveiligen van de website en de
              achterliggende technische infrastructuur.
            </p>

            <p>
              Voor zover deze informatie persoonsgegevens
              bevat, is de verwerking onderworpen
              aan de toepasselijke privacywetgeving.
            </p>

            <p>
              Meer informatie hierover vindt u in
              onze{" "}
              <a href="/privacy">
                privacyverklaring
              </a>.
            </p>

            <h2>11. Medische persoonsgegevens en cookies</h2>

            <p>
              KeurFit verwerkt in het kader van
              medische keuringen bijzondere
              persoonsgegevens, waaronder
              gezondheidsgegevens.
            </p>

            <p>
              Voor deze gegevens gelden aanvullende
              wettelijke beschermingsvereisten.
            </p>

            <p>
              Medische persoonsgegevens worden
              niet gebruikt voor marketingcookies,
              gepersonaliseerde advertenties of
              commerciële trackingdoeleinden.
            </p>

            <p>
              Gegevens uit medische aanvragen,
              CBR-verwijzingen, ZorgDomein-codes
              en medische rapportages behoren niet
              te worden opgenomen in
              advertentietrackers of algemene
              marketingprofielen.
            </p>

            <p>
              De verwerking van medische gegevens
              voor de uitvoering van de medische
              dienstverlening wordt nader beschreven
              in onze{" "}
              <a href="/privacy">
                privacyverklaring
              </a>.
            </p>

            <h2>12. Bewaartermijnen van cookies</h2>

            <p>
              Cookies en vergelijkbare technieken
              kunnen verschillende bewaartermijnen
              hebben.
            </p>

            <h3>12.1 Sessiecookies</h3>

            <p>
              Sessiecookies zijn bedoeld voor
              tijdelijk gebruik tijdens een
              browsersessie.
            </p>

            <p>
              Deze cookies verlopen doorgaans
              wanneer de betreffende sessie
              wordt beëindigd, afhankelijk van
              de gebruikte browser en technische
              configuratie.
            </p>

            <h3>12.2 Permanente cookies</h3>

            <p>
              Permanente cookies kunnen gedurende
              een vooraf ingestelde periode op
              uw apparaat aanwezig blijven.
            </p>

            <p>
              De bewaartermijn is afhankelijk van
              het doel van de cookie en de
              technische instellingen.
            </p>

            <h3>12.3 Lokale browseropslag</h3>

            <p>
              Informatie die via lokale
              browseropslag wordt opgeslagen,
              heeft niet altijd een automatische
              vervaldatum.
            </p>

            <p>
              De informatie kan aanwezig blijven
              totdat deze door de website,
              de browser of de gebruiker
              wordt verwijderd.
            </p>

            <h3>12.4 Externe dienstverleners</h3>

            <p>
              Voor cookies en vergelijkbare
              technieken binnen externe
              betaalomgevingen, videoconsultdiensten
              en andere externe websites kunnen
              afzonderlijke bewaartermijnen gelden.
            </p>

            <p>
              Raadpleeg hiervoor de informatie
              van de betreffende dienstverlener.
            </p>

            <h2>13. Toestemming voor cookies</h2>

            <p>
              Wanneer KeurFit cookies of vergelijkbare
              technieken gebruikt waarvoor toestemming
              wettelijk verplicht is, wordt u
              vooraf geïnformeerd over het doel
              en de aard van deze technieken.
            </p>

            <p>
              U moet in dat geval een vrije,
              specifieke, geïnformeerde en
              ondubbelzinnige keuze kunnen maken.
            </p>

            <p>
              Het uitsluitend bezoeken van de
              website, verder navigeren of
              sluiten van een informatievenster
              geldt niet als geldige toestemming
              voor cookies waarvoor toestemming
              wettelijk vereist is.
            </p>

            <p>
              Het weigeren van niet-noodzakelijke
              cookies mag op zichzelf geen
              belemmering vormen voor het
              aanvragen van een medische keuring.
            </p>

            <h2>14. Wijzigen en intrekken van toestemming</h2>

            <p>
              Wanneer KeurFit een
              toestemmingsvoorziening gebruikt
              voor niet-noodzakelijke cookies,
              kunt u uw eerder gemaakte keuze
              op een toegankelijke manier wijzigen
              of intrekken.
            </p>

            <p>
              Het intrekken van toestemming
              heeft geen gevolgen voor de
              rechtmatigheid van verwerkingen
              die vóór de intrekking hebben
              plaatsgevonden.
            </p>

            <p>
              U kunt daarnaast via de
              instellingen van uw browser
              opgeslagen cookies en andere
              websitegegevens verwijderen.
            </p>

            <p>
              Het verwijderen van cookies via
              uw browser is niet in alle
              situaties hetzelfde als het
              intrekken van toestemming bij
              een externe dienstverlener.
            </p>

            <h2>15. Cookies beheren via uw browser</h2>

            <p>
              De meeste internetbrowsers bieden
              mogelijkheden om cookies en
              andere websitegegevens te beheren.
            </p>

            <p>
              Afhankelijk van uw browser kunt
              u onder andere:
            </p>

            <ul>
              <li>
                Opgeslagen cookies bekijken.
              </li>

              <li>
                Cookies van specifieke websites
                verwijderen.
              </li>

              <li>
                Alle opgeslagen cookies verwijderen.
              </li>

              <li>
                Cookies van externe partijen blokkeren.
              </li>

              <li>
                Lokale browseropslag wissen.
              </li>

              <li>
                Websitegegevens automatisch laten
                verwijderen.
              </li>

              <li>
                Privacy- en trackinginstellingen aanpassen.
              </li>
            </ul>

            <p>
              Instructies voor veelgebruikte browsers
              vindt u via onderstaande links:
            </p>

            <ul>
              <li>
                <a
                  href="https://support.google.com/chrome/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Chrome
                </a>
              </li>

              <li>
                <a
                  href="https://support.apple.com/safari"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apple Safari
                </a>
              </li>

              <li>
                <a
                  href="https://support.mozilla.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Mozilla Firefox
                </a>
              </li>

              <li>
                <a
                  href="https://support.microsoft.com/microsoft-edge"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Microsoft Edge
                </a>
              </li>
            </ul>

            <h2>16. Gevolgen van het blokkeren van cookies</h2>

            <p>
              Het blokkeren of verwijderen van
              technisch noodzakelijke cookies
              en vergelijkbare voorzieningen
              kan gevolgen hebben voor de
              werking van bepaalde digitale
              functionaliteiten.
            </p>

            <p>
              Hierdoor kan het bijvoorbeeld
              voorkomen dat een technische
              sessie wordt beëindigd of dat
              bepaalde instellingen opnieuw
              moeten worden ingevoerd.
            </p>

            <p>
              Ook externe betaalomgevingen
              en videoconsultdiensten kunnen
              afhankelijk zijn van bepaalde
              noodzakelijke browserfuncties.
            </p>

            <p>
              Wanneer u technische problemen
              ervaart tijdens het aanvragen
              van een keuring, het uitvoeren
              van een betaling of het deelnemen
              aan een videoconsult, kunt u
              contact opnemen met KeurFit.
            </p>

            <h2>17. Internationale gegevensverwerking</h2>

            <p>
              Sommige externe technische
              dienstverleners maken gebruik
              van internationale infrastructuur.
            </p>

            <p>
              Wanneer bij het gebruik van
              cookies of vergelijkbare technieken
              persoonsgegevens buiten de
              Europese Economische Ruimte
              worden verwerkt, gelden de
              toepasselijke wettelijke voorwaarden
              voor internationale doorgifte.
            </p>

            <p>
              Meer informatie over internationale
              gegevensverwerking en de
              toepasselijke beschermingsmaatregelen
              vindt u in onze{" "}
              <a href="/privacy">
                privacyverklaring
              </a>.
            </p>

            <h2>18. Uw privacyrechten</h2>

            <p>
              Wanneer persoonsgegevens worden
              verwerkt via cookies of
              vergelijkbare technieken, kunt
              u onder de toepasselijke
              wettelijke voorwaarden gebruikmaken
              van uw privacyrechten.
            </p>

            <p>
              Hieronder kunnen vallen:
            </p>

            <ul>
              <li>
                Het recht op inzage.
              </li>

              <li>
                Het recht op rectificatie.
              </li>

              <li>
                Het recht op verwijdering.
              </li>

              <li>
                Het recht op beperking
                van verwerking.
              </li>

              <li>
                Het recht van bezwaar.
              </li>

              <li>
                Het recht op intrekking
                van toestemming.
              </li>
            </ul>

            <p>
              Meer informatie over deze
              rechten en de wijze waarop
              u een verzoek kunt indienen,
              vindt u in onze{" "}
              <a href="/privacy">
                privacyverklaring
              </a>.
            </p>

            <h2>19. Vragen en klachten</h2>

            <p>
              Heeft u vragen over het gebruik
              van cookies, browseropslag of
              andere technische voorzieningen
              op de website van KeurFit?
            </p>

            <p>
              U kunt hiervoor contact
              opnemen via{" "}
              <a href="mailto:info@keurfit.nl">
                info@keurfit.nl
              </a>.
            </p>

            <p>
              Wanneer uw vraag of klacht
              betrekking heeft op de verwerking
              van persoonsgegevens, kunt u
              daarnaast een klacht indienen
              bij de Autoriteit Persoonsgegevens.
            </p>

            <p>
              Meer informatie vindt u op{" "}
              <a
                href="https://autoriteitpersoonsgegevens.nl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.autoriteitpersoonsgegevens.nl
              </a>.
            </p>

            <p>
              Onze algemene klachtenprocedure
              is opgenomen in de{" "}
              <a href="/algemene-voorwaarden">
                algemene voorwaarden
              </a>.
            </p>

            <h2>20. Wijzigingen van dit cookiebeleid</h2>

            <p>
              KeurFit kan dit cookiebeleid
              aanpassen wanneer de website,
              technische infrastructuur,
              gebruikte dienstverleners of
              toepasselijke wetgeving veranderen.
            </p>

            <p>
              Wanneer nieuwe cookies of
              vergelijkbare technieken worden
              geïntroduceerd waarvoor toestemming
              vereist is, wordt het gebruik
              daarvan afgestemd op de
              toepasselijke wettelijke voorwaarden.
            </p>

            <p>
              De meest actuele versie van
              dit cookiebeleid wordt gepubliceerd
              op onze website.
            </p>

            <h2>21. Contactgegevens</h2>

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
