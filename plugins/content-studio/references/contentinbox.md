# Contentinbox: je eigen foto's en video's in je bibliotheken

De gebruiker zet foto's en video's vanaf de telefoon in Google Drive, in de map
`Content Studio/1. Contentinbox`. Daan bekijkt elk nieuw bestand, geeft het een naam en een
beschrijving, en zet het in de juiste bibliotheek: een foto in een submap van
`Content Studio/2. Bibliotheek foto's`, een video in `Content Studio/3. Bibliotheek video's`.
Daaruit kiest Daan foto's voor de posts, en de Design Studio laat ze zien bij "Kies foto".
Gebruikt door `cs-design` (Daan) en door de geplande taak "Daan: contentinbox verwerken".

Alles gaat via de Google Drive-koppeling, in de cloud. De map hoeft niet op de computer te staan,
en de geplande taak mag in de cloud draaien. Getest op 17 november 2026: een foto bekijken met
`download_file_content` lukt, ook bij een telefoonfoto van 3,5 MB, en hernoemen en verplaatsen in
één stap met `update_file` (`title` en `parentId`) lukt ook bij telefoonfoto's.

## Wat je nodig hebt

De Google Drive-connector, met `search_files`, `download_file_content`, `update_file` en
`create_file`. Lukt een zoekopdracht niet:

> "Ik heb geen verbinding met Google Drive, en daar staat je contentinbox. Ga in de Claude-app
> naar Aanpassingen (Customize) > Connectors, zoek Google Drive en klik op Verbinden. Zeg het als
> hij gekoppeld is."

Stop dan. In een geplande taak zet je alleen die melding in het verslag van de taak.

Voor `Past bij` in de beschrijving lees je de namen van de pillars uit Content Pillars in Notion.
Lukt dat niet, schrijf dan de onderwerpen in je eigen woorden.

## De mappen vinden

De mappen hebben een nummer voor de naam, zodat Google Drive ze in deze volgorde toont. Een
oudere opbouw heeft dezelfde mappen zonder nummer; zoek daarom op beide namen.

- **Contentinbox:** zoek met `search_files` naar mappen met `contentinbox` in de naam
  (`title contains 'contentinbox' and mimeType = 'application/vnd.google-apps.folder'`) en houd
  alleen de mappen waarvan de naam eindigt op `contentinbox`, hoofdletterongevoelig. Zo werkt
  `1. Contentinbox`, `Contentinbox` en een map `0.contentinbox` uit een eerdere versie. Meer dan
  één: neem de map in `Content Studio`.
- **Bibliotheek foto's:** de map `2. Bibliotheek foto's` in `Content Studio` (in een oudere opbouw
  `Fotobibliotheek`), met zijn submappen (`parentId = '<id van de map>'`).
- **Bibliotheek video's:** de map `3. Bibliotheek video's` in `Content Studio`. Ontbreekt hij, dan
  mag je hem aanmaken (zie hieronder).

Opbouw (zie ook sectie 6 van `content-studio-afspraken.md`):

```
Content Studio/
├── 1. Contentinbox/           de gebruiker zet hier zelf foto's en video's in
│   ├── Origineel/             iPhone-foto's (HEIC) nadat de studio er een JPEG van maakte
│   ├── Reviews/               screenshots van reviews en complimenten (social proof)
│   └── Niet bruikbaar/
├── 2. Bibliotheek foto's/
│   ├── Portret/
│   ├── Aan het werk/
│   ├── Werkplek/
│   ├── Onderweg/
│   ├── Met anderen/
│   ├── Details/
│   └── Brandfoto's/           de fotoshoots; vult Daan uit Business Brand Guidelines
└── 3. Bibliotheek video's/
```

**Niet gevonden.** Ontbreekt de Contentinbox of de Bibliotheek foto's:

> "Ik vind je [Contentinbox / Bibliotheek foto's] niet in Google Drive. Zeg @setup, die maakt de
> mappen voor Content Studio in je Drive aan."

