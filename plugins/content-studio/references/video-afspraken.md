# Video's: de afspraak tussen Content Studio en Eline

Eline is de editor van het team. Ze bewerkt reels in Claude Code (eigen plugin, gebouwd op Reel Kit van
Justyn Berkovits, MIT). De studio bewerkt zelf niets: hij toont, laat notities achter en keurt goed.
Studio en Eline praten alleen via Google Drive. Er komt geen nieuwe status in Notion bij: waar een reel
staat, leest de studio af aan wat er in de map van de reel staat.

## De map van een reel

`Content Studio/4. Designs en edits/Reels/<map van de post>/`

| Bestand | Wie | Wat |
|---|---|---|
| `omslag.jpg` | Daan | de reelomslag |
| je opname (elke naam, video/*, niet beginnend met `edit-`) | de gebruiker | de ruwe opname; de studio verplaatst hem hierheen uit `Video's` |
| `storyboard/storyboard.json` | Eline | het storyboard, zie hieronder |
| `storyboard/beat-01.jpg`, `beat-02.jpg` ... | Eline | één beeld per stukje, 540 px breed |
| `notities.json` | de studio | de notities van de gebruiker op het storyboard |
| `edit-v1.mp4` | Eline | de edit in volle kwaliteit (1080x1920) |
| `edit-v1-telefoon.mp4` | Eline | een kleinere kopie (720 px breed, onder 15 MB); de studio speelt deze af |
| `edit-v2.mp4` ... | Eline | een nieuwe versie komt naast de vorige; de oude blijft staan |

## Waar een reel staat (de studio leest dit af)

1. **Filmen**: er is nog geen opname in de map.
2. **Bij Eline**: er is een opname, maar geen storyboard; of `notities.json` is nieuwer dan het storyboard
   en de nieuwste edit (Eline moet de notities verwerken).
3. **Jouw notities**: het storyboard is nieuwer dan de nieuwste edit, en er zijn geen nieuwere notities.
4. **Bekijken**: er is een edit die nieuwer is dan het storyboard en de notities.

Keur goed werkt zoals altijd (Planning of het scherm Video's): de post gaat naar Klaar en Puk plant hem in,
als reel of als proefreel. Puk neemt de nieuwste `edit-vN.mp4`; is die er niet, dan de opname.

## storyboard.json

```json
{
  "versie": "v1",
  "gemaakt": "2026-12-08T20:00:00Z",
  "bron": "naam van de opname",
  "duur": 58.0,
  "stand": "lofi",
  "motief": "kaart",
  "vraag": "Wat Eline nog van je nodig heeft, of leeg",
  "beats": [
    {"nr": 1, "van": 0.0, "tot": 3.2, "zin": "wat je zegt", "effect": "haakje-titel", "geluid": "pop", "beeld": "beat-01.jpg"}
  ]
}
```

## notities.json (de studio schrijft dit)

```json
{
  "voor": "v1",
  "geschreven": "2026-12-08T21:00:00Z",
  "render": false,
  "algemeen": "een notitie voor de hele reel",
  "beats": [{"nr": 3, "tekst": "de schermafbeelding pas op 'dashboard'"}]
}
```

`render: true` betekent: het storyboard is goed (knop Render maar). Zonder notities maakt Eline de
video zoals het storyboard is; met notities verwerkt ze die en rendert ze meteen, zonder eerst een
nieuw storyboard te laten zien. Notities met een andere `voor` dan de versie van het huidige
storyboard horen bij een vorige ronde; de studio toont ze dan niet meer in de velden.

## De reelstijl en de effecten

`Content Studio/5. Reelstijl/` in Drive (Eline maakt de map):

| Bestand | Wie | Wat |
|---|---|---|
| `stijlbord.jpg` | Eline | een beeld van de gebruiker in haar reelstijl |
| `reelstijl.json` | Eline | `{"gemaakt": "...", "samenvatting": "...", "ondertiteling": "...", "haakje": "...", "geluid": "...", "voorbeelden": ["https://www.instagram.com/reel/..."]}` |
| `effecten.json` | Eline | `{"effecten": [{"naam": "woord-ondertiteling", "titel": "Ondertiteling per woord", "groep": "Ondertiteling", "uitleg": "...", "preview": "woord-ondertiteling.mp4", "eigen": false}]}` |
| `effecten/<naam>.mp4` of `.jpg` | Eline | een kort voorbeeld per effect (onder 3 MB) |
| `effecten-keuze.json` | de studio | `{"aan": ["naam", ...], "uit": ["naam", ...], "motief": "naam", "bijgewerkt": "..."}`; een effect dat in geen van beide lijsten staat, staat aan |

Eline gebruikt alleen effecten die aanstaan, en het motief komt drie of vier keer terug in een reel.
De uitgebreide stijl staat daarnaast lokaal in `Content Studio/Design System/reelstijl.md`.

## De opdrachten voor Eline (Kopieer in de studio)

- Bewerk: `@eline bewerk de reel "<haakje>" (map <map-id>)`
- Notities verwerken: `@eline verwerk mijn notities bij "<haakje>" (map <map-id>)`
- Render (storyboard goed, geen notities): `@eline render de reel "<haakje>" (map <map-id>)`
- Reelstijl: `@eline maak mijn reelstijl` of `@eline pas mijn reelstijl aan`
- Eigen effect: `@eline maak een effect zoals in <link>`
