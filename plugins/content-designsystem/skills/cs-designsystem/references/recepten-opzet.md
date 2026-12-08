# Recepten: de opzet

De map `recepten/` in het design system bevat de slidesoorten van de gebruiker als HTML. Daan
bouwt daar elke carrousel mee en maakt er afbeeldingen van. Dit bestand beschrijft hoe de drie
bestanden zijn opgebouwd. Alle maten, kleuren, fonts en texturen vul je in met wat je in stap 3
tot 6 op de echte posts hebt gemeten; de namen hieronder zijn een voorbeeld.

```
recepten/
├── slides.css       de bouwstenen
├── recepten.html    van elke slidesoort één uitgewerkt voorbeeld
├── recepten.md      voor Daan: welke soort wanneer, en de regels
└── fonts/           de fonts van Google Fonts als woff2-bestand
```

## slides.css

Eén stylesheet voor alle carrousels. Een slide is een `<section class="slide ...">` van
1080 x 1350. Daan schrijft per post alleen HTML met deze klassen, geen eigen CSS, behalve de
foto en zijn uitsnede in `style`. Houd de klassen daarom klein in aantal en zeg in een
commentaarregel bij elk blok wat de regel is.

```css
@font-face{font-family:"[Kopfont]";font-weight:700;src:url(fonts/[kopfont]-700.woff2) format("woff2")}
@font-face{font-family:"[Tekstfont]";font-weight:400 700;src:url(fonts/[tekstfont].woff2) format("woff2")}
/* een font dat niet op Google Fonts staat, uit assets/templates/lettertypes: */
@font-face{font-family:"[Handschrift]";src:url("../assets/templates/lettertypes/[bestand].ttf") format("truetype")}

:root{--primair:#[hex];--accent:#[hex];--wit:#ffffff}

/* de slide: lopende tekst in de gemeten grootte en regelhoogte */
.slide{width:1080px;height:1350px;position:relative;overflow:hidden;box-sizing:border-box;color:var(--wit);
  background:#121614 center/cover no-repeat;font-family:"[Tekstfont]",Arial,sans-serif;font-size:[n]px;line-height:[n]px}
.slide *{box-sizing:border-box}

/* achtergronden: één klasse per textuur, met de naam van de kleur */
.op-[kleur]{background-image:url(../assets/templates/achtergronden/achtergrond-[kleur]-1.png)}
/* op een foto: de foto staat in style="background-image:url(...)"; de laag erover is zo donker als gemeten */
.op-foto::before{content:"";position:absolute;inset:0;background:rgba(12,16,14,var(--donker,.55))}
.op-foto.geen{--donker:0} .op-foto.licht{--donker:.4} .op-foto.middel{--donker:.55} .op-foto.donker{--donker:.7}
.op-foto.verloop-onder::before{background:linear-gradient(180deg,rgba(12,16,14,.05) 0%,rgba(12,16,14,.1) 45%,rgba(12,16,14,.86) 68%,rgba(12,16,14,.94) 100%)}
.op-foto.verloop-boven::before{background:linear-gradient(180deg,rgba(12,16,14,.82) 0%,rgba(12,16,14,.6) 38%,rgba(12,16,14,.05) 62%,rgba(12,16,14,0) 100%)}
.op-foto.verloop-links::before{background:linear-gradient(90deg,rgba(12,16,14,.8) 0%,rgba(12,16,14,.68) 55%,rgba(12,16,14,.25) 100%)}

/* afzender: elke variant die op de posts staat, op de gemeten plek */
.logo{position:absolute;top:[n]px;left:50%;height:[n]px;transform:translateX(-50%)}
.handle{position:absolute;left:[n]px;right:[n]px;bottom:[n]px; ...}

/* tekst op een tussenslide: begint op de gemeten startlijn */
.tekst{position:absolute;left:[n]px;top:[startlijn]px;width:[n]px}
h2{margin:0 0 [n]px;font:700 [n]px/[n]px "[Kopfont]",sans-serif;text-wrap:balance}
p{margin:0 0 [één witregel]px;text-wrap:pretty}

/* accenten: precies de vormen die op de posts staan, per achtergrond */
.o{color:var(--accent)}
.balk{--balk:var(--accent);background:var(--balk);color:#fff;padding:5px 0 6px;box-shadow:12px 0 0 var(--balk),-12px 0 0 var(--balk);-webkit-box-decoration-break:clone;box-decoration-break:clone}
.op-[accentkleur] .o{color:var(--wit);font-weight:700}

/* daarna per slidesoort een blok: cover, statement, lijst, afsluiter, en wat er verder op de posts staat */
```

Regels voor het stylesheet:

- Elke maat is gemeten op een echte post: lettergrootte, regelhoogte, startlijn, marges, de
  plek van het logo en de afzender. Meet op de export van 1080 breed, in pixels.