Stop dan. Ontbreekt alleen `3. Bibliotheek video's` of een van de vaste submappen hierboven (ook `Brandfoto's` en `1. Contentinbox/Reviews`), maak
die dan aan met `create_file` (`title` de naam, `mimeType` `application/vnd.google-apps.folder`,
`parentId` de bovenliggende map). Dat mag ook in een geplande taak. Andere mappen maak je niet
zelf.

**Oude map Video's.** Staat er in de Contentinbox nog een submap `Video's` uit een eerdere versie,
verwerk de video's daarin dan ook (stap 1, video) en laat de lege map staan.

## Wat is nieuw

Alles wat direct in de Contentinbox staat, dus niet in een submap, en geen map is, plus de video's
in een oude submap `Video's`. Andere submappen (ook `Reviews` en een oude map `Foto's` van een
eerdere versie) laat je met rust: wat de gebruiker zelf in `Reviews` zet, blijft daar staan.

## Per bestand

1. **Soort.** Kijk naar het mimeType en de extensie:
   - **foto** (`image/jpeg`, `image/png`, `image/webp`): verder met stap 2;
   - **iPhone-foto** (`image/heic`, `image/heif`, of de extensie `.heic` of `.heif`): niet
     bekijken, laten staan en tellen voor de melding. De studio zet hem om naar JPEG zodra de
     gebruiker Content Studio opent (het origineel gaat dan naar `1. Contentinbox/Origineel`). De
     volgende ronde pakt de JPEG op;
   - **video** (`video/...`, of de extensie `.mov`, `.mp4`, `.m4v`): naar de stappen voor een
     video hieronder;
   - **iets anders** (een document, een Google-bestand): laten staan en noemen in de melding.
2. **Bekijken** met `download_file_content`. Lukt dat niet, laat het bestand dan staan en noem
   het in de melding met de reden.
3. **Review of social proof.** Is het een screenshot of foto van een review, een compliment, een
   bedankje of een enthousiast bericht van een klant of deelnemer (een DM, mail, WhatsApp, Google-
   of LinkedIn-review, een reactie onder een post), dan is het social proof. Zet hem in
   `1. Contentinbox/Reviews` (maak die map aan als hij ontbreekt), met `update_file` in één aanroep:
   - `title`: `review-[onderwerp]-jjjj-mm-dd-nn` met de eigen extensie, zoals
     `review-planning-uit-handen-2026-11-20-01.png`. Het onderwerp in een tot drie woorden, wat de
     klant prijst. Nooit de naam van de klant. Het nummer telt per datum in `Reviews`;
   - `description`:

     ```
     Wat: [review / compliment / bedankje], via [DM / mail / WhatsApp / Google / LinkedIn / reactie]
     Over: [wat de klant prijst, in een zin, in je eigen woorden]
     Aanbod: [het aanbod waar het over gaat, als dat te zien is; anders weglaten]
     Formaat: [staand / liggend / vierkant]
     ```

   - `parentId`: de map `Reviews`.
   Ga daarna door met het volgende bestand. De Design Studio toont deze map bij Elementen, onder
   Reviews; de gebruiker zet een review daar met één klik op een slide. Twijfel je of het een
   review is, dan is het geen review.
4. **Bruikbaar of niet.** Beoordeel wat je ziet, nooit de bestandsnaam. Niet bruikbaar:
   - een screenshot van een app, website, chat of document (geen review: die ging in stap 3 naar
     Reviews), of een foto van een scherm of document;
   - onscherp, ogen dicht, of mislukt (een vinger voor de lens, per ongeluk genomen);
   - **echt dubbel:** precies dezelfde foto staat al in de Bibliotheek foto's of is in deze ronde al
     verwerkt (zelfde beeld, vaak een WhatsApp-kopie `IMG-...-WA...` van een camerafoto, of twee
     bestanden met dezelfde grootte).
   **Wel bruikbaar:**
   - een screenshot van een foto uit de galerij (zwarte balken of een menubalk eromheen, naam
     `Screenshot_..._Gallery`): beoordeel de foto zelf. Bijsnijden doet de Design Studio;
   - een foto met andere mensen erop, of een persoonlijke foto (vakantie, sport, onderweg): die
     gaat naar Met anderen of Onderweg;
   - een foto zonder persoon (koffie, werkplek, uitzicht): Details of Werkplek.
   **Een reeks** (meer foto's van hetzelfde moment, binnen een paar minuten): houd de beste en elke
   foto die echt anders is (een andere houding, uitsnede of blik). Alleen een bijna gelijke kopie
   van een foto uit de reeks gaat naar Niet bruikbaar. Uit een reeks blijft altijd minstens één
   foto over.
   Verplaats wat niet bruikbaar is naar `1. Contentinbox/Niet bruikbaar` (`parentId`), naam
   ongewijzigd. Twijfel je, dan is hij bruikbaar.
5. **Naam:** `wie-wat-waar-stemming-jjjj-mm-dd-nn.jpg`, kleine letters, koppeltekens, zonder
   accenten, zoals `merel-laptop-cafe-lachend-2026-11-14-01.jpg`.
   - **wie:** de voornaam van de gebruiker als zij in beeld is (zoals die al in de namen in de
     Bibliotheek foto's staat, of uit Business DNA). Staan er alleen anderen op: `anderen`. Staat
     er niemand op, begin dan met wat;
   - **wat:** een of twee woorden: wat de persoon doet of wat er te zien is (`laptop`,
     `koffie`, `workshop`);
   - **waar:** het soort plek (`cafe`, `kantoor`, `thuis`, `buiten`, `trein`). Geen plaatsnamen
     die je niet ziet;
   - **stemming:** een woord (`lachend`, `rustig`, `denkend`, `serieus`, `druk`);
   - **datum:** de opnamedatum uit de gegevens van het bestand als die er is, anders de datum
     waarop hij in Drive kwam;
   - **nn:** 01, 02 ... per datum. Zoek in de Bibliotheek foto's naar namen met dezelfde datum en
     neem het eerstvolgende nummer.
   Een PNG of WebP houdt zijn eigen extensie.
6. **Beschrijving**, voor het veld Beschrijving van het bestand in Drive. Kort en concreet, wat
   je ziet, precies in deze vorm:

   ```
   Wat: [plek, wat de persoon doet, wat er nog in beeld is]
   Vrij voor tekst: [boven / onder / links / rechts / geen]
   Formaat: [staand / liggend / vierkant]
   Persoon: [links / midden / rechts / geen], [hoe groot: hoofd en schouders / tot het middel / helemaal]
   Past bij: [een tot drie pillars, met de namen uit Content Pillars]
   ```

   Staan er andere mensen op, schrijf dan "met iemand anders in beeld", zonder naam. Verzin niets
   wat je niet ziet: geen plaatsnamen, niet wie iemand is.
7. **Submap kiezen** in de Bibliotheek foto's:
   - **Portret:** de persoon staat centraal en kijkt in de camera of poseert;
   - **Aan het werk:** de persoon werkt: achter de laptop, in een call, schrijvend, lesgevend;
   - **Werkplek:** het bureau, de kamer of het kantoor, zonder persoon of met de persoon klein;
   - **Onderweg:** buiten, reizen, wandelen, in de trein of de auto;
   - **Met anderen:** meer mensen in beeld;
   - **Details:** handen, voorwerpen, close-ups.
   Twijfel je, kies dan wat het meest in beeld is. Een foto uit de contentinbox gaat nooit naar
   `Brandfoto's`, ook niet als hij er verzorgd uitziet: die map is voor de fotoshoots, zodat Daan
   kan wisselen tussen een brandfoto en een eigen foto. Past een foto echt nergens:
   - **in een gesprek:** stel na het verwerken één vraag met knoppen: "[n] foto's passen in geen
     van je mappen. Zal ik een map [naam] maken?" met **Ja, maak de map** en **Nee, kies zelf**.
     Maak de map pas na ja, met `create_file` in de Bibliotheek foto's, en verplaats de foto's
     daarna. Bij nee kies je de map die er het dichtst bij komt;
   - **in een geplande taak:** maak geen map. Kies de map die er het dichtst bij komt.
