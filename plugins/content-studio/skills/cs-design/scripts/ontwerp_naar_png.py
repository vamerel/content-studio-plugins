#!/usr/bin/env python3
"""Content Studio - bekijk een voorstel zoals de Design Studio het tekent.

Daan past een bestaand ontwerp aan (een wijziging die de gebruiker vraagt). Voordat hij het terugschrijft,
tekent dit script elke slide met de tekencode van de studio zelf (references/content-studio.html), zodat
Daan ziet wat de gebruiker straks ziet. Het script verandert het voorstel niet.

Gebruik:
  python ontwerp_naar_png.py ontwerp.json --huisstijl "<Design System>/huisstijl.json" --png beelden \
      [--fotos fotos.json] [--slides 2,3]

  --png     map waarin slide-01.png, slide-02.png, ... komen (ware grootte)
  --fotos   JSON met {"<id in Google Drive>": "<pad naar het bestand>"} voor foto's die niet in de map
            brandfotos van het design system staan. Brandfoto's vindt het script zelf, via fotos.md.
  --slides  alleen deze slides tekenen (nummers, met een komma ertussen)

Nodig: Python met playwright. Het script installeert niets en haalt niets van internet.
"""
import argparse
import base64
import json
import mimetypes
import re
import sys
import tempfile
from pathlib import Path
from urllib.parse import unquote

GEEN_FOTO = ("data:image/svg+xml;base64," + base64.b64encode(
    b'<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920"><rect width="1080" height="1920" fill="#8a8f8c"/></svg>').decode("ascii"))
SKELET = ('<!doctype html><html><head><meta charset=utf-8><style>body{margin:0;font:14px system-ui}[hidden]{display:none!important}</style>'
          '</head><body>')


def uri(pad):
    pad = Path(pad)
    soort = mimetypes.guess_type(str(pad))[0] or {".ttf": "font/ttf", ".otf": "font/otf", ".woff2": "font/woff2", ".woff": "font/woff"}.get(pad.suffix.lower(), "application/octet-stream")
    return f"data:{soort};base64," + base64.b64encode(pad.read_bytes()).decode("ascii")


def start_browser(p):
    """Eerst de browser die bij playwright hoort (in Cowork staat die klaar), anders Chrome of Edge van de computer."""
    fouten = []
    for keuze in ({}, {"channel": "chrome"}, {"channel": "msedge"}):
        try:
            return p.chromium.launch(**keuze)
        except Exception as e:  # noqa: BLE001
            fouten.append(str(e).splitlines()[0])
    raise SystemExit("Geen browser gevonden om de slides te tekenen:\n- " + "\n- ".join(fouten))


def fonts_uit_recepten(ds):
    """De fonts uit recepten/slides.css, zodat de slides ook zonder internet in het juiste font staan."""
    css = ds / "recepten" / "slides.css"
    uit = []
    if not css.is_file():
        return uit
    for blok in re.findall(r"@font-face\s*\{([^}]*)\}", css.read_text(encoding="utf-8")):
        fam = re.search(r"font-family\s*:\s*[\"']?([^;\"']+)", blok)
        src = re.search(r"url\(\s*[\"']?([^)\"']+)", blok)
        gew = re.search(r"font-weight\s*:\s*([^;]+)", blok)
        if not (fam and src):
            continue
        pad = (css.parent / unquote(src.group(1))).resolve()
        if pad.is_file():
            uit.append([fam.group(1).strip(), (gew.group(1).strip() if gew else "400"), uri(pad)])
    return uit


def brandfotos(ds):
    """Naam in Google Drive -> bestand in assets/templates/brandfotos, volgens fotos.md (## foto-01 / Bron: ...)."""
    uit, md, fotomap = {}, ds / "fotos.md", ds / "assets" / "templates" / "brandfotos"
    if not md.is_file():
        return uit
    kop = None
    for regel in md.read_text(encoding="utf-8").splitlines():
        m = re.match(r"##\s+(\S+)", regel)
        if m:
            kop = m.group(1)
            continue
        m = re.match(r"Bron:\s*(.+)", regel.strip())
        if m and kop:
            for ext in (".jpg", ".jpeg", ".png", ".webp"):
                if (fotomap / (kop + ext)).is_file():
                    uit[m.group(1).strip().lower()] = fotomap / (kop + ext)
                    break
            kop = None
    return uit


