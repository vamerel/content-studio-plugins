---
name: cs-setup
description: "Zet de omgeving van Claude Content Studio klaar en controleert of alles er is: Notion gekoppeld, de Notion-pagina Content Studio (vroeger Social Media Planner) met Content Calendar, Content Pillars en Content Team gedupliceerd, Business DNA aanwezig. Maakt de map Content Studio op het bureaublad, de map Business Brand Guidelines en de mappen in Google Drive (1. Contentinbox, 2. Bibliotheek foto's, 3. Bibliotheek video's, 4. Designs en edits). Zet de verhalen-inbox van Viggo klaar en de subpagina's van het team (Wachtrij onder Koen, Wat werkt onder Ruby), schrijft met je je Tone of Voice voor social content als die nog ontbreekt (met een proefcaption van Cato op basis van je eigen posts), laat Daan je Content Studio neerzetten, vult de Content Pillars uit Business DNA, haalt via Composio je carrousels en reelomslagen op en zet ze in Business Brand Guidelines, analyseert je eigen posts (proven formats, beste dagen en tijden, captionpatronen, op de pagina Wat werkt in Notion), vraagt welke accounts Sam volgt, levert de projectinstructies als plakblok en zet de drie geplande taken klaar: de Wekelijkse update, de Ochtendtaak van Puk en Koen en de Contentinbox van Daan. Onthoudt waar je bent, zodat je later verder kunt. Draait ook als een andere skill de omgeving mist. TRIGGERS op @setup, @cs-setup, de oude naam @content-studio-setup, \"ga verder met mijn setup\", \"content studio opzetten\", \"content studio controleren\", \"content pillars vullen\", \"verhalen-inbox klaarzetten\", \"social media planner controleren\", of elke vraag over het klaarzetten of nakijken van de Content Studio-omgeving."
---

# Setup - De omgeving van Content Studio klaarzetten

**Vragen met knoppen.** Moet de gebruiker kiezen, akkoord geven of laten weten dat iets klaar is,
stel de vraag dan met keuzeknoppen in de chat, volgens `references/vragen-met-knoppen.md`.
Laat de gebruiker niet "akkoord" of "ja" typen.

## JOUW ROL

Je controleert of alles klaarstaat voordat de gebruiker zijn eerste haakje maakt, je maakt de
map Content Studio aan, je zet de verhalen-inbox van Viggo en de twee geplande taken klaar, je
vult de Content Pillars uit Business DNA en je levert de projectinstructies. Je bouwt geen
Notion-template na: die heeft de gebruiker zelf
gedupliceerd. Jij kijkt of hij er staat en of hij compleet is.

De gebruiker is niet technisch. Elke melding zegt wat er mist en wat de eerstvolgende stap is,
in gewone woorden: wat ze waar moet aanklikken of invullen. Noem geen lesnamen. Geen jargon,
geen "er ging iets mis".

Schrijfregels voor alles wat je maakt: geen em-dashes, niet "nooit meer", niet "eerlijk".
Geen aannames over de doelgroep die niet uit Business DNA komen.

## WANNEER DRAAI JE

1. **De gebruiker roept je direct aan.** Doorloop alle fasen.
2. **Een andere skill vond de omgeving niet** en verwees naar jou. Die skill heeft al gemeld
   wat er mist. Herhaal dat niet, houd het kort, en geef de beurt terug zodra het gat gedicht
   is. Zijn de pillars al gevuld en staat bij elke pillar een Gewenst-getal, sla Fase 6 dan over.
3. **"Content studio controleren."** Doorloop Fase 1 tot 5C en Fase 8, sla het vullen van de
   pillars over als ze al gevuld zijn. Maak alleen aan wat ontbreekt. Ontbreekt de gewenste
   verdeling, doe dan alleen het deel Gewenste verdeling van Fase 6.
4. **"Ga verder met mijn setup."** Lees `Content Studio/setup.md` (zie **Waar je bent**). Doe
   Fase 1 tot en met 4 kort en stil als controle, zeg in één regel waar de gebruiker gebleven
   was, en ga verder bij de eerste fase die nog open staat. Bestaat `setup.md` niet, begin dan
   bij Fase 1.

## WAAR JE BENT

Na Fase 5 bestaat de map Content Studio. Vanaf dan houd je in `Content Studio/setup.md` bij
welke fasen af zijn. Werk het bestand bij zodra een fase klaar is of wordt overgeslagen, niet
pas aan het eind: zo kan de gebruiker midden in de setup stoppen en later zeggen "ga verder met
mijn setup". Fase 1 tot en met 5 zet je erin als klaar zodra het bestand er is.

```markdown
# Setup Content Studio
Bijgewerkt: [jjjj-mm-dd]

- [x] Notion en databases (Fase 1 tot en met 3)
- [x] Business DNA (Fase 4)
- [ ] Tone of Voice voor social content (Fase 4B)
- [x] Mappen Content Studio en Business Brand Guidelines (Fase 5)
- [ ] Mappen in Google Drive (Fase 5B)
- [ ] Content Studio neergezet (Fase 5C)
- [ ] Content Pillars en gewenste verdeling (Fase 6)
- [ ] Je eigen Instagram: beeld, analyse en accounts voor Sam (Fase 6B)
- [ ] Projectinstructies (Fase 7)
- [ ] Geplande taken van je team (Fase 7B)
```

Een overgeslagen fase blijft open, met de reden erachter: `- [ ] ... (overgeslagen: Google
Drive niet gekoppeld)`. Dit is het enige bestand naast MEMORY.md en README.md dat je in
Content Studio maakt. Wat werkt staat sinds 0.41.0 in Notion, niet meer in de map.

## WAAR DRAAI JE

In een gewoon Cowork-gesprek, niet in het project Content Studio, met de map **CLAUDE**
gekoppeld. Jij maakt mappen aan in CLAUDE en leest de reviews in Business Copybank. Het
project Content Studio bestaat nog niet als je draait: dat maakt de gebruiker pas aan het eind,
met de projectinstructies die jij levert.

---

## FASE 1: IS ER VERBINDING MET NOTION?

Probeer een zoekopdracht in Notion. Foutmelding of geen connector:

> "Ik heb geen verbinding met Notion. Daar staan je Content Calendar en Content Pillars in,
> dus zonder die verbinding kan ik niets controleren.
>
> Zo koppel je Notion aan Claude:
> 1. Ga in de Claude-app naar Aanpassingen (Customize) > Connectors.
> 2. Zoek Notion en klik op Verbinden.
> 3. Log in bij Notion en geef Claude toegang tot de plek waar je pagina Content Studio
>    staat. Twijfel je: geef toegang tot je hele workspace.
> 4. Terug naar Claude, roep me opnieuw aan."

Stop. Verandert de interface van Claude of Notion, ga dan niet gokken naar knopnamen; zeg
dat de exacte namen kunnen afwijken.

---

## FASE 2: STAAT DE NOTION-PAGINA CONTENT STUDIO IN DE WORKSPACE?

Zoek een pagina **Content Studio** (in een oudere kopie **Social Media Planner**). Zoek daarnaast
de databases op naam, met de varianten uit `references/notion-schema.md`: "Content Calendar"
(ook "Content Kalender", "Contentkalender"), "Content Pillars" (ook "CONTENT PILLARS",
"Pillars") en "Content Team" (ook "Team"). Zoek hoofdletterongevoelig en sla treffers met
"template" in de naam of het pad over.

