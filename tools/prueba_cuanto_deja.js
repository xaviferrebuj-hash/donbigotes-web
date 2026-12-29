// Comprobaciones de «¿Cuánto deja el Ratoncito Pérez?» (28-dic-2026): /cuanto-deja-el-ratoncito-perez/,
// /es-419/cuanto-deja-el-raton-perez/ y los enlaces que les llegan desde las páginas hermanas.
// Uso: node tools/prueba_cuanto_deja.js <base> [dir-capturas]
//   base: http://127.0.0.1:8765 (jekyll build + python3 -m http.server 8765 en _site) o https://donbigotes.app
//   dir-capturas: si se da, guarda allí las capturas (móvil a 390 ×2 y ordenador a 1280, y los enlaces nuevos
//   de las páginas hermanas).
// No manda nada a Plausible: corta las peticiones a plausible.io. Sale != 0 si algo falla.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = (process.argv[2] || 'http://127.0.0.1:8765').replace(/\/$/, '');
const OUT = process.argv[3];
const DOM = 'https://donbigotes.app/';
const PAISES = ['MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'US'];
const FUENTE = 'https://www.deltadental.com/about-us/press-center/2026-press-releases/the-tooth-fairy-gives-kids-a-raise/';
// Ni «oficial» ni «auténtico», ni miedo, castigos o cepillado como condición, ni recomendar una cantidad.
const PROHIBIDAS = [/oficial/i, /aut[eé]ntic/i, /verdader/i, /castig/i, /cepill/i, /si no te/i, /recomend/i,
  /lo correcto es/i, /la cantidad correcta es/i];
// Un importe: número seguido de moneda o porcentaje.
const IMPORTE = /\d[\d.,]*\s*(€|euros?|d[oó]lares|pesos|MX\$|ARS|COP|CLP|US\$|%)/i;
const TELEFONO = /(?:\+\d{1,3}[\s.-]?)?(?:\d[\s.-]?){9,}/;
const PAGINAS = [
  {
    ruta: 'cuanto-deja-el-ratoncito-perez/', par: 'es-419/cuanto-deja-el-raton-perez/', lang: 'es',
    title: '¿Cuánto deja el Ratoncito Pérez por un diente? Datos e ideas',
    desc: '¿Cuánto deja el Ratoncito Pérez? Cada familia, lo que quiere. Qué dicen los datos, por qué no conviene subir la cifra e ideas que no son dinero. Carta gratis.',
    h1: '¿Cuánto deja el Ratoncito Pérez por un diente?',
    sinEncuesta: 'En España no hay ninguna encuesta fiable',
    crear: '/#crear', campana: 'cuanto-deja', ct: 'web-otras',
    otras: ['/primer-diente/', '/el-ratoncito-perez-no-ha-venido/', '/el-ratoncito-perez-existe/', '/certificado-raton-perez/'],
    paises: []
  },
  {
    ruta: 'es-419/cuanto-deja-el-raton-perez/', par: 'cuanto-deja-el-ratoncito-perez/', lang: 'es-419',
    title: '¿Cuánto deja el Ratón Pérez por un diente? Datos e ideas',
    desc: 'Cuánto deja el Ratón Pérez en México, Argentina, Colombia y Chile: qué dicen los datos, por qué no subir la cifra e ideas que no son dinero. Carta gratis.',
    h1: '¿Cuánto deja el Ratón Pérez por un diente?',
    sinEncuesta: 'No hay ninguna encuesta confiable',
    crear: '/es-419/#crear', campana: 'cuanto-deja-latam', ct: 'web-419',
    otras: ['/es-419/primer-diente/', '/es-419/el-raton-perez-no-vino/', '/es-419/el-ratoncito-perez-existe/', '/es-419/certificado-raton-perez/'],
    paises: [['mexico', 'México', 'pesos mexicanos (MX$)'], ['argentina', 'Argentina', 'pesos argentinos (ARS)'],
             ['colombia', 'Colombia', 'pesos colombianos (COP)'], ['chile', 'Chile', 'pesos chilenos (CLP)']]
  }
];
// Enlaces nuevos en las páginas hermanas: [ruta, destino, ¿dentro del FAQPage?]
const HERMANAS = [
  ['cuando-se-caen-los-dientes-de-leche/', '/cuanto-deja-el-ratoncito-perez/', true],
  ['es-419/cuando-se-caen-los-dientes-de-leche/', '/es-419/cuanto-deja-el-raton-perez/', true],
  ['primer-diente/', '/cuanto-deja-el-ratoncito-perez/', false],
  ['es-419/primer-diente/', '/es-419/cuanto-deja-el-raton-perez/', false]
];

let fallos = 0, pruebas = 0;
function ok(cond, msg) { pruebas++; if (!cond) { fallos++; console.log('FALLO  ' + msg); } }
const norm = s => (s || '').replace(/\s+/g, ' ').trim();

async function contexto(browser, ancho, escala) {
  const ctx = await browser.newContext({ viewport: { width: ancho, height: ancho < 600 ? 844 : 900 }, deviceScaleFactor: escala || 1 });
  await ctx.route(/plausible\.io/, r => r.abort());
  return ctx;
}

// FAQ visible frente a FAQPage: mismas preguntas y respuestas, literales.
async function faqIgual(page) {
  return page.evaluate(() => {
    const n = s => (s || '').replace(/\s+/g, ' ').trim();
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent));
    const faq = ld.find(j => j['@type'] === 'FAQPage');
    const vis = [...document.querySelectorAll('.faq details')].map(d => [n(d.querySelector('summary').textContent),
      n((d.querySelector('.ans') || d.querySelector('p')).textContent)]);
    const json = faq ? faq.mainEntity.map(q => [n(q.name), n(q.acceptedAnswer.text)]) : [];
    return { vis, json, ld: ld.length };
  });
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await contexto(browser, 390);
  const page = await ctx.newPage();
  const errores = [];
  page.on('pageerror', e => errores.push(e.message));
  const peticiones = [];
  page.on('request', r => peticiones.push(r.url()));

  for (const P of PAGINAS) {
    const url = BASE + '/' + P.ruta, et = P.ruta;
    peticiones.length = 0;
    const r = await page.goto(url, { waitUntil: 'networkidle' });
    ok(r && r.status() === 200, `${et}: responde ${r && r.status()}`);

    const m = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name=description]').content,
      ogt: document.querySelector('meta[property="og:title"]').content,
      ogd: document.querySelector('meta[property="og:description"]').content,
      h1: document.querySelector('h1').textContent,
      h1s: document.querySelectorAll('h1').length,
      lang: document.documentElement.lang,
      canonical: document.querySelector('link[rel=canonical]').href,
      alts: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(l => [l.hreflang, l.href]),
      region: document.querySelector('.enlace-region a') && document.querySelector('.enlace-region a').getAttribute('href'),
      respuesta: document.querySelector('.sit-respuesta').textContent,
      fecha: document.querySelector('.fecha-actualizacion').textContent,
      mod: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'].find(x => x['@type'] === 'WebPage').dateModified,
      texto: document.querySelector('.sit-hero').innerText + '\n' + document.querySelector('main').innerText,
      html: document.documentElement.outerHTML,
      hrefs: [...document.querySelectorAll('main a[href]')].map(a => a.getAttribute('href')),
      cta: [...document.querySelectorAll('#cta-app a[href]')].map(a => a.href).join(' '),
      fuente: [...document.querySelectorAll('.cd-fuente a')].map(a => a.href),
      fuenteTxt: (document.querySelector('.cd-fuente') || {}).textContent || '',
      baro: document.querySelectorAll('.pc-baro, #pcPantalla').length,
      genJs: [...document.querySelectorAll('script[src]')].some(s => /carta-gen\.js/.test(s.src)),
      imgs: [...document.querySelectorAll('main img')].map(i => [i.getAttribute('src'), i.naturalWidth]),
      scroll: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      importes: [...document.querySelectorAll('main p, main li')].filter(e => !e.closest('#cta-app'))
        .map(e => [e.textContent.replace(/\s+/g, ' '), !!e.closest('.cd-dato') && /Estados Unidos/.test(e.closest('.cd-dato').textContent), /Estados Unidos/.test(e.textContent)]),
      paises: [...document.querySelectorAll('.cd-dato h3[id]')].map(h => [h.id, h.textContent, h.closest('.cd-dato').textContent.replace(/\s+/g, ' ')]),
      indice: [...document.querySelectorAll('.cd-paises a')].map(a => a.getAttribute('href')),
    }));
    ok(m.title === P.title && m.ogt === P.title, `${et}: title / og:title «${m.title}»`);
    ok(m.title.length <= 65, `${et}: title de ${m.title.length} caracteres`);
    ok(m.desc === P.desc && m.ogd === P.desc, `${et}: description / og:description «${m.desc}»`);
    ok(m.desc.length <= 160, `${et}: description de ${m.desc.length} caracteres`);
    ok(norm(m.h1) === P.h1 && m.h1s === 1, `${et}: H1 «${m.h1}» (${m.h1s})`);
    ok(m.lang === P.lang, `${et}: lang ${m.lang}`);
    ok(m.canonical === DOM + P.ruta, `${et}: canonical ${m.canonical}`);
    const es = P.lang === 'es' ? P.ruta : P.par, la = P.lang === 'es' ? P.par : P.ruta;
    const esperado = [['es', DOM + es], ['es-419', DOM + la], ['x-default', DOM + es]].concat(PAISES.map(p => ['es-' + p, DOM + la]));
    ok(JSON.stringify(m.alts) === JSON.stringify(esperado), `${et}: hreflang distinto del esperado`);
    ok(m.region === '/' + P.par, `${et}: enlace a la otra región ${m.region}`);

    // Respuesta directa: dos o tres frases, sin cantidad recomendada, con la carta.
    const frases = norm(m.respuesta).split(/(?<=[.!?])\s+/).filter(Boolean);
    ok(frases.length >= 2 && frases.length <= 3, `${et}: la respuesta tiene ${frases.length} frases`);
    ok(/no existe ninguna encuesta/.test(m.respuesta), `${et}: la respuesta no dice que no hay encuesta`);
    ok(/la carta con su nombre/.test(m.respuesta), `${et}: la respuesta no lleva a la carta`);
    ok(m.texto.includes(P.sinEncuesta), `${et}: falta «${P.sinEncuesta}»`);

    // Cifras: solo las de Estados Unidos, dentro de su caja o diciendo «Estados Unidos», y con la fuente enlazada.
    for (const [t, enCaja, diceEEUU] of m.importes) {
      if (IMPORTE.test(t)) ok(enCaja || diceEEUU, `${et}: importe fuera del dato de Estados Unidos: «${t.slice(0, 90)}»`);
    }
    ok(m.fuente.includes(FUENTE), `${et}: falta el enlace a la fuente original de Delta Dental`);
    ok(/25 de febrero de 2026/.test(m.fuenteTxt) && /5 al 15 de enero de 2026/.test(m.fuenteTxt) && /1\.000/.test(m.fuenteTxt),
      `${et}: la fuente no lleva fecha, campo y muestra`);
    ok(!/4,96|3,64/.test(m.texto), `${et}: aparece la conversión a euros de la tabla de Delta Dental`);

    // Sin Barómetro en la página (la política lo ata a «tras crear la carta») y sin frases prohibidas.
    ok(m.baro === 0 && !m.genJs && !/Barómetro/i.test(m.texto), `${et}: la página lleva la pregunta del Barómetro`);
    for (const re of PROHIBIDAS) ok(!re.test(m.texto), `${et}: aparece ${re}`);
    ok(!TELEFONO.test(m.texto) && !/tel:|wa\.me|whatsapp/i.test(m.html), `${et}: hay un teléfono o WhatsApp`);

    // FAQ visible = FAQPage, 4 a 6 preguntas.
    const f = await faqIgual(page);
    ok(f.vis.length >= 4 && f.vis.length <= 6, `${et}: ${f.vis.length} preguntas`);
    ok(JSON.stringify(f.vis) === JSON.stringify(f.json), `${et}: FAQPage distinto del texto visible`);
    ok(m.mod === '2026-12-28' && /28 de diciembre de 2026/.test(m.fecha), `${et}: fecha ${m.mod} / ${m.fecha}`);

    // Enlaces: carta gratis, hermanas, app con su campaña.
    ok(m.hrefs.includes(P.crear), `${et}: falta el enlace a la carta gratis ${P.crear}`);
    for (const o of P.otras) {
      ok(m.hrefs.includes(o), `${et}: falta el enlace a ${o}`);
      const ro = await page.request.get(BASE + o);
      ok(ro.status() === 200, `${et}: ${o} responde ${ro.status()}`);
    }
    ok(new RegExp('utm_campaign%3D' + P.campana + '(?![a-z0-9-])').test(m.cta), `${et}: la campaña de Play no es ${P.campana}`);
    ok(m.cta.includes('ct=' + P.ct + '&'), `${et}: el ct de App Store no es ${P.ct}`);
    ok(m.imgs.length > 0 && m.imgs.every(([, w]) => w > 0), `${et}: alguna imagen no carga ${JSON.stringify(m.imgs)}`);

    // Países (es-419): un apartado con ancla por país, en su moneda, sin cifra.
    if (P.paises.length) {
      ok(JSON.stringify(m.indice) === JSON.stringify(P.paises.map(p => '#' + p[0])), `${et}: índice de países ${m.indice}`);
      for (const [id, nombre, moneda] of P.paises) {
        const s = m.paises.find(p => p[0] === id);
        ok(s && s[1] === nombre, `${et}: falta el apartado #${id}`);
        ok(s && s[2].includes('No hay ninguna encuesta confiable en ' + nombre), `${et}: #${id} no dice que no hay encuesta`);
        ok(s && s[2].includes(moneda), `${et}: #${id} no nombra ${moneda}`);
        ok(s && !IMPORTE.test(s[2]), `${et}: #${id} lleva una cifra`);
      }
    }

    // Red: nada sale a terceros salvo el script de Plausible (cortado), y nada se guarda.
    const fuera = peticiones.filter(u => !u.startsWith(BASE) && !/plausible\.io/.test(u));
    ok(fuera.length === 0, `${et}: peticiones a terceros ${fuera.join(' ')}`);
    const guardado = await page.evaluate(() => { try { return localStorage.length + sessionStorage.length; } catch (e) { return 0; } });
    ok(guardado === 0, `${et}: guarda ${guardado} claves`);

    // Sin scroll horizontal a 360 y 390.
    for (const w of [360, 390]) {
      await page.setViewportSize({ width: w, height: 844 });
      const sc = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      ok(sc <= 0, `${et}: scroll horizontal de ${sc}px a ${w}`);
    }

    // Al imprimir, el texto sale (el @media print de carta-situacion.css no aplica a .cd-main).
    await page.emulateMedia({ media: 'print' });
    const imp = await page.evaluate(() => getComputedStyle(document.querySelector('#datos')).display);
    ok(imp !== 'none', `${et}: al imprimir se oculta el texto`);
    await page.emulateMedia({ media: 'screen' });

    // «Crear la carta gratis»: un solo evento, el de siempre, y lleva al generador.
    await page.goto(url, { waitUntil: 'networkidle' });
    const antes = await page.evaluate(() => (window.plausible.q || []).map(a => a[0]));
    ok(antes.length === 0, `${et}: eventos sin tocar nada: ${antes}`);
    await page.click('.cd-crear', { noWaitAfter: true });
    const q = await page.evaluate(() => (window.plausible.q || []).map(a => a[0]));
    ok(JSON.stringify(q) === '["Crear carta - clic"]', `${et}: eventos al crear la carta: ${JSON.stringify(q)}`);
    // La home quita el #crear de la barra al abrir el generador: se comprueba que se abre.
    const home = BASE + P.crear.replace('#crear', '');
    await page.waitForURL(u => u.toString().startsWith(home), { timeout: 3000 }).catch(() => {});
    await page.waitForSelector('#gen.open', { timeout: 5000 }).catch(() => {});
    ok(page.url().replace('#crear', '') === home && await page.locator('#gen.open').count() === 1,
      `${et}: «Crear la carta gratis» no abre el generador (${page.url()})`);
  }

  // Páginas hermanas: el enlace nuevo, y en «¿Cuándo se caen…?» el FAQPage sigue siendo literal.
  for (const [ruta, destino, enFaq] of HERMANAS) {
    const r = await page.goto(BASE + '/' + ruta, { waitUntil: 'networkidle' });
    ok(r && r.status() === 200, `${ruta}: responde ${r && r.status()}`);
    const n = await page.locator(`main a[href="${destino}"], section a[href="${destino}"]`).count();
    ok(n === 1, `${ruta}: ${n} enlaces a ${destino}`);
    if (enFaq) {
      const f = await faqIgual(page);
      ok(f.vis.length > 0 && JSON.stringify(f.vis) === JSON.stringify(f.json), `${ruta}: FAQPage distinto del texto visible`);
    }
    if (OUT) {
      fs.mkdirSync(OUT, { recursive: true });
      const a = page.locator(`a[href="${destino}"]`).first();
      const d = await a.evaluateHandle(e => e.closest('details') || e.closest('p'));
      await d.evaluate(e => { if (e.tagName === 'DETAILS') e.open = true; e.scrollIntoView({ block: 'center' }); });
      await d.asElement().screenshot({ path: path.join(OUT, 'enlace-' + ruta.replace(/\/$/, '').replace(/\//g, '-') + '.png') });
    }
  }
  ok(errores.length === 0, 'errores JS: ' + errores.join(' | '));
  await ctx.close();

  // Capturas: móvil a 390 (×2) y ordenador a 1280, páginas enteras.
  if (OUT) {
    for (const [ancho, escala, suf] of [[390, 2, '390'], [1280, 1, '1280']]) {
      const c = await contexto(browser, ancho, escala);
      const p = await c.newPage();
      for (const P of PAGINAS) {
        await p.goto(BASE + '/' + P.ruta, { waitUntil: 'networkidle' });
        await p.evaluate(() => document.querySelectorAll('.faq details').forEach(d => { d.open = true; }));
        await p.screenshot({ path: path.join(OUT, (P.lang === 'es' ? 'es' : 'es419') + '-' + suf + '.jpg'), fullPage: true, type: 'jpeg', quality: 80 });
      }
      await c.close();
    }
  }
  await browser.close();
  console.log(`\n${pruebas} comprobaciones, ${fallos} fallos`);
  process.exit(fallos ? 1 : 0);
})();
