/* Content Studio - meet.js: meet een slide die Daan in HTML ontwierp en schrijft hem uit als vrije slide
   (losse elementen), zoals sectie 5 van content-studio-afspraken.md. Draait in de pagina, gestart door
   html_naar_ontwerp.py. De rekenregels volgen hoe de Design Studio tekst tekent (Fabric):
   de basislijn van de eerste regel ligt 0,879 x de lettergrootte onder de bovenkant van het tekstvak,
   en een regel is lettergrootte x 1,13 x regelafstand hoog. */
(() => {
'use strict';
const BASIS = 0.879, MULT = 1.13;
const rond = (v, n = 4) => Math.round(v * 10 ** n) / 10 ** n;
const rgb = s => {
  const m = String(s || '').match(/rgba?\(([^)]+)\)/); if (!m) return null;
  const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
  return {r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1};
};
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const bestandsnaam = u => decodeURIComponent(String(u || '').split(/[?#]/)[0].split(/[\\/]/).pop() || '').toLowerCase();
const urlUit = bg => { const m = String(bg || '').match(/url\((["']?)(.*?)\1\)/); return m ? m[2] : null; };
const alleenEmoji = s => /\p{Extended_Pictographic}/u.test(s) && !/[\p{L}\p{N}]/u.test(s);
const PSEUDO = ['position','top','right','bottom','left','width','height','display','flex-grow','flex-shrink','flex-basis','align-self',
  'background-color','background-image','background-size','background-position','background-repeat','opacity',
  'margin-top','margin-right','margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left',
  'transform','transform-origin','border-radius','z-index','color','font-family','font-size','font-weight','line-height','letter-spacing','text-transform','box-sizing'];

/* Eén slide alleen op de pagina zetten, op ware grootte */
window.__csSlides = null;
window.__csAantal = () => { if (!window.__csSlides) window.__csSlides = [...document.querySelectorAll('section.slide')]; return window.__csSlides.length; };
window.__csZetKlaar = async i => {
  window.__csAantal();
  const s = window.__csSlides[i];
  document.body.replaceChildren(s);
  document.body.style.cssText = 'margin:0;padding:0;background:#000;overflow:hidden';
  s.style.setProperty('transform', 'none', 'important'); s.style.setProperty('margin', '0', 'important');
  await document.fonts.ready;
  const urls = new Set();
  for (const e of [s, ...s.querySelectorAll('*')]){ const u = urlUit(getComputedStyle(e).backgroundImage); if (u) urls.add(u); }
  await Promise.all([...urls].map(u => new Promise(ok => { const im = new Image(); im.onload = im.onerror = ok; im.src = u; })));
  await Promise.all([...s.querySelectorAll('img')].map(im => im.decode ? im.decode().catch(() => null) : null));
  await new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
  const r = s.getBoundingClientRect();
  return {b: Math.round(r.width), h: Math.round(r.height)};
};

/* ::before en ::after worden echte elementen, zodat ze te meten zijn */
function maakPseudoEcht(slide){
  const stijl = document.createElement('style');
  stijl.textContent = '[data-cs-voor]::before{content:none!important}[data-cs-na]::after{content:none!important}';
  document.head.appendChild(stijl);
  for (const e of [slide, ...slide.querySelectorAll('*')]){
    for (const [ps, attr] of [['::before', 'data-cs-voor'], ['::after', 'data-cs-na']]){
      const cs = getComputedStyle(e, ps);
      if (!cs || cs.content === 'none' || cs.content === 'normal' || cs.display === 'none') continue;
      const sp = document.createElement('span'); sp.setAttribute('data-cs-pseudo', '');
      const waarden = PSEUDO.map(p => [p, cs.getPropertyValue(p)]);
      const tekst = cs.content.replace(/^["']|["']$/g, '');
      for (const [p, v] of waarden) sp.style.setProperty(p, v);
      if (tekst) sp.textContent = tekst;
      e.setAttribute(attr, '');
      if (ps === '::before') e.insertBefore(sp, e.firstChild); else e.appendChild(sp);
    }
  }
}

window.__csMeet = async (hs, opties) => {
  opties = opties || {};
  const slide = document.body.querySelector('section.slide');
  const meldingen = [];
  const meld = t => { if (!meldingen.includes(t)) meldingen.push(t); };
  maakPseudoEcht(slide);
  const sr = slide.getBoundingClientRect();
  const W = sr.width, H = sr.height;
  const kleuren = (hs.kleuren || []).map(k => ({id: k.id, hex: String(k.hex).toLowerCase()}));
  const kleurUit = c => { const h = hex(c); const k = kleuren.find(x => x.hex === h); return k ? k.id : h; };
  const fontRol = fam => {
    const eerste = String(fam || '').split(',')[0].trim().replace(/^["']|["']$/g, '').toLowerCase();
    for (const rol of ['kop', 'tekst', 'accent']){ const f = (hs.fonts || {})[rol]; if (f && String(f.familie).toLowerCase() === eerste) return rol; }
    meld(`Lettertype "${eerste}" staat niet in de huisstijl; de studio gebruikt het tekstfont.`);
    return 'tekst';
  };
  const cv = document.createElement('canvas').getContext('2d');
  const meter = cs => {
    const fs = parseFloat(cs.fontSize);
    const zet = w => { cv.font = `${cs.fontStyle} ${w} ${fs}px ${cs.fontFamily}`; try{ cv.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing; }catch(e){} };
    zet(cs.fontWeight); const m = cv.measureText('Hxg');
    // De studio (Fabric) telt de breedte per teken op, op 400 px, met de onderlinge afstand per paar. Bij een schrijfletter
    // is dat breder dan de zin als geheel; de grootste van de twee telt, zodat de studio een regel niet eerder afbreekt.
    const ls = parseFloat(cs.letterSpacing) || 0, cache = new Map();
    const op400 = (t, w) => { const k = w + '|' + t; if (!cache.has(k)){ cv.font = `${cs.fontStyle} ${w} 400px ${cs.fontFamily}`; try{ cv.letterSpacing = '0px'; }catch(e){} cache.set(k, cv.measureText(t).width); } return cache.get(k); };
    const perTeken = (s, w) => { const g = [...s]; let som = 0; for (let i = 0; i < g.length; i++) som += i ? op400(g[i - 1] + g[i], w) - op400(g[i - 1], w) : op400(g[i], w); return som * fs / 400 + ls * g.length; };
    return {A: m.fontBoundingBoxAscent, D: m.fontBoundingBoxDescent, breedte: (s, w) => { zet(w || cs.fontWeight); return Math.max(cv.measureText(s).width, perTeken(s, w || cs.fontWeight)); }};
  };

  const uit = {vrij: true};
  const elementen = [];

  /* ---------- achtergrond: textuur of foto ---------- */
  const scs = getComputedStyle(slide);
  const bgUrl = urlUit(scs.backgroundImage);
  const texturen = (hs.achtergronden || []).map(a => ({id: a.id, naam: bestandsnaam(a.bestand || a.naam)}));
  const gemiddeldeKleur = async url => {
    try{
      const im = new Image(); im.src = url; await im.decode();
      const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 8, 8);
      const d = x.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0; for (let i = 0; i < d.length; i += 4){ r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      return {r: r / 64, g: g / 64, b: b / 64};
    }catch(e){ return null; }
  };
  const dichtstbijThema = c => {
    let best = null, afstand = 1e9;
    for (const t of hs.themas || []){
      const k = kleuren.find(x => x.id === t.achtergrond); if (!k) continue;
      const n = parseInt(k.hex.slice(1), 16); const d = (c.r - (n >> 16 & 255)) ** 2 + (c.g - (n >> 8 & 255)) ** 2 + (c.b - (n & 255)) ** 2;
      if (d < afstand){ afstand = d; best = t.id; }
    }
    return best;
  };
  let heeftFoto = false;
  if (bgUrl){
    const naam = bestandsnaam(bgUrl);
    const tx = texturen.find(t => t.naam === naam);
    if (tx){
      uit.textuur = tx.id;
      const stam = id => String(id || '').replace(/-\d+$/, '');
      const th = (hs.themas || []).find(t => t.achtergrondafbeelding === tx.id) || (hs.themas || []).find(t => t.achtergrondafbeelding && stam(t.achtergrondafbeelding) === stam(tx.id));
      uit.thema = th ? th.id : dichtstbijThema(await gemiddeldeKleur(bgUrl) || rgb(scs.backgroundColor) || {r: 0, g: 0, b: 0});
    } else {
      heeftFoto = true;
      const id = slide.getAttribute('data-foto') || (opties.fotos || {})[naam] || null;
      uit.foto = id ? {driveId: id, naam: slide.getAttribute('data-foto-naam') || naam} : {driveId: null, naam};
      if (!id) meld(`Bij de foto "${naam}" staat geen id uit Google Drive (data-foto op de slide). Zonder id toont de studio de foto niet.`);
      const im = new Image(); im.src = bgUrl; try{ await im.decode(); }catch(e){}
      const iw = im.naturalWidth || W, ih = im.naturalHeight || H;
      const basis = Math.max(W / iw, H / ih);
      const [sx, sy] = scs.backgroundSize.split(' ');
      const pct = (v, tot) => /%$/.test(v) ? parseFloat(v) / 100 * tot : /px$/.test(v) ? parseFloat(v) : null;
      let rw = iw * basis, rh = ih * basis;
      if (scs.backgroundSize === 'contain'){ const m = Math.min(W / iw, H / ih); rw = iw * m; rh = ih * m; }
      else if (scs.backgroundSize !== 'cover' && scs.backgroundSize !== 'auto'){
        const bw = pct(sx, W), bh = pct(sy || 'auto', H);
        if (bw !== null && bh !== null){ rw = bw; rh = bh; }
        else if (bw !== null){ rw = bw; rh = ih * bw / iw; }
        else if (bh !== null){ rh = bh; rw = iw * bh / ih; }
      }
      let zoom = rw / (iw * basis);
      if (zoom < 0.999 || rh < H - 1) meld('De foto vult de slide niet helemaal; de studio zet hem slidevullend.');
      if (Math.abs(rh / rw - ih / iw) > 0.01) meld('De foto is vervormd in de HTML; de studio houdt de verhouding van de foto aan.');
      zoom = Math.min(3, Math.max(1, zoom));
      const [px, py] = scs.backgroundPosition.split(' ');
      const plek = (v, ruimte) => /%$/.test(v) ? parseFloat(v) / 100 : ruimte ? parseFloat(v) / ruimte : 0.5;
      uit.fotoPositie = {px: rond(Math.min(1, Math.max(0, plek(px, W - iw * basis * zoom))), 3), py: rond(Math.min(1, Math.max(0, plek(py || '50%', H - ih * basis * zoom))), 3), zoom: rond(zoom, 3)};
      uit.thema = dichtstbijThema(rgb(scs.backgroundColor) || {r: 0, g: 0, b: 0});
    }
  } else {
    uit.textuur = null;
    uit.thema = dichtstbijThema(rgb(scs.backgroundColor) || {r: 0, g: 0, b: 0});
    const c = rgb(scs.backgroundColor);
    if (c && c.a > 0){ const th = (hs.themas || []).find(t => t.id === uit.thema); const k = th && kleuren.find(x => x.id === th.achtergrond); if (!k || k.hex !== hex(c)) meld(`De achtergrondkleur ${hex(c)} is geen kleur uit de huisstijl; de studio gebruikt thema "${uit.thema}".`); }
  }

  /* ---------- vlakken ---------- */
  const verloopUit = bg => {
    const m = String(bg).match(/linear-gradient\((.*)\)\s*$/s); if (!m) return null;
    let hoek = 180; const kop = m[1].match(/^\s*(-?[\d.]+)deg\s*,|^\s*to\s+(top|bottom|left|right)\s*,/);
    if (kop) hoek = kop[1] !== undefined ? parseFloat(kop[1]) : {top: 0, right: 90, bottom: 180, left: 270}[kop[2]];
    const stops = []; const re = /(rgba?\([^)]+\))\s*([\d.]+%)?/g; let s;
    while ((s = re.exec(m[1]))) stops.push({c: rgb(s[1]), p: s[2] ? parseFloat(s[2]) / 100 : null});
    if (stops.length < 2) return null;
    stops.forEach((x, i) => { if (x.p === null) x.p = i / (stops.length - 1); });
    const max = Math.max(...stops.map(x => x.c.a)); if (!(max > 0)) return null;
    return {kleur: hex(stops.reduce((a, b) => b.c.a > a.c.a ? b : a).c), donkerte: rond(max, 3), verloop: {hoek, stops: stops.map(x => [rond(x.p, 3), rond(x.c.a / max, 3)])}};
  };
  function doos(e, cs){
    const c = rgb(cs.backgroundColor); const bg = cs.backgroundImage;
    const heeftKleur = c && c.a > 0, heeftBeeld = bg && bg !== 'none';
    if (!heeftKleur && !heeftBeeld) return;
    const r = e.getBoundingClientRect(); if (r.width < 0.5 || r.height < 0.5) return;
    const dekking = parseFloat(cs.opacity);
    const helemaal = r.left - sr.left <= 2 && r.top - sr.top <= 2 && sr.right - r.right <= 2 && sr.bottom - r.bottom <= 2;
    if (helemaal && heeftFoto && !elementen.length && !uit.overlay){
      const v = heeftBeeld ? verloopUit(bg) : null;
      if (v){ uit.overlay = v; if (dekking < 1) uit.overlay.donkerte = rond(v.donkerte * dekking, 3); return; }
      if (heeftKleur){ uit.overlay = {kleur: kleurUit(c), donkerte: rond(c.a * dekking, 3)}; return; }
    }
    if (helemaal && !heeftFoto && !heeftBeeld && c.a * dekking < 0.02) return;
    const el = {soort: 'vorm', x: rond((r.left - sr.left) / W), y: rond((r.top - sr.top) / H), b: rond(r.width / W), h: rond(r.height / H)};
    if (heeftBeeld){
      const u = urlUit(bg); const tx = u && texturen.find(t => t.naam === bestandsnaam(u));
      if (tx){ el.textuur = tx.id; const th = (hs.themas || []).find(t => t.achtergrondafbeelding === tx.id); el.kleur = th ? th.achtergrond : 'achtergrond'; if (dekking < 1) el.dekking = rond(dekking, 3); elementen.push(el); return; }
      const v = verloopUit(bg);
      if (v){ meld('Een vlak met een verloop wordt in de studio een effen vlak (alleen de laag over de foto kan een verloop hebben).'); el.kleur = v.kleur; el.dekking = rond(v.donkerte * dekking, 3); elementen.push(el); return; }
      if (!heeftKleur){ meld(`Een vlak met de afbeelding "${bestandsnaam(u)}" is overgeslagen: alleen texturen uit de huisstijl kunnen in een vlak.`); return; }
    }
    if (r.height <= 6 || r.width <= 6) el.soort = 'lijn';
    const straal = parseFloat(cs.borderTopLeftRadius) || 0;
    if (el.soort === 'vorm' && straal > 2 && straal >= Math.min(r.width, r.height) / 2 - 1) el.vorm = 'cirkel';
    else if (straal > 2) meld('Ronde hoeken kent de studio niet; het vlak krijgt rechte hoeken.');
    el.kleur = kleurUit(c); if (c.a * dekking < 0.995) el.dekking = rond(c.a * dekking, 3);
    elementen.push(el);
  }

  /* ---------- beelden ---------- */
  function beeld(im){
    const naam = bestandsnaam(im.currentSrc || im.src);
    const logo = (hs.logos || []).find(l => bestandsnaam(l.bestand) === naam);
    if (!logo){ meld(`De afbeelding "${naam}" is overgeslagen: alleen logo's uit de huisstijl komen als los beeld mee.`); return; }
    const r = im.getBoundingClientRect();
    elementen.push({soort: 'logo', logo: logo.id, x: rond((r.left - sr.left) / W), y: rond((r.top - sr.top) / H), b: rond(r.width / W), h: rond(r.height / H)});
  }

  /* ---------- tekst ---------- */
  function tekstVan(e, cs){
    const basisKleur = cs.color, basisGewicht = Number(cs.fontWeight);
    const items = [];
    const ga = (n, st) => {
      for (const k of n.childNodes){
        if (k.nodeType === 3){ if (k.nodeValue) items.push(Object.assign({t: 'tekst', node: k}, st)); continue; }
        if (k.nodeType !== 1) continue;
        if (k.tagName === 'BR'){ items.push({t: 'br'}); continue; }
        const ks = getComputedStyle(k);
        if (ks.display !== 'inline'){ if (/^inline-/.test(ks.display) && /\S/.test(k.textContent) && items.some(x => x.t === 'tekst' && /\S/.test(x.node.nodeValue))) meld('Een blokje midden in een zin staat in de studio los van die zin; controleer die regel.'); continue; }
        const st2 = Object.assign({}, st);
        if (ks.color !== basisKleur) st2.acc = ks.color;
        if (Number(ks.fontWeight) >= 600 && basisGewicht < 600) st2.vet = true;
        const bg = rgb(ks.backgroundColor); if (bg && bg.a > 0) st2.mark = ks.backgroundColor;
        if (parseFloat(ks.fontSize) !== parseFloat(cs.fontSize)) meld('Binnen één tekstblok staan twee lettergroottes; de studio gebruikt de grootte van het blok.');
        ga(k, st2);
      }
    };
    ga(e, {acc: null, vet: false, mark: null});
    if (!items.some(x => x.t === 'tekst' && /\S/.test(x.node.nodeValue))) return;
    // draaiing van het blok zelf even uitzetten om recht te kunnen meten
    let hoek = 0, draaipunt = null;
    if (cs.transform && cs.transform !== 'none'){
      const m = cs.transform.match(/matrix\(([^)]+)\)/);
      if (m){ const p = m[1].split(',').map(Number); hoek = Math.atan2(p[1], p[0]) * 180 / Math.PI; }
    }
    const oudTransform = e.style.getPropertyValue('transform'), oudPrio = e.style.getPropertyPriority('transform');
    if (Math.abs(hoek) > 0.05){
      const [ox, oy] = cs.transformOrigin.split(' ').map(parseFloat);
      e.style.setProperty('transform', 'none', 'important');
      const r0 = e.getBoundingClientRect(); draaipunt = {x: r0.left + ox, y: r0.top + oy};
    } else hoek = 0;

    const fs = parseFloat(cs.fontSize); const mt = meter(cs);
    const hoofd = cs.textTransform === 'uppercase';
    const vorm = s => hoofd ? s.toUpperCase() : s;
    const lijnen = []; let cur = null, vorigTop = null, ruimte = false;
    const nieuw = () => { cur = {delen: [], tops: [], links: Infinity, rechts: -Infinity, hard: false}; lijnen.push(cur); };
    nieuw();
    const rg = document.createRange();
    for (const it of items){
      if (it.t === 'br'){ cur.hard = true; nieuw(); vorigTop = null; ruimte = false; continue; }
      const t = it.node.nodeValue; const re = /\S+/g; let m, eind = 0;
      while ((m = re.exec(t))){
        if (m.index > eind) ruimte = true;
        rg.setStart(it.node, m.index); rg.setEnd(it.node, m.index + m[0].length);
        const rects = [...rg.getClientRects()].filter(q => q.width > 0.01);
        eind = m.index + m[0].length;
        if (!rects.length) continue;
        const q = rects[0], q2 = rects[rects.length - 1];
        if (vorigTop !== null && q.top - vorigTop > fs * 0.5) nieuw();
        cur.delen.push({s: m[0], ruimte: cur.delen.length ? ruimte : false, acc: it.acc, vet: it.vet, mark: it.mark});
        if (!alleenEmoji(m[0])) cur.tops.push(q.top);
        cur.links = Math.min(cur.links, q.left); cur.rechts = Math.max(cur.rechts, q2.right);
        if (!cur.tops.length) cur.noodTop = q.top + (q.height - (mt.A + mt.D)) / 2;
        vorigTop = q.top; ruimte = false;
      }
      if (eind < t.length) ruimte = true;
    }
    while (lijnen.length && !lijnen[lijnen.length - 1].delen.length) lijnen.pop();
    if (lijnen.length) lijnen[lijnen.length - 1].hard = false;
    const gevuld = lijnen.filter(l => l.delen.length);
    if (!gevuld.length){ if (hoek) e.style.setProperty('transform', oudTransform, oudPrio); return; }
    const mediaan = a => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
    for (const l of gevuld) l.basis = (l.tops.length ? mediaan(l.tops) : l.noodTop) + mt.A;
    const platTekst = l => l.delen.map(d => (d.ruimte ? ' ' : '') + d.s).join('');
    const breedteVan = delen => delen.reduce((som, d) => som + mt.breedte(vorm((d.ruimte ? ' ' : '') + d.s), d.vet ? 700 : null), 0);
    for (const l of gevuld) l.breed = breedteVan(l.delen);

    // één emoji als opsommingsteken: een los emoji-element
    const rc = e.getBoundingClientRect();
    if (gevuld.length === 1 && alleenEmoji(platTekst(gevuld[0]))){
      const l = gevuld[0];
      const el = {soort: 'emoji', tekst: platTekst(l), x: rond((l.links - sr.left) / W), y: rond((l.basis - BASIS * fs - sr.top) / H), grootte: rond(fs / W)};
      if (hoek) e.style.setProperty('transform', oudTransform, oudPrio);
      elementen.push(el); return;
    }

    // het tekstvak: de kolom waarin de tekst staat
    const flexig = /flex|grid/.test(cs.display);
    const pl = parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), pr = parseFloat(cs.paddingRight) + parseFloat(cs.borderRightWidth);
    let L = rc.left + pl, B = rc.width - pl - pr;
    const minL = Math.min(...gevuld.map(l => l.links)), maxR = Math.max(...gevuld.map(l => l.rechts));
    if (flexig || B <= 0){ L = minL; B = maxR - minL; }
    const uitlijning = /center/.test(cs.textAlign) ? 'midden' : /right|end/.test(cs.textAlign) ? 'rechts' : 'links';
    const maxBreed = Math.max(...gevuld.map(l => l.breed), maxR - minL);
    if (maxBreed > B - 4){
      const nieuwB = maxBreed + Math.max(8, fs * 0.3);
      if (uitlijning === 'midden') L -= (nieuwB - B) / 2; else if (uitlijning === 'rechts') L -= nieuwB - B;
      B = nieuwB;
    }
    // regels: een zachte afbreking alleen als de studio daar zelf ook afbreekt
    const tekens = []; // {c, acc, vet, mark}
    const zet = (c, d) => tekens.push({c, acc: d ? d.acc : null, vet: d ? d.vet : false, mark: d ? d.mark : null, wit: !d});
    lijnen.forEach((l, i) => {
      l.delen.forEach(d => { if (d.ruimte) zet(' ', null); for (const c of d.s) zet(c, d); });
      if (i === lijnen.length - 1) return;
      const volgende = lijnen[i + 1];
      let hard = l.hard || !l.delen.length || !volgende.delen.length;
      if (!hard){
        const metWoord = l.breed + mt.breedte(vorm(' ' + volgende.delen[0].s), volgende.delen[0].vet ? 700 : null);
        if (metWoord <= B + 6) hard = true;
      }
      zet(hard ? '\n' : ' ', null);
    });
    // witruimte krijgt de stijl die de buren delen, zodat de tekens strak om de woorden staan
    for (let i = 0; i < tekens.length; i++){
      if (!tekens[i].wit) continue;
      let a = i - 1, b = i + 1; while (a >= 0 && tekens[a].wit) a--; while (b < tekens.length && tekens[b].wit) b++;
      const p = tekens[a], n = tekens[b];
      if (p && n && tekens[i].c !== '\n'){ tekens[i].acc = p.acc && p.acc === n.acc ? p.acc : null; tekens[i].vet = p.vet && n.vet; tekens[i].mark = p.mark && p.mark === n.mark ? p.mark : null; }
    }
    let tekst = '', acc = false, vet = false, mark = false; const accKleuren = new Set(), markKleuren = new Set();
    for (const t of tekens){
      if (!!t.mark !== mark){ tekst += '=='; mark = !mark; }
      if (!!t.vet !== vet){ tekst += '**'; vet = !vet; }
      if (!!t.acc !== acc){ tekst += '*'; acc = !acc; }
      if (t.acc) accKleuren.add(t.acc); if (t.mark) markKleuren.add(t.mark);
      tekst += t.c;
    }
    if (acc) tekst += '*'; if (vet) tekst += '**'; if (mark) tekst += '==';
    if (accKleuren.size > 1 || markKleuren.size > 1) meld('Eén tekstblok heeft twee accentkleuren; de studio gebruikt de eerste.');

    const pitch = gevuld.length > 1 ? (gevuld[gevuld.length - 1].basis - gevuld[0].basis) / (lijnen.indexOf(gevuld[gevuld.length - 1]) - lijnen.indexOf(gevuld[0])) : (parseFloat(cs.lineHeight) || fs * 1.2);
    const regelafstand = pitch / (fs * MULT);
    const n = lijnen.length;
    const boven = gevuld[0].basis - lijnen.indexOf(gevuld[0]) * pitch - BASIS * fs;
    const hoogte = (n - 1) * fs * MULT * regelafstand + fs * MULT;
    let x = L, y = boven;
    if (hoek){
      const c0 = {x: L + B / 2, y: boven + hoogte / 2}, rad = hoek * Math.PI / 180;
      const dx = c0.x - draaipunt.x, dy = c0.y - draaipunt.y;
      const cx = draaipunt.x + dx * Math.cos(rad) - dy * Math.sin(rad), cy = draaipunt.y + dx * Math.sin(rad) + dy * Math.cos(rad);
      x = cx - B / 2; y = cy - hoogte / 2;
      e.style.setProperty('transform', oudTransform, oudPrio);
    }
    const kl = rgb(cs.color) || {r: 255, g: 255, b: 255, a: 1};
    const font = fontRol(cs.fontFamily);
    const el = {soort: 'tekst', tekst, x: rond((x - sr.left) / W), y: rond((y - sr.top) / H), b: rond(B / W), font, grootte: rond(fs / W), kleur: kleurUit(kl), uitlijning};
    if (hoofd) el.hoofdletters = true;
    const stdGewicht = ((hs.fonts || {})[font] || {}).gewicht || (font === 'kop' ? 700 : 400);
    if (basisGewicht !== stdGewicht) el.gewicht = basisGewicht;
    if (n > 1) el.regelafstand = rond(regelafstand, 3);
    const ls = parseFloat(cs.letterSpacing); if (ls) el.letterafstand = Math.round(ls / fs * 1000);
    if (accKleuren.size) el.accentKleur = kleurUit(rgb([...accKleuren][0]));
    if (markKleuren.size) el.markeerKleur = kleurUit(rgb([...markKleuren][0]));
    if (hoek) el.hoek = rond(hoek, 2);
    const dek = kl.a * parseFloat(cs.opacity); if (dek < 0.995) el.dekking = rond(dek, 3);
    Object.defineProperty(el, '_m', {enumerable: false, value: {ouder: e.parentElement, e, eerste: gevuld[0].basis - lijnen.indexOf(gevuld[0]) * pitch, laatste: gevuld[0].basis + (n - 1 - lijnen.indexOf(gevuld[0])) * pitch, pitch,
      sig: [font, fs, basisGewicht, cs.color, uitlijning, hoofd, ls || 0, rond(L, 1), rond(B, 1)].join('|')}});
    elementen.push(el);
  }

  /* ---------- de slide aflopen, in tekenvolgorde ---------- */
  function loop(ouder){
    for (const k of ouder.children){
      const cs = getComputedStyle(k);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
      if (k.tagName === 'IMG'){ beeld(k); continue; }
      if (k.tagName === 'BR' || k.tagName === 'STYLE' || k.tagName === 'SCRIPT') continue;
      if (cs.display === 'inline') continue; // hoort bij de tekst van het blok erboven
      doos(k, cs);
      tekstVan(k, cs);
      loop(k);
    }
  }
  tekstVan(slide, scs);
  loop(slide);

  /* Alinea's onder elkaar met precies één witregel ertussen worden één tekstvak: zo blijft de tekst één blok in de editor */
  const samen = [];
  for (const el of elementen){
    const v = samen[samen.length - 1];
    if (el.soort === 'tekst' && v && v.soort === 'tekst' && v._m && el._m && v._m.ouder === el._m.ouder && v._m.e.nextElementSibling === el._m.e
        && v._m.sig === el._m.sig && !v.hoek && !el.hoek && Math.abs(v._m.pitch - el._m.pitch) < 0.6 && Math.abs((el._m.eerste - v._m.laatste) - 2 * v._m.pitch) <= 3
        && (!v.accentKleur || !el.accentKleur || v.accentKleur === el.accentKleur) && (!v.markeerKleur || !el.markeerKleur || v.markeerKleur === el.markeerKleur) && (v.dekking || 1) === (el.dekking || 1)){
      v.tekst += '\n\n' + el.tekst;
      if (el.accentKleur) v.accentKleur = el.accentKleur;
      if (el.markeerKleur) v.markeerKleur = el.markeerKleur;
      if (!v.regelafstand) v.regelafstand = rond(v._m.pitch / (parseFloat(v.grootte * W) * MULT), 3);
      v._m.laatste = el._m.laatste; v._m.e = el._m.e;
      continue;
    }
    samen.push(el);
  }
  if (samen.length > 60) meld(`Deze slide heeft ${samen.length} losse onderdelen; de studio neemt er hooguit 60 over.`);
  uit.elementen = samen;
  if (!samen.some(e => e.soort === 'tekst')) meld('Op deze slide staat geen tekst.');
  return {slide: uit, meldingen};
};
})();
