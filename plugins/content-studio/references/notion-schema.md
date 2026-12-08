# Notion-schema

Wat er in de Content Studio-template hoort te staan en hoe elke skill het terugvindt.
De koper dupliceert de template zelf; de skills bouwen niets na.

---

## Drie databases

```
Content Studio                  (pagina; in een oudere kopie heet hij Social Media Planner)
├── Content Pillars             (database, in oudere kopieën geschreven als CONTENT PILLARS)
├── Content Team                (database, één rij per teamlid; mag ontbreken in een oudere kopie)
│   └── Viggo                   (pagina)
│       └── Verhalen            (database, de verhalen-inbox; mag ontbreken in een oudere kopie)
└── Content Calendar            (database)
```

**De pagina** heet in de huidige template **Content Studio**, in een oudere kopie **Social Media
Planner**. Zoek op beide. Waar een skill of prompt "de Social Media Planner" zegt, is het deze
pagina, hoe hij ook heet. De map Content Studio op de computer is iets anders: die bedoel je
alleen als het over bestanden gaat.

**Zoek altijd op naam, nooit op ID.** ID's verschillen per workspace. Zoek met
`notion-search` en probeer de naamvarianten:

| Database | Zoek op (hoofdletterongevoelig) |
|---|---|
| Content Calendar | "Content Calendar", "Content Kalender", "Contentkalender" |
| Content Pillars | "Content Pillars", "CONTENT PILLARS", "Pillars", "Content Pijlers" |
| Content Team | "Content Team", "Team", "Contentteam" |

Een naam met een getal tussen haakjes erachter, zoals "Content Calendar (1)", is een kopie die
Notion bij het dupliceren maakt. Die telt gewoon mee; noem in een gesprek één keer dat de
gebruiker hem mag hernoemen.