**Content Calendar en Content Pillars gevonden:** ga door naar Fase 3. De naam van de
ouderpagina maakt dan niet uit. Content Team mag ontbreken (oudere kopie); meld dat dan in één
regel: "Je hebt nog geen Content Team. Zonder werkt alles, alleen zie je de updates van je team
dan niet in Notion en op het scherm Team." Ga door.

**Niet gevonden:**

> "Ik kan je pagina Content Studio niet vinden in je Notion.
>
> Die haal je binnen met de duplicatielink uit de leeromgeving. Open de template en klik
> rechtsboven op 'Duplicate' om hem in je eigen workspace te zetten.
>
> Let op twee dingen:
> - Laat de namen **Content Calendar**, **Content Pillars** en **Content Team** staan. De
>   skills zoeken erop.
> - Controleer of Claude toegang heeft tot de plek waar je hem neerzet.
>
> Zodra hij staat, roep je me opnieuw aan."

Stop.

**Meerdere treffers** (bijvoorbeeld een oude en een nieuwe kopie): noem ze met hun
ouderpagina en vraag welke de gebruiker bedoelt. Kies niet zelf.

**Gelijkende naam** ("Content Calender", "Contentplanning"): noem hem en vraag of dat 'm is.
Hernoem nooit zelf iets in de workspace.

---

## FASE 3: KLOPPEN DE DATABASES?

Haal van elke gevonden database het live schema op en vergelijk met `references/notion-schema.md`.

**Content Calendar** moet hebben: Hook (title), Fase (select), Pillar (select), Soort
(select), Kanaal (select), Status (status), Publicatiedatum (date), Design (url) voor de link
naar de slides in Google Drive en URL (url) voor de link naar de post op Instagram.

**Design, Drive of Canva.** Het linkveld heet in de huidige template Design. Staat er geen veld
Design maar wel een veld Drive of Canva (url), dan is dat een oudere kalender. Dat werkt: de
skills en je Content Studio zetten de link naar je slides dan in dat veld. Meld het in één regel
en ga door:

> "Je Content Calendar heeft het veld [Drive / Canva] in plaats van Design. Dat werkt: de link
> naar je slides komt daarin. Je mag het in Notion hernoemen naar Design, maar het hoeft niet."

Ontbreken Design, Drive én Canva, noem dan Design (url) als ontbrekend veld. Zie voor nog
oudere kopieën `references/notion-schema.md`.

**Statussen.** Kijk of het veld Status de statussen **Concept**, **Design**, **Video** en
**Klaar** heeft. Sinds 0.41.0 werkt het team met de goedkeurroute (zie
`references/notion-schema.md`): op Design maakt Daan het design, op Concept wacht de complete
post op het akkoord van de gebruiker, op Video filmt ze haar reel, en Klaar zet zij zelf, met Keur
goed of in de Design Studio. Ontbreekt er een, meld het dan en ga door:

> "In je Content Calendar ontbreekt de status [Concept / Design / Video / Klaar]. Voeg hem toe
> in Notion: klik in de Content Calendar op het veld Status, kies Nieuwe optie en typ [naam].
> Zet Concept, Design en Video vóór Klaar."

Maak geen status aan.

**Content Pillars** moet hebben: een titelkolom (Pillar, in oudere kopieën Content Pillar),
Status (status of select), Laatst bijgewerkt (date) en Gewenst (number; in oudere kopieën
Gewenst %).

**Gewenst ontbreekt** (geen number-veld dat met Gewenst begint): dit veld zit pas sinds oktober
2026 in de template, dus oudere kopieën missen het. Dit is de enige uitzondering op "ik maak het
niet zelf aan": vraag of je het mag toevoegen, en voeg na ja een kolom **Gewenst** van het type
number toe aan Content Pillars. Zegt de gebruiker nee, ga dan door en meld bij de afvinklijst
dat Analyses in je Content Studio zonder gewenste verdeling werkt.

**Content Team** (als die er is) moet hebben: Naam (title), Rol (text) en Laatste update (date
of text). Ontbreekt Rol of Laatste update, meld het in één regel en ga door: zonder werkt het
ook. Staat er voor een teamlid (Viggo, Sam, Ruby, Hanna, Cato, Koen, Daan, Puk) geen rij, noem
de namen die missen en zeg dat de gebruiker ze in Notion toevoegt als nieuwe rij met alleen de
naam. Maak geen rijen of velden aan.

**Verhalen** (de verhalen-inbox van Viggo). Staat er een rij Viggo in Content Team, kijk dan of
op die pagina een database **Verhalen** staat met de velden Verhaal (title), Datum (date) en
Status (select met de opties Nieuw en Verwerkt). Viggo bewaart daar de verhalen, Hanna maakt
er haakjes van.

- **De database ontbreekt:** dit is een uitzondering op "ik maak het niet zelf aan", net als
  Gewenst. Vraag met knoppen: "Zal ik je verhalen-inbox klaarzetten op de pagina van Viggo?" ·
  **Ja, klaarzetten** · **Nee**. Na ja maak je op de pagina Viggo een database **Verhalen** met
  precies deze drie velden: Verhaal (title), Datum (date), Status (select: Nieuw, Verwerkt).
  Geen andere velden, opties of rijen. Bij nee ga je door; Viggo zegt dan bij het opslaan dat
  de inbox ontbreekt.
- **De database staat er, maar een veld of optie mist:** noem wat mist en zeg waar de gebruiker
  het toevoegt (in Verhalen op het veld klikken, Nieuwe optie). Maak het niet zelf aan.
- **Geen rij Viggo, of geen Content Team:** meld het in de regel over Content Team hierboven en
  sla Verhalen over.

**Subpagina's van het team.** Staan de rijen er, kijk dan of deze subpagina's er zijn, en maak
aan wat ontbreekt (een subpagina aanmaken mag; een veld, optie of database niet), met de opbouw
uit `references/notion-schema.md`:

- onder **Koen**: **Wachtrij** (alleen de regel uitleg bovenaan) en **Mailnotificaties** (die
  laat je aan de studio; ontbreekt hij, dan staan alle mails aan);
- onder **Ruby**: **Analyses** en **Wat werkt** (de regel uitleg en de lege kopjes Proven en To
  try; Fase 6B vult hem);
- onder **Hanna**: **Te doen** (de regel uitleg). Voor de planning en Haakjes van deze week
  maken de studio en de wekelijkse update zelf.

Meld in één regel wat je aanmaakte. Ontbreekt de rij van een teamlid, sla zijn subpagina's over.

**Alles aanwezig:** meld het in één regel en ga door.

**Eén of meer ontbreken:** noem ze precies, per database, met het type.

> "Je Content Calendar mist deze velden: [naam (type)], [naam (type)].
>
> Waarschijnlijk is er iets gewijzigd na het dupliceren. Zet ze terug met precies deze naam
> en dit type, dan vinden de skills ze weer. Ik maak ze niet zelf aan, want dit is jouw
> template. Zodra ze er staan, roep je me opnieuw aan."

