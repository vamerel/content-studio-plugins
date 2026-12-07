# Pagina-opbouw in de Content Calendar

De body van een kalenderpagina begint met **de caption, in één codeblok**. Daaronder staan
de ingeklapte blokken hieronder, in deze volgorde, als gewone tekst en nooit in een codeblok.
Alles wat over de post zelf gaat, staat in de properties: Hook, Status, Fase, Pillar, Soort,
Kanaal.

```
[codeblok: de caption]
▸ Verhaal              (van Viggo, via Hanna)
## Briefing            (uit Nieuwe post in de Content Studio)
▸ Reelscript           (van Cato, alleen bij een reel)
▸ Designbrief          (van Cato: slide-indeling en designnotities voor Daan)
▸ Slidetekst           (van Daan)
▸ Rapport van Koen     (van Cato, na de controle door Koen)
```

Geen andere kopjes, geen prompt, geen probleem of uitleg.

---

## Wie schrijft wat in de body

| Skill | Body |
|---|---|
| `cs-hookgenerator` | leeg; bij een verhaal van Viggo alleen het blok **Verhaal** |
| `cs-save` | leeg; bij een post van `@scrape` één regel Bron en de opgehaalde tekst als citaat, nooit in een codeblok |
| `cs-caption` | de caption in één codeblok bovenaan, het blok **Verhaal** en de **Briefing** laten staan, bij een reel het blok **Reelscript**, het blok **Designbrief**, het blok **Rapport van Koen** eronder |
| Content Studio | bij Nieuwe post het kopje **Briefing** met de tekst van de gebruiker; bij Caption bewerken alleen het codeblok |
| `cs-design` | het blok **Slidetekst** |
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

- **Verhaal:** het moment zoals de gebruiker het aan Viggo vertelde: waar, wanneer, wie, wat
  er gezegd werd, wat de gebruiker dacht. Hooguit 800 tekens. Cato gebruikt het als bron.
  Maakte Hanna het haakje in een geplande taak, dan staat als laatste regel
  `Brug naar: [onderwerp]`: het onderwerp van die week waar de post vanuit het moment naartoe
  gaat. Cato gebruikt de brug voor de opbouw van de caption.
- **Briefing:** wat de gebruiker in de Content Studio bij Nieuwe post schreef: waar de post over
  gaat, met een moment of voorbeeld. Een gewoon kopje met tekst, geen toggle. Cato gebruikt het
  als bron, zoals het Verhaal.
- **Reelscript:** de tekst die de gebruiker in de camera vertelt, per beat één regel
  `[n] · Beeld: [wat er in beeld is] · Zeg: [wat ze letterlijk zegt]`. De eerste regel mag een
  korte opmerking zijn (lengte, hoe te filmen). De studio toont het script in de post, met een
  knop om alleen de gesproken tekst te kopiëren.
- **Designbrief:** van Cato, de opvolger van de prompt voor Claude Design. Per slide één regel
  `Slide [n]: [tekst]` (bij een reel `Omslag: [tekst]`), daarna een regel `Notities:` met de sfeer,
  wat moet opvallen en welke soort foto past. Daan ontwerpt daarmee vrij, in Cowork en in de
  studio.
- **Slidetekst:** per slide één regel `Slide [n] · [layouttype]: [tekst]`. Terugval voor het
  voorstel van Daan in de Design Studio; Daan gebruikt het als hij het design opnieuw maakt.
- **Rapport van Koen:** het laatste rapport, één regel per check en de uitslag.

Een ingeklapt blok is een toggle in Notion: de titel is de naam van het blok, de inhoud staat
erin. Bestaat het blok al, vervang dan de inhoud; maak geen tweede.

---

## Hoe een skill de body leest en bijwerkt

- **cs-caption** bij een bestaande pagina: zet de caption in het codeblok bovenaan (vervang
  een oud codeblok of oude tekst), laat het blok Verhaal staan en vervang het blok Rapport van
  Koen. Staat er iets anders in, zeg dan in je aankondigingsregel dat dat vervangen wordt.
- **cs-publiceren**, **cs-publiceren-metricool** en Content Studio (de studio) lezen
  de caption: de tekst binnen het codeblok. Staan er meerdere codeblokken, dan het laatste. De
  ingeklapte blokken hebben geen codeblok en tellen dus niet mee. Oudere pagina's kunnen nog
  met `## Caption` beginnen: lees dan de tekst tussen `## Caption` en het volgende `##`-kopje.
  De eerste regel is het haakje; daarmee wordt een zelf geplaatste post aan zijn rij
  gekoppeld.
