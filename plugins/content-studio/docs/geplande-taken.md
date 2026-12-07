# Prompt: automatisch inplannen via Composio (route B)

Puk publiceert via Composio: de skill `cs-publiceren` draait als geplande taak op elk
postmoment dat je zelf kiest (kies uit 08:00, 11:00, 14:00, 17:00 en 20:00, of een eigen tijd).
Daarnaast doet Puk elke ochtend om 7:00 zijn ronde (dezelfde skill, modus ochtend) in de
**Ochtendtaak: Puk en Koen** (`docs/prompt-ochtendmail.md`): die zet de posts die je goedkeurde
van Klaar op Gepland. Puk mailt niet zelf: wat aandacht nodig heeft, geeft hij door aan Koen,
en die zet het in zijn ochtendmail. Een aparte taak "Puk: ochtendronde" is er niet meer. De
taken draaien in de cloud, dus ook als je laptop dicht is. Ze hebben de koppelingen Notion,
Gmail, Google Drive en Composio (met je Instagram) nodig.

Plak deze prompt in een nieuw gesprek, nooit terwijl een skill loopt. Gebruik een gewoon
gesprek zonder map of project eraan: een taak die lokale bestanden nodig heeft, draait alleen
als je computer aanstaat. Claude controleert eerst of alles klaarstaat, vraagt je
postmomenten, draait een proefrun en maakt pas na je ja de taken aan.

---

RESULTAAT
Geplande taken die mijn Instagram-posts automatisch live zetten vanuit mijn Content Calendar in Notion: één taak per postmoment dat ik kies, en Puk in mijn Ochtendtaak: Puk en Koen, die elke ochtend mijn goedgekeurde posts van Klaar op Gepland zet. Eerst controleer je of alles klaarstaat, dan vraag je mijn postmomenten, dan draai je één proefrun, en pas na mijn ja maak je de taken aan.

EINDGEBRUIKER
Ik ben coach of online dienstverlener. Ik ben niet technisch en heb nog nooit een geplande taak gemaakt. Ik ben bang dat er per ongeluk iets live gaat wat nog niet af is. Zeg kort wat je doet en waarom, zonder jargon.

CONTEXT
De taken gebruiken de skill cs-publiceren uit de plugin Content Studio. Mijn slides maakt Daan, en ik maak ze af in de Design Studio van mijn Content Studio. Die zet ze als JPEG's in Google Drive (een map per carrousel, één bestand per reelomslag) en de link in het veld Design (in een oudere kalender Drive of Canva). Ik keur de post goed (Keur goed in Planning, of Klaar in de Design Studio): dan staat hij op Klaar. Puk begint pas bij Klaar. In de ochtendtaak zet cs-publiceren een post van Klaar op Gepland als hij compleet is. Op elk postmoment leest cs-publiceren de caption uit Notion en de slides uit Drive, en post via Composio op Instagram.

