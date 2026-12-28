/* GEGENEREERD door tools/recap-kopie.mjs uit werkmap/outputs/sales-recap/site/js/themas.js. Niet met de hand wijzigen: pas de bron aan en draai het script. */
/* Salesrecap: themalijst, doelgroepen, fases en salescollega's (fase 1, 10 december 2026).
   Eén bron voor de recap (recap.html) en voor "Recap maken" (recap-maken.html).
   Elke tekst is gecontroleerd tegen de bron. Bronnen en weglatingen per thema staan in js/themas-bronnen.js (intern, gaat niet mee live,
   want dit bestand is live openbaar leesbaar). Wat niet te controleren was, staat daar onder "weggelaten" en niet in de tekst.
   Volledige controle per thema: ../../Qvantum_Sales-Recap_Themalijst-Bronnen_v1.md
   Regels: je-vorm; apparaat of unit, nooit "kast"; brine, niet "pekel"; QT-thermostaat; geen QMatch;
   QE: QE4/QE6 nu leverbaar, QE5/QE7 als opvolger (namen zoals HQ, besluit Viktor 10 dec avond), geen leverdatum;
   QE5/QE7 en QG30/60: voorlopige gegevens, onder voorbehoud van certificering;
   sturen in drie lagen (SmartControl beschikbaar, collectief via extern EMS beschikbaar, eigen vlootplatform in ontwikkeling).
   In de link staan alleen codes: doelgroep (d), fase (f), thema's (t), referenties (r), salescollega (s), versie (v)
   en optioneel de persoonlijke zin (p, base64url, zonder e-mail of telefoonnummer). */