- Een foto of textuur is altijd een `background-image` op de slide. Het logo is een `<img>`.
- Paden zijn relatief vanaf `recepten/`: `../assets/templates/...` en `../logo/...`.
- De fonts van Google Fonts download je als woff2 naar `recepten/fonts/` (de latin-variant),
  zodat de slides ook zonder internet en in de Content Studio kloppen.
- Maak alleen soorten en varianten die op de posts staan.

### Reelomslagen

Heeft de gebruiker reelomslagen (`assets/templates/reelomslagen`), dan krijgen die een eigen blok
aan het eind van het stylesheet. Zonder dit blok kan Daan geen reelomslag ontwerpen. Een omslag
is dezelfde `<section class="slide ...">` met de klasse `omslag` erbij, 1080 x 1920:

```css
/* ---------- reelomslag: 1080 x 1920 ---------- */
/* Veilige zone: boven en onder 250 px vrij, rechts 150 px vrij (daar staan de knoppen van Instagram). */
.slide.omslag{height:1920px}
/* omslag op een textuur: de tekst gecentreerd in het midden */
.omslag .midden{position:absolute;left:[n]px;right:150px;top:50%;transform:translateY(-52%);text-align:center}
.omslag .regel{margin:0;font:400 [n]px/[n]px "[Tekstfont]",Arial,sans-serif}
/* omslag op een foto: de kop in de vrije ruimte naast of boven de persoon */
.omslag .kop{position:absolute;left:[n]px;top:[n]px;width:[n]px}
.omslag .kop.onder{top:auto;bottom:[n]px}
```

- Meet de soorten op de echte omslagen: meestal een omslag op een textuur, een omslag op een
  foto, en als de gebruiker die heeft een omslag voor een serie. Per soort een voorbeeld in
  `recepten.html` en een regel in de tabel van `recepten.md`.
- Alle tekst blijft in de veilige zone. Geen logo en geen afzender, tenzij die op de echte
  omslagen staan.
- Eén tekstelement is in de studio hooguit 1,2 keer de slide breed. Een groot woord dat uit beeld
  loopt, maak je dus niet breder dan 1296 px.
- In `recepten.html` staat een omslag in een hoger kaartje (verhouding 9:16).

## recepten.html

Een overzichtspagina die de gebruiker kan openen. Van elke slidesoort één `<section>`, gevuld
met tekst uit haar eigen posts en een brandfoto uit `assets/templates/brandfotos`. Elke sectie
staat verkleind in een kaartje met de naam van de soort eronder. Met `recepten.html?s=3` toont
de pagina alleen slide 3 op ware grootte; daar maak je de afbeelding van:

```html
<script>
const n = Number(new URLSearchParams(location.search).get('s'));
if (n){ const s = document.querySelectorAll('.slide')[n - 1]; if (s){ document.body.innerHTML = ''; document.body.appendChild(s); } }
</script>
```

## Afbeeldingen maken en vergelijken

Maak van elke voorbeeldslide een afbeelding en leg hem naast de echte post waarop je hem mat.
Met Chrome of Edge, die op vrijwel elke computer staan, kan dat zonder iets te installeren:

```bash
"<pad naar chrome of msedge>" --headless=new --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1080,1350 --virtual-time-budget=4000 \
  --screenshot="<werkmap>/slide-03.png" "file:///<pad>/recepten/recepten.html?s=3"
```

Bekijk elke afbeelding zelf en verbeter tot dit klopt:

- De fonts zijn geladen: de kop, de lopende tekst en het handschrift zien eruit als op de post.
- De tekst is even groot en begint op dezelfde hoogte als op de post.
- Geen tekst, vlak of logo over een gezicht.
- Alle tekst staat binnen de slide en vrij van de afzender.
- De kleuren en texturen zijn die van de post.

De afbeeldingen zijn werkmateriaal: zet ze niet in het design system.

## recepten.md

Voor Daan, in gewone taal. Vaste hoofdstukken:

1. Het bestand dat je maakt: één HTML-bestand per post, met een kort voorbeeld.
2. De slidesoorten: een tabel met de soort, wanneer je hem kiest en de richtlijn voor de tekst.
   De soorten reelomslag staan in dezelfde tabel, met daaronder een onderdeel **De reelomslag**:
   het voorbeeld, de veilige zone en welke klasse waarvoor is.
3. Achtergronden.
4. Accenten, per achtergrond.
5. Afzender: de varianten die op de posts staan.
6. Ritme binnen een carrousel: de ritmes uit stap 3, met de posts waar ze op staan.
7. Afwisselen met de posts ernaast: een ander ritme, een andere kleur, een andere cover en een
   andere coverfoto dan de vorige carrousel.
8. Foto's: het gezicht blijft vrij, hoe je de uitsnede kiest.
9. De tekst: letterlijk, emoji's op hun plek, een opsomming heel op één slide.
10. Jezelf nakijken: van elke slide een afbeelding maken, bekijken en verbeteren, met de
    controlelijst hierboven.
11. Wat er niet in zit: slides die maatwerk zijn.