8. **Hernoemen, beschrijven en verplaatsen** in één aanroep van `update_file`: `title` de nieuwe
   naam, `description` de beschrijving en `parentId` de submap. Lukt het niet in één keer, doe
   dan eerst `title` en `parentId` en daarna `description`.

### Een video

Een video kun je meestal niet afspelen of bekijken. Verzin dus niets over wat erin gebeurt.

1. **Bekijken als het kan.** Probeer `download_file_content`. Krijg je een beeld terug (een
   stilstaand beeld of miniatuur), gebruik dat voor wie, wat, waar en stemming. Krijg je geen
   beeld, of is het bestand te groot, ga dan door zonder te kijken. Bruikbaar of niet beoordeel
   je bij een video niet: elke video gaat naar de bibliotheek.
2. **Naam:** zelfde vorm als een foto, met de eigen extensie, zoals
   `merel-praten-kantoor-lachend-2026-11-14-01.mov`. Kon je niets zien, gebruik dan
   `video-jjjj-mm-dd-nn` met de eigen extensie, zoals `video-2026-11-14-01.mov`. Het nummer telt
   per datum in de Bibliotheek video's.
3. **Beschrijving** in het veld Beschrijving:

   ```
   Wat: [wat je zag, of: nog niet bekeken]
   Formaat: [staand / liggend / vierkant, of: onbekend]
   Duur: [uit de gegevens van het bestand als die er is, anders weglaten]
   Past bij: [een tot drie pillars, of weglaten als je niets zag]
   ```