def main():
    ap = argparse.ArgumentParser(description="Teken een voorstel met de tekencode van de Design Studio.")
    ap.add_argument("ontwerp")
    ap.add_argument("--huisstijl", required=True, help="pad naar huisstijl.json in het design system")
    ap.add_argument("--png", required=True, help="map voor de afbeeldingen per slide")
    ap.add_argument("--fotos", help="json: id in Google Drive -> pad naar het bestand")
    ap.add_argument("--slides", help="alleen deze slides, bijvoorbeeld 2,3")
    ap.add_argument("--studio", help="pad naar content-studio.html (standaard: references/ van de plugin)")
    a = ap.parse_args()

    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        raise SystemExit("Python-pakket playwright ontbreekt. Zonder kan Daan het ontwerp niet bekijken; voer de wijziging dan niet door (zie de skill).")

    ontwerp = json.loads(Path(a.ontwerp).read_text(encoding="utf-8"))
    slides = ontwerp.get("slides") or []
    if not slides:
        raise SystemExit("Geen slides in dit ontwerp.")
    hs_pad = Path(a.huisstijl).resolve()
    ds = hs_pad.parent
    hs = json.loads(hs_pad.read_text(encoding="utf-8"))
    studio = Path(a.studio).resolve() if a.studio else Path(__file__).resolve().parents[3] / "references" / "content-studio.html"
    if not studio.is_file():
        raise SystemExit(f"Niet gevonden: {studio}")
    png = Path(a.png).resolve()
    png.mkdir(parents=True, exist_ok=True)
    meldingen = []

    # de bestanden van de huisstijl meegeven, zoals de studio ze als asset heeft
    tekst = json.dumps(ontwerp)
    for l in hs.get("logos") or []:
        if l.get("bestand") and (ds / l["bestand"]).is_file() and l.get("id", "") in tekst:
            l["asset"] = uri(ds / l["bestand"])
    for bg in hs.get("achtergronden") or []:
        if bg.get("bestand") and (ds / bg["bestand"]).is_file():
            bg["asset"] = uri(ds / bg["bestand"])
    for f in (hs.get("fonts") or {}).values():
        if isinstance(f, dict) and f.get("bestand") and (ds / f["bestand"]).is_file():
            f["asset"] = uri(ds / f["bestand"])

    # de foto's: eerst --fotos, dan de brandfoto's van het design system
    eigen = {}
    if a.fotos:
        basis = Path(a.fotos).resolve().parent
        for k, v in json.loads(Path(a.fotos).read_text(encoding="utf-8")).items():
            eigen[str(k)] = (basis / v) if not Path(v).is_absolute() else Path(v)
    brand = brandfotos(ds)
    fotos = {}
    for i, s in enumerate(slides):
        f = s.get("foto")
        fid = f.get("driveId") if isinstance(f, dict) else f
        if not fid:
            continue
        naam = (f.get("naam") if isinstance(f, dict) else "") or ""
        pad = eigen.get(str(fid)) or brand.get(naam.strip().lower())
        if not pad and naam and (ds / "assets" / "templates" / "brandfotos" / Path(naam).name).is_file():
            pad = ds / "assets" / "templates" / "brandfotos" / Path(naam).name
        if pad and Path(pad).is_file():
            fotos[str(fid)] = uri(pad)
        else:
            fotos[str(fid)] = GEEN_FOTO
            meldingen.append(f"Slide {i + 1}: de foto {naam or fid} heb ik niet als bestand; je ziet een grijs vlak. Haal de foto op en geef hem mee met --fotos, anders kun je niet zien of er tekst over een gezicht staat.")

    kies = {int(n) for n in re.findall(r"\d+", a.slides)} if a.slides else None
    soort = ontwerp.get("soort") or "carrousel"
    formaat = "reel" if soort == "reelomslag" else "carrousel"
    breed, hoog = (1080, 1920) if formaat == "reel" else (1080, 1350)

    with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
        pagina = Path(tmp) / "studio.html"
        pagina.write_text(SKELET + studio.read_text(encoding="utf-8") + "</body></html>", encoding="utf-8")
        browser = start_browser(p)
        page = browser.new_page(viewport={"width": 1400, "height": 900})
        # niets van internet: de fonts komen uit het design system
        page.route(re.compile(r"^https?://"), lambda r: r.abort())
        page.goto(pagina.as_uri())
        page.wait_for_function("() => !!(window.CS && CS.ds && CS.ds.tekenSlide && CS.ds.vrijeSlide)", timeout=30000)
        page.wait_for_timeout(800)
        page.evaluate("""async ([hs, fotos, fonts]) => {
            for (const [fam, gew, src] of fonts){ try{ const f = new FontFace(fam, `url(${src})`, {weight: gew}); await f.load(); document.fonts.add(f); }catch(e){} }
            CS.staat.huisstijlBasis = hs; CS.staat.huisstijlEigen = null;
            CS.drive = Object.assign(CS.drive || {}, {beeld: async id => fotos[id]});
            try{ await CS.laadFonts(CS.huisstijl()); }catch(e){}
            for (const [fam, gew] of fonts) for (const g of String(gew).split(/\\s+/)) { try{ await document.fonts.load(`${g} 40px "${fam}"`, 'AaBb'); }catch(e){} }
            if (window.fabric && fabric.charWidthsCache) for (const k of Object.keys(fabric.charWidthsCache)) delete fabric.charWidthsCache[k];
        }""", [hs, fotos, fonts_uit_recepten(ds)])
        for i, s in enumerate(slides):
            if kies and (i + 1) not in kies:
                continue
            data = page.evaluate("""async ([s, ontwerp, formaat, W, H]) => {
                const hs = CS.huisstijl();
                const sl = s.template ? s : CS.ds.vrijeSlide(hs, s, formaat, []);
                const d = {soort: ontwerp.soort || 'carrousel', thema: ontwerp.thema || hs.standaardThema, slides: [sl]};
                const c = new fabric.StaticCanvas(document.createElement('canvas'), {width: W, height: H, enableRetinaScaling: false});
                await CS.ds.tekenSlide(c, sl, d, {export: true});
                const uit = c.toDataURL({format: 'png'});
                c.dispose();
                return uit;
            }""", [s, {"soort": soort, "thema": ontwerp.get("thema")}, formaat, breed, hoog])
            (png / f"slide-{i + 1:02d}.png").write_bytes(base64.b64decode(data.split(",", 1)[1]))
        browser.close()

    print(f"Afbeeldingen: {png}")
    for m in meldingen:
        print("LET OP - " + m)
    return 0


if __name__ == "__main__":
    sys.exit(main())
