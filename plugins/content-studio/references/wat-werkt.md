# Wat werkt

**Sinds 0.41.0 staat wat werkt in Notion**, op de subpagina **Wat werkt** onder Ruby in Content
Team (zie `notion-schema.md`). Daar kijkt het hele team, ook een geplande taak zonder je map.
Het bestand `Content Studio/wat-werkt.md` was eerder de plek. Het blijft staan, maar skills
schrijven er niet meer in. Ontbreekt de pagina Wat werkt en staat het bestand er nog, dan
neemt de eerste skill die de pagina nodig heeft de formats uit het bestand over.

Dit bestand is de naslag: de opbouw van de pagina, de mediaan en de regels.

| Wie | Doet |
|---|---|
| `cs-setup` | maakt de pagina aan in Fase 3 en vult hem na de analyse van de eigen posts (Fase 6B) |
| `cs-speuren` (Sam) | zet een opbouw die de gebruiker wil proberen op de plank To try |
| `cs-caption` (Cato) | leest de pagina, kiest per post een format en noteert dat |
| `cs-design` (Daan) | leest de pagina, volgt het recept van het gekozen format |
| `cs-hookgenerator` (Hanna) | leest de pagina, leunt op wat werkt |
| `cs-analyse` (Ruby) | houdt de pagina bij: meet de formats, werkt dagen, tijden en patronen bij, en zet een Voorstel op Te doen als een format naar Proven kan |

Een format gaat alleen naar Proven als de gebruiker ja zegt op het Voorstel van Ruby op Te doen.
Iets van de plank halen of terugzetten gebeurt in een gesprek, na ja. Ruby en Sam stellen voor;
de gebruiker beslist.

---

## De mediaan

Alle vergelijkingen gaan tegen de **mediaan** van de eigen posts, niet tegen het gemiddelde.
Zet de posts op een rij van laag naar hoog; de middelste is de mediaan (bij een even aantal:
het midden van de twee middelste). Eén uitschieter trekt de mediaan niet scheef.

De score is die van Ruby: (opgeslagen × 3 + gedeeld × 3 + reacties × 2 + likes) per 1.000
weergaven. Ontbreken weergaven, dan per post zonder deling, en vergelijk alleen posts die
allebei geen weergaven hebben.

---

## Opbouw van de pagina Wat werkt

```
Wat werkt bij jou, bijgehouden door Ruby. Bijgewerkt op [jjjj-mm-dd]. Mediaan: [score] over de laatste 90 dagen ([n] posts).

## Proven
- [format of haakvorm] ([soort], [opbouw in een paar woorden]): [waarom, met cijfer] (sinds [jjjj-mm-dd])
  - Recept: [slide voor slide, of voor een reel beat voor beat, kort]
  - Getest: [jjjj-mm-dd] [link] [beter / gelijk / minder]
## To try
- [format] ([soort], [opbouw in een paar woorden]): [waarom proberen] (bron: Sam of Ruby, [jjjj-mm-dd])
  - Recept: [slide voor slide, in eigen woorden]
  - Getest: [jjjj-mm-dd] [link] [beter / gelijk / minder]
## Beste dagen en tijden
- [dag], [ochtend / middag / avond]: [x] keer de mediaan, over [n] posts
## Captionpatronen
- [patroon als vorm, geen zin]: [x] keer de mediaan, over [n] posts
## Van de plank
- [naam] ([jjjj-mm-dd]): [twee keer minder dan de mediaan / weggehaald door de gebruiker]
```

- De hoofdregel per format is de afgesproken regel. De ingesprongen regels Recept en Getest
  zijn optioneel, maar Ruby heeft Getest nodig om te tellen, en Cato en Daan volgen het Recept.
- Beste dagen en tijden, Captionpatronen en Van de plank zijn optioneel. Leeg is prima.

---

## Regels

- **Een patroon of format is een vorm, geen tekst.** Nooit een zin, foto of beeld van iemand
  anders. Van een post van een ander neem je alleen de opbouw over.
- **Drempel.** Een dag, tijd of captionpatroon komt er pas in vanaf **3 posts** en **1,5 keer
  de mediaan**. Met minder posts noem je het in het gesprek of de analyse, maar het gaat de
  pagina niet op.
- **Proven:** 3 tot 10 formats. Is de plank vol, stel dan voor welk format eraf mag.
- **To try:** hooguit 5 tegelijk. Is de plank vol, dan stelt Sam voor welke eraf mag, of
  wacht hij.
- **Van To try naar Proven:** een To try-format dat **twee keer** beter deed dan de mediaan
  en nooit minder, stelt Ruby voor als Proven: ze zet een Voorstel op Te doen (zie
  `notion-schema.md`). Bij `antwoord: ja` verhuist het bij haar volgende analyse; bij
  `antwoord: nee` blijft het op To try. Daarna zet ze `· verwerkt` achter de regel.
- **Van de plank:** een To try-format dat **twee keer** minder deed dan de mediaan, stelt Ruby
  voor om weg te halen, in een gesprek of als Aandachtspunt. Na ja gaat het naar Van de plank,
  met de reden. Terughalen kan altijd.
- **Een Proven format** dat drie keer na elkaar minder deed, noemt Ruby als vraag ("Werkt
  [naam] nog?"). Ze haalt het niet zelf weg.
- **Beter, gelijk, minder:** beter is vanaf 1,2 keer de mediaan, minder is onder 0,8 keer,
  daartussen is gelijk.
- **Bestaat de pagina niet**, dan maakt de skill die iets wil wegschrijven hem aan met de
  opbouw hierboven. Leeg is prima.
- **De studio toont deze pagina niet als blok.** De studio is geen kennisbank.