4. **Verplaatsen** naar `3. Bibliotheek video's` met `update_file` (`title`, `description`,
   `parentId`) in één aanroep. Geen submappen.

## Melden

Eén regel: "Contentinbox: [n] foto's in je Bibliotheek foto's gezet, [n] video's in je Bibliotheek
video's, [n] reviews in Reviews, [n] in Niet bruikbaar." Laat een deel met 0 weg. Geen lijst. Daaronder alleen als het van toepassing is:

- bij iPhone-foto's: "[n] iPhone-foto's laat ik nog staan. Open je Content Studio, dan zet hij
  ze om; de volgende keer verwerk ik ze. Tip: zet je camera op Meest compatibel (Instellingen,
  Camera, Formaten), dan worden het meteen JPEG's.";
- bij video's die je niet kon bekijken: "[n] video's kon ik niet bekijken; die heten nu video-
  met de datum. Geef ze gerust zelf een betere naam.";
- per bestand dat je niet kon openen of dat geen foto of video is: de naam en de reden.

In een geplande taak: is er niets nieuws en staan er geen iPhone-foto's, stop dan zonder melding.

**In een geplande taak gaat er geen mail uit** (sinds 0.41.0). Zette je foto's in de Bibliotheek
foto's, zet dan op Te doen onder Hanna in Notion (zie `notion-schema.md`) de regel:

```
- [ ] Foto's · [n] nieuwe foto's in je contentinbox · [link naar de map Bibliotheek foto's] · van Daan
```

Staat er al een open Foto's-regel, tel het aantal er dan bij op en laat de link staan; zet geen
tweede regel. De studio toont hem in Aandacht nodig. De rest van de melding (iPhone-foto's,
video's, bestanden die niet lukten) zet je in het verslag van de taak; staan er iPhone-foto's,
zet die zin dan ook achter de Foto's-regel. Lukt Notion niet, zet alles in het verslag.

## Niet

- Niets verwijderen of naar de prullenbak zetten, ook niet uit `Niet bruikbaar`.
- Geen foto of video bewerken (bijsnijden, filters, inkorten): de originelen blijven zoals ze zijn.
- Geen iPhone-foto (HEIC) bekijken, omzetten of verplaatsen. Dat doet de studio.
- Geen map Privé, en geen andere nieuwe map dan hierboven staat.
- Niets wijzigen buiten de Contentinbox en de twee bibliotheken.
- Geen namen van anderen in de bestandsnaam of de beschrijving, ook niet bij een review.
- Geen review bewerken of de tekst erin veranderen; de screenshot blijft zoals hij is.
