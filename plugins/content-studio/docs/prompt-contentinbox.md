# Prompt: Contentinbox van Daan (elke maandag)

Daan (`cs-design`) verwerkt je contentinbox: de foto's en video's die je vanaf je telefoon in
Google Drive zet, in de map `Content Studio/1. Contentinbox`. Hij geeft elk bestand een naam en een
beschrijving en zet een foto in de juiste map van je Bibliotheek foto's, een video in je
Bibliotheek video's. Daaruit kiest hij foto's voor
je posts, en je ziet ze in je Design Studio bij "Kies foto". Met deze prompt gebeurt dat elke
maandag om 7:00 vanzelf. Los kan altijd: zeg in je project "verwerk mijn contentinbox".

De taak mailt niet. Waren er nieuwe foto's, dan zet Daan een regel Foto's op je to-dolijst (Te
doen, op de pagina van Hanna), met het aantal en de link naar je Bibliotheek foto's. Je ziet hem
in je Content Studio onder Aandacht nodig, bij Contentinbox. Staat er al een open regel, dan telt
Daan de nieuwe foto's erbij op.

Alles gaat via de koppelingen met Google Drive en Notion. De taak draait in de cloud, dus ook als
je computer uitstaat.

Plak deze prompt in een nieuw gesprek in je project Content Studio.

---

RESULTAAT
Eén geplande taak, Contentinbox van Daan, die elke maandag om 07:00 mijn contentinbox in Google Drive verwerkt met Daan (cs-design) en nieuwe foto's als één regel Foto's op mijn to-dolijst in Notion zet, zonder mail. Eerst controleer je of alles klaarstaat, dan draai je één keer de verwerking hier in het gesprek, en pas na mijn ja maak je de taak aan.

EINDGEBRUIKER
Ik ben coach of online dienstverlener en niet technisch. Ik zet foto's vanaf mijn telefoon in Google Drive en wil daar verder niet naar omkijken. Zeg kort wat je doet, zonder jargon.

CONTEXT
De plugin Content Studio heeft de skill cs-design (Daan). Die verwerkt de map Content Studio/1. Contentinbox in mijn Google Drive: elke nieuwe foto of video krijgt een naam, een beschrijving en een plek: een foto in een submap van Content Studio/2. Bibliotheek foto's, een video in Content Studio/3. Bibliotheek video's. Screenshots van reviews en complimenten gaan naar 1. Contentinbox/Reviews. Onbruikbare foto's gaan naar 1. Contentinbox/Niet bruikbaar. iPhone-foto's (HEIC) blijven staan tot mijn Content Studio ze omzet. Er wordt nooit iets verwijderd. In een geplande taak mailt Daan niet: hij zet de regel `- [ ] Foto's · [n] nieuwe foto's in je contentinbox · [link naar de map Bibliotheek foto's] · van Daan` op Te doen (de subpagina op de pagina van Hanna in Content Team), of telt bij een open regel het aantal erbij op.

Controleer eerst, voordat je iets vraagt:
1. De plugin Content Studio is geïnstalleerd: de skill cs-design staat in je lijst.
2. Google Drive is gekoppeld: probeer een zoekopdracht in Google Drive. Lukt dat niet, zeg dan dat ik Google Drive koppel in de Claude-app via Aanpassingen (Customize) > Connectors. Ga pas verder als het werkt.
3. In mijn Google Drive staat een map waarvan de naam eindigt op contentinbox, en een map 2. Bibliotheek foto's (in een oudere opbouw Fotobibliotheek) in Content Studio. Ontbreken ze, zeg dan dat ik @setup aanroep; die maakt de mappen aan. Ga pas verder als ze er staan.
4. Notion is gekoppeld en ik heb de database Content Team met de pagina Hanna. De subpagina Te doen mag ontbreken: Daan maakt hem aan als hij hem nodig heeft. Ontbreekt Content Team, zeg dan dat ik @setup aanroep.

Vraag daarna in één bericht:
1. Elke maandag om 07:00, is dat goed? Dan staan je foto's van het weekend klaar voor de week.

Draai dan één keer hier in het gesprek: "Verwerk mijn contentinbox" (Daan, cs-design). Staat er nog niets in de inbox, zeg dan dat ik een paar foto's vanaf mijn telefoon in de map zet, en draai daarna opnieuw. Laat me van twee of drie foto's de nieuwe naam en de beschrijving zien en vraag of het klopt.

Pas na mijn ja maak je de geplande taak aan, in de cloud, met de koppeling met Google Drive en Notion aan, wekelijks op het moment dat ik koos, naam "Contentinbox van Daan". Heb ik nog een oudere taak "Daan: contentinbox verwerken", vraag dan of deze taak die vervangt, en zet de oude alleen na mijn ja op pauze.
---
Voer @inbox uit (cs-design, Daan) in modus taak: verwerk mijn contentinbox in Google Drive volgens de werkwijze van de plugin Content Studio. Verwijder niets en maak geen nieuwe mappen in de Bibliotheek foto's. Stuur geen mail. Waren er nieuwe foto's, zet dan op Te doen (de subpagina op de pagina van Hanna in Content Team; maak hem aan als hij ontbreekt) de regel `- [ ] Foto's · [n] nieuwe foto's in je contentinbox · [link naar de map Bibliotheek foto's] · van Daan`. Staat er al een open regel Foto's, tel dan het aantal erbij op in plaats van een tweede regel te maken. Is er niets nieuws, stop dan zonder melding.
---

Wordt het aanmaken van de taak geweigerd, zeg dan waarom en vraag of ik bevestig dat je hem mag aanmaken. Na mijn ja probeer je het één keer opnieuw. Lukt het dan nog niet, geef de opdracht in één kopieerblok en de stappen om hem zelf aan te maken onder Scheduled in de zijbalk van de Claude-app: wekelijks, op het moment dat ik koos, met de koppeling met Google Drive en Notion aan.

EISEN
- Altijd eerst de verwerking hier in het gesprek, en pas na mijn ja de taak aanmaken.
- De taak gebruikt de koppelingen met Google Drive en Notion. Er hoeft geen map van mijn computer aan gekoppeld te zijn.
- De taak mailt niet; nieuwe foto's komen als één regel Foto's op Te doen.
- Nooit iets verwijderen, ook niet uit Niet bruikbaar.
- Schrijf kort en zonder jargon.

PRAKTIJKVOORBEELD
Zo wel: "Ik zie je contentinbox niet in Google Drive. Roep @setup aan, die maakt de mappen voor je aan, en zeg het als hij er staat."
Waarom: ik weet precies wat ik moet doen.

Zo niet: vragen of ik een map van mijn computer koppel.
Waarom: Daan werkt via Google Drive, dus dat is niet nodig.

Ontbreekt er informatie, stel dan eerst vragen in plaats van aannames te doen.
Controleer je antwoord voordat je het geeft aan: werken Google Drive en Notion, staan de mappen er, is de verwerking hier gedraaid en heb ik ja gezegd voordat je de taak aanmaakte, draait de taak op het moment dat ik koos, en zegt de opdracht dat er geen mail gaat maar een regel Foto's op Te doen?
