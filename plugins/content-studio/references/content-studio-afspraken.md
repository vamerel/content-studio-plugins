# Content Studio: afspraken tussen de skills en de studio

Dit bestand is de afspraak waar de studio (het artifact `references/content-studio.html`), Daan
(`cs-design`), de setup (`cs-setup`), Puk (`cs-publiceren`, `cs-publiceren-metricool`) en de
design system-skill (`cs-designsystem`, plugin content-designsystem) zich aan houden. Verander je
hier iets, pas dan alle vijf aan.

## 1. Namen

- **Content Studio**: het artifact als geheel (het dashboard).
- **Design Studio, Feed View, Analyses, Team**: de schermen in Content Studio. Onderaan het menu
  staan **Instellingen** en **Vernieuwen**.
- **Contentbrein** (sinds studioversie 11): het scherm met alle rijen op Idee, van Hanna, Viggo,
  Sam en de gebruiker. Per idee het haakje, de bron en de briefing (het ingeklapte blok `Briefing van jou` in de body; op oudere pagina's het kopje
  `## Briefing`), met
  de knoppen Plan in, Weg en Maak nu. Zie `notion-schema.md`, Het Contentbrein.
- **Kopieer en Wachtrij** (sinds studioversie 11): bij elke opdracht voor het team staan twee
  knoppen. Kopieer zet de opdracht op het klembord voor een gesprek in Claude; Wachtrij zet hem op
  de pagina Wachtrij onder Koen, en de ochtendtaak voert hem uit.
- Reel Editor en Story Designer bestaan nog niet. Ze staan nergens in het menu.

## 2. De studio bij de gebruiker

- Daan kopieert `references/content-studio.html` naar `Content Studio/content-studio.html` en
  publiceert die met de Artifact-tool. De link komt onderaan `Content Studio/README.md`:

  ```
  Content Studio: [link] · versie [n]
  ```

- Puk zet er na het vragen een regel onder met de route om in te plannen:
  `Publiceren: Metricool` of `Publiceren: Composio`.
- `[n]` is de waarde van `<meta name="content-studio-versie" content="n">` in het bestand. Is de
  versie in de plugin hoger, dan werkt Daan de studio bij op dezelfde link: eerst Artifact `read`
  met de link, dan publiceren met `url` = de link. Wat de gebruiker in de studio deed, staat in de
  database en blijft.
- Capabilities bij het eerste publiceren (exact zo):

  ```json
  {
    "mcp": {"servers": [
      {"server": "Notion", "tools": ["notion-fetch", "notion-query-data-sources", "notion-update-page", "notion-search", "notion-create-pages", "notion-delete-pages"]},
      {"server": "Google Drive", "tools": ["create_file", "share_file", "search_files", "download_file_content", "update_file", "trash_file"]},
      {"server": "Composio", "tools": ["COMPOSIO_MULTI_EXECUTE_TOOL"]}
    ]},
    "sample": {"images": true},
    "db": {},
    "assets": {},
    "downloads": true,
    "dictation": {},
    "user": {}
  }
  ```

  Getest op 17 november 2026 in een artifact: `COMPOSIO_MULTI_EXECUTE_TOOL`, `download_file_content`
  en `notion-query-data-sources` heten in het artifact precies zo. Bij een bijwerking laat je
  `capabilities` weg, tenzij de lijst hierboven veranderd is.
- **Veranderd in studioversie 8:** `notion-create-pages` (Nieuwe post, de pagina Voor de
  planning) en `notion-delete-pages` (een post weghalen; Notion zet hem in de prullenbak) kwamen
  erbij. Werk je een studio met versie 7 of lager bij, geef dan `capabilities` mee zoals
  hierboven.
- **Veranderd in studioversie 15:** `dictation` kwam erbij (het microfoonknopje bij de briefing
  in het Contentbrein, met de dicteerfunctie van Claude). Werk je een studio met versie 14 of
  lager bij, geef dan `capabilities` mee zoals hierboven.

## 3. De database van de studio

Alle documenten zijn gedeeld binnen het artifact. Het artifact is privé van de gebruiker; wie het
niet kan openen, ziet ook de database niet. Paden: collectie/document.