(function (w) {
  /* Startpagina van de presentatie: laptop → Beurspresentatie.dc.html, telefoon → Mobiel.dc.html; anker en ?lang= gaan mee (live 15 dec). */
  var PRES = 'https://qvantum-nl.github.io/qvantum-presentatie/';
  var PB = 'https://partners.qvantum.nl';

  w.QV_RECAP = {
    versie: 1,
    gecontroleerd: '2026-12-10',
    presentatie: PRES,
    /* Achtergrond van het openingsscherm. Als 'beeld:' in dit bestand, zodat de livebouw het pad naar hubfs omzet (niet in de CSS). */
    opening: { beeld: 'img/t-open.jpg' },
    partners: PB,
    algemeen: { tel: '055 – 234 0640', telHref: 'tel:+31552340640', mail: 'support.nl@qvantum.com', uren: 'werkdagen 09:00 tot 17:00',
      /* Standaardintro bovenaan de recap. Sales past hem per recap aan in Recap maken, of bewaart een eigen vaste intro (per browser). */
      intro: 'Bedankt voor het gesprek. Hieronder nog een keer de onderwerpen, met één volgende stap aan het eind.' },

    groepen: [
      { code: 'q', naam: 'Qvantum' },
      { code: 'p', naam: 'Producten' },
      { code: 'o', naam: 'Ontwerp en project' },
      { code: 'i', naam: 'Installatie en beheer' },
      { code: 's', naam: 'Samenwerken' }
    ],

    themas: [
      {
        code: 'wq', groep: 'q', kort: 'Wie is Qvantum',
        titel: 'Qvantum: Zweeds, met eigen fabrieken',
        tekst: [
          'Qvantum ontwikkelt en bouwt warmtepompen in eigen fabrieken: innovatie in Åstorp in Zweden, productie op grote schaal in Nyíregyháza in Hongarije.',
          'In Nederland zit Qvantum in Apeldoorn, met eigen accountmanagers, support en training. In 2026 werd Qvantum BloombergNEF Pioneer, voor innovatie in energieflexibiliteit.'
        ],
        beeld: 'img/t-wq.jpg', beeldAlt: 'Twee medewerkers bij een productielijn in de fabriek in Åstorp',
        meer: { label: 'Ons verhaal in de presentatie', url: PRES + '#story' }
      },
      {
        code: 'wn', groep: 'q', kort: 'Waarom nu',
        titel: 'Waarom nu',
        tekst: [
          'Het kabinet wil dat vanaf 2029 een (hybride) warmtepomp de standaard wordt als de cv-ketel aan vervanging toe is. All-electric voldoet ook.',
          'Tegelijk zit het stroomnet op veel plekken vol. Een warmtepomp die op het juiste moment draait, helpt bij allebei.'
        ],
        beeld: 'img/t-wn.jpg', beeldAlt: 'Bakstenen woning met zonnepanelen',
        meer: { label: 'Waarom nu, in de presentatie', url: PRES + '#story' }
      },
      {
        code: 'pf', groep: 'q', kort: 'Eén platform',
        titel: 'Eén platform voor elk woningtype',
        tekst: [
          'Grondgebonden of gestapeld, nieuwbouw of renovatie, één woning of een collectieve bron: dezelfde regeling, dezelfde app en dezelfde service.',
          'Je leert het platform één keer.'
        ],
        beeld: 'img/t-pf.jpg', beeldAlt: 'Rij nieuwbouwwoningen van bovenaf',
        meer: { label: 'Alle producten in de presentatie', url: PRES + '#products' }
      },
      {
        code: 'qe', groep: 'p', kort: 'QE: geen buitenunit', product: 'qe',
        titel: 'Qvantum QE5 en QE7: warmtepomp zonder buitenunit',
        tekst: [
          'De QE5 en QE7 halen warmte uit de ventilatielucht. Verwarmen, ventileren en warm water zitten in één binnenunit van 60 cm breed, die de MV-box en de cv-ketel vervangt.',
          'Geen unit aan de gevel, geen geluid bij de buren. Met R290 en een aanvoer tot 80 °C werken ze ook met bestaande radiatoren. Ze passen bij woningen met mechanische ventilatie, van appartement tot seriële nieuwbouw.',
          'Tot de QE5 en QE7 leverbaar zijn, levert Qvantum de QE4 en QE6.'
        ],
        noot: 'QE5 en QE7: voorlopige gegevens, onder voorbehoud van certificering.',
        beeld: 'img/t-qe.jpg', beeldAlt: 'Qvantum QE', beeldPas: 'contain',
        meer: { label: 'Documenten in de partnerbibliotheek', url: PB + '/ontwerpen' }
      },
      {
        code: 'qs', groep: 'p', kort: 'QE + QS: systeem D', product: 'qe',
        titel: 'QE met QS: ook verse toevoerlucht, voorverwarmd',
        tekst: [
          'De QS is een toevoermodule voor de QE. Samen vormen ze een systeem D: de QE zuigt af, de QS blaast verse buitenlucht in de woon- en slaapkamers, voorverwarmd met water van de QE.',
          'De QS vervangt de WTW en past op standaard kanalen van Ø125 mm. Verwarmen, warm water en balansventilatie zitten zo in één binnenunit.',
          'Nu leverbaar voor de QE4 en QE6.'
        ],
        beeld: 'img/t-qs.jpg', beeldAlt: 'Principeschema van een woning met QE en QS', beeldPas: 'schema',
        meer: { label: 'Principeschema\'s en documenten', url: PB + '/ontwerpen' }
      },
      {
        code: 'qa', groep: 'p', kort: 'QA + QH: buitenlucht', product: 'qa',
        titel: 'QA + QH: lucht/water-warmtepomp',
        tekst: [
          'Een buitenunit (QA9 of QA15) en een binnenmodule met tapwatervat (QH175). Op R290, voor bestaande en nieuwe grondgebonden woningen.',
          'Met een aanvoer tot 80 °C werkt hij ook op de bestaande radiatoren.'
        ],
        beeld: 'img/t-qa.jpg', beeldAlt: 'Qvantum QA buitenunits', beeldPas: 'contain',
        meer: { label: 'QA in de presentatie', url: PRES + '#product:qa' }
      },
      {
        code: 'qg', groep: 'p', kort: 'QG: bodem en collectieve bron', product: 'qg',
        titel: 'QG: bodemwarmtepomp, ook op een collectieve bron',
        tekst: [
          'De QG7 en QG14 halen warmte uit een bodemlus, WKO, aquathermie of grondwater. Als QGC werken ze op een collectieve bron of een koud net.',
          'Modulerend van 1 tot 14 kW. Elke QG koelt actief; passief koelen kan met de QG7P of de QP. De QG vervangt ook een oude bodemwarmtepomp.'
        ],
        beeld: 'img/t-qg.jpg', beeldAlt: 'Qvantum QG', beeldPas: 'contain',
        meer: { label: 'QG in de presentatie', url: PRES + '#product:qg' }
      },
      {
        code: 'gm', groep: 'p', kort: 'QGM: compressormodule', product: 'qg',
        titel: 'QGM: de compressor als losse module',
        tekst: [
          'In de QG zit de compressor in een aparte module, de QGM. Bij service vervang je de module zonder het hele apparaat te demonteren.',
          'Per module zit er maar 152 gram R290 in, dus extra veiligheidsventilatie is niet nodig. De module is standaard online bereikbaar voor updates en beheer op afstand.'
        ],
        beeld: 'img/t-gm.jpg', beeldAlt: 'Qvantum QGM-compressormodule', beeldPas: 'contain',
        meer: { label: 'QGM in de presentatie', url: PRES + '#product:qgm' }
      },
      {
        code: 'q6', groep: 'p', kort: 'QG30/60: modulair voor gebouwen', product: 'q6',
        titel: 'QG30 en QG60: modulair voor gebouwen',
        tekst: [
          'Een modulaire water/water-warmtepomp voor appartementencomplexen, utiliteit en gedeelde bronnen. 28 en 56 kW per rack, in cascade tot 720 kW standaard en verder tot megawatts.',
          'Modules van 70 kg passen door elke deur. Het is een ander platform dan de QG14, met een eigen regeling (QC Pro).'
        ],
        noot: 'QG30 en QG60: voorlopige gegevens, onder voorbehoud van certificering.',
        beeld: 'img/t-q6.jpg', beeldAlt: 'Rack met twee QG30-modules', beeldPas: 'contain',
        meer: { label: 'QG60 in de presentatie', url: PRES + '#product:qg30' }
      },
      {
        code: 'f1', groep: 'p', kort: '1-fase 230 V',
        titel: 'Werkt op 1-fase 230 V',
        tekst: [
          'Verwarmen en warm water op een enkelfase-aansluiting, zonder verzwaring. Dat scheelt in bestaande bouw, waar vaak geen 3-fase-aansluiting is.',
          'Dat geldt voor de QG7 en QG14, de QE4 en QE6, en de QA9.'
        ],
        beeld: 'img/t-f1.jpg', beeldAlt: 'Appartementengebouw van baksteen', beeldPos: '45% 50%',
        meer: { label: 'Informatiebladen in de partnerbibliotheek', url: PB + '/ontwerpen' }
      },
      {
        code: 'be', groep: 'o', kort: 'BENG en Uniec 3',
        titel: 'Rekenen in BENG en Uniec 3',
        tekst: [
          'Heeft een product een kwaliteitsverklaring in het openbare BCRG-register, dan reken je in Uniec 3 met gemeten waarden in plaats van forfaitaire.',
          'Per product staan de kwaliteitsverklaring, de ISDE-meldcode en een invulinstructie voor je klaar.'
        ],
        beeld: 'img/t-be.jpg', beeldAlt: 'Gevel van een appartementengebouw',
        meer: { label: 'Invulinstructies in de partnerbibliotheek', url: PB + '/ontwerpen' }
      },
      {
        code: 'qp', groep: 'o', kort: 'Doorrekenen in QPlanner',
        titel: 'Wij rekenen je project door in QPlanner',
        tekst: [
          'Stuur ons woningtype, aantallen, bron en planning. Wij rekenen je project door in QPlanner: vermogen, bron, tapwater en verbruik.',
          'De uitkomst is de basis voor je ontwerp en je BENG-berekening. Zelf rekenen kan ook, met een Qvantum-account.'
        ],
        beeld: 'img/t-qp.jpg', beeldAlt: 'Hand wijst op een bouwtekening',
        meer: { label: 'QPlanner en de andere tools', url: PB + '/tools' }
      },
      {
        code: 'od', groep: 'o', kort: 'Ontwerpdocumenten',
        titel: 'Alles voor je ontwerp en bestek',
        tekst: [
          'Principeschema\'s, installatiehandboeken, informatiebladen, verklaringen en invulinstructies staan op één plek, altijd in de laatste versie.',
          '3D-modellen en de prijslijst open je na het inloggen als partner.'
        ],
        beeld: 'img/t-od.jpg', beeldAlt: 'Leidingwerk bij een warmtepomp', beeldPos: '50% 50%',
        meer: { label: 'Naar Ontwerpen', url: PB + '/ontwerpen' }
      },
      {
        code: 'rf', groep: 'o', kort: 'Referenties', referenties: true,
        titel: 'Projecten die lijken op dat van jou',
        tekst: ['Een paar projecten met Qvantum die passen bij wat we bespraken.'],
        beeld: 'img/t-rf.jpg', beeldAlt: 'Doorsnede van Wooncoöperatie Stroom',
        meer: { label: 'Alle referenties in de presentatie', url: PRES + '#portfolio' }
      },
      {
        code: 'ib', groep: 'i', kort: 'Snel in bedrijf',
        titel: 'Snel in bedrijf',
        tekst: [
          'Scan de QR-code op de unit, neem de instellingen over uit een template en zet de unit in bedrijf met de app of op het display.',
          'Bij je eerste installatie komt Qvantum mee voor de inbedrijfstelling.'
        ],
        beeld: 'img/t-ib.jpg', beeldAlt: 'Telefoon met de Qvantum App voor een unit',
        meer: { label: 'Inbedrijfstelling in de partnerbibliotheek', url: PB + '/inbedrijfstelling' }
      },
      {
        code: 'sv', groep: 'i', kort: 'Service op afstand',
        titel: 'Service op afstand met QService',
        tekst: [
          'Met QService kijk je mee in elke installatie. Storingen zie je voordat de klant belt.',
          'Software-updates en diagnose gaan op afstand.'
        ],
        beeld: 'img/t-sv.jpg', beeldAlt: 'Telefoon met QService',
        meer: { label: 'QService en de andere tools', url: PB + '/tools' }
      },
      {
        code: 'tb', groep: 'i', kort: 'Thermische batterij',
        titel: 'Thermische batterij: warmte opslaan als stroom goedkoop is',
        tekst: [
          'Het buffervat werkt als thermische batterij. De warmtepomp laadt het vat als stroom goedkoop of groen is, en gebruikt die warmte later voor verwarming en tapwater.',
          'Zo schuift het verbruik naar de goedkope uren, terwijl het comfort gelijk blijft. In Vorden passen zo 35 woningen met een EMS en de thermische batterij op een aansluiting van 3×80 A.'
        ],
        beeld: 'img/t-tb.jpg', beeldAlt: 'Schema thermische batterij in vier standen: tapwater, buffer verwarmen, verwarming en alles tegelijk', beeldPas: 'schema',
        bijschrift: 'De vier standen uit de presentatie. Klik op het schema om het te vergroten.',
        meer: { label: 'De QH175 in de presentatie', url: PRES + '#product:qh175' }
      },
      {
        code: 'tc', groep: 'i', kort: 'Toegangscontrole',
        titel: 'Toegangscontrole: jij bepaalt wat de bewoner kan instellen',
        tekst: [
          'Per functie leg je in de Qvantum App vast wat de bewoner ziet en binnen welke marges die mag bijsturen. Dat geldt voor de QT-thermostaat én voor het display van de warmtepomp, dus ook zonder thermostaat. Jij blijft alles meten.',
          'Handig bij verhuur, vakantieparken en corporaties: de bewoner stuurt binnen de bandbreedte die jij instelt, en je krijgt minder meldingen van bewoners die aan instellingen draaien.'
        ],
        tabel: { kop: ['Functie', 'Mogelijkheid', 'Bandbreedte'], rijen: [
          ['Temperatuur', 'Uit of beperkt', 'Binnen 15–25 °C, bijv. 18–21 °C'],
          ['Stooklijn bij regeling op buitentemperatuur', 'Beperkt', 'Binnen −9 tot +9, bijv. −3 tot +3'],
          ['Douchecapaciteit', 'Uit of beperkt', '2 tot 5 personen'],
          ['Extra warm water, afwezigheid, weer', 'Verborgen', 'De beheerder stelt de modus vooraf in'],
          ['QR-code voor de app', 'Verborgen', 'De bewoner kan de warmtepomp niet aan de app koppelen'],
          ['Smart Control', 'Verborgen', 'De beheerder stelt de modus vooraf in'],
          ['Auto, Manual en elektrisch element', 'Verborgen', 'Alles zichtbaar of alles verborgen'],
          ['Instellingenmenu', 'Verborgen', 'De bewoner ziet alleen nog apparaatinformatie'],
          ['Ventilatie uitzetten (QE)', 'Verborgen', 'De bewoner kan de ventilatie niet uitzetten']
        ] },
        beeld: 'img/t-tc.jpg', beeldAlt: 'Twee schermen Toegangscontrole in de Qvantum App', beeldPas: 'schema'
      },
      {
        code: 'st', groep: 'i', kort: 'Slim en netbewust sturen',
        titel: 'Slim en netbewust sturen',
        tekst: [
          'SmartControl stuurt elke warmtepomp op de dynamische energieprijs en gebruikt de woning als buffer. Dat is beschikbaar.',
          'Collectief en netbewust sturen kan vandaag al: via Modbus, SG-Ready of de API stuurt een extern EMS of gebouwbeheersysteem een hele vloot aan. Een eigen Qvantum-platform voor vlootbeheer is in ontwikkeling.'
        ],
        beeld: 'img/t-st.jpg', beeldAlt: 'Abstracte lichtbanen in blauw en oranje',
        meer: { label: 'Koppelingen in de partnerbibliotheek', url: PB + '/ontwerpen' }
      },
      {
        code: 'pp', groep: 's', kort: 'Partnerprogramma',
        titel: 'Word Qvantum-partner',
        tekst: [
          'Volg de basistraining in Apeldoorn: een ochtend, en gratis. Daarna ben je gecertificeerd Qvantum-partner, zoals de garantievoorwaarden vragen voor de inbedrijfstelling en voor garantiereparaties.',
          'Je krijgt toegang tot de prijslijst, tekeningen en QService. Je eerste bestellingen lopen via je accountmanager.'
        ],
        beeld: 'img/t-pp.jpg', beeldAlt: 'Twee mensen geven elkaar een hand', beeldPos: '55% 50%',
        meer: { label: 'Partner worden', url: PB + '/starten' }
      },
      {
        code: 'gs', groep: 's', kort: 'Garantie en service',
        titel: 'Garantie en service: vijf jaar zekerheid, en wij nemen de storingsdienst over',
        tekst: [
          'Elke Qvantum-warmtepomp heeft 2 jaar fabrieksgarantie, met daarop aansluitend 3 jaar aanvullende garantie als aan de garantievoorwaarden is voldaan. Samen 5 jaar.',
          'Met een servicecontract nemen wij de storingsdienst 5 jaar over. De bewoner meldt een storing aan de warmtepomp direct bij Qvantum. Wij stellen op afstand een diagnose en onze servicepartner komt zo nodig langs: met vaste reactietijden, zonder voorrijkosten, en met arbeid en onderdelen gedekt tot en met jaar 5. Het garantiebezoek in jaar 3 zit erin, en het contract gaat mee bij verkoop van de woning.',
          'Je sluit het servicecontract af bij de bestelling of uiterlijk 3 maanden na de installatie. Bij de eerste inbedrijfstelling van een nieuwe installateur is Qvantum er standaard bij; daarna kun je een inbedrijfstelling door Qvantum als aparte dienst inkopen.'
        ],
        beeld: 'img/t-gs.jpg', beeldAlt: 'Monteur bij een woningproject', beeldPos: '84% 40%',
        meer: { label: 'Alles over het servicecontract', url: PB + '/servicecontract' }
      }
    ],

    /* §4 standaardselecties; §5 standaardfase per doelgroep */
    doelgroepen: [
      { code: 'iw', naam: 'Installateur (woningen)', fase: 'pw', themas: ['wq', 'pf', 'qe', 'qa', 'qg', 'ib', 'sv', 'pp'] },
      { code: 'ip', naam: 'Installateur (grote projecten)', fase: 'cp', themas: ['wq', 'pf', 'qg', 'q6', 'qp', 'sv', 'rf', 'pp'] },
      { code: 'ad', naam: 'Adviseur of ingenieursbureau', fase: 'ow', opening: { beeld: 'img/t-openpr.jpg' }, themas: ['pf', 'be', 'qp', 'od', 'st', 'rf'] },
      { code: 'po', naam: 'Projectontwikkelaar', fase: 'cp', opening: { beeld: 'img/t-openpr.jpg' }, themas: ['wq', 'qe', 'q6', 'f1', 'qp', 'rf'] },
      { code: 'wc', naam: 'Woningcorporatie of gemeente', fase: 'or', opening: { beeld: 'img/t-openbw.jpg' }, themas: ['wn', 'pf', 'qe', 'qg', 'sv', 'st', 'gs', 'rf'] }
    ],

    /* §5 vervolgstap per fase. Fase 1 heeft nog geen HubSpot-koppeling: "mail" opent een mail aan de salescollega
       met onderwerp en een opzet; "link" gaat naar een bestaande pagina. Fase 2: vooraf ingevuld formulier (zie voorstel). */
    fases: [
      { code: 'or', naam: 'Oriënterend', uitleg: 'Kennisgemaakt, nog geen concreet project',
        knop: 'Plan een vervolggesprek met {voornaam}', type: 'mail',
        onderwerp: 'Vervolggesprek na onze kennismaking',
        body: 'Hoi {voornaam},\n\nIk wil graag een vervolggesprek. Deze momenten komen mij goed uit:\n- \n- \n\nGroet,\n' },
      { code: 'cp', naam: 'Concreet project', uitleg: 'Er is een project, met gegevens of tekeningen',
        knop: 'Stuur je projectgegevens, wij rekenen door', type: 'mail',
        onderwerp: 'Projectgegevens voor een doorrekening in QPlanner',
        body: 'Hoi {voornaam},\n\nHierbij de gegevens van ons project:\n- Plaats of postcode:\n- Woningtype en aantal:\n- Nieuwbouw of renovatie:\n- Bron (lucht, bodem, collectief):\n- Planning:\n\nTekeningen stuur ik als bijlage mee.\n\nGroet,\n' },
      { code: 'ow', naam: 'Ontwerpen of rekenen', uitleg: 'Adviseur zit in de ontwerpfase',
        knop: 'Naar de ontwerpdocumenten en Uniec 3', type: 'link', url: PB + '/ontwerpen' },
      { code: 'pw', naam: 'Partner worden', uitleg: 'Installateur wil met Qvantum werken',
        knop: 'Meld je aan voor de basistraining', type: 'link', url: PB + '/starten#training-aanmelden' },
      { code: 'ap', naam: 'Al partner', uitleg: 'Werkt al met Qvantum',
        knop: 'Log in voor tekeningen en prijslijst', type: 'link', url: PB + '/_hcms/mem/login' }
    ],

    /* meet = neutrale code voor GA4 (s1–s4), op advies van de meetsessie 10 dec: initialen zijn herleidbaar.
       Gegevens zoals op www.qvantum.nl/installateurs (opgehaald 10 dec 2026). Viktor staat daar niet op:
       mail = zijn werkadres, telefoon = algemeen nummer (eigen 06 niet gecontroleerd), geen foto.
       Kopie voor de beurspresentatie: alleen de salescollega's; Mark (mv) en Sander (se) staan alleen in de salesrecap (Viktor, 10 dec, 15 dec). */
    sales: [
      { code: 'kp', meet: 's1', naam: 'Koen Pape', voornaam: 'Koen', rol: 'Accountmanager Noord-Holland, Utrecht, Noord-Brabant en Limburg', tel: '06 52758128', telHref: 'tel:+31652758128', mail: 'koen.pape@qvantum.com', foto: 'https://www.qvantum.nl/hs-fs/hubfs/Qvantum%20Netherlands/Websites/landing-nl/team-koen.jpg?v=2&width=192&height=192&name=team-koen.jpg' },
      { code: 'pb', meet: 's2', naam: 'Pascal Boy', voornaam: 'Pascal', rol: 'Accountmanager Zuid-Holland en Zeeland', tel: '06 14306345', telHref: 'tel:+31614306345', mail: 'pascal.boy@qvantum.com', foto: 'https://www.qvantum.nl/hs-fs/hubfs/Qvantum%20Netherlands/Websites/landing-nl/team-pascal.jpg?v=2&width=192&height=192&name=team-pascal.jpg' },
      { code: 'sr', meet: 's3', naam: 'Sebastiaan Rietveld', voornaam: 'Sebastiaan', rol: 'Accountmanager Gelderland, Overijssel, Flevoland, Drenthe, Friesland en Groningen', tel: '06 42166470', telHref: 'tel:+31642166470', mail: 'sebastiaan.rietveld@qvantum.com', foto: 'https://www.qvantum.nl/hs-fs/hubfs/Qvantum%20Netherlands/Websites/landing-nl/team-sebastiaan.jpg?v=2&width=192&height=192&name=team-sebastiaan.jpg' },
      { code: 'vh', meet: 's4', naam: 'Viktor de Haan', voornaam: 'Viktor', rol: 'Business Development Manager', tel: '055 – 234 0640', telHref: 'tel:+31552340640', mail: 'viktor.de.haan@qvantum.com', foto: '', algemeenNummer: true }
    ],

    /* Referenties uit de beurspresentatie. p = producten (qe, qa, qg, lb4), c = collectief of groot, d = doelgroepen.
       Het thema Referenties kiest er standaard drie: eerst Nederland, dan overlap met de gekozen producten en doelgroep. */
    cases: [
      { id: 'detol', titel: 'De Tol', plaats: 'Zaltbommel · nieuwbouw', omvang: '140 appartementen', kern: 'Ventilatielucht-warmtepomp per woning, minder werk op de bouwplaats.', land: 'nl', p: ['qe'], c: true, d: ['po', 'wc', 'ip'] },
      { id: 'stroom', titel: 'Wooncoöperatie Stroom', plaats: 'Amsterdam · nieuwbouw', omvang: '30 woningen en 2 ruimtes', kern: '28 QG-units op een PVT-dak en een bron in de fundering.', land: 'nl', p: ['qg'], c: true, d: ['po', 'ad', 'ip', 'wc'] },
      { id: 'vakantiepark', titel: 'Duurzaam vakantiepark', plaats: 'Nederland · renovatie', omvang: 'Ruim 40 woningen', kern: 'QG7PC op een bestaande WKO, actief en passief koelen, met gastmodus voor verhuur.', land: 'nl', p: ['qg'], c: true, d: ['ip', 'po'] },
      { id: 'vreeswijk', titel: 'Theehuys Museumwerf', plaats: 'Nieuwegein · renovatie', omvang: '1 gebouw, gasloos', kern: 'QG14 op aquathermie via een energiedamwand, warmte uit kanaalwater.', land: 'nl', p: ['qg'], c: false, d: ['ad', 'iw', 'wc'] },
      { id: 'bathmen', titel: 'Bathmense Enk', plaats: 'Bathmen · nieuwbouw', omvang: '14 woningen', kern: 'Ventilatielucht-warmtepomp: compact, betaalbaar en snel geplaatst.', land: 'nl', p: ['qe'], c: false, d: ['iw', 'po'] },
      { id: 'mathilda', titel: 'Mathilda', plaats: 'Oosterhout · renovatie', omvang: '12 appartementen', kern: 'Compacte alles-in-één unit die in kleine schachten past.', land: 'nl', p: ['qe'], c: false, d: ['iw', 'po', 'wc'] },
      { id: 'dekroon', titel: 'Hotel De Kroon', plaats: 'Hellevoetsluis · transformatie', omvang: '7 appartementen', kern: 'Leegstand wordt woonruimte, met een ventilatielucht-warmtepomp per appartement.', land: 'nl', p: ['qe'], c: false, d: ['po', 'iw'] },
      { id: 'austerlitz', titel: 'Vervanging ketel', plaats: 'Austerlitz · bestaande woning', omvang: '1 woning', kern: 'QA9 op de bestaande radiatoren.', land: 'nl', p: ['qa'], c: false, d: ['iw'] },
      { id: 'vorden', titel: 'Netbewust bouwen', plaats: 'Vorden · nieuwbouw', omvang: '35 recreatiewoningen', kern: 'Ventilatielucht-warmtepompen met EMS-sturing en piekshaving.', land: 'nl', p: ['qe'], c: true, st: true, d: ['po', 'ad', 'wc'] },
      { id: 'buizerd', titel: 'De Buizerd', plaats: 'Lelystad', omvang: '108 appartementen', kern: 'Collectief met twee LB4-units: minder gas en lagere stookkosten.', land: 'nl', p: ['lb4'], c: true, d: ['wc', 'ip'] },
      { id: 'beatrixhof', titel: 'Beatrixhof', plaats: 'Uden', omvang: '432 appartementen', kern: 'Per blok LB4-units met aparte drycoolers: stil in de woonwijk.', land: 'nl', p: ['lb4'], c: true, d: ['wc', 'ip'] },
      { id: 'kensington', titel: '100 Kensington', plaats: 'Londen · nieuwbouw', omvang: '462 appartementen', kern: 'QGC 7 en 14 op een ZLT-lus, verwarmen en koelen met een eigen regeling per appartement.', land: 'uk', p: ['qg'], c: true, d: ['ip', 'ad', 'po'] },
      { id: 'ditzum', titel: 'ZLT-net', plaats: 'Jemgum/Ditzum · nieuwbouw', omvang: '100+ warmtepompen', kern: 'QGC op bodemlussen in een zeer lage temperatuur-warmtenet.', land: 'de', p: ['qg'], c: true, d: ['ad', 'ip', 'wc'] },
      { id: 'roundway', titel: 'Roundway', plaats: 'Londen · nieuwbouw', omvang: '76 appartementen', kern: 'QE per appartement: verwarming, warm water en ventilatie.', land: 'uk', p: ['qe'], c: true, d: ['po', 'ip'] },
      { id: 'minories', titel: 'Minories', plaats: 'Londen · transformatie', omvang: '17 appartementen', kern: 'QE met QS-toevoermodule, minder werk op de bouwplaats.', land: 'uk', p: ['qe'], c: false, d: ['po'] }
    ]
  };

  /* Kies standaard drie referenties bij de gekozen thema's en doelgroep. */
  w.QV_RECAP.kiesReferenties = function (themas, doelgroep, n) {
    var prods = themas.filter(function (t) { return ['qe', 'qa', 'qg', 'q6'].indexOf(t) > -1; });
    var wilCollectief = themas.indexOf('q6') > -1 || doelgroep === 'ip' || doelgroep === 'wc';
    return w.QV_RECAP.cases.map(function (c, i) {
      var s = 0;
      c.p.forEach(function (p) { if (prods.indexOf(p) > -1) s += 3; });
      if (themas.indexOf('q6') > -1 && c.c && c.p.indexOf('qg') > -1) s += 3;
      if (themas.indexOf('st') > -1 && c.st) s += 2;
      if (wilCollectief && c.c) s += 1;
      if (c.d.indexOf(doelgroep) > -1) s += 2;
      if (c.land === 'nl') s += 1.5;
      return { id: c.id, s: s, i: i };
    }).sort(function (a, b) { return b.s - a.s || a.i - b.i; }).slice(0, n || 3).map(function (x) { return x.id; });
  };
})(window);
