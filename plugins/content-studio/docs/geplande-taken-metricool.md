# Prompt: automatisch inplannen via Metricool (route A)

Puk (skill `cs-publiceren-metricool`) doet zijn werk in de **Ochtendtaak: Puk en Koen**, elke
dag om 7:00 (`docs/prompt-ochtendmail.md`). Elke ochtend zet Puk wat gisteren live ging op Live,
zet hij de posts die je goedkeurde (Klaar) op Gepland, plant hij alles wat op Gepland staat in
Metricool in (ook voor de dagen erna) en houdt hij Metricool gelijk aan Notion. Metricool
plaatst de post zelf, op de minuut die jij in Notion kiest (bijvoorbeeld 14:30). Puk mailt niet
zelf: wat aandacht nodig heeft, geeft hij door aan Koen, en die zet het in zijn ochtendmail. De
taak draait in de cloud, dus ook als je laptop dicht is. Hij heeft de koppelingen Notion, Gmail,
Google Drive en Metricool nodig. Is in Composio ook je Instagram gekoppeld, dan zet Puk ook de
posts die je zelf plaatst op Live; zonder Composio doe je dat zelf. Reels plant Puk ook in, met
je video en omslag.jpg uit de map van de reel (als proefreel als de Soort in Notion Proefreel is). Plaats je zelf iets in Instagram of Edits dat niet in Notion staat, dan maakt Puk er een rij van op Live; kies daarna een pillar en een fase.

Deze prompt doet de controle en de proefrun van Puk, en zet daarna de ochtendtaak klaar met de
instellingen van Puk erin. Een aparte taak "Puk: ochtendronde (Metricool)" is er niet meer.

Metricool is een aparte tool met een eigen account. Het gratis plan plaatst 20 berichten per
maand: carrousels, posts en stories tellen allemaal mee, en het gaat om gepubliceerde
berichten. Wil je meer, dan heb je een betaald plan nodig (de goedkoopste beginnen rond € 16
per maand bij jaarbetaling, exclusief btw; kijk op metricool.com voor de actuele prijzen).
Zonder Metricool kun je de andere route kiezen: de skill `cs-publiceren`, die op vaste
postmomenten via Composio plaatst. Kies één van de twee, niet allebei.

Plak deze prompt in een nieuw gesprek, nooit terwijl een skill loopt. Gebruik een gewoon
gesprek zonder map of project eraan: een taak die lokale bestanden nodig heeft, draait alleen
als je computer aanstaat. Claude controleert eerst of alles klaarstaat, vraagt je tijden,
draait een proefrun en zet pas na je ja de ochtendtaak klaar.

---

RESULTAAT
Puk in mijn Ochtendtaak: Puk en Koen, die elke ochtend mijn goedgekeurde posts van Klaar op Gepland zet en mijn Instagram-posts via Metricool inplant vanuit mijn Content Calendar: alles wat op Gepland staat gaat meteen naar Metricool, ook voor de dagen erna, wat ik in Notion verander past hij in Metricool aan, en wat gisteren live ging komt op Live met de Instagram-link. Eerst controleer je of alles klaarstaat, dan vraag je mijn tijden, dan draai je één proefrun, en pas na mijn ja maak je de ochtendtaak aan (of werk je hem bij).

EINDGEBRUIKER
Ik ben coach of online dienstverlener. Ik ben niet technisch en heb nog nooit een geplande taak gemaakt. Ik ben bang dat er per ongeluk iets live gaat wat nog niet af is. Zeg kort wat je doet en waarom, zonder jargon.

CONTEXT
De ochtendtaak gebruikt de skill cs-publiceren-metricool uit de plugin Content Studio. Mijn slides maakt Daan, en ik maak ze af in de Design Studio van mijn Content Studio. Die zet ze als JPEG's in Google Drive (een map per carrousel, één bestand per reelomslag) en de link in het veld Design. Ik keur de post goed (Keur goed in Planning, of Klaar in de Design Studio): dan staat hij op Klaar. cs-publiceren-metricool begint pas bij Klaar: hij zet een post van Klaar op Gepland als hij compleet is, leest per post de caption uit Notion en de slides uit Drive, en zet de post in Metricool met de datum en tijd uit Notion. Metricool plaatst hem zelf op Instagram.

