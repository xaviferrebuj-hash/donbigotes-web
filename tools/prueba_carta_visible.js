// Comprobaciones del encargo «carta a la vista, paso a la app y video es-419» (22-dic-2026).
// Uso: node tools/prueba_carta_visible.js <base> [dir-qr]
//   base: http://127.0.0.1:8765 (jekyll build + python3 -m http.server 8765 en _site) o https://donbigotes.app
//   dir-qr: dónde guardar las capturas del QR que se leen con OpenCV (por defecto, una carpeta temporal).
// Perfiles: Android a 360 (Galaxy S9+), iPhone 13 a 390 y ordenador a 1280.
// No manda nada a Plausible: corta las peticiones a plausible.io. Sale != 0 si algo falla.
// Necesita python3 con opencv-python-headless (pip install --break-system-packages opencv-python-headless).
'use strict';
const { chromium, devices } = require('playwright');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const BASE = (process.argv[2] || 'http://127.0.0.1:8765').replace(/\/$/, '');
const DIR_QR = process.argv[3] || fs.mkdtempSync(path.join(os.tmpdir(), 'qr-'));
const DOM = 'https://donbigotes.app/';
const PAISES = ['MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'US'];
const PERFILES = {
  android360: { ...devices['Galaxy S9+'], viewport: { width: 360, height: 740 } },
  iphone390: { ...devices['iPhone 13'] },
  ordenador1280: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0 Safari/537.36' },
};

// Lo que no se podía tocar (se publicó el 21-dic y se está midiendo).
const CARTAS = [
  { ruta: 'carta-para-imprimir/', lang: 'es', campana: 'carta-imprimir', ctApp: 'web-imprimibles',
    title: 'Carta del Ratoncito Pérez para imprimir (PDF gratis) | Don Bigotes',
    desc: 'Crea e imprime gratis la carta del Ratoncito Pérez con el nombre de tu peque. Lista en 1 minuto para imprimir o guardar en PDF, con el sello de la Oficina.',
    h1: 'La carta del Ratoncito Pérez para imprimir',
    hero: 'assets/img/carta/carta-ratoncito-perez-para-imprimir.jpg', pdf: 'assets/img/carta/carta-ratoncito-perez-pdf-a4.jpg' },
  { ruta: 'es-419/carta-para-imprimir/', lang: 'es-419', campana: 'carta-imprimir-419', ctApp: 'web-imprimibles',
    title: 'Carta del Ratón Pérez o Ratón de los Dientes para imprimir gratis',
    desc: 'Crea gratis la carta del Ratón de los Dientes (Ratón Pérez) con el nombre de tu hijo o hija. Lista en 1 minuto para imprimir o guardar en PDF, con su sello.',
    h1: 'La carta del Ratón Pérez para imprimir',
    hero: 'assets/img/carta/carta-raton-perez-para-imprimir.jpg', pdf: 'assets/img/carta/carta-raton-perez-pdf-a4.jpg' },
];
const CERTIFICADOS = [
  { ruta: 'certificado-raton-perez/', lang: 'es', campana: 'certificado', ctApp: 'web-imprimibles' },
  { ruta: 'es-419/certificado-raton-perez/', lang: 'es-419', campana: 'certificado-419', ctApp: 'web-imprimibles' },
];
const VIDEOS = [
  { ruta: 'video-raton-perez/', lang: 'es' },
  { ruta: 'es-419/video-raton-perez/', lang: 'es-419' },
];

let fallos = 0, oks = 0;
function ok(cond, msg) { if (cond) oks++; else { fallos++; console.log('  ✗ ' + msg); } }
const norm = (t) => (t || '').replace(/\s+/g, ' ').trim();

async function abrir(ctx, ruta) {
  const p = await ctx.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  await p.route(/plausible\.io/, (r) => r.abort());
  const res = await p.goto(`${BASE}/${ruta}`, { waitUntil: 'networkidle' });
  ok(res && res.status() === 200, `${ruta}: responde ${res && res.status()}`);
  await p.waitForTimeout(900); // animaciones de entrada del hero (.anim, 0,7 s)
  return { p, errores };
}

async function bajarHastaElFinal(p) {
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 400) { await p.evaluate((yy) => window.scrollTo(0, yy), y); await p.waitForTimeout(40); }
  await p.waitForLoadState('networkidle');
  await p.waitForTimeout(300);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(200);
}