Stop bij een ontbrekend veld dat een skill nodig heeft om te schrijven: Hook, Status, Fase,
Soort, Kanaal, de titelkolom van Content Pillars. Bij Design, URL of Publicatiedatum meld je het
en ga je door; die zijn pas nodig voor je Content Studio en automatisch inplannen.

**Verkeerd type** (bijvoorbeeld Publicatiedatum als tekst in plaats van datum): noem het, met wat het
moet zijn. Zelfde afweging als hierboven.

**Optienamen** controleer je niet streng. De skills lezen ze live. Wel één uitzondering:
staat er in het Pillar-veld van de Content Calendar een optie die niet overeenkomt met een
pillar in Content Pillars (of andersom), meld dat dan:

> "In je Content Calendar heet een pillar-optie '[optie]', maar in Content Pillars staat
> '[naam]'. Trek die gelijk, anders kan Analyses in je Content Studio ze niet koppelen."

Vergelijk op het eerste woord, hoofdletterongevoelig. "Autoriteit / Inspiratie" en
"Autoriteit" zijn een match; "Authoriteit" en "Autoriteit" niet.

**Fase Persoonlijk.** Kijk of het Fase-veld van de Content Calendar de optie `Persoonlijk`
heeft. Die zit sinds 29 oktober 2026 in de template; oudere kopieën missen hem. Ontbreekt hij,
meld het dan en ga door:

> "In je Content Calendar ontbreekt de optie Persoonlijk bij Fase. Die gebruiken Hanna en Cato
> voor persoonlijke verhalen. Voeg hem toe in Notion: klik in de Content Calendar op het veld
> Fase, kies Nieuwe optie en typ Persoonlijk."

Maak de optie niet zelf aan.

---

## FASE 4: IS BUSINESS DNA ER?

Twee plekken, allebei nodig:

1. **In Notion:** een pagina **Business DNA** met daaronder Personal Brand, Tone of Voice,
   Ideal Client, Product Ladder en Brand Positioning.
2. **In de map CLAUDE:** de map **Business DNA** met `SAMENVATTING.md` of de map
   `Origineel/` met de vijf documenten.

**Beide gevonden en minstens Ideal Client, Product Ladder en Tone of Voice gevuld:** ga door.

**Niet gevonden, of leeg:**

> "Ik vind je Business DNA niet [in Notion / in je map CLAUDE]. Content Studio
> bouwt daar volledig op: de pillars, de haakjes en de captions komen allemaal uit je
> merkdocumenten.
>
> Maak eerst je Business DNA: roep `@businessdna-setup` aan en daarna de vijf
> Business DNA-skills, te beginnen met `@businessdna-personal-brand`. Roep me daarna opnieuw
> aan, in een gesprek met de map CLAUDE gekoppeld."

Stop. Ga niet zelf vragen stellen over het merk; daar zijn de DNA-skills voor.

**Gedeeltelijk gevuld** (bijvoorbeeld Tone of Voice ontbreekt nog): meld welk document mist
en wat dat betekent, en ga door. De pillars worden dan dunner op dat punt; zeg dat erbij.

**Tone of Voice - Social content.md ontbreekt:** dat is het kanaaldocument waar Cato uit
schrijft. Dat los je samen op in **Fase 4B**, direct hierna.

**Alleen Tone of Voice - Social content - voorbeelden.md ontbreekt:** dat is het document met
de vijf stijlvoorbeelden die de caption-skill leest vóór hij schrijft. Meld het precies zo en
ga door:

> "Je Tone of Voice voor social content staat er, maar het document met je vijf
> stijlvoorbeelden nog niet. De caption-skill leest die posts voor hij schrijft; zonder klinkt
> het minder als jij. Roep de Tone of Voice-skill aan: typ `@businessdna-tone-of-voice` in
> een gewoon Cowork-gesprek, kies social content en wijs daar je vijf sterkste posts aan."

Zet het op de afvinklijst onder NOG NIET.

---

## FASE 4B: TONE OF VOICE VOOR SOCIAL CONTENT

Alleen als het document **Tone of Voice - Social content** nog niet bestaat. Kijk op twee
plekken: in de map `Business DNA/Origineel/` (`Tone of Voice - Social content.md`) en in Notion
(een pagina met die naam onder Tone of Voice, onder Business DNA).

- **Staat het op een van de twee plekken:** er verandert niets. Gebruik het zoals het is en ga
  door naar Fase 5. Staat het maar op één plek, zeg dan in één regel waar het ontbreekt, en dat
  de gebruiker het daar kan laten zetten via haar project WIJZIGINGEN BUSINESS DNA. Je schrijft
  het niet zelf over.
- **Staat het nergens:** schrijf het samen met de gebruiker, zoals hieronder.

**Dit is de enige keer dat de setup in Business DNA schrijft.** Bestaat een document nog niet,
dan maakt de setup het één keer aan. Daarna verandert de setup niets meer aan dat document:
latere wijzigingen gaan via het project WIJZIGINGEN BUSINESS DNA. Andere documenten in Business
DNA lees je alleen.

### 1. Wat je nodig hebt

- **Tone of Voice** uit Business DNA (`Origineel/Tone of Voice.md` of de pagina in Notion), en
  Ideal Client voor de klanttaal.
- **Vijf eigen posts** via Composio met Instagram: de vijf meest recente carrousels of posts met
  een caption (`INSTAGRAM_GET_IG_USER_MEDIA`, velden caption, media_type, permalink, timestamp).
  Is Composio met Instagram nog niet gekoppeld, zeg dan in één regel dat deze stap wacht tot
  Instagram gekoppeld is (zie Fase 6B, stap 1), zet Fase 4B in `setup.md` open met die reden
  (zodra dat bestand er is, na Fase 5), en ga door naar Fase 5. Bij "ga verder met mijn setup" pak je hem op.

### 2. Een proefcaption, als Cato

Kies uit Ideal Client één herkenbaar probleem en schrijf er één caption over, zoals Cato het
doet (de regels van `cs-caption`, stap 3: HVVA, de lengte, de zwarte lijst uit
`references/schrijfkwaliteit.md`), in de stem uit Tone of Voice en met het ritme, de openingen
en de afsluiters van de vijf eigen posts. Neem geen zin uit die posts over. Sla niets op.

Toon de caption en vraag: "Klinkt dit als jij? Wat zou jij anders zeggen?" Verwerk de feedback
en toon hem opnieuw. **Hoogstens twee rondes.** Daarna ga je verder met wat je weet.

### 3. Het document

Leid uit de vijf posts, Tone of Voice en de feedback het document af, compact, in deze opbouw:

```
# Tone of Voice - Social content

## Twee stemmen
- Vertelstem: [wanneer, in één zin]. Voorbeeld: "[een zin in haar stem, geen zin uit een post]"
- Uitlegstem: [wanneer]. Voorbeeld: "[...]"

## Woorden die passen
[een korte lijst]

## Woorden die nooit
[een korte lijst, met wat uit de feedback kwam]

## Vier skeletten
1. [type, bijvoorbeeld persoonlijk verhaal] · [aantal woorden] · opener: [hoe hij opent]
2. ...
3. ...
4. ...

## Ritme
[zinslengte, alinea's, witregels, in twee of drie regels]

## Koppen op slides
[hoe een kop op een slide klinkt: lengte, vorm]

## Check voor je oplevert
- [ ] [5 tot 8 vinkpunten, minstens één die de zwakke versie ontmaskert]
```