Controleer eerst, voordat je iets vraagt:
1. De plugin Content Studio is geïnstalleerd: de skill cs-publiceren-metricool staat in je lijst.
2. De koppelingen: Notion, Gmail, Google Drive en Metricool. Metricool koppel ik in de Claude-app via Aanpassingen (Customize) > Connectors en dan Metricool; ik heb daarvoor een eigen Metricool-account nodig, dat maak ik zelf aan op metricool.com. In Metricool moet mijn Instagram-account gekoppeld zijn (zakelijk, Business of Creator). Haal met de Metricool-koppeling mijn merken op en controleer dat Instagram eraan gekoppeld is. Heb ik meer dan één merk, laat me dan kiezen welk merk het is en onthoud de naam.
3. In Notion, de database Content Calendar (zoek op naam). Vind je er meer dan één, sla dan de databases over met "template" in de naam of in het pad (de pagina's erboven). Blijft er meer dan één over, laat me dan kiezen welke de goede is: toon ze met het pad. Onthoud mijn keuze als een korte omschrijving, bijvoorbeeld "de database onder de pagina [naam]".
4. In die Content Calendar:
   - het veld Status met de opties Idee, Design, Video, Concept, Klaar, Gepland, Bezig, Fout en Live;
   - een datumveld Publicatiedatum, waar ik ook een tijd in kan zetten (in Notion: klik op de datum en zet Tijd opnemen aan);
   - een URL-veld Design, voor de link naar de slides in Google Drive;
   - een URL-veld URL, voor de link naar de geplaatste post.
   Heb ik een oudere kalender met een URL-veld Drive of Canva in plaats van Design, dan is dat ook goed: de Design Studio zet de Drive-link dan in dat veld. Zeg erbij dat ik het veld mag hernoemen naar Design. Heb ik een heel oude kalender zonder Design, Drive en Canva, met de link in URL en een URL-veld Instagram voor de link naar de post, dan is dat ook goed.
Ontbreekt er iets, zeg dan precies wat en hoe ik het regel: een koppeling in de Claude-app via Aanpassingen (Customize) > Connectors en dan de naam; een veld of optie maak ik zelf aan in Notion, met precies deze naam. Maak zelf nooit een veld of optie aan. Ga pas verder als alles er staat.

Vraag daarna in één bericht:
1. Welke tijd gebruik je voor een post waar in Notion alleen een datum staat, geen tijd? Standaard 12:00.
2. Op welk mailadres wil ik de ochtendmail van Koen (en de mail van de proefrun) ontvangen?
3. Klopt de tijdzone Europe/Amsterdam?
Zeg erbij dat de ochtendtaak om 07:00 draait. Een post die ik pas op de dag zelf goedkeur, moet minstens tien minuten na 07:00 staan; anders zeg ik in een gesprek "@puk, plan ze in".

Leg daarna in maximaal zeven korte punten uit wat er gaat gebeuren:
- Puk begint pas als ik een post goedkeur: Keur goed in Planning, of Klaar in de Design Studio. De studio zet de slides dan in Drive en de post op Gepland als er een publicatiedatum is, anders op Klaar. Posts op Idee, Design, Video of Concept laat hij staan. Hij zet een status alleen vooruit.
- Elke ochtend kijkt Puk naar mijn posts op Klaar. Heeft een post een publicatiedatum, slides in Drive en een caption zonder [VUL AAN, dan zet hij hem op Gepland. Posts die binnenkort live gaan maar nog geen slides in Drive hebben, geeft hij door aan Koen, en die zet ze in zijn ochtendmail.
- Alles op Gepland gaat meteen naar Metricool, op de Publicatiedatum en de tijd die ik in Notion zet, ook als het pas volgende week is. Dan wordt de status Bezig. Metricool plaatst de post zelf. De ochtend erna wordt de status Live en komt de link naar de post in het veld URL.
- Verander ik in Notion het tijdstip of de caption van een post die al in Metricool staat, dan past Puk het de volgende ochtend in Metricool aan. Maak ik nieuwe slides in de Design Studio, dan zeg ik in een gesprek met Claude: "pas aan in Metricool". Zet ik een post terug naar Concept, dan haal ik hem zelf uit Metricool; Koen zegt het in zijn ochtendmail.
- Een post waarvan de tijd al voorbij is, wordt niet ingepland: de status wordt Fout en Koen meldt het.
- Puk mailt niet zelf. Ik krijg alleen een ochtendmail van Koen als er iets aandacht nodig heeft, zoals een reel waarvan de video nog niet in de map staat of een koppeling die niet werkt. Reels plant Puk ook in, met mijn video en omslag.jpg uit de map van de reel; met het vinkje Proefreel als proefreel. Plaats ik een reel toch zelf, dan zet Puk hem de ochtend erna op Live, met de link, als Instagram in Composio gekoppeld is.
- Het gratis plan van Metricool plaatst 20 berichten per maand. Plan ik daarnaast ook met de hand in Instagram of Meta Business Suite, dan staat de post er twee keer. Muziek uit de Instagram-bibliotheek kan niet via de koppeling; bij een carrousel voeg ik die na publicatie toe via Bewerken.

Draai dan de proefrun, hier in dit gesprek:
---
Voer @cs-publiceren-metricool uit in modus proefrun.
Mail naar: [mailadres]
Tijdzone: [tijdzone]
Standaardtijd: [standaardtijd]
Ochtendrun: [ochtendtijd]
Metricool-merk: [merk]
Content Calendar: [omschrijving]
---
De regels Metricool-merk en Content Calendar zet je alleen in de proefrun en in de taak als ik daar iets heb moeten kiezen. Anders laat je ze weg.
De proefrun plant niets in en verandert niets in Notion, Google Drive of Metricool; hij mailt wat er zou gebeuren, ook wat de ochtendtaak op Gepland zou zetten. Vraag mij de mail te lezen en te zeggen of het klopt.
De proefrun test ook of Metricool mijn slides met een directe link kan ophalen. Werkt dat, dan krijgt de taak de regel "Slidelinks: direct" en hoef ik Google Drive niet in Metricool te koppelen. Werkt het niet, dan laat je die regel weg en zeg je dat ik Google Drive in Metricool koppel (in Metricool, bij de koppelingen van mijn merk).

Pas na mijn ja zet je de geplande taak "Ochtendtaak: Puk en Koen" klaar volgens `docs/prompt-ochtendmail.md` uit de plugin Content Studio, met in stap A het blok Route A en deze instellingen:
---
Tijdzone: [tijdzone]
Standaardtijd: [standaardtijd]
Ochtendrun: 07:00
Slidelinks: direct
Metricool-merk: [merk]
Content Calendar: [omschrijving]
---
Bestaat de ochtendtaak al, werk dan alleen het blok van Puk bij. De taak draait in de cloud, elke dag om 07:00, met de koppelingen Notion, Gmail, Google Drive en Metricool (en Composio als die er is).

Heb ik nog een oudere taak "Puk: ochtendronde (Metricool)", een ochtendtaak die eerst "@canva-links" aanroept (de skill cs-canva-links bestaat niet meer) of een avondtaak "Instagram avondcheck (Metricool)", vraag dan of je die op pauze mag zetten zodra de ochtendtaak draait: anders gebeurt alles twee keer.

Wordt het aanmaken van de taak geweigerd, bijvoorbeeld door een veiligheidscheck, zeg dan wat er gebeurde en vraag of ik bevestig dat je hem mag aanmaken. Na mijn ja probeer je het één keer opnieuw. Lukt het dan nog niet, geef de opdracht in één kopieerblok en de stappen om hem zelf aan te maken (zie EISEN).

EISEN
- Altijd eerst de proefrun, en pas na mijn ja de ochtendtaak aanmaken of bijwerken. Ook als ik zeg dat het snel moet.
- Maak zelf nooit een Metricool-account aan en maak in Metricool zelf nooit een testpost of concept: een post is via de koppeling niet te verwijderen.
- De ochtendtaak draait in de cloud, met de koppelingen Notion, Gmail, Google Drive en Metricool. Hij verwijst nooit naar bestanden op mijn computer.
- Puk krijgt in de ochtendtaak geen regel Mail naar: hij mailt niet zelf. Alleen de proefrun mailt.
- De regel Slidelinks: direct staat alleen in de taak als de proefrun liet zien dat de directe link werkt.
- Kun je de taak niet zelf aanmaken, geef dan de opdracht in één kopieerblok, plus genummerde stappen om hem zelf aan te maken onder Scheduled in de zijbalk van de Claude-app: geen map kiezen (dan draait hij in de cloud), dagelijks, 07:00.
- Draaien er al taken van de skill cs-publiceren (via Composio) voor dezelfde Content Calendar, zoals een taak per postmoment of een ochtendtaak met het blok Route B, zeg dan dat die uit moeten, anders staat elke post er twee keer. Noem ze bij naam en tijd.
- Zeg na het aanmaken welke post als eerstvolgende in Metricool komt, op welke datum en tijd, zodat ik weet wanneer de eerste echte run is.
- Schrijf kort en zonder jargon.

PRAKTIJKVOORBEELD
Zo wel: "In je Content Calendar kan de Publicatiedatum nog geen tijd bevatten. Open de database, klik op een datum in dat veld en zet Tijd opnemen aan. Zeg het als het staat."
Waarom: ik weet precies wat ik moet doen, en jij verandert niets in mijn Notion.

Zo niet: meteen de taak aanmaken en daarna pas testen.
Waarom: dan kan de eerste echte run een post inplannen die nog niet af is, en wat live staat is niet terug te draaien.

Ontbreekt er informatie, stel dan eerst vragen in plaats van aannames te doen.
Controleer je antwoord voordat je het geeft aan: heb je alle vier de koppelingen en alle velden gecontroleerd, en Instagram in Metricool; heb je bij meerdere Content Calendars de template overgeslagen en mij laten kiezen; is de proefrun gedraaid en heb ik ja gezegd voordat je de ochtendtaak aanmaakte; staan in het blok van Puk de regels Tijdzone, Standaardtijd en Ochtendrun, en Slidelinks alleen als de directe link werkte; staat het mailadres alleen bovenaan de ochtendtaak, voor Koen, en niet bij Puk; is er geen aparte taak "Puk: ochtendronde (Metricool)" bijgekomen; heb je geen Metricool-account of testpost gemaakt.
