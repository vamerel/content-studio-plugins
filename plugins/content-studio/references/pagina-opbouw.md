# Pagina-opbouw in de Content Calendar

De body van een kalenderpagina begint met **de caption, in één codeblok**. Daaronder staan
alleen de ingeklapte blokken (toggles) hieronder, in deze volgorde, als gewone tekst en nooit
in een codeblok. De naam van elk blok zegt van wie het komt, zodat iemand die de pagina opent
meteen ziet wat wat is. Alles wat over de post zelf gaat, staat in de properties: Hook, Status,
Fase, Pillar, Soort, Kanaal.

```
[codeblok: de caption]
▸ Verhaal van Viggo       (via Hanna)
▸ Briefing van jou        (uit Nieuwe post in de Content Studio, of via cs-save)
▸ Reelscript van Cato     (alleen bij een reel)
▸ Designbrief van Cato    (slide-indeling en designnotities voor Daan)
▸ Slidetekst van Daan
▸ Rapport van Koen        (Cato zet het erin, na de controle door Koen)
```

Geen losse tekst, geen kopjes en geen andere blokken buiten het codeblok en deze zes toggles.
Geen prompt, geen probleem of uitleg.

---

## Wie schrijft wat in de body

| Skill | Body |
|---|---|
| `cs-hookgenerator` | leeg; bij een verhaal van Viggo alleen het blok **Verhaal van Viggo** |
| `cs-save` | leeg; bij een post van `@scrape` één regel Bron en de opgehaalde tekst als citaat, nooit in een codeblok; bij het contentbrein het blok **Briefing van jou** |
| `cs-caption` | de caption in één codeblok bovenaan, de blokken **Verhaal van Viggo** en **Briefing van jou** laten staan, bij een reel het blok **Reelscript van Cato**, het blok **Designbrief van Cato**, het blok **Rapport van Koen** eronder |
| Content Studio | bij Nieuwe post het blok **Briefing van jou** met de tekst van de gebruiker; bij Caption bewerken alleen het codeblok |
| `cs-design` | het blok **Slidetekst van Daan** |
| `cs-controle` | alleen na ja van de gebruiker: het blok **Rapport van Koen** vervangen of toevoegen |

**Leeg, tenzij de gebruiker het vraagt.** Zegt de gebruiker bij `cs-hookgenerator` of
`cs-save` specifiek "zet dit in de body", dan zet je precies dat erin en niets meer.

De slides zelf staan niet in Notion maar in Google Drive; de link staat in het linkveld
(Design; in een oudere kalender Drive of Canva).

---

## De caption

De tekst onder de post. Haakje als eerste regel, dan het verhaal, dan de afsluiter. Maximaal
2100 tekens inclusief spaties. `cs-caption` zet hem in één codeblok, zonder kopje ervoor
en zonder label bovenaan, zodat hij met één klik te kopiëren is.

## De ingeklapte blokken

- **Verhaal van Viggo:** het moment zoals de gebruiker het aan Viggo vertelde: waar, wanneer,
  wie, wat er gezegd werd, wat de gebruiker dacht. Hooguit 800 tekens. Cato gebruikt het als
  bron. Maakte Hanna het haakje in een geplande taak, dan staat als laatste regel
  `Brug naar: [onderwerp]`: het onderwerp van die week waar de post vanuit het moment naartoe
  gaat. Cato gebruikt de brug voor de opbouw van de caption.
- **Briefing van jou:** wat de gebruiker in de Content Studio bij Nieuwe post schreef (of via
  `cs-save` in het contentbrein zette): waar de post over gaat, met een moment of voorbeeld.
  Een toggle, net als de andere blokken. Cato gebruikt het als bron, zoals het Verhaal van Viggo.
- **Reelscript van Cato:** de tekst die de gebruiker in de camera vertelt, per beat één regel
  `[n] · Beeld: [wat er in beeld is] · Zeg: [wat ze letterlijk zegt]`. De eerste regel mag een
  korte opmerking zijn (lengte, hoe te filmen). De studio toont het script in de post, met een
  knop om alleen de gesproken tekst te kopiëren.
