// Comprobaciones del encargo «se le ha caído un diente en clase» (22-dic-2026): /diente-caido-en-clase/,
// /es-419/diente-caido-en-la-escuela/ y sus dos PDF (sobres y justificantes para imprimir).
// Uso: node tools/prueba_diente_en_clase.js <base> [dir-capturas]
//   base: http://127.0.0.1:8765 (jekyll build + python3 -m http.server 8765 en _site) o https://donbigotes.app
//   dir-capturas: si se da, guarda la hoja de contacto en móvil (390), las dos páginas a 1280 y /c/ con «cole» a 390.
// No manda nada a Plausible: corta las peticiones a plausible.io. Sale != 0 si algo falla.
// Necesita pdftotext y pdftoppm (poppler) y python3 con opencv-python-headless y zxing-cpp
// (pip install --break-system-packages opencv-python-headless zxing-cpp).
'use strict';
const { chromium, devices } = require('playwright');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const BASE = (process.argv[2] || 'http://127.0.0.1:8765').replace(/\/$/, '');
const OUT = process.argv[3];
const DOM = 'https://donbigotes.app/';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'clase-'));
const PAISES = ['MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'US'];

const PAGINAS = [
  {
    ruta: 'diente-caido-en-clase/', par: 'es-419/diente-caido-en-la-escuela/', lang: 'es',
    title: 'Diente caído en clase: sobre y justificante para imprimir',
    desc: 'Se le ha caído un diente en el cole: imprime gratis el sobre para llevarlo a casa y el justificante para el Ratoncito Pérez, también si se ha perdido.',
    h1: 'Se le ha caído un diente en clase: el sobre y el justificante para el Ratoncito',
    respuesta: 'Mete el diente en el sobre, rellena el justificante a mano y que se lo lleve a casa. Si se ha perdido en el patio, el justificante sirve igual: al Ratoncito le basta con saber que se ha caído.',
    micro: 'Gratis y sin registro. Cuatro sobres y dos justificantes, en blanco y negro.',
    nota: '¿Ha sido por un golpe? Esto es para el diente de leche que ya se movía. Un diente definitivo que se cae por un golpe es una urgencia: avisa enseguida a la familia y a un dentista. Qué hacer, según la Academia Americana de Pediatría',
    fuente: 'https://www.healthychildren.org/Spanish/health-issues/injuries-emergencies/Paginas/First-Aid-for-a-Knocked-Out-Permanent-Tooth.aspx',
    pasos: ['Envuelve el diente en un trocito de papel, mételo en el sobre y ciérralo con celo.',
      'Rellena el justificante a mano, marca si va el diente o si se ha perdido, y fírmalo.',
      'Las dos cosas a la mochila, y avisa a la familia a la salida.'],
    pdf: '/descargas/sobre-y-justificante-diente-en-clase.pdf', papel: 'A4', ancho: 210, alto: 297,
    qr: 'https://donbigotes.app/c/?utm_source=cole&utm_medium=papel&utm_campaign=cole',
    evento: 'Descarga sobre clase ES', campana: 'diente-en-clase',
    imgs: ['/assets/img/clase/sobre-ratoncito-perez-para-imprimir.webp', '/assets/img/clase/justificante-diente-ratoncito-perez.webp'],
    otras: ['/diente-perdido-ratoncito-perez/', '/carta-para-imprimir/', '/certificado-raton-perez/'],
    appTitulo: 'Si eres de la familia: para esta noche, la app Don Bigotes',
    papelTxt: ['Para el', 'Ratoncito Pérez', 'Aquí dentro viaja un diente de', 'Frágil: diente de leche', 'donbigotes.app',
      'Justificante del diente', 'Para: Ratoncito Pérez · Departamento de Dientes de Leche', 'se le ha caído un diente en clase.',
      'Va dentro del sobre.', 'Lo hemos buscado y no aparece. Doy fe: el hueco está en su sonrisa.', 'Ha sido muy valiente.',
      'Firma:', 'Clase:', 'Sello del cole', 'Para la familia: esta noche viene el Ratoncito.', 'Ideas para recibirlo: donbigotes.app',
      'Corta', 'Pliega', 'Pega'],
  },
  {
    ruta: 'es-419/diente-caido-en-la-escuela/', par: 'diente-caido-en-clase/', lang: 'es-419',
    title: 'Diente caído en la escuela: sobre y constancia para imprimir',
    desc: 'Se le cayó un diente en la escuela: imprime gratis el sobre para llevarlo a casa y la constancia para el Ratón Pérez (Ratón de los Dientes), aunque se pierda.',
    h1: 'Se le cayó un diente en la escuela: el sobre y la constancia para el Ratón Pérez',
    respuesta: 'Mete el diente en el sobre, llena la constancia a mano y que se la lleve a casa. Si se perdió en el recreo, la constancia sirve igual: al Ratón Pérez le basta con saber que se cayó.',
    micro: 'Gratis y sin registro. Cuatro sobres y dos constancias, en blanco y negro.',
    nota: '¿Fue por un golpe? Esto es para el diente de leche que ya se movía. Un diente permanente que se cae por un golpe es una urgencia: avisa enseguida a la familia y a un dentista. Qué hacer, según la Academia Americana de Pediatría',
    fuente: 'https://www.healthychildren.org/Spanish/health-issues/injuries-emergencies/Paginas/First-Aid-for-a-Knocked-Out-Permanent-Tooth.aspx',
    pasos: ['Envuelve el diente en un pedacito de papel, mételo en el sobre y ciérralo con cinta.',
      'Llena la constancia a mano, marca si va el diente o si se perdió, y fírmala.',
      'Las dos cosas a la mochila, y avisa a la familia a la salida.'],
    pdf: '/descargas/sobre-y-constancia-diente-en-la-escuela.pdf', papel: 'Letter', ancho: 215.9, alto: 279.4,
    qr: 'https://donbigotes.app/es-419/c/?utm_source=cole&utm_medium=papel&utm_campaign=cole',
    evento: 'Descarga sobre clase 419', campana: 'diente-en-clase-latam',
    imgs: ['/assets/img/clase/sobre-raton-perez-para-imprimir.webp', '/assets/img/clase/constancia-diente-raton-perez.webp'],
    otras: ['/es-419/diente-perdido-raton-perez/', '/es-419/carta-para-imprimir/', '/es-419/certificado-raton-perez/'],
    appTitulo: 'Si eres de la familia: para esta noche, la app Don Bigotes',
    papelTxt: ['Para el', 'Ratón Pérez', 'Aquí dentro viaja un diente de', 'Frágil: diente de leche', 'donbigotes.app',
      'Constancia del diente', 'Para: Ratón Pérez · Departamento de Dientes de Leche', 'se le cayó un diente en la escuela.',
      'Va dentro del sobre.', 'Lo buscamos y no aparece. Doy fe: el huequito está en su sonrisa.', 'Fue muy valiente.',
      'Firma:', 'Grado o salón:', 'Sello de la escuela', 'Para la familia: esta noche viene el Ratón Pérez.', 'Ideas para recibirlo: donbigotes.app',
      'Corta', 'Dobla', 'Pega'],
  },
];
// El papel lo ve el niño: ninguna de estas palabras en el texto de los PDF (encargo). «app» cuenta como palabra
// suelta; el dominio donbigotes.app, que el encargo pide en el sobre y en la tira, se quita antes de buscar.
const PROHIBIDAS_PAPEL = [/\bapp\b/i, /gratis/i, /imprime/i, /moneda/i, /dinero/i, /€/, /\bpack\b/i, /padres/i];
// es-419: ni «peque», «móvil», «cole», «¡Pillado!» ni «vosotros», y sin pretérito perfecto (en el contenido de la página).
const PROHIBIDAS_419 = [/\bpeques?\b/i, /móvil/i, /\bcole\b/i, /pillado/i, /vosotros|vuestr/i, /\b(he|has|ha|hemos|han)\s+\w+(ado|ido|ído|to|cho)\b/i];
// Fuera de la nota de seguridad, ninguna frase de salud.
const SALUD = [/sangr/i, /lav(a|ar|arlo|alo)\b/i, /enjuag/i, /duele|dolor/i, /hielo/i, /suero/i, /urgencia/i, /dentista/i, /pediatr/i];

let fallos = 0, pruebas = 0;
function ok(cond, msg) { pruebas++; if (!cond) { fallos++; console.log('FALLO  ' + msg); } }
const norm = s => (s || '').replace(/\s+/g, ' ').trim();
function hojas(pdf) { return (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length; }
const resumen = [];
// Para las capturas de página entera: todas las imágenes cargadas y decodificadas (las «lazy» no cargan solas).
async function cargarImagenes() {
  const imgs = [...document.querySelectorAll('img')];
  imgs.forEach(i => { i.loading = 'eager'; });
  await Promise.all(imgs.map(i => (i.complete ? Promise.resolve() : new Promise(r => { i.addEventListener('load', r); i.addEventListener('error', r); })).then(() => i.decode().catch(() => {}))));
}

function leerQR(png) {
  const py = 'import sys, cv2, zxingcpp, json\nfrom PIL import Image\n' +
    'z=[(r.text, r.ec_level) for r in zxingcpp.read_barcodes(Image.open(sys.argv[1]))]\n' +
    'img=cv2.imread(sys.argv[1], cv2.IMREAD_GRAYSCALE)\nok,t,_,_=cv2.QRCodeDetector().detectAndDecodeMulti(img)\n' +
    'print(json.dumps({"zxing": z, "opencv": list(t) if ok else []}))';
  return JSON.parse(execFileSync('python3', ['-I', '-c', py, png]).toString());
}
// Caja de lo que no es blanco en la hoja renderizada (mm), para ver que todo cabe en 184 × 250 centrado.
function cajaTinta(png, dpi) {
  const py = 'import sys\nfrom PIL import Image, ImageOps\nim=ImageOps.invert(Image.open(sys.argv[1]).convert("L")).point(lambda v: 255 if v>40 else 0)\n' +
    'b=im.getbbox(); k=25.4/float(sys.argv[2]); print(" ".join("%.2f"%(v*k) for v in b))';
  return execFileSync('python3', ['-I', '-c', py, png, String(dpi)]).toString().trim().split(' ').map(Number);
}

(async () => {
  const browser = await chromium.launch();
  const errores = [];

  for (const P of PAGINAS) {
    const et = P.ruta;
    // ---------- La página, en Android a 360 ----------
    const ctx = await browser.newContext({ ...devices['Galaxy S9+'], viewport: { width: 360, height: 800 } });
    await ctx.route(/plausible\.io/, r => r.abort());
    const page = await ctx.newPage();
    page.on('pageerror', e => errores.push(et + ': ' + e.message));
    const r = await page.goto(BASE + '/' + P.ruta, { waitUntil: 'load' });
    ok(r && r.status() === 200, `${et}: responde ${r && r.status()}`);
    await page.waitForTimeout(300);

    const m = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name=description]').content,
      h1: document.querySelector('h1').textContent, h1s: document.querySelectorAll('h1').length,
      lang: document.documentElement.lang,
      canonical: document.querySelector('link[rel=canonical]').href,
      alts: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(l => [l.hreflang, l.href]),
      region: document.querySelector('.enlace-region a').getAttribute('href'),
      respuesta: document.querySelector('.sit-respuesta').textContent,
      micro: document.querySelector('.clase-micro').textContent,
      pasos: [...document.querySelectorAll('.sit-pasos li')].map(li => li.textContent),
      robots: document.querySelector('meta[name=robots]').content,
    }));
    ok(m.title === P.title, `${et}: title «${m.title}»`);
    ok(m.title.length === (P.lang === 'es' ? 57 : 60), `${et}: title de ${m.title.length} caracteres`);
    ok(m.desc === P.desc, `${et}: description «${m.desc}»`);
    ok(m.desc.length === (P.lang === 'es' ? 150 : 158), `${et}: description de ${m.desc.length} caracteres`);
    ok(norm(m.h1) === P.h1 && m.h1s === 1, `${et}: H1 «${m.h1}» (${m.h1s})`);
    ok(m.lang === P.lang, `${et}: lang ${m.lang}`);
    ok(m.canonical === DOM + P.ruta, `${et}: canonical ${m.canonical}`);
    ok(m.robots === 'index, follow', `${et}: robots ${m.robots}`);
    const es = P.lang === 'es' ? P.ruta : P.par, la = P.lang === 'es' ? P.par : P.ruta;
    const esperado = [['es', DOM + es], ['es-419', DOM + la], ['x-default', DOM + es]].concat(PAISES.map(p => ['es-' + p, DOM + la]));
    ok(JSON.stringify(m.alts) === JSON.stringify(esperado), `${et}: hreflang distinto del esperado`);
    ok(m.region === '/' + P.par, `${et}: enlace de región a ${m.region}`);
    ok(norm(m.respuesta) === P.respuesta, `${et}: respuesta «${norm(m.respuesta)}»`);
    ok(norm(m.micro) === P.micro, `${et}: línea bajo el botón «${norm(m.micro)}»`);
    ok(JSON.stringify(m.pasos.map(norm)) === JSON.stringify(P.pasos), `${et}: pasos ${JSON.stringify(m.pasos)}`);
    if (P.lang === 'es-419') ok(/Ratón de los Dientes/.test(m.title + m.desc), `${et}: sin «Ratón de los Dientes» en título ni descripción`);

    // Nota de seguridad: en la banda noche, entera en el primer pantallazo de 360×800 (o justo debajo).
    const nota = await page.evaluate(() => {
      const n = document.querySelector('.sit-nota'); const b = n.getBoundingClientRect();
      return { txt: n.textContent, enNoche: !!n.closest('.night'), top: b.top, bottom: b.bottom, href: n.querySelector('a').href,
        blank: n.querySelector('a').target, details: !!n.closest('details') };
    });
    ok(norm(nota.txt) === P.nota, `${et}: nota «${norm(nota.txt)}»`);
    ok(nota.enNoche && !nota.details, `${et}: la nota no está en la banda noche o va escondida`);
    ok(nota.href === P.fuente && nota.blank === '_blank', `${et}: enlace de la nota ${nota.href}`);
    ok(nota.top < 800, `${et}: la nota empieza en y=${Math.round(nota.top)}, fuera del primer pantallazo`);
    resumen.push(`${et} 360×800: nota de y=${Math.round(nota.top)} a y=${Math.round(nota.bottom)}`);

    // FAQPage idéntico al texto visible
    const faq = await page.evaluate(() => {
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent)).find(j => j['@type'] === 'FAQPage');
      const vis = [...document.querySelectorAll('.faq details')].map(d => [d.querySelector('summary').textContent, d.querySelector('p').textContent]);
      return { ld: ld ? ld.mainEntity.map(q => [q.name, q.acceptedAnswer.text]) : null, vis };
    });
    ok(faq.ld && faq.ld.length === 4, `${et}: FAQPage con ${faq.ld && faq.ld.length} preguntas`);
    ok(JSON.stringify(faq.ld) === JSON.stringify(faq.vis.map(([q, a]) => [norm(q), norm(a)])), `${et}: FAQPage distinto del texto visible`);

    // Imágenes: cargan, con width/height y alt, y son las del ImageObject y del sitemap
    await page.evaluate(async () => { for (const i of document.querySelectorAll('main img')) { i.loading = 'eager'; i.scrollIntoView(); await new Promise(r => setTimeout(r, 150)); } });
    await page.waitForTimeout(500);
    const imgs = await page.$$eval('.clase-fig img', is => is.map(i => ({ src: i.getAttribute('src'), w: i.getAttribute('width'), h: i.getAttribute('height'), nw: i.naturalWidth, nh: i.naturalHeight, alt: i.alt })));
    ok(JSON.stringify(imgs.map(i => i.src)) === JSON.stringify(P.imgs), `${et}: imágenes ${imgs.map(i => i.src)}`);
    for (const i of imgs) ok(i.nw > 0 && +i.w === i.nw && +i.h === i.nh && i.alt.length > 40, `${et}: ${i.src} (${i.nw}×${i.nh}, width/height ${i.w}×${i.h}, alt ${i.alt.length})`);
    const ldImg = await page.evaluate(() => {
      const g = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent)).find(j => j['@graph']);
      return g['@graph'].filter(n => n['@type'] === 'ImageObject').map(n => [n.contentUrl, n.width, n.height, n.encodingFormat]);
    });
    ok(JSON.stringify(ldImg) === JSON.stringify(imgs.map(i => [DOM.slice(0, -1) + i.src, i.nw, i.nh, 'image/webp'])), `${et}: ImageObject ${JSON.stringify(ldImg)}`);
    for (const i of imgs) {
      const peso = (await (await page.request.get(BASE + i.src)).body()).length;
      ok(peso < 80 * 1024, `${et}: ${i.src} pesa ${Math.round(peso / 1024)} KB`);
    }
    const sitemap = (await (await page.request.get(BASE + '/sitemap.xml')).text());
    const bloque = sitemap.split('<url>').find(u => u.indexOf('<loc>' + DOM + P.ruta + '</loc>') >= 0) || '';
    for (const i of P.imgs) ok(bloque.indexOf('<image:loc>' + DOM.slice(0, -1) + i + '</image:loc>') >= 0, `${et}: ${i} no está en el sitemap de imágenes`);

    // Textos: nada de que el sobre esté «en la app»; salud solo en la nota; es-419 sin palabras de España
    const contenido = await page.evaluate(() => {
      const c = document.querySelector('.sit-hero').cloneNode(true); c.querySelector('.sit-nota').remove();
      const mm = document.querySelector('main').cloneNode(true); const app = mm.querySelector('#cta-app'); if (app) app.remove();
      return { sinNota: c.innerText + '\n' + mm.innerText, conApp: document.querySelector('main').innerText };
    });
    ok(!/en la app/i.test(contenido.sinNota), `${et}: dice «en la app» fuera del bloque de la app`);
    for (const re of SALUD) ok(!re.test(contenido.sinNota), `${et}: frase de salud fuera de la nota (${re})`);
    if (P.lang === 'es-419') for (const re of PROHIBIDAS_419) ok(!re.test(contenido.conApp + '\n' + m.respuesta + m.h1 + m.micro + nota.txt), `${et}: palabra de España en es-419 (${re}): ${(contenido.conApp.match(re) || [''])[0]}`);

    // Enlaces finales, bloque de la app y su campaña
    const otras = await page.$$eval('.sit-otras a', as => as.map(a => a.getAttribute('href')));
    ok(JSON.stringify(otras) === JSON.stringify(P.otras), `${et}: enlaces finales ${otras}`);
    ok(norm(await page.$eval('#cta-app h2', e => e.textContent)) === P.appTitulo, `${et}: título del bloque de la app`);
    const play = await page.$eval('#cta-app a[href*="play.google.com"]', a => decodeURIComponent(a.href));
    ok(play.indexOf('utm_campaign=' + P.campana + (P.lang === 'es-419' ? '&hl=es_419' : '')) > 0 && play.indexOf('utm_medium=web-contenido') > 0, `${et}: enlace de Play ${play}`);
    const ios = await page.$eval('#cta-app a[href*="apps.apple.com"]', a => a.href);
    ok(/ct=web-imprimibles/.test(ios), `${et}: enlace de App Store ${ios}`);
    if (P.lang === 'es-419') ok(!/Pillado/i.test(await page.$eval('#cta-app', e => e.innerText)), `${et}: el bloque de la app dice «¡Pillado!»`);

    // Sin scroll horizontal a 360 y a 390
    ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 360, `${et}: scroll horizontal a 360`);
    await page.setViewportSize({ width: 390, height: 844 });
    ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 390, `${et}: scroll horizontal a 390`);

    // Descarga: los dos botones apuntan al PDF y mandan el evento sin propiedades
    const hrefs = await page.$$eval('[data-descarga]', as => as.map(a => a.getAttribute('href')));
    ok(hrefs.length === 2 && hrefs.every(h => h === P.pdf), `${et}: botones de descarga ${hrefs}`);
    await page.evaluate(() => { window.__ev = []; window.plausible = function (n, o) { window.__ev.push([n, o === undefined]); }; document.addEventListener('click', e => e.preventDefault()); });
    for (const b of await page.$$('[data-descarga]')) { await b.scrollIntoViewIfNeeded(); await b.click({ noWaitAfter: true }); }
    const ev = await page.evaluate(() => window.__ev);
    ok(JSON.stringify(ev) === JSON.stringify([[P.evento, true], [P.evento, true]]), `${et}: eventos ${JSON.stringify(ev)}`);
    ok(errores.length === 0, `${et}: errores JS ${errores.join(' | ')}`);

    // ---------- El PDF ----------
    const resp = await page.request.get(BASE + P.pdf);
    ok(resp.status() === 200, `${P.pdf}: responde ${resp.status()}`);
    const pdf = await resp.body();
    const fpdf = path.join(TMP, path.basename(P.pdf));
    fs.writeFileSync(fpdf, pdf);
    ok(pdf.slice(0, 5).toString() === '%PDF-' && hojas(pdf) === 2, `${P.pdf}: ${hojas(pdf)} hojas`);
    const info = execFileSync('pdfinfo', [fpdf]).toString();
    const tam = /Page size:\s+([\d.]+) x ([\d.]+) pts/.exec(info);
    ok(tam && Math.abs(tam[1] / 72 * 25.4 - P.ancho) < 0.6 && Math.abs(tam[2] / 72 * 25.4 - P.alto) < 0.6, `${P.pdf}: tamaño ${tam && tam.slice(1)} (esperado ${P.papel})`);
    const fuentes = execFileSync('pdffonts', [fpdf]).toString();
    ok(/Fraunces/.test(fuentes) && /NunitoSans/.test(fuentes) && fuentes.split('\n').slice(2).filter(Boolean).every(l => / yes +yes /.test(l)), `${P.pdf}: tipografías sin incrustar\n${fuentes}`);
    ok(execFileSync('pdfimages', ['-list', fpdf]).toString().trim().split('\n').length === 2, `${P.pdf}: lleva imágenes rasterizadas (debería ser todo trazo)`);
    const texto = execFileSync('pdftotext', ['-raw', fpdf, '-']).toString();
    const plano = norm(texto);
    // Sin espacios: el texto girado (trasera del sobre) sale del revés y a trozos.
    const junto = plano.replace(/\s+/g, ''), alReves = junto.split('').reverse().join('');
    for (const t of P.papelTxt) { const tj = t.replace(/\s+/g, ''); ok(junto.indexOf(tj) >= 0 || alReves.indexOf(tj) >= 0, `${P.pdf}: falta «${t}»`); }
    const sinDominio = (plano + ' ' + plano.split('').reverse().join('')).replace(/donbigotes\.app/g, ' ').replace(/ppa\.setogibnod|ppa\.setog ibnod/g, ' ');
    for (const re of PROHIBIDAS_PAPEL) ok(!re.test(sinDominio), `${P.pdf}: el papel dice ${re} («${(sinDominio.match(re) || [''])[0]}»)`);
    // Cada hoja, a 150 ppp en gris: todo dentro de 184 × 250 mm centrado, y el QR de la hoja 2 se lee
    for (const n of [1, 2]) {
      const base = path.join(TMP, path.basename(P.pdf, '.pdf') + '-' + n);
      execFileSync('pdftoppm', ['-r', '150', '-gray', '-f', String(n), '-l', String(n), '-png', '-singlefile', fpdf, base]);
      const [x0, y0, x1, y1] = cajaTinta(base + '.png', 150);
      const mx = (P.ancho - 184) / 2, my = (P.alto - 250) / 2;
      ok(x0 >= mx - 0.2 && y0 >= my - 0.2 && x1 <= P.ancho - mx + 0.2 && y1 <= P.alto - my + 0.2, `${P.pdf} hoja ${n}: tinta de (${x0}, ${y0}) a (${x1}, ${y1}) mm, fuera de 184 × 250 centrado`);
      resumen.push(`${P.pdf} hoja ${n}: tinta en ${(x1 - x0).toFixed(1)} × ${(y1 - y0).toFixed(1)} mm, márgenes ${x0.toFixed(1)}/${(P.ancho - x1).toFixed(1)} mm (izq./dcha.) y ${y0.toFixed(1)}/${(P.alto - y1).toFixed(1)} mm (arriba/abajo)`);
      if (n === 2) {
        const q = leerQR(base + '.png');
        ok(q.zxing.length === 2 && q.zxing.every(([t, ec]) => t === P.qr && ec === 'M'), `${P.pdf}: QR (zxing) ${JSON.stringify(q.zxing)}`);
        ok(q.opencv.length === 2 && q.opencv.every(t => t === P.qr), `${P.pdf}: QR (OpenCV) ${JSON.stringify(q.opencv)}`);
        resumen.push(`${P.pdf}: QR → ${q.zxing.map(z => z[0] + ' (' + z[1] + ')').join(' y ')}`);
      }
    }
    await ctx.close();
  }

  // ---------- Capturas para Xavi ----------
  if (OUT) {
    fs.mkdirSync(OUT, { recursive: true });
    const tiras = [];
    for (const P of PAGINAS) {
      const ctx = await browser.newContext({ ...devices['iPhone 13'] });
      await ctx.route(/plausible\.io/, r => r.abort());
      const page = await ctx.newPage();
      await page.goto(BASE + '/' + P.ruta, { waitUntil: 'load' });
      await page.evaluate(cargarImagenes);
      await page.waitForTimeout(600);
      const f = path.join(TMP, P.lang + '-390-entera.png');
      await page.screenshot({ path: f, fullPage: true });
      tiras.push(f);
      await page.screenshot({ path: path.join(OUT, 'movil-390-' + P.lang + '-primer-pantallazo.jpg'), quality: 85 });
      await ctx.close();
      const pc = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await pc.route(/plausible\.io/, r => r.abort());
      const p2 = await pc.newPage();
      await p2.goto(BASE + '/' + P.ruta, { waitUntil: 'load' });
      await p2.evaluate(cargarImagenes);
      await p2.waitForTimeout(500);
      await p2.screenshot({ path: path.join(OUT, 'ordenador-1280-' + P.lang + '.jpg'), fullPage: true, quality: 85 });
      await pc.close();
    }
    // Hoja de contacto: las dos páginas enteras en el móvil, una al lado de la otra (a la mitad de escala).
    const py = 'import sys\nfrom PIL import Image\nims=[Image.open(f) for f in sys.argv[2:]]\nims=[i.resize((i.width//2, i.height//2), Image.LANCZOS) for i in ims]\n' +
      'W=sum(i.width for i in ims)+40*(len(ims)+1); H=max(i.height for i in ims)+80\nc=Image.new("RGB",(W,H),(235,230,220))\nx=40\n' +
      'for i in ims:\n  c.paste(i,(x,40)); x+=i.width+40\nc.save(sys.argv[1], quality=88)';
    execFileSync('python3', ['-I', '-c', py, path.join(OUT, 'hoja-contacto-movil-390.jpg')].concat(tiras));
    for (const [lang, ruta] of [['es', '/c/'], ['es-419', '/es-419/c/']]) {
      const ctx = await browser.newContext({ ...devices['iPhone 13'] });
      await ctx.route(/plausible\.io/, r => r.abort());
      const page = await ctx.newPage();
      await page.goto(BASE + ruta + '?utm_source=cole&utm_medium=papel&utm_campaign=cole', { waitUntil: 'load' });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, 'c-cole-390-' + lang + '.jpg'), quality: 85 });
      await ctx.close();
    }
  }

  await browser.close();
  console.log(resumen.join('\n'));
  console.log(`\n${pruebas} comprobaciones, ${fallos} fallos`);
  process.exit(fallos ? 1 : 0);
})();