// Comunes a todas: sin scroll horizontal, imágenes visibles cargadas, JSON-LD válido, FAQPage = texto visible.
async function comunes(p, ruta, perfil) {
  const ancho = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  ok(ancho.sw <= ancho.iw, `${ruta} [${perfil}]: scroll horizontal (${ancho.sw} > ${ancho.iw})`);
  await bajarHastaElFinal(p);
  const rotas = await p.evaluate(() => [...document.images]
    .filter((i) => i.getClientRects().length && getComputedStyle(i).visibility !== 'hidden')
    .filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.currentSrc || i.src));
  ok(!rotas.length, `${ruta} [${perfil}]: imágenes sin cargar ${JSON.stringify(rotas)}`);
  if (perfil !== 'ordenador1280') return;
  const ld = await p.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent));
  let faq = null;
  for (const t of ld) {
    try { const j = JSON.parse(t); if (j['@type'] === 'FAQPage') faq = j; } catch (e) { ok(false, `${ruta}: JSON-LD que no se lee (${e.message})`); }
  }
  ok(!!faq, `${ruta}: sin FAQPage`);
  if (!faq) return;
  const vis = await p.evaluate(() => [...document.querySelectorAll('.faq details')].map((d) => {
    const s = d.querySelector('summary'); const c = d.cloneNode(true); c.querySelector('summary').remove();
    return [s.textContent, c.textContent];
  }));
  const ldq = faq.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]);
  ok(vis.length === ldq.length, `${ruta}: ${vis.length} preguntas visibles y ${ldq.length} en FAQPage`);
  vis.forEach(([q, a], i) => {
    ok(ldq[i] && norm(q) === norm(ldq[i][0]), `${ruta}: pregunta ${i + 1} distinta del FAQPage («${norm(q)}»)`);
    ok(ldq[i] && norm(a) === norm(ldq[i][1]), `${ruta}: respuesta ${i + 1} distinta del FAQPage`);
  });
}