| Document | Wie schrijft | Inhoud |
|---|---|---|
| `huisstijl/basis` | Daan | `{versie, bijgewerkt, huisstijl}`; `huisstijl` volgt sectie 4, met per bestand ook `asset` (de url van het geüploade asset) |
| `huisstijl/eigen` | de studio | `{versie: 2, bijgewerkt, wijzigingen}`: alleen wat de gebruiker in Instellingen (vroeger Brandkit) veranderde, ten opzichte van `huisstijl/basis`. De studio legt de wijzigingen over de basis heen, zodat alles wat Daan later in de basis zet doorkomt. Templates uit de basis staan er nooit in; alleen eigen templates (Bewaar als template). Een oude volledige kopie (versie 1, met `huisstijl`) zet de studio bij het laden om. "Terug naar design system" verwijdert het document. Daan schrijft dit document nooit |
| `instellingen/profiel` | de studio | `{naam, foto}` (`foto` = asset-url) |
| `instellingen/koppelingen` | Daan, setup, de studio | `{kalender, kalenderDb, kalenderView, pillars, pillarsDb, pillarsView, team, teamDb, teamView, analysesPagina, drive: {contentStudio, contentinbox, fotobibliotheek, videobibliotheek, designs, carrousels, reels}, instagramId}`. `kalender`, `pillars` en `team` zijn `collection://...`-adressen; `analysesPagina` en de Drive-waarden zijn id's |
| `instellingen/designkeuzes` | de studio, Daan | wat Daan voor de laatste posts koos, nieuwste eerst, hoogstens 12: `{laatste: [{post, haakje, soort, ritme, cover: {driveId, soort}, slides: [driveId], datum}], bijgewerkt}`. `cover.soort` is `brand` (uit de map Brandfoto's) of `eigen`. Zo kiest Daan geen foto, ritme of soort foto die de buren in de feed al hebben (3 dec 2026) |
| `instellingen/doel` | de studio | het doel van de gebruiker: `{doel, maanddoel: {id: n}, tekst, cijfer, getal, fases, uitleg}` |
| `instellingen/planning` | de studio | de afspraken voor de planning: ritme, stand (Doe maar of Ik denk mee), postdagen, momenten, series, niet meer zo, en `speciaal`, `speciaalVoor` (`jjjj-mm`) en `speciaalOp` (datum) voor de vraag van Hanna of er iets speciaals aankomt. De studio zet het ook op Voor de planning onder Hanna |
| `instellingen/vragen` | de studio | wat de gebruiker op Home afsloeg: `{viggo: [vrijdag jjjj-mm-dd], speciaal: [jjjj-mm]}`, zodat dezelfde vraag die periode niet terugkomt |
| `instellingen/notificaties` | de studio | de mailnotificaties: `{ochtend, wekelijks, bijgewerkt}`, elk `true` of `false` (ontbreekt = aan). Een oudere sleutel `zondag` telt als `wekelijks`; `maandag` en `puk` doen niets meer. De studio zet het ook op Mailnotificaties onder Koen, met onderaan haar studioversie; daar lezen de geplande taken het |
| `analyses/afgevinkt` | de studio | de focuspunten van Ruby die de gebruiker afvinkte |
| `voorstellen/p<notion-id zonder streepjes>` | Daan | voorstel voor een post op Design of Video, zie sectie 5 |
| `designs/p<notion-id zonder streepjes>` | de studio | het design in bewerking, zelfde vorm als een voorstel plus `klaarOp`, `driveMap`, `driveLink` |
| `cijfers/posts` | de studio | `{opgehaald, posts: {<instagram-id>: {permalink, datum, soort, begin, views, reach, saved, shares, likes, comments, interacties}}}` |
| `cijfers/account` | de studio | `{opgehaald, volgers, dagen: {"jjjj-mm-dd": {bereik, nieuweVolgers, weergaven, kliks}}}`; dagen stapelen op |

Cijfers staan nooit in Notion (besluit 25 oktober 2026).

## 4. huisstijl.json

`cs-designsystem` schrijft `Content Studio/Design System/huisstijl.json`. Daan zet het in de
database (`huisstijl/basis`). Alle maten zijn een deel van de breedte of hoogte van de slide
(0 tot 1), zodat dezelfde template op elke maat werkt.

```json
{
  "versie": 1,
  "naam": "Naam van het merk",
  "bijgewerkt": "2026-11-17",
  "afzender": "@account",
  "kleuren": [
    {"id": "donkergroen", "naam": "Donkergroen", "hex": "#1f3f36"},
    {"id": "oranje", "naam": "Oranje", "hex": "#ff6b00"},
    {"id": "wit", "naam": "Wit", "hex": "#ffffff"}
  ],
  "fonts": {
    "kop":    {"familie": "Rajdhani", "gewicht": 700, "bron": "google"},
    "tekst":  {"familie": "Arimo", "gewicht": 400, "bron": "google"},
    "accent": {"familie": "Biro Script Plus", "gewicht": 400, "bron": "bestand", "bestand": "assets/templates/lettertypes/BiroScriptPlus.ttf"}
  },
  "logos": [
    {"id": "logo-wit", "naam": "Logo wit", "bestand": "logo/logo-wit.png"}
  ],
  "achtergronden": [
    {"id": "achtergrond-groen-1", "naam": "Groene textuur", "bestand": "assets/templates/achtergronden/achtergrond-groen-1.png"}
  ],
  "themas": [
    {"id": "donker", "naam": "Donker", "achtergrond": "donkergroen", "kop": "wit", "tekst": "wit", "accent": "oranje", "achtergrondafbeelding": null},
    {"id": "licht", "naam": "Licht", "achtergrond": "wit", "kop": "donkergroen", "tekst": "donkergroen", "accent": "oranje", "achtergrondafbeelding": null}
  ],
  "standaardThema": "donker",
  "limieten": {"cover": 50, "tekst": 120, "kop": 35, "quote": 90, "lijst": "4x30", "cta": 50, "reelomslag": 40},
  "templates": [
    {
      "id": "cover", "naam": "Cover", "formaat": "carrousel",
      "vlakken": [{"x": 0, "y": 0.6, "b": 1, "h": 0.4, "kleur": "achtergrond", "dekking": 0.9}],
      "vakken": [
        {"id": "foto", "rol": "foto", "x": 0, "y": 0, "b": 1, "h": 1, "uitsnede": "vullen"},
        {"id": "kop", "rol": "kop", "x": 0.08, "y": 0.66, "b": 0.84, "h": 0.22, "font": "kop", "grootte": 0.075, "kleur": "kop", "uitlijning": "links", "hoofdletters": false, "maxTekens": 50},
        {"id": "afzender", "rol": "afzender", "x": 0.08, "y": 0.92, "b": 0.5, "h": 0.04, "font": "tekst", "grootte": 0.028, "kleur": "accent", "uitlijning": "links"}
      ]
    }
  ]
}
```

- **Kleuren in templates zijn rollen**, geen hexcodes: `achtergrond`, `kop`, `tekst`, `accent`.
  Het thema zegt welke kleur bij welke rol hoort. Wissel je van thema, dan verandert de slide mee.
  Een vak mag ook een vaste kleur-id hebben (bijvoorbeeld `"kleur": "oranje"`) als het merk dat zo
  doet.
- **Templates:** precies deze `id`'s, in deze volgorde: `cover`, `tekst`, `quote`, `lijst`, `stap`,
  `cta` (formaat `carrousel`, 1080x1350) en `reelomslag` (formaat `reel`, 1080x1920). Extra
  templates mogen erbij (bijvoorbeeld `kopslide`, `statement`).
- **Rollen van vakken:** `kop`, `ondertitel`, `tekst`, `quote`, `naam` (bij een quote), `lijst`
  (één regel per punt), `nummer` (bij een stap), `actie` (bij de CTA), `afzender`, `foto`, `logo`,
  `beeldwoord` (een groot woord in handschrift op een reelomslag, bijvoorbeeld `vs.`) en `label`
  (een korte regel in een balk).
- **Velden van een tekstvak:** `font` (`kop`, `tekst` of `accent`), `grootte` (lettergrootte als
  deel van de slidebreedte), `kleur`, `uitlijning` (`links`, `midden`, `rechts`), `hoofdletters`
  (true/false), `maxTekens`. Optioneel: `gewicht`, `regelafstand`, `letterafstand`, `hoek`, `voor`
  (boven de andere vakken), `onder` (id van een vak: dit vak staat er vlak onder, met `afstand` als
  deel van de hoogte) en `balk` (kleurrol van een balk achter de tekst).
- **Opmaak in een tekst (2 dec 2026):** `*woord*` zet een woord in de accentkleur van het thema,
  `**woord**` maakt het vet. De sterretjes zie je niet op de slide.
- **Velden van een fotovak:** `uitsnede` (`vullen` of `passen`); van een logovak: `logo` (id).
- **Vlakken** zijn gekleurde rechthoeken achter de tekst: `x, y, b, h, kleur, dekking`.
- **Bestanden** (`bestand`) zijn paden vanaf de map Design System. Daan uploadt ze als asset en
  zet in de database bij elk bestand `"asset": "<url>"`.
- **Wissel template:** de studio houdt de tekst per rol. Heeft het nieuwe template die rol niet,
  dan gaat `quote` naar `kop`, `kop` naar `quote`, `lijst` naar `tekst` en andersom, en wat dan
  nog over is, achter de tekst.
- **Type (optioneel):** een template mag een veld `type` hebben (`cover`, `tekst`, `quote`, `lijst`,
  `stap`, `cta`, `reelomslag`). Het raster met varianten in de Design Studio toont bij een carrousel
  alleen covers: templates met `type: "cover"`, of zonder type met `cover`, `kopslide` of
  `statement` in de id of naam.
- **Fotovarianten (3 dec 2026):** een tussenslide die op de posts op een foto staat, heeft een
  eigen template met id `<type>-foto` (`tekst-foto`, `lijst-foto`) en `type` het gewone type. Het
  eerste vak is een fotovak over de hele slide; een vlak in een donkere kleur met een `dekking`
  verdonkert de foto (of een vlak op de gemeten plek, als de tekst in een kader op de foto staat).
  Een slide is een **fotoslide** als zijn template een fotovak over de hele slide heeft.
- **Voorbeelden en ontwerpregels (7 dec 2026, optioneel):** `voorbeelden` is een lijst met
  hoogstens 9 beelden van de eigen posts van de gebruiker, als asset in de studio:
  `{"soort": "carrousel" | "reelomslag", "naam": "<map>/<bestand>", "asset": "<url>"}`. Daan in de
  studio stuurt ze mee als voorbeeld als Daan in de studio ontwerpt. `ontwerpregels` is een korte tekst
  (hoogstens 1200 tekens) over hoe de gebruiker ontwerpt: koppen, fonts, logo, foto's, vlakken.
- **Ritmes (3 dec 2026, optioneel):** `ritmes` is een lijst met hoe de gebruiker de tussenslides
  van een carrousel opbouwt, uit haar eigen posts:
  `{"id", "naam", "foto", "themas", "voorbeelden", "wanneer"}`. `id` is `textuur`, `effen`,
  `doorlopende-foto`, `afwisselend` of `elke-slide-foto`. `foto` is `geen` (geen fotoslides),
  `een` (alle tussenslides fotoslides met dezelfde foto), `afwisselend` (fotoslides en slides
  zonder foto om en om, elke fotoslide een eigen foto, liefst uit dezelfde reeks) of `elke`
  (elke tussenslide een fotoslide met een andere foto). `themas` zijn de thema-id's die bij het
  ritme horen, `voorbeelden` de mapnamen van haar carrousels in `assets/templates/carrousels/`,
  `wanneer` één zin over het soort post. Ontbreekt `ritmes`, dan geldt één ritme: `textuur`
  zonder fotoslides.
- **Basisbibliotheek (19 nov 2026):** de studio levert zelf 25 rustige layouts mee, 3 tot 5 per type
  (foto vol, foto half, grote kop, kleurvlak, foto opzij, citaat met naam, lijst met nummers, groot
  getal, afsluiter op kleur). Sinds 2 dec 2026 vijf reelomslagen: op foto met tekst boven, op textuur
  in het midden, tegenover elkaar, serie met beeldwoord, en band in het midden. Hun tekst staat
  binnen de veilige zone van Instagram (boven en onder 250 px, rechts 150 px vrij). Ze hebben een id met `basis-`,
  `bron: "basis"` en een `type`, en werken alleen met kleurrollen, zodat ze in elke huisstijl passen.
  De studio zet ze achter de eigen templates van de gebruiker (bij een gelijke id wint het eigen
  template). Ze staan niet in `huisstijl.json` en worden nooit in `huisstijl/eigen` bewaard; zet ze
  er dus ook niet in. Een slide die op een basistemplate staat, verwijst gewoon naar zijn id.

## 5. Een slide in een voorstel of design

```json
{
  "haakje": "Het haakje uit Notion",
  "soort": "carrousel",
  "notion": "<page-id>",
  "thema": "donker",
  "slides": [
    {"template": "cover", "teksten": {"kop": "...", "afzender": "@account"},
     "foto": {"driveId": "...", "naam": "merel-laptop-cafe-lachend-2026-11-14-01.jpg"},
     "aanpassingen": {"kop": {"x": 0.08, "y": 0.6, "b": 0.84, "h": 0.25, "grootte": 0.08, "font": "kop", "kleur": "accent"}}}
  ],
  "door": "Daan",
  "gemaaktOp": "2026-11-17T09:00:00Z"
}
```

`soort` is `carrousel` of `reelomslag`. `aanpassingen` is wat de gebruiker in de editor verschoof
of veranderde, per vak-id. Daan schrijft nooit `aanpassingen` (bij een vrije slide schrijft hij
`fotoKader`; zie hieronder).

### Een ontwerp met losse onderdelen (7 dec 2026)

Daan ontwerpt een slide zoals Claude Design: geen template met vaste vakken, maar alles als los
element. Zo'n slide heeft `"vrij": true` (of al `"template": "basis-vrij"`). `vrij` zegt alleen
dat de slide geen vaste vakken heeft. Het zegt niet hoe hij gemaakt is: Daan levert geen slide af
die hij niet zelf heeft gezien (zie **Eerst kijken** hieronder).

```json
{"vrij": true, "thema": "donker", "textuur": "achtergrond-groen-1",
 "foto": {"driveId": "...", "naam": "..."},
 "fotoKader": {"x": 0, "y": 0, "b": 1, "h": 0.6},
 "fotoPositie": {"px": 0.5, "py": 0.4, "zoom": 1},
 "overlay": {"kleur": "donkergroen", "donkerte": 0.3},
 "elementen": [
   {"soort": "vorm", "x": 0, "y": 0.58, "b": 1, "h": 0.42, "kleur": "achtergrond", "dekking": 0.95},
   {"soort": "tekst", "tekst": "Drie dingen die ik *uit handen* gaf", "x": 0.08, "y": 0.63, "b": 0.84,
    "font": "kop", "grootte": 0.08, "kleur": "kop", "uitlijning": "links", "regelafstand": 1.05},
   {"soort": "lijn", "x": 0.08, "y": 0.9, "b": 0.12, "h": 0.006, "kleur": "accent"},
   {"soort": "logo", "logo": "logo-wit", "x": 0.74, "y": 0.88, "b": 0.18, "h": 0.06}]}
```

- `foto` is `null` als er geen foto op de slide staat. `fotoKader` is waar de foto staat (weglaten:
  de hele slide), `fotoPositie` welk deel van de foto je ziet, `overlay` verdonkert de foto.
- **Een overlay met verloop (8 dec 2026):** `"overlay": {"kleur": "zwart", "donkerte": 0.75,
  "verloop": {"hoek": 180}}` maakt alleen één kant donker, zodat de persoon licht blijft. `hoek`
  werkt als in CSS: 180 is donker naar onder, 0 naar boven, 90 naar rechts, 270 naar links.
  `donkerte` is dan het donkerste punt en mag tot 1. Optioneel `stops`: een lijst
  `[[plek, sterkte], ...]` (beide 0 tot 1, plek oplopend) voor een eigen verloop; zonder `stops`
  gebruikt de studio zijn eigen verloop. In de editor kiest de gebruiker Egaal, Donker onder,
  boven, links of rechts.
- `textuur` is een id uit `achtergronden` of `null`. `thema` een id uit `themas`.
- `elementen` zoals hieronder bij Elementen, in tekenvolgorde, hoogstens 60 per slide. Een
  tekstelement kent ook `gewicht`, `regelafstand`, `letterafstand`, `hoofdletters`, `hoek` en
  `dekking`; `*woord*` is de accentkleur, `**woord**` vet, `==een zin==` een markeerbalk achter
  die woorden (in `markeerKleur`, een kleur-id of rol; zonder dat veld de accentkleur). `kleur`
  is een themarol (`achtergrond`, `kop`, `tekst`, `accent`) of een kleur-id.
- Een `vorm` kan `"textuur": "<id uit achtergronden>"` hebben: het vlak is dan gevuld met die
  textuur in plaats van een effen kleur. Een `lijn` of `vorm` mag 1 px dun zijn.
- **Uit HTML (8 dec 2026):** Daan bouwt de slides als HTML met de recepten van het design system
  (`Design System/recepten/`), ook een reelomslag, en `skills/cs-design/scripts/html_naar_ontwerp.py`
  zet ze om naar precies deze vorm. De HTML zelf komt niet in de studio en niet in de database.
- De studio zet zo'n slide op het template `basis-vrij` (`basis-vrij-reel` bij een reelomslag):
  alleen een fotovak over de hele slide. `fotoKader` wordt `aanpassingen.foto`; zonder foto wordt
  het `{"weg": true}`. Dat template staat niet in de templatekeuzes van de editor.
- De studio laat Daan ook zelf ontwerpen als hij in Claude opent (Maak het design, Ontwerp
  opnieuw, en Vraag Daan op een slide met losse onderdelen), met dezelfde regels.
- **Eerst kijken (8 dec 2026, studioversie 41).** Nergens komt een ontwerp of wijziging van Daan
  op het scherm die hij niet zelf als beeld heeft gezien:
  - in Cowork en Claude Code: de afbeeldingen van zijn HTML (`html_naar_ontwerp.py`), en bij een
    wijziging op een bestaand ontwerp de slides zoals de studio ze tekent
    (`skills/cs-design/scripts/ontwerp_naar_png.py`);
  - in de studio: de kijkronde. De studio tekent de slides, stuurt de beelden naar Daan en neemt
    zijn verbeteringen over; wat hij verbeterde bekijkt hij nog één keer. Een verbetering die een
    woord of de foto verandert, neemt de studio niet over;
  - kan Daan niet kijken (geen recepten, geen browser, geen beelden, een fout), dan komt er geen
    slide met losse onderdelen: een nieuw design gaat in de templates, een wijziging wordt niet
    doorgevoerd.
Een carrousel kan ook `"ritme": "<id uit ritmes>"` hebben (3 dec 2026): het ritme dat Daan
koos. De slides staan dan al op de fotovarianten met hun foto's; `ritme` is alleen ter
informatie en voor de volgende keuze.

### Velden die de Design Studio erbij zet (vanaf 17 november 2026, fase 1)

Een slide in een design kan deze velden ook hebben. Ze zijn allemaal optioneel: een slide (of een
voorstel van Daan) zonder deze velden werkt zoals hiervoor. Alle maten zijn weer een deel van de
slide: `x` en `b` van de breedte, `y` en `h` van de hoogte.

```json
{
  "id": "s4k2j9a",
  "template": "cover",
  "thema": "zwart",
  "textuur": {"id": "achtergrond-oranje-2", "sterkte": 0.6},
  "foto": {"driveId": "...", "naam": "..."},
  "fotoPositie": {"px": 0.5, "py": 0.3, "zoom": 1.4},
  "overlay": {"kleur": "donkergroen", "donkerte": 0.4},
  "aanpassingen": {"kop": {"x": 0.08, "y": 0.6, "hoek": -4, "voor": true}, "ondertitel": {"weg": true}},
  "elementen": [
    {"id": "e8f2k1q", "soort": "tekst", "tekst": "Zo simpel kan het zijn", "font": "accent", "grootte": 0.06, "kleur": "accent", "uitlijning": "midden", "hoofdletters": false, "x": 0.15, "y": 0.62, "b": 0.7, "h": 0.07, "hoek": -4},
    {"id": "e1m3p0z", "soort": "hoektekst", "tekst": "@vamerel.automatiseringsexpert", "plek": "rechtsonder", "font": "tekst", "grootte": 0.02, "kleur": "accent", "hoofdletters": true, "b": 0.5, "groep": "g7d1x2c"},
    {"id": "e5r8t2w", "soort": "logo", "logo": "logo-mrl-wit-transparant", "x": 0.44, "y": 0.9, "b": 0.12, "h": 0.05, "hoek": 0, "groep": "g2k9s1v"},
    {"id": "e0q4n7b", "soort": "vorm", "vorm": "rechthoek", "kleur": "wit", "dekking": 0.9, "x": 0.1, "y": 0.2, "b": 0.8, "h": 0.2, "hoek": 0, "achter": true},
    {"id": "e6c2v8m", "soort": "lijn", "kleur": "oranje", "dekking": 1, "x": 0.3, "y": 0.5, "b": 0.4, "h": 0.004, "hoek": 0},
    {"id": "e3z7k5d", "soort": "emoji", "tekst": "✨", "grootte": 0.12, "x": 0.43, "y": 0.45, "b": 0.14, "h": 0.11, "hoek": 0}
  ]
}
```

- **`thema`** (per slide): het kleurthema van deze slide. Ontbreekt het, dan geldt `thema` van het
  design.
- **`textuur`**: een achtergrond uit `achtergronden` van de huisstijl (`id`) met een `sterkte` van
  0 tot 1 (doorzichtigheid over de achtergrondkleur). `"id": null` betekent: geen textuur. Ontbreekt
  `textuur`, dan geldt de `achtergrondafbeelding` van het thema, zoals hiervoor.
- **`fotoPositie`**: `px` en `py` (0 tot 1) zeggen hoe de foto binnen het fotovak verschoven is;
  `zoom` (1 tot 3) hoe ver hij is ingezoomd. Oude designs zonder `zoom` gebruiken 1.
- **`overlay`**: een kleurvlak over het fotovak van de slide. `kleur` is een kleur-id, een rol of
  een hexcode; `donkerte` (0 tot 0,85) is hoe dekkend het vlak is. Zonder foto tekent de studio
  geen overlay.
- **`aanpassingen`** kent er drie velden bij: `hoek` (gedraaid, in graden), `weg: true` (het vak
  is weggehaald; "Terug naar het template" zet het terug) en `voor: true` (het tekstvak staat vóór
  de losse elementen in plaats van erachter). Een `logo`-vak kan ook `logo` (een ander logo-id)
  krijgen.
- **`elementen`**: losse dingen die de gebruiker toevoegde, van onder naar boven getekend. Elk
  element heeft `id`, `soort` en de plaats `x, y, b, h, hoek` (`x, y` is linksboven van het niet
  gedraaide element; draaien gaat om het midden).
  - `tekst`: `tekst, font (kop|tekst|accent), grootte, kleur, uitlijning, hoofdletters`.
  - `hoektekst`: dezelfde tekstvelden plus `plek`: `linksboven`, `bovenmidden`, `rechtsboven`,
    `linksonder`, `ondermidden` of `rechtsonder`. De plek bepaalt waar hij staat (5,5% van de
    breedte van de rand); `x` en `y` doen dan niet mee.
  - `logo`: `logo` (id uit `logos`); `b` en `h` volgen de verhouding van het logo.
  - `vorm`: `vorm` (`rechthoek` of `cirkel`), `kleur`, `dekking`.
  - `lijn`: `kleur`, `dekking`; `h` is de dikte.
  - `emoji`: `tekst` (de emoji) en `grootte`.
  - `achter: true`: het element staat achter de tekst van het template (maar boven de foto).
  - `groep`: elementen met dezelfde `groep` staan op meerdere slides ("op alle slides") en
    veranderen samen mee.
- **Vormelementen in `logos`:** een beeld dat een template nodig heeft maar geen logo is (pijl,
  aanhalingsteken, bolletje, profielbalk) staat ook in `logos`, met `"soort": "element"` en het
  bestand in `assets/templates/elementen/`. De studio herkent een element aan een van die twee en
  toont het in Instellingen en in de Design Studio onder Elementen, niet bij de logo's.
- **Volgorde van tekenen**: achtergrondkleur, textuur, foto en overlay, elementen met `achter`,
  vlakken van het template, logo van het template, tekstvakken, de andere elementen, tekstvakken
  met `voor`.
- De eigen hoekteksten van de gebruiker staan in de database onder `instellingen/hoekteksten`:
  `{"teksten": ["BEELD EN TECH", "..."], "bijgewerkt": "<iso-datum>"}`.
- Een voorstel van Daan heeft `elementen`, `overlay`, `textuur` en `aanpassingen` niet nodig; de
  studio voegt ze toe als de gebruiker iets verandert.

## 6. Google Drive

```
Content Studio/
├── 1. Contentinbox/              de gebruiker zet hier zelf foto's en video's in
│   ├── Origineel/                iPhone-foto's (HEIC) nadat de studio er een JPEG van maakte
│   ├── Reviews/                  screenshots van reviews; de Design Studio toont ze bij Elementen
│   └── Niet bruikbaar/
├── 2. Bibliotheek foto's/
│   ├── Brandfoto's/              foto's van een fotoshoot; de contentinbox zet hier nooit iets in
│   ├── Portret/
│   ├── Aan het werk/
│   ├── Werkplek/
│   ├── Onderweg/
│   ├── Met anderen/
│   └── Details/
├── 3. Bibliotheek video's/       video's uit de Contentinbox, met naam en beschrijving
└── 4. Designs en edits/
    ├── Carrousels/
    │   └── haakje/               01.jpg, 02.jpg ...
    ├── Reels/
    │   └── haakje/               omslag.jpg en de video van de reel
    ├── Video's/                  reelvideo's die nog bij geen reel horen
    └── ontwerp-p<id>.json        het vrije ontwerp van Daan, als de database niet bereikbaar was
```

- **Ontwerp van Daan (7 dec 2026):** Daan schrijft zijn voorstel (sectie 5) ook als
  `ontwerp-p<id>.json` in `4. Designs en edits` (id van de Notion-pagina zonder streepjes), als
  gewone JSON (`contentMimeType` `application/json`, niet omgezet naar een Google-bestand). De
  studio leest het als er in de database geen design en geen voorstel voor die post staat.

- **Nummers:** de nummers voor de mapnamen zorgen dat Google Drive ze in deze volgorde toont. Zoek
  een map altijd op de nieuwe naam en daarna op de oude naam: `1. Contentinbox` (oud
  `Contentinbox` of `0.contentinbox`), `2. Bibliotheek foto's` (oud `Fotobibliotheek`). In een
  oudere opbouw staan `Carrousels` en `Reelomslagen` direct in `Content Studio`; die blijven
  werken. Een nieuwe map maak je altijd met de nieuwe naam op de nieuwe plek.
- **Koppelingen:** de id's staan in `instellingen/koppelingen` onder `drive`: `contentStudio`,
  `contentinbox`, `fotobibliotheek`, `videobibliotheek`, `designs`, `carrousels`, `reels`, `videos` (en in
  een oudere opbouw `reelomslagen`). Een map die hernoemd of verplaatst is, houdt zijn id.
- **Een reel** krijgt een eigen map in `Reels`, net als een carrousel. Daarin zet de studio
  `omslag.jpg`; de gebruiker zet de video in dezelfde map. Maakt de studio de omslag opnieuw, dan
  vervangt hij alleen `omslag.jpg` en laat hij de video staan. De link in Notion is de link naar
  de map. Een oudere reel heeft een link naar één JPEG in `Reelomslagen`; die blijft werken.
  De studio kijkt of er een video in de map staat (`mimeType contains 'video/'`): pas dan kun je
  de reel goedkeuren, en `cs-publiceren-metricool` plant hem in met de video en omslag.jpg. Zet
  Claude de video erin, dan maakt hij de map met dezelfde naam als hij er nog niet is.
- **Video's (studioversie 39):** de gebruiker zet reelvideo's in `4. Designs en edits/Video's`
  (oud `Videos`). Bij Keur goed of met Kies je video in het blok Video toont de studio de video's
  daar, de beste naamovereenkomst met het haakje eerst en daarna de nieuwste. Na Dit is mijn
  video verplaatst de studio hem (`update_file` met `parentId`) naar de map van de reel.
- **Mapnaam (studioversie 39):** het haakje, zonder datum. Verschuif je een post, dan klopt de
  naam nog. Bestaat er al een andere map met die naam, dan krijgt de nieuwe een nummer
  (`haakje 2`). Oudere mappen heten `JJJJ-MM-DD - haakje`; die blijven zoals ze zijn en tellen
  ook bij het zoeken.
- **Haakje in een naam:** hoogstens 60 tekens, zonder emoji en zonder `/ \ : * ? " < > |`.
- **Fotonamen:** `wie-wat-waar-stemming-jjjj-mm-dd-nn.jpg`, kleine letters, koppeltekens, zoals
  `merel-laptop-cafe-lachend-2026-11-14-01.jpg`. De beschrijving (vrij voor tekst, staand of
  liggend, persoon links/midden/rechts) staat in het veld Beschrijving van het bestand in Drive.
- **Brandfoto's en eigen foto's:** een foto in `Brandfoto's` is een **brandfoto** (een
  fotoshoot), een foto in een van de andere submappen een **eigen foto** (zelf gemaakt, via de
  contentinbox). Daan wisselt ertussen. Brandfoto's kunnen een andere naam hebben dan het
  patroon hieronder; de beschrijving volgt wel dezelfde vorm.
- **Delen:** de map van een carrousel of reel deelt de studio met `anyoneWithLink`, rol `reader`.
  De link in Notion is de link naar die map (bij een oudere reel: naar het bestand).
- **Links voor Instagram:** per slide `https://lh3.googleusercontent.com/d/<id>`, met als terugval
  `https://drive.google.com/uc?export=download&id=<id>`. Getest op 14 en 17 november 2026.
- **JPEG's:** kwaliteit 0,9, verlaagd tot het bestand onder 700 kB is (een aanroep vanuit een
  artifact mag hoogstens 1 MB meesturen). Carrousel 1080x1350, reelomslag 1080x1920.