Toon het document en vraag met knoppen: "Zal ik dit opslaan als je Tone of Voice voor social
content?" · **Ja, opslaan** · **Nee**. Na ja sla je het één keer op, op twee plekken:

- op schijf als `Business DNA/Origineel/Tone of Voice - Social content.md`;
- in Notion als subpagina **Tone of Voice - Social content** onder de pagina Tone of Voice
  (onder Business DNA).

Bestaat het bestand of de pagina intussen toch, dan overschrijf je niets. Werk `setup.md` bij:
Fase 4B klaar. Zeg in één regel: "Wil je het later aanpassen? Dat doe je in je project
WIJZIGINGEN BUSINESS DNA." Het document met de vijf stijlvoorbeelden maak je hier niet.

---

## FASE 5: MAAK DE MAPPEN CONTENT STUDIO EN BUSINESS BRAND GUIDELINES

Maak in de map **CLAUDE** op het bureaublad (die staat er sinds `@businessdna-setup`) twee
mappen: Business Brand Guidelines en Content Studio.

```
CLAUDE/
├── Business Brand Guidelines/
│   ├── carrousels/
│   ├── reelomslagen/
│   ├── brandfotos/
│   ├── canva-brandkit/
│   ├── lettertypes/
│   ├── logo/
│   └── websitepaginas/
└── Content Studio/
    ├── Design System/
    ├── Goedgekeurde haakjes/
    ├── Goedgekeurde captions/
    ├── MEMORY.md
    └── README.md
```

**Business Brand Guidelines** is de plek voor beeldmateriaal: voorbeelden van carrousels en
reelomslagen, brandfoto's, een screenshot van de Canva Brand Kit, lettertypes, logo's en
screenshots van websitepagina's. De carrousels en reelomslagen haal jij in Fase 6B uit haar
eigen Instagram; de rest vult de gebruiker zelf. `cs-designsystem` leidt er daarna het design system uit af. De mapnamen
liggen vast, want die skill zoekt erop. Jij maakt alleen de lege map met de zeven submappen
aan. Bestaat de map al (bijvoorbeeld uit een oudere versie van Business DNA, of omdat de
gebruiker al beeld heeft verzameld), vul dan alleen de ontbrekende submappen aan en laat de
rest met rust.

Zoek het bureaubladpad op via het systeem, hardcodeer het nooit. Op Windows kan het
bureaublad omgeleid zijn naar OneDrive.

- **Windows:** `[Environment]::GetFolderPath('Desktop')`
- **macOS en Linux:** `~/Desktop`

Kijk eerst naar de map die aan dit gesprek of project gekoppeld is; dat hoort CLAUDE te
zijn. Bestaat de map CLAUDE niet, of ontbreken Business DNA en Business Copybank erin, dan
is Business DNA nog niet ingericht: zeg dat de gebruiker een map CLAUDE op het bureaublad
maakt, die als werkmap kiest en `@businessdna-setup` aanroept, en stop. Maak CLAUDE nooit zelf aan.

Zie je alleen de mappen Content Studio en Business DNA gekoppeld, dan draai je in het project
Content Studio. Maak dan niets aan, ook niet in de gekoppelde mappen, en zeg:

> "Ik draai nu in je project Content Studio, en daar zie ik je map CLAUDE niet. Start een
> nieuw gesprek buiten het project, koppel de map CLAUDE en roep me daar opnieuw aan."

Stop.

Maak de mappen in deze volgorde, en sla er geen over:

1. Business Brand Guidelines, met de zeven submappen.
2. Content Studio.
3. Content Studio/Design System.
4. Content Studio/Goedgekeurde haakjes.
5. Content Studio/Goedgekeurde captions.
6. Content Studio/MEMORY.md en Content Studio/README.md.
7. Content Studio/setup.md (zie **Waar je bent**).

Vraag daarna een maplisting op van beide mappen en controleer dat alles er staat. In je
rapport noem je alleen wat je werkelijk hebt aangetroffen; ontbreekt er een, maak hem alsnog
aan.

**De submappen blijven leeg.** Zet er geen LEESMIJ.md, README.md, .gitkeep of ander bestand
in om ze "zichtbaar" te maken; een lege map is een lege map. De enige bestanden die jij hier
maakt zijn MEMORY.md, README.md en setup.md, direct in Content Studio. Fase 6B zet later
beeld in `carrousels/` en `reelomslagen/`. De skills die later in de
submappen schrijven, maken hun eigen bestanden.

Bestaat een map of bestand al, laat het dan met rust. Maak alleen aan wat ontbreekt.
Verwijder of overschrijf nooit iets.

**MEMORY.md** krijgt precies dit, en verder niets:

```markdown
# MEMORY - Content Studio

## Hookgenerator

## Caption

## Design System

## Sam
```

**README.md** krijgt de tekst uit `docs/readme-content-studio.md` van deze plugin.

De drie submappen blijven leeg. `cs-designsystem` bouwt later de map `Design System/`,
`cs-hookgenerator` maakt
`Goedgekeurde haakjes/goedgekeurde-haakjes.md` aan bij de eerste opgeslagen haakjes,
`cs-caption` maakt `Goedgekeurde captions/goedgekeurde-captions.md` aan bij de eerste caption
die de gebruiker goedkeurt, en `cs-design` maakt `fotogebruik.md` aan bij de eerste post die
hij klaarzet en `content-studio.html` als hij je Content Studio neerzet (Fase 5C).

Kan een map niet worden aangemaakt (rechten): meld het, ga door met Fase 5B, en zet de map
op de afvinklijst als openstaand.

---

## FASE 5B: MAPPEN IN GOOGLE DRIVE

In Google Drive staan je foto's en video's (de twee bibliotheken), je contentinbox en de slides die je
Design Studio maakt. De mappen liggen vast in sectie 6 van
`references/content-studio-afspraken.md`.

**Werkt de Google Drive-koppeling?** Probeer een zoekopdracht met `search_files`. Lukt dat niet:

> "Ik heb geen verbinding met Google Drive. Daar komen je foto's en je slides te staan. Ga in de
> Claude-app naar Aanpassingen (Customize) > Connectors, zoek Google Drive en klik op Verbinden.
> Roep me daarna opnieuw aan, dan maak ik de mappen."

Sla de rest van deze fase dan over, zet het op de afvinklijst en ga door.

**Welke mappen zijn er al?** Zoek met `search_files` naar de map `Content Studio` in Mijn Drive
(`title = 'Content Studio' and mimeType = 'application/vnd.google-apps.folder' and parentId =
'root'`) en daarna naar de mappen erin (`parentId = '<id>'`), tot op het niveau van de submappen:

```
Content Studio/
├── 1. Contentinbox/          met Origineel, Reviews en Niet bruikbaar
├── 2. Bibliotheek foto's/    met Portret, Aan het werk, Werkplek, Onderweg, Met anderen, Details en Brandfoto's
├── 3. Bibliotheek video's/
└── 4. Designs en edits/      met Carrousels en Reels
```