// El bloque «paso a la app»: tienda según el móvil, QR en ordenador, campañas, Pack de pago, muestra de voz.
async function pasoApp(p, pag, perfil) {
  const { ruta, lang, campana } = pag;
  const b = await p.evaluate(() => {
    const a = document.querySelector('.paso-app');
    if (!a) return null;
    const vis = (el) => !!(el && el.getClientRects().length && getComputedStyle(el).display !== 'none');
    const play = a.querySelector('.badges a[href*="play.google.com"]');
    const ios = a.querySelector('.badges a[href*="apps.apple.com"]');
    return { play: play && play.href, ios: ios && ios.href, vePlay: vis(play), veIos: vis(ios), veQr: vis(a.querySelector('.qr-app')),
      qr: a.querySelector('.qr-app img') && a.querySelector('.qr-app img').getAttribute('src'),
      texto: a.textContent, voz: a.querySelector('.pa-n a') && a.querySelector('.pa-n a').getAttribute('href'),
      muestra: !!a.querySelector('.muestra-voz .mv-play') };
  });
  ok(!!b, `${ruta}: falta el bloque paso a la app`);
  if (!b) return;
  if (perfil === 'iphone390') ok(b.veIos && !b.vePlay && !b.veQr, `${ruta} [iPhone]: debería verse solo la App Store (${JSON.stringify([b.veIos, b.vePlay, b.veQr])})`);
  if (perfil === 'android360') ok(b.vePlay && !b.veIos && !b.veQr, `${ruta} [Android]: debería verse solo Google Play (${JSON.stringify([b.vePlay, b.veIos, b.veQr])})`);
  if (perfil === 'ordenador1280') ok(b.vePlay && b.veIos && b.veQr, `${ruta} [ordenador]: faltan insignias o QR`);
  const ref = new URLSearchParams(new URL(b.play).searchParams.get('referrer') || '');
  ok(ref.get('utm_source') === 'web' && ref.get('utm_medium') === 'web-contenido' && ref.get('utm_campaign') === campana,
    `${ruta}: referrer de Play → ${ref.toString()}`);
  ok((new URL(b.play).searchParams.get('hl') === 'es_419') === (lang === 'es-419'), `${ruta}: hl de Play`);
  const ios = new URL(b.ios);
  ok(ios.searchParams.get('ct') === campana && ios.searchParams.get('pt') === '129172273' && ios.searchParams.get('mt') === '8', `${ruta}: App Store → ${b.ios}`);
  ok(ios.pathname.startsWith('/es/') === (lang === 'es'), `${ruta}: tienda de App Store del país equivocado`);
  ok(b.qr === `/assets/img/qr-app-${campana}.svg`, `${ruta}: QR → ${b.qr}`);
  const t = norm(b.texto);
  ok(/Pack Mágico/.test(t) && /de pago/.test(t), `${ruta}: no deja claro que es del Pack Mágico, de pago`);
  ok(lang === 'es' ? t.includes('4,99 € en un único pago') : (t.includes('un solo pago, al precio local de la tienda') && !/€|euro/i.test(t)), `${ruta}: precio del Pack`);
  ok(!/moneda|dinero/i.test(t), `${ruta}: el bloque habla de moneda o dinero`);
  ok(b.voz === (lang === 'es' ? '/voz-raton-perez/' : '/es-419/voz-raton-perez/'), `${ruta}: enlace a la página de la voz → ${b.voz}`);
  ok(b.muestra, `${ruta}: falta el botón de la muestra`);
  // El bloque va después de la descarga y no la tapa.
  const orden = await p.evaluate(() => {
    const d = document.querySelector('.descargas'), a = document.querySelector('.paso-app');
    const rd = d.getBoundingClientRect(), ra = a.getBoundingClientRect();
    return { despues: !!(d.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING), debajo: ra.top >= rd.bottom - 1 };
  });
  ok(orden.despues && orden.debajo, `${ruta} [${perfil}]: el bloque no va detrás de la descarga`);
  // La campaña del bloque no se la queda el bloque de la app de abajo (js/enlaces-app.js).
  const cta = await p.evaluate(() => [...document.querySelectorAll('#cta-app a[href*="apps.apple.com"]')].map((a) => a.href));
  ok(cta.length > 0, `${ruta} [${perfil}]: el bloque de la app de abajo sin enlace a App Store`);
  cta.forEach((h) => ok(new URL(h).searchParams.get('ct') === pag.ctApp, `${ruta} [${perfil}]: el bloque de la app de abajo va con ct=${new URL(h).searchParams.get('ct')}`));
  if (perfil === 'ordenador1280') {
    // QR: captura del QR tal como se pinta y lectura con OpenCV.
    const f = path.join(DIR_QR, `${campana}.png`);
    const img = p.locator('.paso-app .qr-app img');
    await img.scrollIntoViewIfNeeded();
    await img.screenshot({ path: f });
    let leido = '';
    try {
      leido = execFileSync('python3', ['-c', 'import cv2,sys;im=cv2.imread(sys.argv[1]);im=cv2.resize(im,None,fx=4,fy=4,interpolation=cv2.INTER_NEAREST);print(cv2.QRCodeDetector().detectAndDecode(im)[0])', f]).toString().trim();
    } catch (e) { leido = 'ERROR ' + e.message; }
    const esperado = `https://donbigotes.app/app/?utm_source=web&utm_medium=qr&utm_campaign=${campana}`;
    ok(leido === esperado, `${ruta}: el QR dice «${leido}»`);
    // Muestra de voz: al pulsar se baja la nota con el nombre y sale el evento que ya existía.
    const pedidas = [];
    p.on('request', (r) => { if (/\/assets\/audio\//.test(r.url())) pedidas.push(r.url()); });
    await p.locator('.paso-app .mv-play').click();
    let evento = false;
    for (let i = 0; i < 40 && !evento; i++) {
      await p.waitForTimeout(250);
      evento = await p.evaluate(() => ((window.plausible && window.plausible.q) || []).some((a) => a[0] === 'Muestra de voz'));
    }
    ok(pedidas.some((u) => /base-a\.mp3$/.test(u)) && pedidas.some((u) => /\/g\/\d\d\.json$/.test(u)), `${ruta}: la muestra no baja sus archivos (${pedidas.length})`);
    ok(evento, `${ruta}: la muestra no lanza «Muestra de voz»`);
    const otros = await p.evaluate(() => ((window.plausible && window.plausible.q) || []).map((a) => a[0]).filter((n) => n !== 'Muestra de voz'));
    ok(!otros.length, `${ruta}: eventos de más al cargar y escuchar → ${otros}`);
  }
}

async function carta(p, pag, perfil) {
  const { ruta } = pag;
  const d = await p.evaluate(() => {
    const r = (el) => el && el.getBoundingClientRect();
    const img = document.querySelector('.carta-foto img');
    return {
      title: document.title, desc: document.querySelector('meta[name=description]').content, h1: document.querySelector('h1').textContent,
      crear: r(document.querySelector('.hero .cta')), bajar: r(document.querySelector('.descargas .btn-gold')),
      img: r(img), lazy: img && img.getAttribute('loading'), prio: img && img.getAttribute('fetchpriority'),
      src: img && img.getAttribute('src'), alto: window.innerHeight,
      pdf: document.querySelector('.carta-pdf-img img') && document.querySelector('.carta-pdf-img img').getAttribute('src'),
      dibujo: !!document.querySelector('.carta-paper, .carta-line, .seal-float'),
    };
  });
  if (perfil === 'ordenador1280') {
    ok(d.title === pag.title, `${ruta}: título cambiado → ${d.title}`);
    ok(d.desc === pag.desc, `${ruta}: descripción cambiada`);
    ok(norm(d.h1) === pag.h1, `${ruta}: H1 cambiado → ${norm(d.h1)}`);
  }
  ok(!d.dibujo, `${ruta}: queda el dibujo con rayas`);
  ok(d.src === '/' + pag.hero && !d.lazy && d.prio === 'high', `${ruta}: imagen de cabecera ${d.src} lazy=${d.lazy} prio=${d.prio}`);
  ok(d.img && d.img.top < d.alto && d.img.bottom > 0 && d.img.height > 100, `${ruta} [${perfil}]: la carta no se ve en la primera pantalla`);
  ok(d.crear && d.crear.bottom <= d.alto, `${ruta} [${perfil}]: «Crear mi carta gratis» fuera de la primera pantalla (${d.crear && Math.round(d.crear.bottom)} > ${d.alto})`);
  ok(d.bajar && d.bajar.bottom <= d.alto, `${ruta} [${perfil}]: «Descargar» fuera de la primera pantalla (${d.bajar && Math.round(d.bajar.bottom)} > ${d.alto})`);
  ok(d.pdf === '/' + pag.pdf, `${ruta}: imagen del PDF → ${d.pdf}`);
  if (perfil !== 'ordenador1280') return;
  // Imágenes para Google: ImageObject con medidas reales, primaryImageOfPage, image:image en el sitemap.
  const ld = await p.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent));
  const grafo = ld.map((t) => JSON.parse(t)).flatMap((j) => j['@graph'] || [j]);
  const pagina = grafo.find((n) => n['@type'] === 'WebPage');
  ok(pagina && pagina.primaryImageOfPage && pagina.primaryImageOfPage['@id'] === DOM + pag.hero, `${ruta}: primaryImageOfPage`);
  for (const rel of [pag.hero, pag.pdf]) {
    const io = grafo.find((n) => n['@type'] === 'ImageObject' && n.contentUrl === DOM + rel);
    ok(!!io, `${ruta}: sin ImageObject de ${rel}`);
    if (!io) continue;
    const real = await p.evaluate((u) => new Promise((ok2) => { const i = new Image(); i.onload = () => ok2([i.naturalWidth, i.naturalHeight]); i.onerror = () => ok2(null); i.src = u; }), '/' + rel);
    ok(real && real[0] === io.width && real[1] === io.height && io.height >= 1200, `${ruta}: ${rel} mide ${real} y el JSON-LD dice ${io.width}×${io.height}`);
    const attr = await p.evaluate((u) => { const i = document.querySelector(`img[src="${u}"]`); return i && [+i.getAttribute('width'), +i.getAttribute('height'), i.getAttribute('alt') || '']; }, '/' + rel);
    ok(attr && real && attr[0] === real[0] && attr[1] === real[1] && attr[2].length > 40, `${ruta}: width/height/alt de ${rel} → ${attr}`);
  }
  const sm = await (await p.request.get(`${BASE}/sitemap.xml`)).text();
  const bloque = sm.split('<url>').find((u) => u.includes(`<loc>${DOM}${ruta}</loc>`)) || '';
  ok(bloque.includes(`<image:loc>${DOM}${pag.hero}</image:loc>`) && bloque.includes(`<image:loc>${DOM}${pag.pdf}</image:loc>`), `${ruta}: faltan image:image en el sitemap`);
}

async function video(p, pag, perfil) {
  const { ruta, lang } = pag;
  const d = await p.evaluate(() => ({
    title: document.title, desc: document.querySelector('meta[name=description]').content,
    canon: document.querySelector('link[rel=canonical]').href,
    alts: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map((l) => [l.hreflang, l.href]),
    src: document.querySelector('.muestra-video video source').getAttribute('src'),
    pista: document.querySelector('.muestra-video video track').getAttribute('src'),
    texto: document.body.innerText, html: document.body.innerHTML,
    region: document.querySelector('.enlace-region a') && document.querySelector('.enlace-region a').getAttribute('href'),
  }));
  const yo = DOM + ruta, par = DOM + (lang === 'es' ? 'es-419/video-raton-perez/' : 'video-raton-perez/');
  const esp = lang === 'es' ? yo : par, lat = lang === 'es' ? par : yo;
  const quiero = [['es', esp], ['es-419', lat], ['x-default', esp], ...PAISES.map((c) => ['es-' + c, lat])];
  ok(JSON.stringify(d.alts) === JSON.stringify(quiero), `${ruta}: hreflang distinto del esperado (${d.alts.length})`);
  ok(d.canon === yo, `${ruta}: canonical → ${d.canon}`);
  ok(d.region === (lang === 'es' ? '/es-419/video-raton-perez/' : '/video-raton-perez/'), `${ruta}: aviso de región → ${d.region}`);
  ok(d.src === '/assets/video/oficina-v3b-martina.mp4' && d.pista === '/assets/video/oficina-v3b-martina.vtt', `${ruta}: no es el mismo vídeo de muestra`);
  if (lang !== 'es-419' || perfil !== 'ordenador1280') return;
  ok(d.title.length <= 65, `${ruta}: título de ${d.title.length} caracteres`);
  ok(d.desc.length <= 160, `${ruta}: descripción de ${d.desc.length} caracteres`);
  const td = d.title + ' ' + d.desc;
  for (const w of ['video', 'Ratón Pérez', 'Ratón de los Dientes']) ok(td.toLowerCase().includes(w.toLowerCase()), `${ruta}: «${w}» no está en título ni descripción`);
  for (const w of ['tu hijo o hija', 'celular', 'mañana siguiente', 'acento de España']) ok(d.texto.includes(w), `${ruta}: falta «${w}»`);
  for (const w of [/vídeo/i, /€/, /\beuros?\b/i, /visita/i, /prepar/i, /moneda/i, /dinero/i, /\bmóvil/i, /\bpeque\b/i]) ok(!w.test(d.texto), `${ruta}: sobra ${w}`);
  ok(/¿En el video dice «Ratón Pérez» o «Ratoncito Pérez»\?/.test(d.texto), `${ruta}: falta la pregunta del nombre y el acento`);
}

(async () => {
  const b = await chromium.launch();
  for (const [perfil, opciones] of Object.entries(PERFILES)) {
    console.log(`· ${perfil}`);
    const ctx = await b.newContext(opciones);
    for (const pag of [...CARTAS, ...CERTIFICADOS, ...VIDEOS]) {
      const { p, errores } = await abrir(ctx, pag.ruta);
      if (CARTAS.includes(pag)) await carta(p, pag, perfil);
      if (VIDEOS.includes(pag)) await video(p, pag, perfil);
      await comunes(p, pag.ruta, perfil);
      if (!VIDEOS.includes(pag)) await pasoApp(p, pag, perfil);
      ok(!errores.length, `${pag.ruta} [${perfil}]: errores de JS ${errores}`);
      await p.close();
    }
    await ctx.close();
  }
  // Enlaces es-419 que iban a /video-raton-perez/: ahora a la nueva.
  const ctx = await b.newContext(PERFILES.ordenador1280);
  for (const r of ['es-419/certificado-raton-perez/', 'es-419/foto-raton-perez/', 'es-419/firma-sello-raton-perez/', 'es-419/diploma-raton-perez/', 'es-419/voz-raton-perez/', 'es-419/']) {
    const { p } = await abrir(ctx, r);
    const hrefs = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')));
    ok(!hrefs.some((h) => /^(https:\/\/donbigotes\.app)?\/video-raton-perez\/$/.test(h)), `${r}: aún enlaza a /video-raton-perez/`);
    ok(hrefs.includes('/es-419/video-raton-perez/'), `${r}: no enlaza a /es-419/video-raton-perez/`);
    await p.close();
  }
  await b.close();
  console.log(`\n${oks} comprobaciones correctas, ${fallos} fallos`);
  process.exit(fallos ? 1 : 0);
})();
