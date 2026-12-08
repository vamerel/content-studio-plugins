#!/usr/bin/env python3
"""Content Studio - van Daans HTML-ontwerp naar een voorstel voor de Design Studio.

Daan ontwerpt een carrousel of reelomslag als HTML: per slide een <section class="slide ...">,
opgemaakt met Design System/recepten/slides.css. Dit script opent dat bestand in een browser zonder
venster, maakt van elke slide een afbeelding (om te bekijken en te verbeteren) en meet elk onderdeel
op. Het resultaat is een voorstel met vrije slides: losse tekstvakken, vlakken, lijnen, logo's en de
foto, precies zoals sectie 5 van references/content-studio-afspraken.md beschrijft. In de studio is
daardoor elk onderdeel apart aan te klikken en aan te passen.

Gebruik:
  python html_naar_ontwerp.py carrousel.html --huisstijl "<Design System>/huisstijl.json" \
      --uit ontwerp.json --png beelden [--fotos fotos.json] [--alleen-png]

  --png        map waarin slide-01.png, slide-02.png, ... komen (ware grootte)
  --fotos      JSON met {"bestandsnaam.jpg": "<id in Google Drive>"}; mag ook als data-foto="<id>"
               op de <section> staan
  --alleen-png alleen de afbeeldingen maken, nog niet omzetten (tijdens het ontwerpen)

Nodig: Python met playwright. Het script installeert niets en haalt niets van internet.
"""
import argparse
import json
import sys
from pathlib import Path


def start_browser(p):
    """Eerst de browser die bij playwright hoort (in Cowork staat die klaar), anders Chrome of Edge van de computer."""
    fouten = []
    for keuze in ({}, {"channel": "chrome"}, {"channel": "msedge"}):
        try:
            return p.chromium.launch(**keuze)
        except Exception as e:  # noqa: BLE001
            fouten.append(str(e).splitlines()[0])
    raise SystemExit("Geen browser gevonden om de slides te tekenen:\n- " + "\n- ".join(fouten))


def main():
    ap = argparse.ArgumentParser(description="Zet een HTML-ontwerp om naar een voorstel voor de Design Studio.")
    ap.add_argument("html")
    ap.add_argument("--huisstijl", help="pad naar huisstijl.json (nodig om om te zetten)")
    ap.add_argument("--uit", help="pad van het voorstel (json)")
    ap.add_argument("--png", help="map voor de afbeeldingen per slide")
    ap.add_argument("--fotos", help="json: bestandsnaam van de foto -> id in Google Drive")
    ap.add_argument("--alleen-png", action="store_true")
    a = ap.parse_args()

    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        raise SystemExit("Python-pakket playwright ontbreekt. Zonder kan Daan de slides niet tekenen; gebruik dan de templates (zie de skill).")

    html = Path(a.html).resolve()
    if not html.is_file():
        raise SystemExit(f"Niet gevonden: {html}")
    if not a.alleen_png and not (a.huisstijl and a.uit):
        raise SystemExit("Geef --huisstijl en --uit mee, of gebruik --alleen-png.")
    hs = json.loads(Path(a.huisstijl).read_text(encoding="utf-8")) if a.huisstijl else {}
    fotos = {}
    if a.fotos:
        fotos = {str(k).lower(): v for k, v in json.loads(Path(a.fotos).read_text(encoding="utf-8")).items()}
    png = Path(a.png).resolve() if a.png else None
    if png:
        png.mkdir(parents=True, exist_ok=True)
    meet = (Path(__file__).parent / "meet.js").read_text(encoding="utf-8")

    slides, meldingen, soort = [], [], "carrousel"
    with sync_playwright() as p:
        browser = start_browser(p)
        ctx = browser.new_context(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
        page = ctx.new_page()
        page.goto(html.as_uri())
        page.wait_for_load_state("networkidle")
        page.add_script_tag(content=meet)
        aantal = page.evaluate("window.__csAantal()")
        if not aantal:
            raise SystemExit('Geen slides gevonden. Elke slide is een <section class="slide ...">.')
        for i in range(aantal):
            maat = page.evaluate("i => window.__csZetKlaar(i)", i)
            if (maat["b"], maat["h"]) not in ((1080, 1350), (1080, 1920)):
                meldingen.append(f"Slide {i + 1}: {maat['b']} x {maat['h']} px is geen carrousel (1080 x 1350) of reelomslag (1080 x 1920).")
            if maat["h"] > 1500:
                soort = "reelomslag"
            if png:
                page.screenshot(path=str(png / f"slide-{i + 1:02d}.png"), clip={"x": 0, "y": 0, "width": maat["b"], "height": maat["h"]})
            if a.alleen_png:
                continue
            r = page.evaluate("([hs, o]) => window.__csMeet(hs, o)", [hs, {"fotos": fotos}])
            slides.append(r["slide"])
            meldingen += [f"Slide {i + 1}: {m}" for m in r["meldingen"]]
        browser.close()

    if not a.alleen_png:
        voorstel = {"soort": soort, "thema": slides[0].get("thema") or hs.get("standaardThema"), "slides": slides[:1] if soort == "reelomslag" else slides, "door": "Daan"}
        Path(a.uit).write_text(json.dumps(voorstel, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        print(f"Voorstel: {a.uit} ({len(voorstel['slides'])} slide{'s' if len(voorstel['slides']) != 1 else ''}, {soort})")
    if png:
        print(f"Afbeeldingen: {png}")
    for m in meldingen:
        print("LET OP - " + m)
    return 0


if __name__ == "__main__":
    sys.exit(main())