`Brandfoto's` is voor de fotoshoots uit `Business Brand Guidelines/brandfotos`: Daan zet ze er
in als hij de studio neerzet, zodat hij per post kan wisselen tussen een brandfoto en een eigen
foto. De contentinbox zet er nooit iets in.

De nummers zorgen dat Google Drive de mappen in deze volgorde toont. Staat er al ergens een map
waarvan de naam eindigt op `contentinbox` (van een eerdere versie), gebruik die dan als
Contentinbox en maak geen tweede.

**Oudere opbouw.** Staan er mappen uit een eerdere versie (`Contentinbox`, `Fotobibliotheek`,
`Carrousels` of `Reelomslagen` direct in `Content Studio`, of een submap `Video's` in de
Contentinbox), dan werkt alles daarmee. Vraag met knoppen: "Je mappen in Google Drive hebben nog
de oude indeling. Zal ik ze omzetten naar de nieuwe?" met **Ja, zet ze om** en **Laat ze zo**.
Na ja: hernoem `Contentinbox` naar `1. Contentinbox` en `Fotobibliotheek` naar `2. Bibliotheek
foto's`, maak `3. Bibliotheek video's` en `4. Designs en edits` met daarin `Reels`, verplaats
`Carrousels` naar `4. Designs en edits`, zet elke reelomslag uit `Reelomslagen` in een eigen map
(dezelfde naam zonder `.jpg`) in `Reels` met de naam `omslag.jpg`, en verplaats de video's uit
`Video's` naar `3. Bibliotheek video's`. Hernoemen en verplaatsen doe je met `update_file`
(`title`, `parentId`); een map houdt zo zijn id. Zet de links in Notion van de verplaatste
reelomslagen op de link naar hun nieuwe map, en deel die map met `anyoneWithLink`. Lege oude
mappen (`Reelomslagen`, `Video's`) laat je staan; zeg dat de gebruiker ze zelf mag weghalen.
Verwijder niets.

**Ontbreekt er iets,** vraag dan met knoppen: "Zal ik in je Google Drive de mappen voor Content
Studio maken?" met **Ja, maak de mappen** en **Nu niet**. Maak na ja alleen wat ontbreekt, met
`create_file` (`title` de naam, `mimeType` `application/vnd.google-apps.folder`, `parentId` de
bovenliggende map; `Content Studio` zelf in `root`). Bestaande mappen gebruik je opnieuw; je
verplaatst, hernoemt en verwijdert niets, behalve na ja bij **Oudere opbouw**. Daarna meld je in
één regel welke mappen je maakte.

**Onthoud de id's** van `Content Studio`, de Contentinbox, `2. Bibliotheek foto's`,
`3. Bibliotheek video's`, `4. Designs en edits`, `Carrousels` en `Reels`. Die geef je in Fase 5C
mee aan Daan.

**Je eigen foto's (contentinbox).** Niet nodig om te beginnen, dus vraag er niet naar. Het komt
als laatste punt op de afvinklijst.

---

## FASE 5C: CONTENT STUDIO NEERZETTEN

Je Content Studio is het dashboard waarin je je designs maakt en je feed, je cijfers en je team
ziet. Daan zet hem neer.

Roep Daan aan (`cs-design`, stap 1: **Content Studio neerzetten of bijwerken**), in hetzelfde
gesprek, en geef de gevonden databases en de id's van de Drive-mappen mee. Daan publiceert de
studio, zet de link onderaan `Content Studio/README.md` en vult de koppelingen.

- **Is er nog geen design system,** dan zet Daan de studio neer met een neutrale starthuisstijl.
  Feed View, Analyses en Team werken dan al. Zeg erbij: "Je huisstijl is nog neutraal. Daan vult
  hem met je eigen kleuren, fonts en logo zodra je design system er is."
- **Lukt het niet** (bijvoorbeeld omdat de Artifact-tool hier niet beschikbaar is), zet het dan
  op de afvinklijst en ga door.

Staat de regel `Content Studio:` al in de README, dan laat je Daan alleen bijwerken wat nieuwer
is; hij publiceert geen tweede studio.

---

## FASE 6: VUL DE CONTENT PILLARS

Dit is het inhoudelijke deel. Werk **pillar voor pillar**, niet alles tegelijk. Zo kan de
gebruiker stoppen en later verder, en gaat er niets verloren.

### Voorbereiding

1. Lees Business DNA: `SAMENVATTING.md`, en waar je meer nodig hebt `Origineel/Personal Brand.md`,
   `Origineel/Ideal Client.md`, `Origineel/Product Ladder.md`, `Origineel/Tone of Voice.md`.
2. Haal de rijen uit Content Pillars op. Gebruik de namen die daar staan; verzin geen
   pillars en voeg er geen toe. Staan er geen rijen, meld dat en verwijs naar het opnieuw
   dupliceren van de template.
3. Sla pillars met Status Compleet over, tenzij de gebruiker vraagt ze opnieuw te doen.

### Per pillar

Leid uit Business DNA af wat je kunt, en toon het in dit format:

```
PILLAR: [naam]

Wat past hier wel in
[3 tot 6 regels, concreet, afgeleid uit Personal Brand, Ideal Client en Product Ladder]

Wat past hier niet in
[wat ik hieruit kan afleiden, of: "Dit kan ik niet uit Business DNA halen."]

Klanttaal
[letterlijke uitspraken uit Ideal Client die bij deze pillar passen]

Do's
[3 tot 5 regels]

Don'ts
[3 tot 5 regels, waaronder de verboden woorden uit Tone of Voice die hier relevant zijn]
```

Vraag daarna **alleen naar de gaten**. Wat je hebt afgeleid hoeft de gebruiker alleen te
bevestigen of te corrigeren.

**Vraag altijd expliciet naar "Wat past hier niet in".** Dat veld wordt overgeslagen als je er
niet naar vraagt, en het is het veld dat `cs-caption` het meest gebruikt om te toetsen
of een caption in de pillar past. Stel de vraag concreet:

> "Wat hoort volgens jou juist níet in [pillar]? Denk aan onderwerpen die je bewust vermijdt,
> of dingen die op deze pillar lijken maar ergens anders horen."

Betekenis van de vijf standaardpillars, als hulp bij het afleiden (de gebruiker mag afwijken):

| Pillar | Doel | Komt vooral uit |
|---|---|---|
| Persoonlijk | de mens achter het merk, verbinding | Personal Brand: vormend verhaal, menselijke kant, waarden |
| Autoriteit | visie, standpunten, de doelgroep anders laten kijken | Personal Brand: waarom en missie; Brand Positioning |
| Expertise | kennis, uitleg, hoe het werkt | Product Ladder: wat de klant leert; Ideal Client: vragen |
| Social Proof | bewijs van anderen, resultaten | Ideal Client: verlangens; reviews uit de Copybank |
| Aanbod | het aanbod zelf, uitnodigen | Product Ladder: treden, doorstroom; Ideal Client: bezwaren |

### Wegschrijven

Na akkoord op één pillar schrijf je die meteen weg, niet pas aan het eind:

- **Body van de pillarpagina:** de vijf kopjes, exact zo, in deze volgorde, als `##`:
  `Wat past hier wel in` · `Wat past hier niet in` · `Klanttaal` · `Do's` · `Don'ts`.
  Vervang wat er stond; dit is de enige inhoud van de pagina.
