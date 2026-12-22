// Comprobaciones de las cartas por situación (22-dic-2026): /el-ratoncito-perez-no-ha-venido/,
// /diente-perdido-ratoncito-perez/, /se-ha-tragado-el-diente/ y sus versiones es-419.
// Uso: node tools/prueba_cartas_situacion.js <base> [dir-capturas]
//   base: http://127.0.0.1:8765 (jekyll build + python3 -m http.server 8765 en _site) o https://donbigotes.app
//   dir-capturas: si se da, guarda allí las capturas (móvil a 390, ordenador a 1280, el bloque nuevo de
//   /carta-para-imprimir/ y la impresión de las tres cartas de España en PDF).
// No manda nada a Plausible: corta las peticiones a plausible.io. Sale != 0 si algo falla.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = (process.argv[2] || 'http://127.0.0.1:8765').replace(/\/$/, '');
const OUT = process.argv[3];
const DOM = 'https://donbigotes.app/';
const PAISES = ['MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'US'];
// Página 3 (ES y es-419): ninguna afirmación de salud. Las tres del encargo y variantes parecidas.
const PROHIBIDAS = ['no pasa nada', 'no suele dar problemas', 'se expulsa', 'lo expulsa', 'sale solo', 'saldrá solo',
  'es inofensivo', 'no es peligroso', 'no hay peligro', 'sin peligro', 'no es grave', 'es normal tragar'];
const NOMBRE_LARGO = 'Maximiliano Alejandro Ro'; // 24 letras: el máximo del campo
const PAGINAS = [
  {
    "ruta": "el-ratoncito-perez-no-ha-venido/",
    "par": "es-419/el-raton-perez-no-vino/",
    "lang": "es",
    "title": "El Ratoncito Pérez no ha venido: qué decir y carta de disculpa",
    "desc": "¿Se os olvidó el diente anoche? Qué decirle a tu peque por la mañana y la carta de disculpa del Ratoncito Pérez con su nombre, lista para imprimir. Gratis.",
    "h1": "El Ratoncito Pérez no ha venido: qué decirle y la carta que lo arregla",
    "urgente": true,
    "nota": null,
    "ultima": "Gracias por esperarme{n}. Eres muy valiente… y muy paciente.",
    "campana": "no-vino"
  },
  {
    "ruta": "es-419/el-raton-perez-no-vino/",
    "par": "el-ratoncito-perez-no-ha-venido/",
    "lang": "es-419",
    "title": "El Ratón Pérez no vino: qué decir y su carta de disculpa",
    "desc": "¿Se les olvidó el diente anoche? Qué decirle a tu hijo o hija en la mañana y la carta de disculpa del Ratón de los Dientes (Ratón Pérez) con su nombre. Gratis.",
    "h1": "El Ratón Pérez no vino: qué decirle y la carta que lo arregla",
    "urgente": true,
    "nota": null,
    "ultima": "Gracias por esperarme{n}. Eres muy valiente… y muy paciente.",
    "campana": "no-vino-latam"
  },
  {
    "ruta": "diente-perdido-ratoncito-perez/",
    "par": "es-419/diente-perdido-raton-perez/",
    "lang": "es",
    "title": "Diente perdido: ¿viene el Ratoncito Pérez? Carta para imprimir",
    "desc": "Se le ha caído el diente y no aparece: en el cole, en el parque o por el desagüe. Qué decirle y la carta del Ratoncito Pérez que lo deja apuntado igual. Gratis.",
    "h1": "Se ha perdido el diente: el Ratoncito Pérez viene igual",
    "urgente": false,
    "nota": null,
    "ultima": "Eres muy valiente{n}.",
    "campana": "diente-perdido"
  },
  {
    "ruta": "es-419/diente-perdido-raton-perez/",
    "par": "diente-perdido-ratoncito-perez/",
    "lang": "es-419",
    "title": "Diente perdido: ¿viene el Ratón Pérez? Carta para imprimir",
    "desc": "Se le cayó el diente y no aparece: en la escuela, el parque o el desagüe. Qué decirle y la carta del Ratón de los Dientes (Ratón Pérez) que lo deja anotado.",
    "h1": "Se perdió el diente: el Ratón Pérez viene igual",
    "urgente": false,
    "nota": null,
    "ultima": "Eres muy valiente{n}.",
    "campana": "diente-perdido-latam"
  },
  {
    "ruta": "se-ha-tragado-el-diente/",
    "par": "es-419/se-trago-el-diente/",
    "lang": "es",
    "title": "Se ha tragado el diente: ¿viene el Ratoncito Pérez? Su carta",
    "desc": "Se le ha caído comiendo o durmiendo y se lo ha tragado. Qué decirle para que no se disguste y la carta del Ratoncito Pérez con su nombre, lista para imprimir.",
    "h1": "Se ha tragado el diente: el Ratoncito Pérez viene igual",
    "urgente": false,
    "nota": "Esta página habla del Ratoncito, no de salud. Si tienes cualquier duda, consulta con su pediatra.",
    "ultima": "Eres muy valiente{n}.",
    "campana": "tragado"
  },
  {
    "ruta": "es-419/se-trago-el-diente/",
    "par": "se-ha-tragado-el-diente/",
    "lang": "es-419",
    "title": "Se tragó el diente: ¿viene el Ratón Pérez? Su carta para imprimir",
    "desc": "Se le cayó comiendo o durmiendo y se lo tragó. Qué decirle para que no se ponga triste y la carta del Ratón de los Dientes (Ratón Pérez) con su nombre. Gratis.",
    "h1": "Se tragó el diente: el Ratón Pérez viene igual",
    "urgente": false,
    "nota": "Esta página habla del Ratón Pérez, no de salud. Si tienes cualquier duda, consulta con su pediatra.",
    "ultima": "Eres muy valiente{n}.",
    "campana": "tragado-latam"
  }
];

let fallos = 0, pruebas = 0;
function ok(cond, msg) { pruebas++; if (!cond) { fallos++; console.log('FALLO  ' + msg); } }
const norm = s => (s || '').replace(/\s+/g, ' ').trim();
const conNombre = (t, n) => t.replace('{n}', n ? ', ' + n : '');
function hojas(pdf) { return (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length; }

async function contexto(browser, ancho, escala) {
  const ctx = await browser.newContext({ viewport: { width: ancho, height: ancho < 600 ? 844 : 900 }, deviceScaleFactor: escala || 1 });
  // Nada sale a Plausible desde las pruebas: se corta la petición del script.
  await ctx.route(/plausible\.io/, r => r.abort());
  return ctx;
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await contexto(browser, 390);
  const page = await ctx.newPage();
  const errores = [];
  page.on('pageerror', e => errores.push(e.message));

  for (const P of PAGINAS) {
    const url = BASE + '/' + P.ruta;
    const et = P.ruta;
    const r = await page.goto(url, { waitUntil: 'networkidle' });
    ok(r && r.status() === 200, `${et}: responde ${r && r.status()}`);

    // Título, descripción, H1, canonical y hreflang
    const m = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name=description]').content,
      h1: document.querySelector('h1').textContent,
      h1s: document.querySelectorAll('h1').length,
      lang: document.documentElement.lang,
      canonical: document.querySelector('link[rel=canonical]').href,
      alts: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(l => [l.hreflang, l.href]),
      region: document.querySelector('.enlace-region a') && document.querySelector('.enlace-region a').getAttribute('href'),
    }));
    ok(m.title === P.title, `${et}: title «${m.title}»`);
    ok(m.title.length <= 65, `${et}: title de ${m.title.length} caracteres`);
    ok(m.desc === P.desc, `${et}: description «${m.desc}»`);
    ok(m.desc.length <= 160, `${et}: description de ${m.desc.length} caracteres`);
    ok(norm(m.h1) === P.h1 && m.h1s === 1, `${et}: H1 «${m.h1}» (${m.h1s})`);
    ok(m.lang === P.lang, `${et}: lang ${m.lang}`);
    ok(m.canonical === DOM + P.ruta, `${et}: canonical ${m.canonical}`);
    const es = P.lang === 'es' ? P.ruta : P.par, la = P.lang === 'es' ? P.par : P.ruta;
    const esperado = [['es', DOM + es], ['es-419', DOM + la], ['x-default', DOM + es]].concat(PAISES.map(p => ['es-' + p, DOM + la]));
    ok(JSON.stringify(m.alts) === JSON.stringify(esperado), `${et}: hreflang distinto del esperado`);
    ok(m.region === '/' + P.par, `${et}: enlace de región a ${m.region}`);
    if (P.lang === 'es-419') ok(/Ratón de los Dientes/.test(m.title + m.desc), `${et}: sin «Ratón de los Dientes» en título ni descripción`);

    // FAQPage idéntico al texto visible
    const faq = await page.evaluate(() => {
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent)).find(j => j['@type'] === 'FAQPage');
      const vis = [...document.querySelectorAll('.faq details')].map(d => [d.querySelector('summary').textContent, d.querySelector('p').textContent]);
      return { ld: ld ? ld.mainEntity.map(q => [q.name, q.acceptedAnswer.text]) : null, vis };
    });
    ok(faq.ld && faq.ld.length === 3, `${et}: FAQPage con ${faq.ld && faq.ld.length} preguntas`);
    ok(JSON.stringify(faq.ld) === JSON.stringify(faq.vis.map(([q, a]) => [norm(q), norm(a)])), `${et}: FAQPage distinto del texto visible`);
    ok(faq.vis.every(([q, a]) => q === norm(q) && a === norm(a)), `${et}: FAQ visible con espacios de más`);

    // Sin nombre: «¡Hola!», el cierre sin coma y ningún «{nombre}»
    const saludo = () => page.$eval('.cs-saludo', e => e.textContent);
    const ultima = () => page.$eval('.cs-cuerpo p:last-child', e => e.textContent);
    const textoCarta = () => page.$eval('.carta-sit', e => e.textContent);
    ok(await saludo() === '¡Hola!', `${et}: sin nombre, el saludo es «${await saludo()}»`);
    ok(norm(await ultima()) === conNombre(P.ultima, ''), `${et}: sin nombre, la última línea es «${norm(await ultima())}»`);
    let t = await textoCarta();
    ok(!/[{}]|nombre\}|\s,|,\s*[.!]/.test(t), `${et}: sin nombre queda «{nombre}» o una coma suelta`);
    ok(await page.$('.cs-urgente') !== null === P.urgente, `${et}: marca «AVISO URGENTE» ${P.urgente ? 'ausente' : 'de más'}`);
    if (P.urgente) ok(norm(await page.$eval('.cs-urgente', e => e.textContent)) === 'AVISO URGENTE', `${et}: texto de la marca`);
    // Correcciones del 22-dic: sello sin «Diente recibido» (el de la cabecera de carta para imprimir, en
    // tinta azul y del tamaño de antes), título del bloque de la app «para esta noche» y, en «diente
    // perdido», el paso 1 «le pasa a muchos niños» (la carta no cambia).
    const sello = await page.$eval('.carta-sit .cs-sello', e => ({ tag: e.tagName.toLowerCase(), txt: e.textContent, w: e.getBoundingClientRect().width, h: e.getBoundingClientRect().height, tinta: e.querySelector('[fill="#33296f"]') !== null }));
    const oficina = P.lang === 'es' ? 'OFICINA DEL RATONCITO PÉREZ' : 'OFICINA DEL RATÓN PÉREZ';
    ok(sello.tag === 'svg' && sello.txt.indexOf(oficina) >= 0 && sello.txt.indexOf('DESDE 1894') >= 0 && !/recibido/i.test(sello.txt) && sello.tinta, `${et}: sello ${JSON.stringify(sello)}`);
    ok(Math.abs(sello.w - sello.h) < 1 && sello.w > 60 && sello.w <= 104, `${et}: tamaño del sello ${sello.w}×${sello.h}`);
    ok(!/recibido/i.test(await page.$eval('.carta-sit', e => e.innerHTML.replace(/<!--[\s\S]*?-->/g, ''))), `${et}: la carta dice «recibido»`);
    ok(norm(await page.$eval('#cta-app h2', e => e.textContent)) === 'Para esta noche, la app Don Bigotes', `${et}: título del bloque de la app`);
    if (/perdido/.test(P.ruta)) {
      const paso1 = norm(await page.$eval('.sit-pasos li', e => e.textContent));
      ok(paso1 === (P.lang === 'es' ? 'Tranquilízale: no ha hecho nada mal, le pasa a muchos niños.' : 'Calma sus nervios: no hizo nada malo, le pasa a muchos niños.'), `${et}: paso 1 «${paso1}»`);
    }
    const nota = await page.$('.sit-nota');
    ok((nota !== null) === (P.nota !== null), `${et}: nota del pediatra ${P.nota ? 'ausente' : 'de más'}`);
    if (P.nota) ok(norm(await nota.textContent()) === P.nota, `${et}: nota «${norm(await nota.textContent())}»`);

    // Al escribir el nombre: ninguna petición de red, el nombre en vivo y en rojo en el saludo
    const peticiones = [];
    const anota = req => peticiones.push(req.url());
    page.on('request', anota);
    await page.click('#nombre');
    await page.keyboard.type('martina', { delay: 15 });
    await page.waitForTimeout(400);
    ok(await saludo() === '¡Hola, Martina!', `${et}: con nombre, el saludo es «${await saludo()}»`);
    ok(await page.$eval('.cs-saludo .cs-nombre', e => e.textContent) === 'Martina', `${et}: el nombre del saludo no va en rojo`);
    ok(norm(await ultima()) === conNombre(P.ultima, 'Martina'), `${et}: con nombre, la última línea es «${norm(await ultima())}»`);
    // Un nombre con HTML se ve como texto
    await page.fill('#nombre', '<b>Leo</b><img src=x onerror=alert(1)>');
    await page.waitForTimeout(200);
    const html = await page.evaluate(() => ({ b: document.querySelectorAll('.carta-sit b, .carta-sit img[src="x"]').length, s: document.querySelector('.cs-saludo').textContent }));
    ok(html.b === 0 && html.s.indexOf('<b>Leo</b>') > 0, `${et}: un nombre con <b> no se ve como texto («${html.s}», ${html.b} elementos)`);
    // Vuelta a vacío: otra vez sin coma
    await page.fill('#nombre', '   ');
    await page.waitForTimeout(150);
    ok(await saludo() === '¡Hola!', `${et}: con solo espacios, el saludo es «${await saludo()}»`);
    page.off('request', anota);
    ok(peticiones.length === 0, `${et}: peticiones de red al escribir el nombre: ${peticiones.join(', ')}`);
    ok(await page.evaluate(() => { try { return localStorage.length + sessionStorage.length; } catch (e) { return 0; } }) === 0, `${et}: algo en el almacenamiento del navegador`);
    ok(await page.$eval('#nombre', e => e.getAttribute('autocomplete')) === 'off', `${et}: el campo no lleva autocomplete="off"`);

    // Textos prohibidos: nada de «en la app» en el contenido (fuera de cabecera y pie) ni salud en la página 3
    const contenido = await page.evaluate(() => [...document.querySelectorAll('.sit-hero, main')].map(e => e.innerText).join('\n').toLowerCase());
    ok(contenido.indexOf('en la app') < 0, `${et}: aparece «en la app» en el contenido`);
    ok(!/€|euro|moneda|dinero|monedita|peso|dólar/.test(await textoCarta()), `${et}: la carta menciona dinero`);
    if (/tragado|trago/.test(P.ruta)) for (const f of PROHIBIDAS) ok(contenido.indexOf(f) < 0, `${et}: frase prohibida «${f}»`);

    // Enlaces a las otras dos situaciones y a la carta normal; bloque de la app con su campaña
    const enl = await page.$$eval('.sit-otras a', as => as.map(a => a.getAttribute('href')));
    const otras = PAGINAS.filter(x => x.lang === P.lang && x.ruta !== P.ruta).map(x => '/' + x.ruta);
    const normal = P.lang === 'es' ? '/carta-para-imprimir/' : '/es-419/carta-para-imprimir/';
    ok(JSON.stringify(enl.slice().sort()) === JSON.stringify(otras.concat([normal]).sort()), `${et}: enlaces a otras noches ${enl}`);
    const play = await page.$eval('#cta-app a[href*="play.google.com"]', a => decodeURIComponent(a.href));
    ok(play.indexOf('utm_campaign=' + P.campana + (P.lang === 'es-419' ? '&hl=es_419' : '')) > 0 && play.indexOf('utm_medium=web-contenido') > 0, `${et}: enlace de Play ${play}`);

    // Sin scroll horizontal (390 y 360) y sin errores de JavaScript
    ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 390, `${et}: scroll horizontal a 390`);
    await page.setViewportSize({ width: 360, height: 800 });
    ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 360, `${et}: scroll horizontal a 360`);
    await page.setViewportSize({ width: 390, height: 844 });

    // Impresión: solo la carta y en una hoja, en A4 y en Carta, con el nombre más largo
    await page.fill('#nombre', NOMBRE_LARGO);
    await page.emulateMedia({ media: 'print' });
    const vis = await page.evaluate(() => {
      const v = s => { const e = document.querySelector(s); return !!e && e.getBoundingClientRect().height > 0; };
      return { carta: v('.carta-sit'), cab: v('.db-cab'), pie: v('.db-pie'), h1: v('h1'), boton: v('#imprimir'), campo: v('#nombre'), app: v('#cta-app'), faq: v('.faq') };
    });
    ok(vis.carta && !vis.cab && !vis.pie && !vis.h1 && !vis.boton && !vis.campo && !vis.app && !vis.faq, `${et}: al imprimir sale algo más que la carta ${JSON.stringify(vis)}`);
    // media: null y no 'screen': con 'screen', page.pdf() imprime con el CSS de pantalla.
    await page.emulateMedia({ media: null });
    for (const formato of ['A4', 'Letter']) {
      const pdf = await page.pdf({ format: formato });
      ok(hojas(pdf) === 1, `${et}: al imprimir en ${formato} salen ${hojas(pdf)} hojas`);
    }
    await page.fill('#nombre', '');
  }

  // /carta-para-imprimir/ y su es-419: el bloque con las tres situaciones
  for (const [ruta, lang] of [['/carta-para-imprimir/', 'es'], ['/es-419/carta-para-imprimir/', 'es-419']]) {
    await page.goto(BASE + ruta, { waitUntil: 'networkidle' });
    const enl = await page.$$eval('a.chip', as => as.map(a => a.getAttribute('href')));
    for (const P of PAGINAS.filter(x => x.lang === lang)) ok(enl.indexOf('/' + P.ruta) >= 0, `${ruta}: falta el enlace a /${P.ruta}`);
  }
  ok(errores.length === 0, `errores de JavaScript: ${errores.join(' | ')}`);

  // Capturas
  if (OUT) {
    fs.mkdirSync(OUT, { recursive: true });
    const nom = P => P.ruta.replace(/\/$/, '').replace(/\//g, '_');
    const movil = await contexto(browser, 390, 2), orden = await contexto(browser, 1280, 1);
    for (const [c, sufijo] of [[movil, '390'], [orden, '1280']]) {
      const p = await c.newPage();
      for (const P of PAGINAS) {
        await p.goto(BASE + '/' + P.ruta, { waitUntil: 'networkidle' });
        await p.fill('#nombre', 'Martina');
        await p.evaluate(() => document.fonts.ready);
        await p.screenshot({ path: path.join(OUT, `${nom(P)}-${sufijo}.jpg`), fullPage: true, type: 'jpeg', quality: 78 });
      }
      await p.close();
    }
    const p = await movil.newPage();
    for (const P of PAGINAS.filter(x => x.lang === 'es')) {
      await p.goto(BASE + '/' + P.ruta, { waitUntil: 'networkidle' });
      await p.fill('#nombre', 'Martina');
      await p.evaluate(() => document.fonts.ready);
      await p.pdf({ path: path.join(OUT, `impresion-${nom(P)}.pdf`), format: 'A4' });
    }
    for (const ruta of ['/carta-para-imprimir/', '/es-419/carta-para-imprimir/']) {
      await p.goto(BASE + ruta, { waitUntil: 'networkidle' });
      const s = await p.$('a.chip[href*="no-"]');
      const sec = await s.evaluateHandle(e => e.closest('section'));
      await sec.asElement().screenshot({ path: path.join(OUT, `bloque-${ruta.replace(/^\/|\/$/g, '').replace(/\//g, '_')}.jpg`), type: 'jpeg', quality: 85 });
    }
    await movil.close(); await orden.close();
  }

  await browser.close();
  console.log(`${pruebas} comprobaciones, ${fallos} fallos`);
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