## 7. Notion

- Statussen in de Content Calendar: Idee, Concept, Design, Video, Klaar, Gepland, Bezig, Fout, Live.
- **De goedkeurroute** (sinds studioversie 11, zie `notion-schema.md`): een Idee met een
  Publicatiedatum is gekozen; Planning toont hem als "wordt gemaakt". Cato, Koen en Daan werken
  door zonder tussenakkoord. Een carrousel of losse post gaat Design → **Concept** ("wacht op je
  akkoord"), een reel Design → **Video**. De gebruiker keurt goed met **Keur goed** in Planning
  of **Klaar** in de editor; dan gaan de slides naar Drive, de link naar Notion en de post naar
  **Gepland** (met een Publicatiedatum van vandaag of later) of anders naar **Klaar**. Alleen de
  gebruiker keurt goed.
- De Design Studio toont een post op **Design**, **Video** of **Concept** altijd, en een post op
  **Klaar** of **Gepland** zolang het linkveld leeg is (nog geen design of reelomslag). Soort
  bepaalt de maat: een optie die met `Carr` begint is een carrousel, `Reel` is een reelomslag.
  Klaar zet de link in het linkveld; alleen een post op Design, Video of Concept gaat daarbij naar
  **Klaar**, een post op Klaar of Gepland houdt zijn status. Feed View toont bij dezelfde posts
  Maak het design.
- Daan zet een post na het voorstel zelf van Design op Concept (carrousel, losse post) of op
  Video (reel, met de reelomslag). Lukt het voorstel niet, dan blijft de post op Design.
- Het linkveld heet **Design** (huidige template). Bestaat dat veld niet, dan gebruikt alles het
  veld **Drive**, en bestaat dat ook niet het veld **Canva** (oudere
  kalenders). Lees altijd het live schema; maak nooit velden of opties aan.
- Puk zet in de ochtendtaak een post van Klaar op **Gepland** als hij compleet is: een
  Publicatiedatum, een Drive-link, een caption en geen `[VUL AAN`. Puk begint alleen bij Klaar:
  nooit vanaf Idee, Concept, Design, Video, Fout of Live. Een post op Design, Video of Concept
  met een gevuld linkveld wacht op het akkoord van de gebruiker; Koen noemt hem in Aandacht
  nodig.
- Lezen gebeurt met `notion-query-data-sources` in modus `view`, op een weergave zonder filters
  van de database. Modus `rows` en SQL vallen onder een limiet per werkruimte (Merel liep daar op
  17 november 2026 tegen aan); modus `view` niet. De weergaven staan in `instellingen/koppelingen`
  als `kalenderView`, `pillarsView` en `teamView` (met `kalenderDb`, `pillarsDb`, `teamDb`); de
  studio zoekt ze zelf op als ze ontbreken, en kiest een tabelweergave zonder actieve filters.