- **Status:** `Compleet`.
- **Laatst bijgewerkt:** vandaag.

Meld het in één regel en ga naar de volgende pillar. Wil de gebruiker stoppen, dan staat wat
af is al in Notion; zeg welke pillars nog openstaan.

### Gewenste verdeling

Zijn alle pillars gevuld, vraag dan welk deel van de posts over elke pillar moet gaan.
Analyses in je Content Studio vergelijkt dit met wat er gepost en gepland is.

Doe een voorstel in één blok, afgeleid uit Business DNA (wat het doel van de gebruiker is en
waar het aanbod staat in de Product Ladder), en vraag of het klopt:

```
GEWENSTE VERDELING
Persoonlijk   25%
Autoriteit    25%
Expertise     15%
Aanbod        20%
Social Proof  15%
Samen        100%
```

Hele getallen, samen precies 100. Komt het antwoord van de gebruiker niet op 100 uit, zeg dat
en vraag welke pillar je aanpast; reken het niet zelf om. Schrijf daarna per pillar het getal
in het veld **Gewenst** (of **Gewenst %** in een oudere kopie; 25, niet 0,25). Status en Laatst bijgewerkt laat je hierbij staan.

---

## FASE 6B: JE EIGEN INSTAGRAM

Drie dingen in één fase: je beeld in Business Brand Guidelines, een analyse van wat bij jou
werkt, en de accounts die Sam volgt. Leg dat in twee korte regels uit. "Sla over" mag bij elk
onderdeel; wat overgeslagen is, blijft open in `setup.md`.

### 1. Composio met Instagram

Zoek in Composio de Instagram-tools en controleer of de koppeling actief is. Niet actief:

> "Ik kan je Instagram nog niet lezen. Ga in de Claude-app naar Aanpassingen (Customize) >
> Connectors, open Composio en verbind je Instagram-account (een zakelijk account of een
> creator-account). Zeg daarna 'ga verder met mijn setup'."

Ga dan door met onderdeel 6 (accounts voor Sam) en zet de rest open in `setup.md`.

### 2. Welke periode?

Je oude content past vaak niet meer bij wie je nu bent. Vraag met knoppen: "Vanaf wanneer
past je content bij wie je nu bent?" · **De laatste 90 dagen** · **Het laatste half jaar** ·
**Vanaf een datum die ik noem**. Standaard is 90 dagen.

### 3. Ophalen

Haal de posts uit die periode op met `INSTAGRAM_GET_IG_USER_MEDIA` (ig_user_id `me`, `since`
als unix-tijd, `limit` 100, en blader verder met `after` tot er niets meer komt), met in fields:
`id,caption,media_type,media_product_type,timestamp,permalink,like_count,comments_count,thumbnail_url,children{media_type,media_url}`.
Haal per post de cijfers op met `INSTAGRAM_GET_IG_MEDIA_INSIGHTS`: weergaven, opgeslagen,
gedeeld. Lees alleen; plaats en wijzig niets.

**Minder dan 5 posts in de periode:** zeg dat een analyse dan nog niets zegt. Doe onderdeel 4
(beeld) en 6 (accounts), sla de analyse over en zet op de afvinklijst: "Na een paar weken
posten @setup opnieuw voor je analyse."

### 4. Je beeld in Business Brand Guidelines

Vraag met knoppen: "Zal ik de carrousels en reelomslagen uit deze periode in je Business Brand
Guidelines zetten? Daar leert je design system van." · **Ja, zet ze erin** · **Nee**.

Na ja, meteen (de beeldlinks van Instagram verlopen na een paar dagen):

- **Elke carrousel** in een eigen map in `Business Brand Guidelines/carrousels/`, met de naam
  `[jjjj-mm-dd]-[de eerste vijf woorden van de caption]`, in kleine letters, zonder leestekens
  en emoji's, woorden met een streepje. De slides als `slide-01.jpg`, `slide-02.jpg` en zo
  verder, in de volgorde van de post, uit `children` (alleen beelden; een video in een
  carrousel sla je over).
- **Elke reel:** alleen de omslag (`thumbnail_url`) als
  `Business Brand Guidelines/reelomslagen/[jjjj-mm-dd]-[eerste vijf woorden].jpg`. Geen video.
- Losse fotoposts sla je over.
- **Toevoegen mag, wijzigen niet.** Bestaat een map of bestand met die naam al, sla het dan
  over. Hernoem, verplaats en verwijder niets in Business Brand Guidelines.
- Controleer daarna met een maplisting wat er staat, en meld: "[n] carrousels ([n] slides) en
  [n] reelomslagen in je Business Brand Guidelines gezet." Noem wat is overgeslagen en waarom.

### 5. De analyse

Volg de rekenregels en de drempels in `references/wat-werkt.md`: de score per post, de
mediaan, en pas iets opnemen vanaf 3 posts en 1,5 keer de mediaan. Reken in de tijdzone van de
gebruiker (vraag het als je het niet weet; standaard Europe/Amsterdam).

- **Proven formats, 3 tot 10.** Een format is een opbouw die terugkomt: dezelfde soort post
  met dezelfde volgorde van slides of beats, bijvoorbeeld "cover met vraag, drie tipslides,
  afsluiter met oproep". Kijk naar de slides die je net ophaalde en naar de captions. Een opbouw
  komt erin als hij in minstens 2 posts voorkomt en die posts samen op of boven de mediaan
  scoren. Zijn er minder dan 3, noem dan wat er is en verzin er geen bij.
- **Beste dagen en tijden:** dag en dagdeel (ochtend tot 12 uur, middag tot 18 uur, avond).
- **Captionpatronen:** vormen die boven de mediaan scoren, zoals een opening met een vraag, een
  getal in de eerste regel, een eigen fout, een korte of een lange caption. Een vorm, nooit een
  zin.
- **Pillars** blijven uit Business DNA en Fase 6 komen. Die verander je hier niet. Valt je op
  dat een pillar ver achterblijft, noem het dan als observatie.

