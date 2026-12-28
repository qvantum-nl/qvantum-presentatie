/* GEGENEREERD door tools/recap-kopie.mjs uit werkmap/outputs/sales-recap/site/js/route.js. Niet met de hand wijzigen: pas de bron aan en draai het script. */
/* Salesroute per doelgroep voor de beurspresentatie (?route=sales&doelgroep=...), ronde 1, 10 december 2026.
   Beheer: beurspresentatiesessie. themas.js (salesrecap) levert de salescollega's (sales) en de referenties (cases); de recap laadt dit bestand niet.
   Bron en controle per claim: werkmap/outputs/beurspresentatie/Qvantum_Beurspresentatie_Ronde1_Overdracht-Claude-Design_v1.md, deel 5.
   Regels: alleen openbare tekst; de nieuwe QE heet QE5 / QE7 (net als HQ, Viktor 10 dec), de QE4 / QE6 blijft nu leverbaar, geen leverdatum; geen dB, koelcijfers, tapwatervolume of efficiëntiecijfers van de QE7;
   je-vorm, apparaat of unit; garantie 2 + 3 alleen NL; geen concurrentievergelijking; geen relatieve beeldpaden. */
(function (w) {
  var PB = 'https://partners.qvantum.nl';
  var WWW = 'https://www.qvantum.nl';

  w.QV_RECAP_ROUTE = {
    versie: 1,
    taal: 'nl',
    _gedeeld: {
      wie: 'Qvantum ontwikkelt en bouwt warmtepompen in eigen fabrieken in Zweden en Hongarije. In Nederland zitten we in Apeldoorn, met eigen accountmanagers, support en training.',
      noot: 'Voorlopige gegevens, onder voorbehoud van certificering.',
      contactLabel: 'Je contactpersoon',
      kernidee: 'Past bij het gebouw, niet andersom',
      prioriteitenTitel: 'Wat voor jou telt',
      prioriteitenIntro: 'Voordat we over ons product praten: dit is wat we horen dat voor jou het belangrijkst is.',
      product: {
        titel: 'Maak kennis met de QE5 en QE7',
        tekst: 'Verwarmen, warm water en ventilatie in één apparaat, 60 cm breed en net geen 2 meter hoog (1.930 mm). Op R290, een natuurlijk koudemiddel, met een toerengeregelde compressor en ventilator die alleen zo hard werken als de woning nodig heeft. Op een gewone 230 V-aansluiting en standaard verbonden, met app en slimme regeling. Tot de QE5 en QE7 leverbaar zijn, leveren we de QE4 en QE6.'
      },
      werking: {
        titel: 'De woning verwarmen met warmte die er al is',
        intro: 'Elke woning moet geventileerd worden. Normaal gaat de warme, gebruikte lucht zo via het dak naar buiten. De QE vangt die eerst op.',
        stappen: [
          ['Warme lucht verlaat keuken en badkamer', 'De ventilatie zuigt gebruikte binnenlucht af uit de ruimtes die dat het meest nodig hebben.'],
          ['De QE haalt de warmte eruit', 'Hij brengt die warmte op een bruikbare temperatuur en mengt buitenlucht bij als de woning meer nodig heeft.'],
          ['De warmte gaat terug de woning in', 'Naar radiatoren, vloerverwarming en warm water. De afgekoelde lucht gaat naar buiten.']
        ]
      },
      scop: {
        titel: 'Wat SCOP 4,96 betekent',
        erin: '1 kWh stroom',
        eruit: '4,96 kWh warmte',
        tekst: 'Met vloerverwarming haalt de QE5 gemiddeld over het stookseizoen 4,96 kWh warmte uit elke kWh stroom (SCOP bij 35 °C). Met warmere radiatoren is het cijfer lager.'
      },
      verhalenLabels: { eenvoudiger: 'Eenvoudiger', soepeler: 'Soepeler', slimmer: 'Slimmer' },
      praktijkTitel: 'In de praktijk',
      praktijkNoot: 'Project met de huidige QE.',
      vragenTitel: 'Wat je je misschien afvraagt',
      bellenOfMailen: 'Bel of mail'
    },

    installateur: {
      code: 'iw',
      kop: 'Sneller geplaatst, minder redenen om terug te komen',
      prioriteiten: [
        ['Een snelle, voorspelbare installatie', 'Smalle trappen, krappe ruimtes en oude systemen mogen van één werkdag geen twee maken.'],
        ['Geen reden om terug te rijden', 'Elk nabezoek kost tijd, marge en vertrouwen.'],
        ['Een goed antwoord over koudemiddelen', 'Klanten vragen naar de F-gasregels.']
      ],
      vraag: 'Wat bepaalt voor jou welke warmtepomp je plaatst?',
      antwoord: 'Oude radiatoren, weinig ruimte of nieuwbouw: de QE past zich aan het huis aan, zodat jij niets hoeft te verbouwen om hem te laten passen.',
      cijfers: [['60 cm', 'breed, voor krappe ruimtes'], ['230 V', 'eenfase-aansluiting'], ['80 °C', 'voor bestaande radiatoren'], ['0,02', 'GWP van R290']],
      verhalen: {
        eenvoudiger: { kop: 'Lichter te dragen, eenvoudig aan te sluiten', tekst: 'Het apparaat bestaat uit modules: het compressordeel gaat er apart uit, zodat je lichter de trap op en door smalle deuren komt. Gewone 230 V-aansluiting; verwarmen, warm water en ventilatie in één apparaat.', bewijs: [['60 cm', 'breed'], ['230 V', 'eenfase'], ['80 °C', 'aanvoer']] },
        soepeler: { kop: 'Hij houdt de wacht als jij weg bent', tekst: 'De QE bewaakt zijn koudemiddelcircuit en schakelt het uit bij een lek; het R290-circuit is af fabriek afgedicht en getest. De bewoner krijgt een filtermelding als het filter echt vuil is.', bewijs: [['Af fabriek', 'afgedicht en getest'], ['Lekken', 'bewaakt, met uitschakeling'], ['2 + 3', 'jaar garantie']] },
        slimmer: { kop: 'Ingesteld op het huis voor je', tekst: 'Instelbare luchtinlaat, in- en uitgangen en ruimtesensoren van derden via Modbus: zo pas je de QE in het systeem dat er al is.', bewijs: [['Modbus', 'ruimtesensoren van derden'], ['I/O', 'instelbare in- en uitgangen'], ['Variabel', 'toerengeregelde compressor en ventilator']] }
      },
      scop: false,
      vragen: [
        ['Is hij klaar voor de F-gasregels?', 'Ja: R290, een natuurlijk koudemiddel met GWP 0,02.'],
        ['Is R290 binnenshuis veilig?', 'Het circuit is af fabriek afgedicht en getest, de QE bewaakt het en schakelt uit bij een lek, en de elektronica is vonkvrij.'],
        ['Werkt hij met de oude radiatoren?', 'Ja, tot 80 °C, en de luchtinlaat mengt buitenlucht bij als het huis meer warmte vraagt.'],
        ['Wat als er iets misgaat?', 'De QE bewaakt zichzelf en meldt problemen vroeg. Je hebt 2 + 3 jaar garantie.']
      ],
      volgende: { kop: 'Laten we je eerste QE-klus vinden', stappen: ['Kies een eerste project', 'We lopen het samen door', 'Je volgt de gratis basistraining'], knop: 'Partner worden', url: PB + '/starten' }
    },

    bewoner: {
      code: 'bw',
      kop: 'Warmte uit lucht waarvoor je al betaald hebt',
      prioriteiten: [
        ['Lagere energierekeningen', 'Verwarming en warm water zijn een groot deel van wat een woning kost.'],
        ['Comfort zonder erbij na te denken', 'Warme kamers, hete douches en stille nachten.'],
        ['Niets om je zorgen over te maken', 'Een verwarming die laat weten wat ze nodig heeft.']
      ],
      vraag: 'Wat zou je het liefst veranderen aan hoe je huis nu wordt verwarmd?',
      antwoord: 'Oude radiatoren of nieuwe vloerverwarming: de QE past zich aan je woning aan. Je hoeft niets te verbouwen.',
      cijfers: [['80 °C', 'voor je radiatoren'], ['A+++', 'QE5'], ['4,96', 'SCOP bij 35 °C, QE5'], ['1', 'apparaat voor alles']],
      verhalen: {
        eenvoudiger: { kop: 'Houd je radiatoren', tekst: 'Water tot 80 °C, dus de QE werkt met de radiatoren die je hebt, en met vloerverwarming. Verwarmen, warm water en ventilatie in één apparaat.', bewijs: [['80 °C', 'aanvoer'], ['1', 'apparaat'], ['3', 'functies: verwarmen, warm water, ventilatie']] },
        soepeler: { kop: 'Warme kamers, hete douches, stille nachten', tekst: 'De QE werkt alleen zo hard als je huis vraagt. De stille modus houdt hem \'s nachts rustig, en een grotere tapwaterwisselaar houdt drukke ochtenden bij.', bewijs: [['Stille modus', '\'s nachts'], ['Toerengeregeld', 'compressor en ventilator'], ['2 + 3', 'jaar garantie']] },
        slimmer: { kop: 'Hij laat weten wat hij nodig heeft', tekst: 'De app vraagt om een nieuw filter als het echt vuil is. De QE werkt met Plugwise en HomeWizard en bewaakt zijn eigen koudemiddelcircuit.', bewijs: [['Filter', 'melding bij echte vervuiling'], ['Plugwise', 'en HomeWizard'], ['Lekken', 'bewaakt']] }
      },
      scop: { slot: 'Je verwarmt je huis met energie waarvoor je al betaald hebt.' },
      vragen: [
        ['Heb ik nieuwe radiatoren nodig?', 'De QE levert water tot 80 °C, dus hij kan werken met je radiatoren. Je installateur bekijkt je woning voordat hij iets adviseert.'],
        ['Hoor ik hem?', 'Hij werkt alleen zo hard als nodig, en de stille modus begrenst hem \'s nachts.'],
        ['Is het koudemiddel veilig?', 'R290 is natuurlijk; het circuit is af fabriek afgedicht en getest, en de QE schakelt uit bij een lek.'],
        ['Wat kost het?', 'Dat hangt af van je woning. Je installateur maakt een voorstel, met de subsidie die voor jou geldt.']
      ],
      volgende: { kop: 'Laten we naar je woning kijken', stappen: ['Je installateur bekijkt de ventilatie, de radiatoren en je warmwatergebruik', 'Je krijgt een voorstel', 'Je installateur plaatst de QE, en je volgt hem in de app'], knop: 'Meer over warmtepompen voor je woning', url: WWW + '/bewoners' }
    },

    corporatie: {
      code: 'wc',
      kop: 'Lage exploitatiekosten, minder omkijken',
      prioriteiten: [
        ['Exploitatiekosten', 'Energie is een van de grootste kostenposten, en bewoners merken dat.'],
        ['Minder storingsbezoeken', 'Elke klacht en elk bezoek kost tijd en geld.'],
        ['De regels van morgen', 'Energie- en koudemiddelregels worden strenger.']
      ],
      vraag: 'Welke gebouwen wil je als eerste verduurzamen?',
      antwoord: 'Oudere complexen met radiatoren of nieuwe appartementen: de QE past zich aan het gebouw aan, met één apparaat per woning.',
      cijfers: [['60 cm', 'breed'], ['80 °C', 'voor bestaande radiatoren'], ['A+++', 'bij 35 én 55 °C, QE5'], ['0,02', 'GWP van R290']],
      verhalen: {
        eenvoudiger: { kop: 'Eén apparaat per woning, in het gebouw dat je hebt', tekst: '60 cm breed en in modules, lichter de trap op. 230 V eenfase en tot 80 °C voor bestaande radiatorsystemen.', bewijs: [['60 cm', 'breed'], ['230 V', 'eenfase'], ['80 °C', 'aanvoer']] },
        soepeler: { kop: 'Minder om naar om te kijken', tekst: 'Stil \'s nachts, een filtermelding op echte behoefte en lekbewaking met uitschakeling. 2 + 3 jaar garantie.', bewijs: [['Filter', 'op echte behoefte'], ['Lekken', 'bewaakt, met uitschakeling'], ['2 + 3', 'jaar garantie']] },
        slimmer: { kop: 'Efficiënt in het kleinste appartement', tekst: 'Appartementen hebben lage ventilatiedebieten; de toerengeregelde compressor en ventilator houden de QE daar efficiënt.', bewijs: [['Toerengeregeld', 'compressor en ventilator'], ['Laag debiet', 'ook in kleine appartementen'], ['4', 'ventilatiestanden']] }
      },
      scop: { slot: 'Warmte teruggewonnen uit de eigen ventilatie van elk appartement.' },
      vragen: [
        ['Past hij in onze appartementen?', '60 cm breed, in modules die lichter naar binnen te dragen zijn, en efficiënt bij lage debieten.'],
        ['Werkt hij met onze radiatoren?', 'Ja, tot 80 °C.'],
        ['Hoeveel onderhoud vraagt hij?', 'Een filtermelding op echte behoefte, zelfbewaking van het koudemiddelcircuit en 2 + 3 jaar garantie.'],
        ['Is hij klaar voor de regels van morgen?', 'R290 met GWP 0,02, en A+++ bij 35 én 55 °C (QE5).']
      ],
      volgende: { kop: 'Laten we beginnen met één gebouw', stappen: ['Kies een pilotgebouw', 'We nemen de woningen op: debieten, radiatoren, warmtevraag', 'Voorstel en uitrolplan'], knop: 'Bespreek je project', url: WWW + '/projecten' }
    },

    ontwikkelaar: {
      code: 'po',
      kop: 'Hoogste energieklasse op weinig ruimte',
      prioriteiten: [
        ['Voldoen aan de energie-eisen', 'Binnen budget.'],
        ['Vloeroppervlak', 'Elke vierkante meter techniek kun je niet verkopen.'],
        ['De planning halen', 'Een eenvoudige installatie houdt de bouw op schema.']
      ],
      vraag: 'Wat is je volgende project, en wanneer gaat het in uitvoering?',
      antwoord: 'Van rijwoning tot appartementencomplex: de QE past zich aan elk woningtype aan, met één apparaat per woning.',
      cijfers: [['A+++', 'bij 35 én 55 °C, QE5'], ['60 cm', 'breed'], ['230 V', 'geen krachtstroom'], ['0,02', 'GWP van R290']],
      verhalen: {
        eenvoudiger: { kop: 'Eén apparaat, één aansluiting', tekst: 'Verwarmen, warm water en ventilatie in één apparaat van 60 cm breed. 230 V eenfase: krachtstroom is niet nodig.', bewijs: [['1', 'apparaat'], ['60 cm', 'breed'], ['230 V', 'eenfase']] },
        soepeler: { kop: 'Makkelijker op de bouwplaats', tekst: 'In modules, dus lichter naar binnen; het R290-circuit komt af fabriek afgedicht en getest.', bewijs: [['Modules', 'lichter naar binnen'], ['Af fabriek', 'afgedicht en getest'], ['1.930 mm', 'hoog']] },
        slimmer: { kop: 'Klaar voor de regels van straks', tekst: 'A+++ bij 35 én 55 °C (QE5), en R290 met GWP 0,02.', bewijs: [['A+++', '35 én 55 °C'], ['R290', 'natuurlijk koudemiddel'], ['0,02', 'GWP']] }
      },
      scop: false,
      vragen: [
        ['Helpt hij aan de energie-eisen te voldoen?', 'De QE5 haalt A+++ bij 35 én 55 °C, met SCOP 4,96 bij 35 °C. Een eigen kwaliteitsverklaring voor Uniec 3 is er nog niet; tot die er is reken je forfaitair.'],
        ['Hoeveel ruimte vraagt hij?', 'Eén apparaat van 60 cm breed en 1.930 mm hoog voor verwarmen, warm water en ventilatie.'],
        ['Welke aansluiting?', 'Een gewone 230 V-eenfase-aansluiting.'],
        ['Wanneer kunnen we hem krijgen?', 'Je accountmanager bespreekt de planning met je.']
      ],
      volgende: { kop: 'Laten we de QE specificeren voor je project', stappen: ['Deel je project: tekeningen, aantallen, bouwplanning', 'We specificeren samen, woningtype per woningtype', 'Voorstel en leverplan'], knop: 'Bespreek je project', url: WWW + '/projecten' }
    },

    adviseur: {
      code: 'ad',
      kop: 'De cijfers, onafhankelijk getest',
      prioriteiten: [
        ['Aangetoonde prestaties', 'Getest, geen marketingclaims.'],
        ['Duidelijke specificaties', 'Afmetingen, aansluitingen en integratie.'],
        ['Klaar voor de regels', 'De hele levensduur van het gebouw.']
      ],
      vraag: 'Voor welke projecten schrijf je het komende jaar voor?',
      antwoord: 'Oude radiatorsystemen of nieuwe lagetemperatuurvloeren: de QE past zich aan het gebouw aan.',
      cijfers: [['4,96', 'SCOP bij 35 °C, QE5'], ['A+++', 'bij 35 én 55 °C, QE5'], ['80 °C', 'aanvoer'], ['0,02', 'GWP van R290']],
      verhalen: {
        eenvoudiger: { kop: 'Eén apparaat om voor te schrijven', tekst: 'Verwarmen, warm water en ventilatie in één apparaat, 600 mm breed en 1.930 mm hoog. 230 V eenfase, met een instelbare luchtinlaat voor extra buitenlucht.', bewijs: [['600 mm', 'breed'], ['1.930 mm', 'hoog'], ['230 V', 'eenfase']] },
        soepeler: { kop: 'Geen verrassingen in de cijfers', tekst: 'SCOP 4,96 bij 35 °C en A+++ bij 35 én 55 °C (QE5). De verwarmingstests voor HP Keymark en MCS zijn afgerond. Afgedicht R290-circuit met lekbewaking.', bewijs: [['4,96', 'SCOP bij 35 °C'], ['A+++', '35 én 55 °C'], ['HP Keymark', 'en MCS: verwarmingstests afgerond']] },
        slimmer: { kop: 'Gebouwd om te integreren', tekst: 'Instelbare in- en uitgangen, ruimtesensoren van derden via Modbus en een verbonden platform.', bewijs: [['I/O', 'instelbaar'], ['Modbus', 'ruimtesensoren van derden'], ['Verbonden', 'standaard']] }
      },
      scop: false,
      vragen: [
        ['Zijn de cijfers onafhankelijk getest?', 'Ja, de verwarmingstests voor HP Keymark en MCS zijn afgerond.'],
        ['Kan ik hem al in Uniec 3 rekenen?', 'Nog niet met een eigen kwaliteitsverklaring; tot die er is reken je forfaitair.'],
        ['Hoe veilig is R290 in een woning?', 'Af fabriek afgedicht en getest circuit, lekbewaking met uitschakeling en vonkvrije elektronica.'],
        ['Hoe integreert hij?', 'Instelbare in- en uitgangen en ruimtesensoren van derden via Modbus.']
      ],
      volgende: { kop: 'Laten we je volgende project samen bekijken', stappen: ['Haal de documenten in de partnerbibliotheek', 'Bekijk een project samen met ons', 'Schrijf de QE voor'], knop: 'Naar de ontwerpdocumenten', url: PB + '/ontwerpen' }
    }
  };
})(window);