Meerdere treffers? Sla eerst elke database over met "template" in de naam of in het pad (de
pagina's erboven), hoofdletterongevoelig. De template is nooit de werkplek van de gebruiker,
dus die kies je ook niet als hij als enige overblijft. Blijft er precies één over, gebruik
die. Blijven er meer over:

- **In een gesprek:** toon de opties, met het pad, en laat de gebruiker kiezen.
- **In een geplande taak** (de ochtendtaak, `cs-publiceren`): er is niemand om te vragen. Staat
  in de aanroep de instelling `Content Calendar`, kies dan de treffer die bij die omschrijving
  past. Zonder die instelling, of als er niet precies één past: publiceer niets en geef de
  gevonden databases als melding door aan Koen, die ze in de ochtendmail noemt (zie de skill).

Gok nooit.

**Haal het live schema op** met `notion-fetch` op de database voordat je een veld invult.
De optienamen die je hieronder ziet zijn de standaard uit de template; in de workspace van
de gebruiker kunnen ze afwijken. Wat in het live schema staat wint. Maak nooit een nieuwe
optie of property aan.

---

## Content Calendar

| Property | Type | Opties in de template |
|---|---|---|
| Hook | Title | het haakje, de eerste regel van de post |
| Fase | Select | Unaware, Problemaware, Solutionaware, Productaware, Fullyaware, Persoonlijk |
| Pillar | Select | Persoonlijk, Autoriteit, Expertise, Aanbod, Social Proof |
| Soort | Select | Carrousel, Reel, Proefreel, Post, Email. `Proefreel` (sinds studioversie 39) is een reel die Instagram eerst alleen aan niet-volgers toont (trial reel); in de studio staat hij op het scherm Proefreels, niet in de planning en niet in de feed. Skills maken de optie niet zelf aan |
| Kanaal | Select | Instagram, LinkedIn, Emailmarketing, Facebook |
| Status | Status | Idee (to-do) → Concept → Design → Video → Klaar → Gepland → Bezig → Fout (in progress) → Live (complete). Sommige oudere kalenders hebben ook Designen |
| Publicatiedatum | Date | met tijd (Tijd opnemen aan) als je een vrij tijdstip per post wilt; `cs-publiceren-metricool` plant op die tijd in |
| Design | URL | de link naar de slides in Google Drive: de map van een carrousel, of het bestand van een reelomslag of losse post. Gezet door de Design Studio; blijft staan na publicatie. In oudere kopieën heet dit veld Drive of Canva |
| URL | URL | in de API heet dit veld `userDefined:URL`. De link naar de post op Instagram, gezet zodra hij live staat |
| Proefreel | Checkbox | vervallen sinds studioversie 39: gebruik de Soort `Proefreel`. Een oudere Content Calendar met dit vinkje (of `Trial reel`) blijft werken: aangevinkt telt de reel als proefreel. Skills maken het veld niet zelf aan |

**Statussen Design, Video en Concept.** Een post op Design, Video of Concept staat in de Design
Studio (een scherm in Content Studio): Design is een post waar Daan nog het design of de
reelomslag voor maakt, Video een reel met een omslag die de gebruiker nog filmt, Concept een
complete post die op het akkoord van de gebruiker wacht. Ook een post op Klaar of Gepland staat
er, zolang het linkveld leeg is: zo maak je de omslag van een reel die al verder is, zonder de
status terug te zetten. Klaar in de Design Studio zet de slides in Drive en de link in het
linkveld; de status gaat alleen van Design, Video of Concept naar Klaar, een post op Klaar of
Gepland houdt zijn status. Let op: **Design** is zowel een status als (in de huidige
template) de naam van het linkveld. Uit de context is altijd duidelijk welke je bedoelt; noem in
meldingen "het veld Design" of "de status Design".

Cijfers (views, likes, reacties, opgeslagen, gedeeld) staan nooit in Notion. Content Studio
haalt ze zelf via Composio uit Instagram, en de wekelijkse update doet dat voor Ruby.

### De goedkeurroute (sinds 0.41.0)

**Kiezen is goedkeuren en inplannen.** Een rij met Status **Idee** én een **Publicatiedatum** is
**gekozen**: hij wordt gemaakt. Daar is geen eigen status voor; de studio toont hem in Planning
als "wordt gemaakt". Een rij op Idee zonder Publicatiedatum is een idee in het Contentbrein (zie
hieronder).

Na het kiezen werken Cato (`cs-caption`), Koen (`cs-controle`) en Daan (`cs-design`) door
zonder tussenakkoord van de gebruiker. De gebruiker ziet pas de complete post, en keurt die
goed.

| Soort | Route |
|---|---|
| Carrousel of losse post | Idee + datum → Cato schrijft de caption, Koen controleert → **Design** → Daan maakt het design → **Concept** ("wacht op je akkoord": de complete post) → de gebruiker klikt **Keur goed** in Planning, of **Klaar** in de editor (Design Studio): de slides gaan naar Drive en de link naar Notion → **Gepland** (met een Publicatiedatum van vandaag of later) of **Klaar** (zonder datum; Puk zet hem op Gepland zodra er een datum is) → **Bezig** → **Live** |
| Reel | Idee + datum → Cato schrijft caption en reelscript, Koen controleert → **Design** → Daan maakt de reelomslag; Keur goed zet hem in een eigen map in Drive (staat je video daar al, dan meteen naar Klaar of Gepland) → **Video** (de gebruiker filmt en zet de video in de map Video's; bij Keur goed of met Kies je video kiest hij hem en de studio verplaatst hem naar de map van de reel. Zelf in de map zetten, of Claude laten doen, kan ook) → **Keur goed** (kan pas als de video in de map staat) → **Gepland** (met een Publicatiedatum) of **Klaar** → Puk plant hem in Metricool, als reel of proefreel → **Bezig** → **Live** |
| Proefreel | Zoals een reel, op het scherm Proefreels in de studio. Puk plant hem in Metricool als trial reel (route A); bij route B plaatst de gebruiker hem zelf met Proefreel aan → **Live**. Doet hij het goed, dan deelt de gebruiker hem met volgers in Instagram (Deel met je volgers) en zet Gedeeld de Soort op Reel: dan staat hij in de planning en de feed |

- **Wie de opdracht geeft:** de gebruiker, met Kopieer of Wachtrij bij een opdracht in de studio
  ("@cato, maak de caption voor ..."), of de wekelijkse update bij de stand Doe maar (zie Voor de
  planning). Een opdracht in de Wachtrij voert de ochtendtaak uit (zie Wachtrij).
- **Concept** betekent sinds 0.41.0: de complete post wacht op het akkoord van de gebruiker.
  Niet meer "ik werk hem later af".
- **Alleen de gebruiker keurt een post goed**, met Keur goed of met Klaar in de Design Studio. Daarna
  staat hij op Gepland (met een Publicatiedatum van vandaag of later) of op Klaar. Niemand anders
  zet een post vanaf Concept, Design of Video verder.
- **Lukt een stap niet**, bijvoorbeeld omdat Daan in deze omgeving geen design kan maken, dan
  blijft de post op zijn status staan. Koen noemt hem dan in Aandacht nodig (Wacht op een
  design). Niemand slaat een stap over.

### Het Contentbrein

Alle rijen met Status **Idee**, van Hanna, Viggo, Sam en de gebruiker zelf. De studio toont ze
in het scherm **Contentbrein**: per idee het haakje en de bron, de briefing, en de knoppen Plan
in (geeft een Publicatiedatum, dan is het idee gekozen), Weg (vraagt een reden, die op Voor de
planning onder Niet meer zo komt) en Maak nu (de opdracht voor Cato, met Kopieer of Wachtrij).

- **Briefing:** het ingeklapte blok (toggle) **Briefing van jou** in de body: waar de post over
  gaat, met het moment of het voorbeeld. Op oudere pagina's staat de briefing onder een kopje
  `## Briefing`; lees beide (zie Oude namen in `pagina-opbouw.md`). `cs-save` schrijft hem bij
  "zet dit in mijn contentbrein"; de studio schrijft hem bij Nieuwe post. Cato gebruikt hem als
  bron.
- Een idee van Hanna heeft in de body een regel `Invalshoek:`, een idee van Viggo het blok
  Verhaal van Viggo (op oudere pagina's: Verhaal); die gelden ook als briefing.

### Welk veld is de Drive-link, welk de postlink?

De template had eerst andere namen. Een koper met een oudere kopie moet blijven werken. Kijk
daarom in het live schema welke URL-properties er zijn, loop deze tabel van boven naar beneden
af en neem de eerste rij die past. Lees **nooit** zonder deze controle `URL` als Drive-link:

| Welke URL-property staat er? | Drive-link (het linkveld) | Postlink (Instagram) |
|---|---|---|
| `Design` (huidige template) | `Design` | `URL` |
| geen `Design`, wel `Drive` | `Drive` | `URL` |
| geen `Design` of `Drive`, wel `Canva` (oudere kopie) | `Canva` | `URL` |
| geen `Design`, `Drive` of `Canva` (heel oude kopie) | `URL` | `Instagram` |

- Alleen een property van het type **url** telt als linkveld. `Design` is ook een optie van
  Status; dat is geen veld.
- In elke skill, prompt en melding waar "het veld Drive" of "het Drive-linkveld" staat, bedoel
  je het linkveld uit deze tabel, met de naam die het in de kalender van de gebruiker heeft.
- Een canva.com- of canva.link-link in het linkveld is een oude post zonder slides in Drive: de
  publiceerskills behandelen die als "ontwerp ontbreekt". De gebruiker zet zulke posts zelf om,
  door de post in de Design Studio af te maken. Een post op Live met zo'n link laat je staan.
- Bestaat `Design`, `Drive` of `Canva`, dan is `URL` de postlink, ook als er nog een property
  `Instagram` staat. Die laat je dan met rust.
- Bestaat geen van de drie en ontbreekt ook `Instagram`, dan is er geen veld voor de postlink.
  Noem dat en zeg wat de gebruiker toevoegt: een URL-property **Design**, waar de links naar de
  slides in komen; de link naar de post komt dan in `URL`. Maak hem nooit zelf aan.
- Heeft de kalender `Drive` of `Canva` en geen `Design`, dan werkt alles. Meld in een gesprek
  hoogstens één keer dat de gebruiker het veld mag hernoemen naar Design; het hoeft niet.
- Een link naar instagram.com in het Drive-linkveld is geen slidelink. Een post met een
  instagram.com-link in het Drive-linkveld of het postlinkveld is al geplaatst.
- Noem in meldingen en mails het veld bij de naam die het in de kalender van de gebruiker
  heeft.

**Soort lees je uit het live schema.** De template heeft `Carrousel`; in een eigen kalender kan
de optie anders gespeld zijn, bijvoorbeeld `Carroussel`. Een optie die met `Carr` begint, is de
carrousel. Schrijf altijd de optienaam zoals die in het live schema staat.

**Wie vult wat:**

| Skill | Schrijft | Status |
|---|---|---|
| cs-hookgenerator | Hook, Fase, Pillar; bij een verhaal van Viggo het blok Verhaal van Viggo (in een geplande taak met de regel Brug naar); bij de stand Doe maar (wekelijkse update) ook de Publicatiedatum | Idee |
| cs-save | Hook, Pillar, Fase als die genoemd is of onmiskenbaar; bij een post van `@scrape` de bron in de body; bij "zet dit in mijn contentbrein" het blok Briefing van jou in de body | Idee |
| cs-caption | Soort, Kanaal, body (de caption, bij een reel het Reelscript van Cato, de Designbrief van Cato en het Rapport van Koen); bij een nieuwe pagina ook Hook, Fase en Pillar | Design (zonder tussenakkoord, zie De goedkeurroute) |
| cs-design | het blok Slidetekst van Daan in de body, en de status zodra het voorstel in de studio staat | Design → Concept (carrousel, losse post) of Design → Video (reel) |
| Content Studio (Design Studio) | het Drive-linkveld | Klaar (vanaf Design, Video of Concept) |
| Content Studio (Planning) | Keur goed; Plan in geeft een Idee een Publicatiedatum; verder alleen als de gebruiker het kiest | Concept of Video → Gepland (met een Publicatiedatum) of Klaar; ook Live als de gebruiker het kiest |
| cs-controle | alleen na ja: het blok Rapport van Koen | (laat de status staan) |
| ochtendtaak, Puk (cs-publiceren modus ochtend, cs-publiceren-metricool modus inplannen) | alleen de status | Klaar → Gepland als de post compleet is. Nooit vanaf Idee, Concept, Design of Video: daar keurt de gebruiker eerst goed |
| cs-publiceren | Status, en na publicatie de postlink | Gepland → Bezig → Live, of Fout |
| cs-publiceren-metricool | Status, en zodra Metricool geplaatst heeft de postlink | Gepland → Bezig (staat in Metricool) → Live (Metricool bevestigt), of Fout |

**Compleet** (Klaar naar Gepland): een Publicatiedatum, een Drive-link met slides in het
linkveld (Design, Drive of Canva; een
carrousel 2 tot en met 10 JPEG's in de map, een post of story één JPEG, een reel een map met
omslag.jpg en één video, of de nieuwste edit-vN.mp4 van Eline), een
caption in een codeblok en geen regel met `[VUL AAN` in de caption.

**Pillar leidt de skill zelf af** uit het haakje of het gesprek, door het naast de body van de
pillarpagina's te leggen (Wat past hier wel in, Wat past hier niet in). Toon de pillar vóór het
wegschrijven, zodat de gebruiker hem kan corrigeren. Past er geen, laat het veld dan leeg en
meld het. Een pillar die al op een pagina staat, overschrijf je niet.

**Soort en Kanaal** vullen `cs-hookgenerator` en `cs-save` alleen in als de gebruiker
specifiek noemt wat erin moet. Anders blijven ze leeg. `cs-caption` vult ze wel in: in een
gesprek vraagt hij ze in stap 1, vanuit de Wachtrij kiest hij zelf.

**Body:** zie `pagina-opbouw.md`. Bij `cs-hookgenerator` en `cs-save` blijft hij leeg, tenzij
de gebruiker specifiek zegt dat er iets in moet, het een opgehaalde post is of de gebruiker
het in het contentbrein zet (dan het blok Briefing van jou).

**Fase-namen mappen** op de live opties door spaties weg te halen en hoofdletters te negeren:
"Problem Aware" wordt `Problemaware`. Bestaat de optie niet, laat het veld leeg en meld het
één keer.

**Fase Persoonlijk** is voor een persoonlijk verhaal dat niet over de klantreis gaat, meestal
van Viggo. Het is een zesde optie naast de vijf klantreisfases. Ruby en Content Studio tellen
hem apart, niet mee in de klantreis. Let op: er is ook een **Pillar** Persoonlijk. Dat zijn twee
velden; een post kan Pillar Persoonlijk hebben met een klantreisfase, of Fase Persoonlijk met
een andere pillar. Ontbreekt de optie Persoonlijk bij Fase in het live schema (een oudere
kopie van de template), laat de fase dan leeg en meld: "In je Content Calendar ontbreekt de
optie Persoonlijk bij Fase. Voeg hem toe in Notion: klik op het veld Fase en kies een nieuwe
optie." Maak hem nooit zelf aan.

**Status:** bestaat `Idee` of `Concept` niet, gebruik dan de eerste optie in dezelfde groep
(to-do of in progress) en meld dat kort. Ontbreekt `Design`, `Video` of `Klaar`, toon dan
alleen de statussen die er wel zijn en zeg waar de gebruiker de optie toevoegt (in Notion, in
de groep In progress). Maak hem nooit zelf aan.

**Statussen voor publiceren:** `cs-publiceren` en `cs-publiceren-metricool` hebben `Klaar`,
`Gepland`, `Bezig`, `Live` en `Fout` nodig en hebben geen terugvaloptie. `Bezig` voorkomt dat een post twee keer geplaatst
wordt. Ontbreekt er één, dan publiceert de skill niets en meldt hij welke status in Notion
toegevoegd moet worden.

**Soort Story:** de optie `Story` staat niet in de template. Heeft de gebruiker hem zelf
toegevoegd, dan plant `cs-publiceren-metricool` stories in. Zonder die optie slaat hij
stories over; hij maakt de optie nooit aan.

---

## Content Pillars

| Property | Type | Opties |
|---|---|---|
| Pillar | Title | de naam van de pillar. In oudere kopieën heet de titelkolom Content Pillar |
| Status | Status of Select | Compleet, In progress, Leeg |
| Laatst bijgewerkt | Date | |
| Gewenst | Number | welk deel van de posts over deze pillar gaat, als heel getal (25 = 25%); samen 100. In oudere kopieën heet dit veld Gewenst % |

**Veldnamen lees je uit het live schema.** De titelkolom is de property van het type title,
hoe hij ook heet. Het verdeelveld is de number-property die met `Gewenst` begint (`Gewenst` of
`Gewenst %`). Waar een skill "Gewenst %" schrijft, bedoel je dat veld. Noem het in meldingen
bij de naam die het bij de gebruiker heeft.

De template bevat vijf rijen: Persoonlijk, Autoriteit, Expertise, Aanbod, Social Proof. De
naam op de pillarpagina kan afwijken van de optienaam in het Pillar-veld van de Content
Calendar (bijvoorbeeld "Autoriteit / Inspiratie" tegenover "Autoriteit"). Match op het eerste
woord, hoofdletterongevoelig.

**De uitleg per pillar staat in de body van de pillarpagina**, met vaste kopjes in deze
volgorde:

```
## Wat past hier wel in
## Wat past hier niet in
## Klanttaal
## Do's
## Don'ts
```

`cs-setup` vult de body en zet Status op Compleet en Laatst bijgewerkt op
vandaag. De andere skills lezen de body alleen. Een pillar met Status Leeg of zonder de vijf
kopjes telt als niet gevuld: meld dat en verwijs naar `@setup`.

---

## Content Team

Eén rij per teamlid: Viggo, Sam, Ruby, Hanna, Cato, Koen, Daan en Puk. Elke rij is de eigen
pagina van dat teamlid. Daar zet het team zijn updates op, de nieuwste bovenaan, onder een kopje
met de datum. Ruby zet haar analyses als subpagina onder Analyses, met de datum in de titel.
Vaste subpagina's: onder Hanna Voor de planning, Te doen en Haakjes van deze week; onder Koen
Mailnotificaties en Wachtrij; onder Ruby Analyses en Wat werkt. `cs-setup` maakt ze aan; een
skill die een subpagina mist, maakt hem zelf aan. Een veld, optie of database maakt een skill
nooit zelf aan.
Content Studio toont op Team en Home de update met de nieuwste datum (kopje of subpagina) en de Rol;
het kopje Doel is geen update.

| Property | Type | Wat erin staat |
|---|---|---|
| Naam | Title | de voornaam van het teamlid; match op het eerste woord, hoofdletterongevoelig |
| Rol | Text | wat het teamlid doet, bijvoorbeeld "de Designer". De gebruiker vult dit; skills laten het staan |
| Laatste update | Date of Text | **Date:** de datum van de laatste update. **Text:** één of twee zinnen uit de laatste update. Kijk in het live schema welk type het is |
| Bijgewerkt | Date | optioneel, alleen in sommige kopieën: de datum van de laatste update |

- De database mag ontbreken; dan slaan skills en taken het bijwerken van de teampagina's over.
- Een teamlid zonder rij sla je over. Maak nooit een rij, veld of optie aan.
- Een skill of taak die een update op een teampagina zet, vult daarna het veld Laatste update
  (datum of zinnen, naar het type) en, als dat veld bestaat, Bijgewerkt met de datum van vandaag.
  Bestaat een veld niet, sla het over. Rol en Naam wijzig je nooit.

### Voor de planning (onder Hanna)

Een subpagina **Voor de planning** op de pagina van Hanna. De Content Studio maakt hem aan en
schrijft hem helemaal opnieuw als de gebruiker in Planning bij Afspraken iets bewaart; de bron
staat in de studio zelf. Skills en taken lezen hem alleen.

```
[één regel uitleg: de studio houdt deze pagina bij]
## Ritme
Ik plan per week. Hanna maakt elke week ... | Ik plan per maand. Hanna maakt aan het eind van de maand ...
Stand: Doe maar. Hanna plant de haakjes zelf in en zet de opdracht voor Cato in de Wachtrij.
  (of) Stand: Ik denk mee. Je kiest de haakjes zelf op Home.
## Postdagen
Ik post op maandag, woensdag en vrijdag.
## Komt er iets speciaals aan?
[vrije tekst van de gebruiker, of: Niets bijzonders.]
## Momenten
- [jjjj-mm-dd]: [naam] (feestdag)     (feestdagen die aan staan en eigen data, komende tien weken)
## Series
- [naam]: elke week | om de [n] weken op [dag], [soort], sinds [jjjj-mm-dd]. [uitleg]
## Niet meer zo
- [jjjj-mm-dd]: [reden] (bij het haakje "...")
Bijgewerkt door je Content Studio op [jjjj-mm-dd].
```

| Wie | Doet |
|---|---|
| Content Studio | maakt en vervangt de pagina; schrijft niets anders op de pagina van Hanna |
| `cs-hookgenerator` (Hanna), wekelijkse update | lezen hem in Fase 0, stap 8 en stap 1 van de prompt |

Ontbreekt de pagina, dan gaat alles zoals voorheen: per week, zonder momenten of series, met
de stand Ik denk mee.

**Stand.** De regel onder `## Ritme` die met `Stand:` begint. Ontbreekt hij, dan geldt Ik denk
mee.

- **Ik denk mee:** de wekelijkse update zet de haakjes op Haakjes van deze week; de gebruiker
  kiest op Home.
- **Doe maar:** de wekelijkse update plant de beste haakjes zelf in. Per vrije postdag één
  haakje: hij geeft de rij een Publicatiedatum (dan is hij gekozen, zie De goedkeurroute) en zet
  per post de regel `@cato, maak de caption voor "[haakje]" · [notion-url]` in de Wachtrij.
  Series en momenten gaan voor. Nooit twee posts op één dag, tenzij er geen vrije dag meer is.
  Bij Ik plan per week plant hij de postdagen van de komende zeven dagen vanaf morgen; bij Ik
  plan per maand plant de laatste run van de maand alle postdagen van de volgende maand.

**Postdagen.** De weekdagen onder `## Postdagen` (de studio zet ze bij Afspraken, "Ik post op").
Een postdag is vrij als er geen post met Publicatiedatum op die dag staat (een gekozen Idee telt
mee). Ontbreekt het kopje, dan gelden maandag, woensdag en vrijdag.

### Te doen (onder Hanna)

Een subpagina **Te doen** op de pagina van Hanna: de to-dolijst van de gebruiker. Hier staat
wat alleen zij kan doen. De Content Studio toont de lijst op Home; afvinken daar vinkt de regel
hier af. Filmen staat er niet op: de studio zet een reel op Video zelf op de lijst.

```
Je to-dolijst. Je Content Studio laat hem zien op Home. Vink af in de studio of hier.

- [ ] Toestemming · Vraag Janne of je haar verhaal en haar naam mag gebruiken · post: [haakje] · voor 2027-01-10
- [ ] Eigen verhaal · Vul je eigen verhaal aan: wat gebeurde er op die eerste werkdag? · post: [haakje] · voor 2027-01-11
- [ ] Vraag · Welke drie tools gebruik je elke dag?
- [ ] Aandachtspunt · Je reels van deze maand houden mensen langer vast dan je carrousels · van Ruby
- [ ] Voorstel · Dit format naar proven? Carrousel met vijf fouten: drie keer 1,8× je mediaan · van Ruby
- [ ] Foto's · 6 nieuwe foto's in je contentinbox · https://drive.google.com/... · van Daan
- [ ] Koppeling · Log opnieuw in bij Instagram in Composio · van Puk
- [ ] Update · Er is een nieuwe versie van je Content Studio (studioversie 11). Zeg in Claude: @daan, werk mijn Content Studio bij · van Daan
- [x] Toestemming · Vraag Sanne of je de screenshot van haar bericht mag delen · post: [haakje] · voor 2026-12-01
```

- Eén to-do per regel, een Notion-to-do (`- [ ]`). Delen gescheiden door ` · `: eerst de soort,
  dan wat ze moet doen, dan zo mogelijk `post: [het haakje, letterlijk zoals in Hook]`,
  `voor [jjjj-mm-dd]` en `van [Naam]` (wie het vraagt; zonder is het Hanna).
- Nieuwe to-do's komen onderaan. Een afgevinkte regel laat je staan; haal hem pas weg als hij
  ouder is dan vier weken.

**De soorten:**

| Soort | Opbouw | Waar de studio hem toont |
|---|---|---|
| **Toestemming** | `Toestemming · [wat ze moet vragen] · post: [haakje] · voor [datum]` | to-dolijst op Home |
| **Eigen verhaal** | `Eigen verhaal · [wat ze moet aanvullen of checken] · post: [haakje] · voor [datum]` | to-dolijst op Home |
| **Vraag** | `Vraag · [de vraag] · van [Naam]` | de wolk bovenaan Home, met de foto van wie het vraagt |
| **Aandachtspunt** | `Aandachtspunt · [één zin] · van Ruby` | Aandacht nodig, onder "Aandachtspunten van Ruby"; afvinken is gelezen |
| **Voorstel** | `Voorstel · Dit format naar proven? [format]: [waarom, met cijfer] · van Ruby` | Aandacht nodig, met Ja en Nee |
| **Foto's** | `Foto's · [n] nieuwe foto's in je contentinbox · [link naar de map] · van Daan` | Aandacht nodig |
| **Koppeling** | `Koppeling · Log opnieuw in bij [Instagram, Metricool, ...] in [Composio of Claude] · van Puk` (of `van Koen`) | Aandacht nodig |
| **Update** | `Update · Er is een nieuwe versie van je Content Studio (studioversie [n]). Zeg in Claude: @daan, werk mijn Content Studio bij · van Daan` (of `van Koen`) | Aandacht nodig, onder "Studio-update" |

- **Datum (`voor`).** Elke to-do in de to-dolijst (Toestemming, Eigen verhaal en elke andere
  regel met `post:`) krijgt een datum: drie dagen voor de Publicatiedatum van de post. Ligt dat
  voor vandaag, dan twee dagen ervoor; ligt dat ook voor vandaag, dan vandaag. Zonder
  Publicatiedatum: vandaag plus zeven dagen. De meldingen (Vraag, Aandachtspunt, Voorstel,
  Foto's, Koppeling, Update) krijgen geen `voor`.
- **Schuift de post, dan schuiven de to-do's mee.** Krijgt een post in de studio een andere
  Publicatiedatum, dan rekent de studio de `voor` opnieuw uit voor elke open regel met
  `post: [dat haakje]`.
- **Vraag:** het antwoord komt er achter: `- [x] Vraag · Welke drie tools gebruik je elke dag?
  · van Viggo · antwoord: Notion, Canva en mijn agenda`. Het teamlid dat vroeg, leest het
  antwoord daar.
- **Voorstel:** Ja of Nee in de studio vinkt de regel af en zet er `· antwoord: ja` of
  `· antwoord: nee` achter. Ruby verwerkt het antwoord bij haar volgende analyse op Wat werkt
  (zie Wat werkt) en zet er daarna `· verwerkt` achter.
- **Update:** de studio vinkt hem zelf af zodra haar eigen studioversie [n] of hoger is.
- Zet geen tweede open regel van dezelfde soort voor hetzelfde: geen tweede Update, geen tweede
  Koppeling voor dezelfde tool, geen tweede Foto's-regel zolang de vorige openstaat (werk dan
  het aantal en de link in die regel bij).

| Wie | Doet |
|---|---|
| `cs-caption` (Cato) | zet er Toestemming en Eigen verhaal op, met `voor`, zodra de caption in Notion staat; maakt de pagina aan als hij er niet is |
| `cs-hookgenerator` (Hanna), `cs-verhalen` (Viggo) | mogen er een Vraag op zetten als ze iets van de gebruiker nodig hebben |
| `cs-analyse` (Ruby) | Aandachtspunt (hoogstens twee per week) en Voorstel |
| contentinbox van Daan (geplande taak) | Foto's |
| ochtendtaak (Puk en Koen) | Koppeling, als een koppeling niet werkt; Update, als de plugin een nieuwere studioversie heeft (zie Mailnotificaties) |
| `cs-design` (Daan) | mag Update zetten als hij ziet dat de studio ouder is dan de plugin |
| Content Studio | leest de lijst, vinkt af, zet bij een Vraag of Voorstel het antwoord achter de regel, schuift de `voor` mee met de post |
| wekelijkse update | leest de open to-do's en telt ze in het blok van Koen in de mail |


### Haakjes van deze week (onder Hanna)

Een subpagina **Haakjes van deze week** op de pagina van Hanna. De wekelijkse update (prompt Je
contentmedewerker, stap 6) vervangt elke week de hele inhoud. De studio vraagt op Home welke
haakjes de gebruiker gebruikt, zolang de lijst hoogstens tien dagen oud is en er nog geen regel
"Gekozen op" staat. Bij de stand Doe maar kiest de wekelijkse update zelf: hij vinkt de haakjes
af die hij inplande en zet de regel "Gekozen op" eronder, zodat Home niets vraagt.

```
Hanna maakte deze haakjes, gemaakt op 2026-12-06. Kies in je Content Studio, op Home, welke je gebruikt.

- [ ] 1 · Zo plan je een week content in één middag · invalshoek: mijn eigen zondagmiddag · pillar: Werkwijze · fase: Problemaware · https://www.notion.so/...
- [x] 2 · Drie vragen voor je eerste intake · invalshoek: ... · pillar: Klanten · fase: Solutionaware · https://www.notion.so/...

Gekozen op 2026-12-07: 2, 5, 7.
```

| Wie | Doet |
|---|---|
| wekelijkse update | vervangt de inhoud; maakt de pagina aan als hij er niet is; bij Doe maar vinkt hij zelf af en zet "Gekozen op" |
| Content Studio | vinkt de gekozen haakjes af en zet de regel "Gekozen op [datum]: [nummers]." (of ": geen haakje.") eronder |
| `cs-caption` (Cato) | leest de gekozen haakjes bij "maak de captions voor haakje 2, 5 en 7 van deze week"; schrijft hier niets |
| ochtendtaak (Koen), `cs-controle` | lezen of de keuze nog openstaat |

### Mailnotificaties (onder Koen)

Een subpagina **Mailnotificaties** op de pagina van Koen. De studio schrijft hem als de
gebruiker onder Instellingen een vinkje verandert; de geplande taken lezen hier of ze mogen
mailen.

```
- [x] Ochtendmail van Koen: je Content Studio heeft aandacht nodig
- [x] Wekelijkse update van je contentteam

Bijgewerkt door je Content Studio (studioversie 11) op 2026-12-07.
```

- Een taak zoekt de regel die begint met **Ochtendmail** (de ochtendtaak) of **Wekelijkse
  update** (de wekelijkse update). Een oudere regel `Zondagmail: update van je contentteam` telt
  als de wekelijkse update. Oudere regels die met `Maandagmail` of `Mails van Puk` beginnen,
  lees je niet meer: die mails bestaan niet meer.
- `- [ ]` is uit: die taak stuurt geen mail, maar doet de rest wel. Ontbreekt de pagina of een
  regel, dan staat die mail aan.
- **Studioversie.** Onderaan zet de studio haar eigen versie: `Bijgewerkt door je Content Studio
  (studioversie [n]) op [jjjj-mm-dd].` De ochtendtaak (Koen) vergelijkt [n] met de meta
  `content-studio-versie` in `references/content-studio.html` van de geïnstalleerde plugin. Is
  de plugin nieuwer en staat er op Te doen nog geen open Update-regel, dan zet Koen de
  Update-regel op Te doen. Ontbreekt de regel met de studioversie (een studio van voor versie
  11), dan telt dat als ouder dan de plugin.
- Alleen de studio schrijft deze pagina. Taken en skills lezen hem alleen.

### Wachtrij (onder Koen)

Een subpagina **Wachtrij** op de pagina van Koen: de opdrachten die de gebruiker in de studio
voor het team klaarzet. De ochtendtaak voert ze uit.

```
Opdrachten uit je Content Studio. De ochtendtaak pakt ze elke ochtend om 7:00 op.

- [ ] 2026-12-07 · @cato, maak de caption voor "[haakje]" · [notion-url van de post]
- [x] 2026-12-06 · @hanna, maak nieuwe haakjes · klaar 2026-12-07
- [ ] 2026-12-05 · ... · lukte niet 2026-12-06: [reden]
```

- Eén opdracht per regel: de datum waarop hij erop kwam, de opdracht zoals de gebruiker hem in
  Claude zou zeggen, en zo mogelijk de link naar de post.
- **De studio** zet regels onderaan, met de knop Wachtrij naast Kopieer bij elke opdracht. **De
  wekelijkse update** zet er bij de stand Doe maar per ingeplande post een regel op.
- **De ochtendtaak** voert de open regels uit, van boven naar beneden, hoogstens vijf per
  ochtend. Gelukt: afvinken en ` · klaar [jjjj-mm-dd]` erachter. Niet gelukt: open laten en
  ` · lukte niet [jjjj-mm-dd]: [reden]` erachter; Koen noemt hem in Aandacht nodig. Een regel met
  `lukte niet` pakt de ochtendtaak niet opnieuw op, tot de gebruiker die toevoeging weghaalt.
- Een afgevinkte regel ouder dan vier weken mag weg.
- Ontbreekt de pagina, dan maakt de skill of taak die hem nodig heeft hem aan, met de regel
  uitleg bovenaan.

### Wat werkt (onder Ruby)

Een subpagina **Wat werkt** op de pagina van Ruby. Hier staat welke formats en haakvormen
bewezen werken (Proven) en welke de gebruiker probeert (To try). Sinds 0.41.0 is dit de plek; het
bestand `Content Studio/wat-werkt.md` was het eerder. De regels om te bepalen wat Proven is,
staan in `references/wat-werkt.md`.

```
Wat werkt bij jou, bijgehouden door Ruby. Bijgewerkt op 2026-12-07.

## Proven
- Carrousel met vijf fouten (carrousel, 7 slides, fout + oplossing per slide): opgeslagen 2,1× je mediaan in 4 posts (sinds 2026-11-02)
  - Recept: 1 haakje · 2-6 één fout en de oplossing · 7 vraag om op te slaan
  - Getest: 2026-11-20 https://www.instagram.com/p/... beter
## To try
- Reel met één vraag vooraf (reel, 20 seconden, vraag als eerste beeld): Sam zag hem 3× boven de mediaan bij @account (bron: Sam, 2026-12-01)
## Beste dagen en tijden
- dinsdag, avond: 1,6 keer de mediaan, over 5 posts
## Captionpatronen
- korte caption met één vraag als slot: 1,5 keer de mediaan, over 4 posts
```

- **Proven:** `- [format of haakvorm] ([soort], [opbouw in een paar woorden]): [waarom, met
  cijfer] (sinds [jjjj-mm-dd])`. De opbouw staat erbij zodat Cato en Daan het format kunnen
  volgen.
- **To try:** `- [format] ([soort], [opbouw]): [waarom proberen] (bron: Sam of Ruby,
  [jjjj-mm-dd])`. Hoogstens vijf regels.
- Onder een format mogen ingesprongen regels `Recept:` en `Getest:` staan; Ruby telt met
  Getest. **Beste dagen en tijden**, **Captionpatronen** en **Van de plank** zijn optioneel. De
  volledige opbouw en de regels (mediaan, drempels, wanneer iets Proven wordt) staan in
  `references/wat-werkt.md`.

| Wie | Doet |
|---|---|
| `cs-analyse` (Ruby) | houdt de pagina bij. Van To try naar Proven gaat altijd via een Voorstel op Te doen; Ruby verwerkt het antwoord (`ja` of `nee`) bij haar volgende analyse. Een regel weghalen of terugzetten doet ze in een gesprek, na ja |
| `cs-speuren` (Sam) | zet een opbouw die hij vond op To try, als daar plek is |
| `cs-setup` | maakt de pagina aan in Fase 3 en vult hem in Fase 6B |
| `cs-hookgenerator` (Hanna), `cs-caption` (Cato), `cs-design` (Daan) | lezen hem |
| Content Studio | toont hem niet als blok (de studio is geen kennisbank); leest alleen of er een Voorstel op Te doen staat |

- **Ontbreekt de pagina**, dan maakt de eerste skill die hem nodig heeft hem aan. Staat er nog
  een bestand `Content Studio/wat-werkt.md`, dan neemt die skill de formats daaruit over. Het
  bestand blijft staan; skills schrijven er niet meer in.

---

## Verhalen (de verhalen-inbox van Viggo)

Een database op de pagina **Viggo** in Content Team. Zoek hem op naam: de database Content
Team, de rij Viggo, en op die pagina de database **Verhalen**. Sla treffers met "template" in
de naam of het pad over.

| Property | Type | Opties |
|---|---|---|
| Verhaal | Title | een korte titel, hoogstens acht woorden |
| Datum | Date | de dag waarop het verhaal is bewaard |
| Status | Select | Nieuw, Verwerkt |

In de body twee kopjes met gewone tekst: `## Moment` (wat er gebeurde, in de woorden van de
gebruiker, hooguit 800 tekens) en `## Laat zien` (één zin).

| Wie | Schrijft |
|---|---|
| cs-verhalen (Viggo) | nieuwe rijen: Verhaal, Datum, Status Nieuw, de body. Viggo schrijft nergens anders |
| Content Studio | nieuwe rijen, als de gebruiker de vraag van Viggo op Home beantwoordt: dezelfde velden en dezelfde body |
| cs-hookgenerator (Hanna) | alleen het veld Status: Nieuw → Verwerkt, nadat er een haakje van het verhaal in de Content Calendar staat |
| cs-setup | maakt de database aan als hij ontbreekt, alleen na ja en met precies deze drie velden |

- Een verhaal hoeft niet de week erna gebruikt te worden. Het blijft op Nieuw tot Hanna het in
  een week laat passen.
- Ontbreekt de database, dan verwijzen Viggo en Hanna naar `@setup`. Ontbreekt een veld of
  optie, dan noemen ze wat mist; ze maken niets aan.
- De studio leest op Home of er sinds maandag een verhaal is (dan vraagt Viggo niets) en zet er
  een rij bij als de gebruiker zijn vraag beantwoordt. Status zet hij nooit op Verwerkt.

---

## Wanneer iets ontbreekt

- **Database niet gevonden:** verwijs naar `@setup`. Die geeft de
  duplicatielink en controleert de template.
- **Property ontbreekt:** noem de property bij naam en zeg dat hij in de template hoort te
  staan. Maak hem niet zelf aan; dat is de template van de gebruiker.
- **Optie ontbreekt:** laat het veld leeg en meld het één keer. Nooit een optie toevoegen.