- **Designbrief van Cato:** de opvolger van de prompt voor Claude Design. Per slide één regel
  `Slide [n]: [tekst]` (bij een reel `Omslag: [tekst]`), daarna een regel `Notities:` met de sfeer,
  wat moet opvallen en welke soort foto past. Daan ontwerpt daarmee vrij, in Cowork en in de
  studio. Heeft de gebruiker recepten in het design system (`Design System/recepten/`), dan is de
  brief uitgebreid: bovenaan `Ritme: [ritme] · [kleur]` en `Afwisseling: [wat de posts ernaast
  hebben en wat Cato daarom koos]`, en per slide `Slide [n] · [soort] · [achtergrond]: [tekst]`.
  De achtergrond is een kleur, `foto [naam] ([wat erop staat])` of `eigen beeld ([wat])`. In de
  tekst is ` / ` een nieuwe regel en ` // ` een witregel, een naam met een dubbele punt (`kop:`,
  `handschrift:`, `ondertekst:`) markeert een onderdeel van de soort, `*zo*` is het accent.
- **Slidetekst van Daan:** per slide één regel `Slide [n] · [layouttype]: [tekst]`. Terugval voor
  het voorstel van Daan in de Design Studio; Daan gebruikt het als hij het design opnieuw maakt.
- **Rapport van Koen:** het laatste rapport, één regel per check en de uitslag.

Een ingeklapt blok is een toggle in Notion: de titel is de naam van het blok, de inhoud staat
erin. Zo schrijf je een toggle via de Notion-koppeling (zo komt hij ook terug bij ophalen):

```
<toggle>
Verhaal van Viggo

eerste regel van de inhoud
tweede regel van de inhoud
</toggle>
```

De eerste regel is de naam van het blok, dan een witregel, dan de inhoud. Gebruik geen
`<details><summary>`: dat slaat de koppeling op als losse tekst. Oudere pagina's kunnen wel nog
een blok in de vorm `<details><summary>Naam</summary>` hebben; lees dat als hetzelfde blok en
schrijf het bij het bijwerken terug als `<toggle>`. Bestaat het blok al, vervang dan de inhoud;
maak geen tweede.

### Oude namen

Oudere pagina's hebben nog de oude namen. Lezen: herken de nieuwe én de oude naam. Schrijven:
altijd de nieuwe naam.

| Nieuwe naam | Oude naam |
|---|---|
| Verhaal van Viggo | Verhaal |
| Briefing van jou | kopje `## Briefing` (geen toggle) |
| Reelscript van Cato | Reelscript |
| Designbrief van Cato | Designbrief |
| Slidetekst van Daan | Slidetekst |
| Rapport van Koen | Rapport van Koen |

Werk je een pagina bij waarop een blok nog de oude naam heeft, hernoem het dan naar de nieuwe
naam en vervang daarin de inhoud. Maak nooit een tweede blok ernaast. Een kopje `## Briefing`
zet je om naar de toggle **Briefing van jou**, met dezelfde tekst erin; het kopje en de losse
tekst eronder verdwijnen.

---

## Hoe een skill de body leest en bijwerkt

- **cs-caption** bij een bestaande pagina: zet de caption in het codeblok bovenaan (vervang
  een oud codeblok of oude tekst), laat de blokken Verhaal van Viggo en Briefing van jou staan
  (met de nieuwe naam, zie Oude namen) en vervang het blok Rapport van Koen. Staat er iets
  anders in, zeg dan in je aankondigingsregel dat dat vervangen wordt.
- **cs-publiceren**, **cs-publiceren-metricool** en Content Studio (de studio) lezen
  de caption: de tekst binnen het codeblok. Staan er meerdere codeblokken, dan het laatste. De
  ingeklapte blokken hebben geen codeblok en tellen dus niet mee. Oudere pagina's kunnen nog
  met `## Caption` beginnen: lees dan de tekst tussen `## Caption` en het volgende `##`-kopje.
  De eerste regel is het haakje; daarmee wordt een zelf geplaatste post aan zijn rij
  gekoppeld.