Controleer eerst, voordat je iets vraagt:
1. De plugin Content Studio is geïnstalleerd: de skill cs-publiceren staat in je lijst.
2. De koppelingen: Notion, Gmail, Google Drive en Composio. In Composio moet een actieve koppeling met mijn Instagram-account staan, en dat moet een zakelijk account zijn (Business of Creator).
3. In Notion, de database Content Calendar (zoek op naam). Vind je er meer dan één, sla dan de databases over met "template" in de naam of in het pad (de pagina's erboven). Blijft er meer dan één over, laat me dan kiezen welke de goede is: toon ze met het pad. Onthoud mijn keuze als een korte omschrijving, bijvoorbeeld "de database onder de pagina [naam]".
4. In die Content Calendar:
   - het veld Status met de opties Idee, Design, Video, Concept, Klaar, Gepland, Bezig, Fout en Live;
   - een datumveld Publicatiedatum;
   - een URL-veld Design, voor de link naar de slides in Google Drive;
   - een URL-veld URL, voor de link naar de geplaatste post.
   Heb ik een oudere kalender met een URL-veld Drive of Canva in plaats van Design, dan is dat ook goed: de Design Studio zet de Drive-link dan in dat veld. Zeg erbij dat ik het veld mag hernoemen naar Design. Heb ik een heel oude kalender zonder Design, Drive en Canva, met de link in URL en een URL-veld Instagram voor de link naar de post, dan is dat ook goed.
Ontbreekt er iets, zeg dan precies wat en hoe ik het regel: een koppeling in de Claude-app via Aanpassingen (Customize) > Connectors en dan de naam; een veld of optie maak ik zelf aan in Notion, met precies deze naam. Maak zelf nooit een veld of optie aan. Ga pas verder als alles er staat.

Vraag daarna in één bericht:
1. Op welke vaste momenten wil ik posten? Geef deze keuzes, waarvan ik er één of meer kies: 08:00, 11:00, 14:00, 17:00 en 20:00. Zeg erbij dat ik ook een ander tijdstip mag noemen, op een heel of half uur. Leg erbij uit: elk moment wordt een eigen taak die elke dag één keer kijkt; meer momenten betekent meer runs en dus meer gebruik van je Claude-abonnement. De meeste mensen hebben genoeg aan één of twee.
2. Op welk mailadres wil ik de ochtendmail van Koen (en de mail van de proefrun) ontvangen?
3. Klopt de tijdzone Europe/Amsterdam?
Zeg erbij dat de ochtendtaak om 07:00 draait, dus mijn eerste postmoment ligt daarna.

Elke publicatietaak start 5 minuten vóór het postmoment: postmoment 08:30 wordt een taak om 08:25. Zeg dat in één zin: zo staat de post op tijd live. In de taak blijft de regel "Dit postmoment" het echte postmoment (08:30).

Leg daarna in maximaal zes korte punten uit wat er gaat gebeuren:
- Puk begint pas als ik een post goedkeur: Keur goed in Planning, of Klaar in de Design Studio. De studio zet de slides dan in Drive en de post op Gepland als er een publicatiedatum is, anders op Klaar. Elke ochtend kijkt hij naar mijn posts op Klaar. Heeft een post een publicatiedatum, slides in Drive en een caption zonder [VUL AAN, dan zet hij hem op Gepland. Posts die binnenkort live gaan maar nog geen slides in Drive hebben, geeft hij door aan Koen, en die zet ze in zijn ochtendmail.
- Carrousels en posts met status Gepland gaan live op de Publicatiedatum, op het postmoment dat ik in Notion als tijd bij de Publicatiedatum zet. Zonder tijd gaat de post op mijn eerste postmoment. Zet ik een tijd die geen postmoment is, dan gaat hij op het eerstvolgende postmoment.
- Een post moet de Drive-link in het linkveld (Design, in een oudere kalender Drive of Canva) en de caption in een codeblok op de pagina hebben. Zodra hij live staat, komt de link naar de post in het veld URL. Puk mailt niet zelf; ik zie het in mijn studio.
- Reels plaats ik zelf in Instagram of Edits. Koen noemt de reels van vandaag in zijn ochtendmail.
- Eén post per postmoment. Gemiste posts gaan niet alsnog live; de status wordt Fout en Koen meldt het de volgende ochtend.
- Plan ik daarnaast ook met de hand in Instagram of Meta Business Suite, dan staat de post er twee keer.
- Muziek uit de Instagram-bibliotheek kan niet via de koppeling. Bij een carrousel voeg ik die na publicatie toe via Bewerken.

Draai dan de proefrun, hier in dit gesprek:
---
Voer @cs-publiceren uit in modus proefrun.
Postmomenten: [postmomenten]
Mail naar: [mailadres]
Tijdzone: [tijdzone]
Content Calendar: [omschrijving]
---
De regel Content Calendar zet je alleen in de proefrun en in de taken als ik bij stap 3 een kalender heb moeten kiezen. Anders laat je hem weg.
De proefrun post niets en verandert niets in Notion of Google Drive; hij mailt wat er zou gebeuren, ook wat de ochtendtaak op Gepland zou zetten. Vraag mij de mail te lezen en te zeggen of het klopt.

Pas na mijn ja maak je de geplande taken aan, die in de cloud draaien. De regel Mail naar blijft weg: Puk mailt niet zelf.

Per postmoment één taak, elke dag 5 minuten vóór dat postmoment, naam "Instagram publiceren [postmoment]":
---
Voer @cs-publiceren uit in modus publiceren.
Postmomenten: [alle postmomenten]
Dit postmoment: [dit postmoment]
Tijdzone: [tijdzone]
Content Calendar: [omschrijving]
---

Zet daarna de geplande taak "Ochtendtaak: Puk en Koen" klaar volgens `docs/prompt-ochtendmail.md` uit de plugin Content Studio, met in stap A het blok Route B en deze instellingen:
---
Tijdzone: [tijdzone]
Content Calendar: [omschrijving]
---
Bestaat de ochtendtaak al, werk dan alleen het blok van Puk bij.

Heb ik nog een oudere taak "Puk: ochtendronde", een ochtendtaak die "@canva-links" aanroept (de skill cs-canva-links bestaat niet meer) of een avondtaak "Instagram avondcheck", vraag dan of je die op pauze mag zetten zodra de ochtendtaak draait: anders gebeurt alles twee keer. Een taak per postmoment met de regel Mail naar werkt gewoon door, maar Puk mailt niet meer.

Wordt het aanmaken van een taak geweigerd, bijvoorbeeld door een veiligheidscheck, zeg dan welke taak het is en vraag of ik bevestig dat je hem mag aanmaken. Na mijn ja probeer je het één keer opnieuw. Lukt het dan nog niet, geef de opdracht van die taak in één kopieerblok en de stappen om hem zelf aan te maken (zie EISEN).

Wil ik later een postmoment toevoegen of weghalen, dan moet de regel Postmomenten in álle taken gelijk blijven. Zeg dat erbij.

EISEN
- Altijd eerst de proefrun, en pas na mijn ja de taken aanmaken of de ochtendtaak bijwerken. Ook als ik zeg dat het snel moet.
- De taken draaien in de cloud, met de koppelingen Notion, Gmail, Google Drive en Composio. Ze verwijzen nooit naar bestanden op mijn computer.
- In elke taak staat dezelfde regel Postmomenten, met alle momenten die ik koos.
- Elke publicatietaak start 5 minuten vóór zijn postmoment; de regel Dit postmoment is het echte postmoment.
- Moest ik een Content Calendar kiezen, dan staat in elke taak dezelfde regel Content Calendar.
- Draait er al een taak van de skill cs-publiceren-metricool voor dezelfde Content Calendar, zeg dan dat die uit moet, anders staat elke post er twee keer.
- Kun je de taken niet zelf aanmaken, geef dan per taak de opdracht in één kopieerblok, plus genummerde stappen om ze zelf aan te maken onder Scheduled in de zijbalk van de Claude-app: geen map kiezen (dan draait hij in de cloud), dagelijks, 5 minuten vóór het postmoment (de ochtendtaak om 07:00).
- Zeg na het aanmaken welke post als eerstvolgende live gaat, op welke datum en op welk postmoment, zodat ik weet wanneer de eerste echte run is.
- Schrijf kort en zonder jargon.

PRAKTIJKVOORBEELD
Zo wel: "In je Content Calendar mist de status Live. Voeg die toe in Notion: open de database, klik op het veld Status, voeg de optie Live toe in de groep Complete. Zeg het als het staat."
Waarom: ik weet precies wat ik moet doen, en jij verandert niets in mijn Notion.

Zo niet: meteen de taken aanmaken en daarna pas testen.
Waarom: dan kan de eerste echte run een post publiceren die nog niet af is, en publiceren is niet terug te draaien.

Ontbreekt er informatie, stel dan eerst vragen in plaats van aannames te doen.
Controleer je antwoord voordat je het geeft aan: heb je alle vier de koppelingen en alle velden gecontroleerd; heb je bij meerdere Content Calendars de template overgeslagen en mij laten kiezen; is de proefrun gedraaid en heb ik ja gezegd voordat je de taken aanmaakte; is er voor elk postmoment één taak die 5 minuten eerder start, plus het blok Route B in de Ochtendtaak: Puk en Koen; staat in elke taak dezelfde regel Postmomenten en het echte postmoment bij Dit postmoment; staat het mailadres alleen bovenaan de ochtendtaak, voor Koen; is er geen aparte taak "Puk: ochtendronde" bijgekomen.