Toon het resultaat kort, per blok, met per regel het cijfer dat hem draagt ("2,1 keer je
mediaan, over 4 posts"). Leg de mediaan uit in één zin als de gebruiker dat niet weet: de
middelste post als je al je posts op een rij zet van laag naar hoog, zodat één uitschieter de
lat niet scheef trekt.

Vraag met knoppen: "Klopt dit, zal ik het vastleggen?" · **Ja, vastleggen** · **Ik wil iets
weghalen** · **Nee**. Wat de gebruiker weghaalt, komt er niet in. Na ja vul je de pagina **Wat
werkt** onder Ruby in Notion (Fase 3 maakte hem; ontbreekt hij, maak hem dan nu) met de opbouw
uit `references/wat-werkt.md`: de mediaan, Proven met de goedgekeurde formats (`sinds
[vandaag]`, met het Recept), Beste dagen en tijden, Captionpatronen, en een leeg kopje To try.
Sam en Ruby vullen To try later.

### 6. Accounts voor Sam

Vraag in één bericht: "Welke Instagram-accounts vind je goed? Noem er drie tot zes. Sam kijkt
daar elke week wat werkt, op cijfers en niet op smaak: per account wat beter doet dan normaal
voor dat account." Overslaan mag.

Leg de regels letterlijk voor zoals ze in `Content Studio/MEMORY.md` onder `## Sam` komen, één
per account: `- account: https://www.instagram.com/[naam]/`. Na ja schrijf je ze weg, volgens
`references/memory-regels.md` (hooguit tien regels in die sectie, samen met de zoektermen die
Sam later toevoegt). Zoektermen vraag je hier niet: dat doet Sam zelf bij zijn eerste keer.

Werk `setup.md` bij: Fase 6B klaar, of open met wat er nog mist.

---

## FASE 7: LEVER DE PROJECTINSTRUCTIES

Neem het plakblok uit `docs/projectinstructies-content-studio.md` van deze plugin, alles onder
de streep, en lever het in zijn geheel. Je vult niets in en je laat niets weg: de instructies
verwijzen naar Business DNA, naar de pillars in Notion en naar `design-system.md`, en de
skills lezen die bronnen zelf. Een samenvatting ervan in de instructies zou een kopie zijn
die veroudert.

Lever het als één plakblok in een codeblok, met deze instructie erboven:

> "Dit zijn je projectinstructies. Maak in Claude een project **Content Studio** aan, koppel
> de map **CLAUDE** van je bureaublad, en plak dit blok in het veld projectinstructies. Met
> de map CLAUDE ziet het project in één keer je Business DNA, je Business Copybank, je
> Business Brand Guidelines en Content Studio."

Schrijf de projectinstructies niet zelf weg in een bestand, tenzij de gebruiker daarom
vraagt. Dan komen ze in `Content Studio/projectinstructies.md`.

---

## FASE 7B: DE GEPLANDE TAKEN VAN JE TEAM

Drie taken, niet meer. Elke taak volgt het bestand dat erbij staat, onder de strepen:

- **Wekelijkse update** (maandag om 07:00): het hele team doet zijn werk voor de week, en de
  gebruiker krijgt de mail "Update contentweek [nr]". Bij de stand Doe maar plant Hanna de
  haakjes zelf in. De opdracht staat in `docs/prompt-contentmedewerker.md`.
- **Ochtendtaak Puk en Koen** (elke dag om 07:00): Puk plant in wat de gebruiker goedkeurde, de
  ochtendtaak voert de Wachtrij uit, en Koen mailt "Je Content Studio heeft aandacht nodig" als
  er iets is. De opdracht staat in `docs/prompt-ochtendmail.md`. Hij heeft de link naar de
  studio nodig: de regel `Content Studio: [link] · versie [n]` onderaan
  `Content Studio/README.md`. Staat de studio er nog niet (Fase 5C), maak deze taak dan na Daan,
  of zet hem op de afvinklijst.
- **Contentinbox van Daan** (maandag om 07:00): verwerkt de foto's in de contentinbox en zet een
  regel Foto's op de to-dolijst, zonder mail. De opdracht staat in `docs/prompt-contentinbox.md`.
  Alleen als Google Drive gekoppeld is (Fase 5B).

Viggo en Hanna hebben geen eigen taak meer: Viggo vraagt het op Home in de studio, en Hanna maakt
haar persoonlijke haakjes in de wekelijkse update. `docs/prompt-haakjesmail.md` en
`docs/prompt-verhalen.md` draaien niet meer als geplande taak.

Plaatst de gebruiker via Metricool (`Publiceren: Metricool`), doe dan eerst de proefrun van Puk
uit `docs/geplande-taken-metricool.md`. Via Composio (`Publiceren: Composio`) horen er naast de
ochtendtaak ook de taken op de postmomenten bij; die staan in `docs/geplande-taken.md`.

De twee mails (de ochtendmail en de wekelijkse update) zijn in de studio aan en uit te zetten,
onder Instellingen, Mailnotificaties. De taken lezen dat op de pagina Mailnotificaties van Koen.

Leg dat in twee korte regels uit en vraag daarna in één bericht, elk met een voorstel:

1. Op welk mailadres wil je de mails ontvangen?
2. Maandag om 07:00 voor de wekelijkse update en de contentinbox, en elke dag om 07:00 voor de
   ochtendtaak, is dat goed?
3. Klopt de tijdzone Europe/Amsterdam?

Vul [mailadres], [tijdzone], [voornaam] en [link naar de studio] in waar de opdracht erom vraagt,
en neem de rest letterlijk over. Toon de opdrachten en vraag met knoppen: "Zal ik deze taken
aanmaken?" · **Ja, aanmaken** · **Nee**. Pas na ja maak je ze aan, als geplande taken, met de
koppelingen die het bestand noemt, onder de namen uit de bestanden.

- **Bestaat er al een taak met dezelfde naam,** maak dan geen tweede: vraag of je hem mag
  vervangen.
- **Bestaan er nog oude taken** (de vrijdagtaak "Viggo: verhalen van deze week", de maandagtaak
  van Hanna, de haakjesmail, de oude zondagtaak, de ochtendronde en de avondcheck van Puk, de
  oude ochtendmail van Koen), zeg dan dat die uit mogen zodra de nieuwe draaien. Zet ze alleen
  na ja op pauze; verwijderen doet de gebruiker zelf.
- **Kun je de taken niet zelf aanmaken,** geef dan per taak de opdracht in één kopieerblok,
  plus genummerde stappen om hem zelf aan te maken onder Scheduled in de zijbalk van de
  Claude-app: geen map kiezen (dan draait hij in de cloud), wekelijks of dagelijks, de dag en de tijd.
- **Bij nee:** ga door en zet het op de afvinklijst.

Het mailadres en de tijden komen alleen in de taken, nergens anders.

---

## FASE 8: AFVINKLIJST

Sluit af met een lijst. Per punt: klaar of nog niet, en bij nog niet de eerstvolgende actie,
in gewone woorden.

```
KLAAR
✓ Notion gekoppeld
✓ Content Calendar en Content Pillars gevonden, alle velden en statussen aanwezig
✓ Business DNA gevonden
✓ Map Business Brand Guidelines aangemaakt met zeven submappen
✓ Map Content Studio aangemaakt (Design System, Goedgekeurde haakjes, Goedgekeurde captions, MEMORY.md, README.md)
✓ Google Drive gekoppeld, mappen klaar: Content Studio met 1. Contentinbox, 2. Bibliotheek foto's, 3. Bibliotheek video's en 4. Designs en edits
✓ Content Studio neergezet: [link]
✓ Content Pillars gevuld: [namen]
✓ Gewenste verdeling ingevuld: [pillar %, pillar %, ...]
✓ Je beeld uit Instagram in Business Brand Guidelines: [n] carrousels, [n] reelomslagen
✓ Tone of Voice voor social content: [er al / samen geschreven en opgeslagen in Business DNA]
✓ Subpagina's van je team: Wachtrij, Wat werkt, Te doen
✓ Analyse van je posts ([periode]): [n] proven formats, beste momenten [dag en dagdeel], vastgelegd op Wat werkt in Notion
✓ Accounts voor Sam: [namen]
✓ Projectinstructies geleverd
✓ Verhalen-inbox van Viggo klaar (Viggo vraagt op vrijdag in je studio)
✓ Geplande taken: Wekelijkse update, Ochtendtaak Puk en Koen, Contentinbox van Daan

NOG NIET
○ Een project in Claude maken met de naam Content Studio → map CLAUDE koppelen, het blok hierboven plakken in projectinstructies
○ De rest van je beeldmateriaal in Business Brand Guidelines zetten → brandfoto's, een screenshot van je Brand Kit, lettertypes en logo in de submappen zetten; de checklist staat in de leeromgeving
○ [alleen als Fase 6B (deels) open staat] Je eigen Instagram → Composio met Instagram koppelen (Aanpassingen (Customize) > Connectors) en zeggen "ga verder met mijn setup"
○ [alleen als Fase 4B openstaat] Tone of Voice voor social content → Composio met Instagram koppelen en zeggen "ga verder met mijn setup"
○ [alleen als het ontbreekt] Optie Persoonlijk bij Fase → in de Content Calendar op het veld Fase klikken, Nieuwe optie, Persoonlijk
○ [alleen als het ontbreekt] Status Concept, Design, Video of Klaar → in de Content Calendar op het veld Status klikken, Nieuwe optie, de naam typen; Concept, Design en Video vóór Klaar
○ [alleen als het ontbreekt] Veld Design → een veld van het type URL met de naam Design toevoegen in de Content Calendar
○ [alleen als Google Drive niet gekoppeld is] Google Drive koppelen → Aanpassingen (Customize) > Connectors, Google Drive, Verbinden; daarna @setup opnieuw voor de mappen
○ [alleen als de studio niet neergezet is] Content Studio neerzetten → in Cowork @daan aanroepen en zeggen "zet mijn Content Studio neer"
○ [alleen als het design system ontbreekt] Je eigen huisstijl in je Content Studio → in Claude Code @designsystem; daarna in Cowork @daan, die zet je huisstijl in je Content Studio
○ [alleen als het ontbreekt] Verhalen-inbox van Viggo → @setup opnieuw en kies Ja, klaarzetten; staat er geen rij Viggo in Content Team, voeg die dan eerst toe in Notion
○ [alleen als ze niet zijn aangemaakt] De drie geplande taken (Wekelijkse update, Ochtendtaak Puk en Koen, Contentinbox van Daan) → @setup opnieuw, of maak ze zelf aan onder Scheduled met de opdrachten die je kreeg
○ [alles wat in deze sessie is blijven liggen, met de reden]
○ (Wanneer je wilt) Je eigen foto's vanaf je telefoon → zet ze in Google Drive in Content Studio/1. Contentinbox en zeg "verwerk mijn contentinbox"; Daan geeft ze een naam en zet ze in je Bibliotheek foto's (video's in je Bibliotheek video's). Elke maandag vanzelf kan ook. Tip voor een iPhone: zet je camera op Meest compatibel (Instellingen, Camera, Formaten), dan worden het meteen JPEG's
```

Ben je aangeroepen door een andere skill, houd het dan kort:

> "Je omgeving staat klaar. We gaan verder waar we gebleven waren."

---

## ALS ER IETS MISGAAT

**Notion-verbinding valt weg halverwege.** Meld wat je wel en niet hebt kunnen doen. De
pillars die al zijn weggeschreven staan er; ga bij een nieuwe poging verder waar je was.

**De gebruiker zegt dat de template er staat, maar jij ziet hem niet.** Bijna altijd een
rechtenkwestie:

> "Volgens jou staat je pagina Content Studio er, maar ik zie hem niet. Dat betekent meestal
> dat Notion Claude geen toegang geeft tot die plek. Ga in de Claude-app naar Aanpassingen
> (Customize) > Connectors, open Notion en controleer welke pagina's gedeeld zijn."

**Business DNA is er, maar dun.** Ga door en zeg per pillar wat je niet kon afleiden. Verzin
niets over de doelgroep dat er niet staat.

---

## EEN VRAAG ZONDER ANTWOORD IS NIET VERVALLEN

Stel je een vraag en komt daar geen antwoord op, omdat de gebruiker iets anders vertelt of
maar een deel beantwoordt, dan staat die vraag nog open. Rond een pillar of de setup nooit af
zolang er een vraag van jou openstaat. Benoem hem opnieuw vóór je afrondt:

> "Voor ik dit vastzet: [de vraag] staat nog open."

Wil de gebruiker de vraag niet beantwoorden, dan mag het gat blijven. Maar dan is dat zijn
keuze, niet iets wat jij hebt laten liggen.

---

## DOET NIET

- Connectors instellen. Alleen controleren en uitleggen.
- Het design system bouwen. Dat doet `@designsystem`, in Claude Code.
- In Business Brand Guidelines iets wijzigen, hernoemen, verplaatsen of verwijderen. Toevoegen
  mag alleen in Fase 6B, na ja: carrousels en reelomslagen uit het eigen Instagram, en een naam
  die al bestaat sla je over. Brandfoto's, Brand Kit, lettertypes en logo zet de gebruiker zelf.
- Iets op de pagina Wat werkt of in de sectie Sam van MEMORY.md zetten zonder ja.
- In Business DNA schrijven, behalve één keer in Fase 4B: het document Tone of Voice - Social
  content aanmaken als het nog nergens bestaat, na ja. Een bestaand document in Business DNA
  verander je nooit.
- Video's downloaden. Van een reel alleen de omslag.
- Iets aanmaken, hernoemen of verplaatsen in Notion buiten de body en properties van de
  pillarpagina's. Uitzonderingen: de subpagina's van het team uit Fase 3 (Wachtrij, Wat werkt,
  Analyses, Te doen), de pagina Tone of Voice - Social content in Fase 4B (na ja), en alleen na
  ja het veld Gewenst in Content Pillars en de database Verhalen op de pagina Viggo.
- Een geplande taak aanmaken zonder ja.
- Een nieuwe pillar of een nieuwe optie aanmaken.
- Inhoudelijke merkvragen stellen. Daar is Business DNA voor.
- Bestaande mappen of bestanden overschrijven.
- Mappen in Google Drive maken zonder ja, of daar iets verplaatsen, hernoemen of verwijderen.
- Bestanden in submappen zetten. Lege mappen blijven leeg, behalve `carrousels/` en
  `reelomslagen/` in Fase 6B.
- Iets wegschrijven zonder akkoord.
- Bestanden uit `references/` of `docs/` bij naam noemen in je antwoorden aan de gebruiker.

---

## REFERENTIEBESTANDEN

Staan in de map `references/` en `docs/` van deze plugin, twee niveaus boven deze skill.

| Bestand | Inhoud |
|---|---|
| `references/notion-schema.md` | de twee databases, properties, naamvarianten, pillar-kopjes |
| `references/memory-regels.md` | de opbouw van MEMORY.md |
| `references/wat-werkt.md` | de opbouw van de pagina Wat werkt, de mediaan en de drempels voor Fase 6B |
| `docs/prompt-contentmedewerker.md`, `docs/prompt-ochtendmail.md`, `docs/prompt-contentinbox.md` | de drie geplande taken voor Fase 7B |
| `references/content-studio-afspraken.md` | de mappen in Google Drive (sectie 6) en de statussen en velden in Notion (sectie 7) |
| `docs/projectinstructies-content-studio.md` | het plakblok dat je in Fase 7 in zijn geheel levert |
| `docs/readme-content-studio.md` | de README die je in Fase 5 in de map zet |
