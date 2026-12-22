// Comprobaciones de /c/ y /es-419/c/ (aterrizaje de lo que comparte la app, 21-dic-2026).
// 22-dic-2026: titular «cole» (QR del justificante del diente en clase, utm_source=cole&utm_medium=papel&utm_campaign=cole).
// Uso: node tools/prueba_aterrizaje_c.js <base> [dir-capturas]
//   base: http://127.0.0.1:8765 (jekyll build + python3 -m http.server en _site) o https://donbigotes.app
// No manda nada a Plausible: corta las peticiones a plausible.io. Sale != 0 si algo falla.
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8765';
const OUT = process.argv[3];
const fs = require('fs');

const UA = {
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  ordenador: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
};

const ESPERADO = {
  es: {
    general: ['Te han enseñado una carta del Ratoncito Pérez.', 'La de tu peque, con su nombre, en un minuto.'],
    pillado: ['Te han enseñado al Ratoncito Pérez pillado en casa de otra familia.', 'Empieza por la carta de tu peque: con su nombre, en un minuto.'],
    diploma: ['Te han enseñado el Diploma de Valentía del Ratoncito Pérez.', 'Empieza por la carta de tu peque: con su nombre, en un minuto.'],
    video: ['Te han enseñado un vídeo desde la Oficina del Ratoncito Pérez.', 'Empieza por la carta de tu peque: con su nombre, en un minuto.'],
    pergamino: ['Te han enseñado la Proclama de Cumpleaños del Ratoncito Pérez.', 'Y cuando se le caiga un diente, su carta: con su nombre, en un minuto.'],
    cole: ['Hoy se le ha caído un diente en el cole.', 'Esta noche, la carta del Ratoncito con su nombre, en un minuto.'],
  },
  'es-419': {
    general: ['Te enseñaron una carta del Ratón Pérez.', 'La de tu hijo o hija, con su nombre, en un minuto.'],
    pillado: ['Te enseñaron al Ratón Pérez sorprendido en casa de otra familia.', 'Empieza por la carta de tu hijo o hija: con su nombre, en un minuto.'],
    diploma: ['Te enseñaron el Diploma de Valentía del Ratón Pérez.', 'Empieza por la carta de tu hijo o hija: con su nombre, en un minuto.'],
    video: ['Te enseñaron un video desde la Oficina del Ratón Pérez.', 'Empieza por la carta de tu hijo o hija: con su nombre, en un minuto.'],
    pergamino: ['Te enseñaron la Proclama de Cumpleaños del Ratón Pérez.', 'Y cuando se le caiga un diente, su carta: con su nombre, en un minuto.'],
    cole: ['Hoy se le cayó un diente en la escuela.', 'Esta noche, la carta del Ratón Pérez con su nombre, en un minuto.'],
  },
};

// null = sin utm; el resto, utm_campaign. «cancion» y los raros caen al titular general.
const CAMPANAS = [null, 'carta', 'invitacion', 'pillado', 'diploma', 'video', 'pergamino', 'cole', 'COLE', 'cancion', 'diario', '<img src=x onerror=alert(1)>', 'PILLADO', 'toString', '__proto__'];
// La dirección exacta del QR del papel de clase (tools/sobres_clase.py).
const QR_COLE = { es: '/c/?utm_source=cole&utm_medium=papel&utm_campaign=cole', 'es-419': '/es-419/c/?utm_source=cole&utm_medium=papel&utm_campaign=cole' };
const VISTAS = [{ width: 360, height: 800 }, { width: 390, height: 844 }];

let fallos = 0, pruebas = 0;
function ok(cond, msg) { pruebas++; if (!cond) { fallos++; console.log('FALLO  ' + msg); } }

function url(lang, c) {
  const ruta = lang === 'es' ? '/c/' : '/es-419/c/';
  if (c === null) return BASE + ruta;
  return BASE + ruta + '?utm_source=app&utm_medium=compartir&utm_campaign=' + encodeURIComponent(c);
}

async function contexto(browser, vista, ua, escala) {
  const ctx = await browser.newContext({ viewport: vista, userAgent: ua, deviceScaleFactor: escala || 1, isMobile: ua !== UA.ordenador, hasTouch: ua !== UA.ordenador });
  // Nada sale a Plausible desde las pruebas: se anota la petición del script y se corta.
  await ctx.route(/plausible\.io/, r => { ctx._plausible = (ctx._plausible || 0) + 1; r.abort(); });
  return ctx;
}

(async () => {
  const browser = await chromium.launch();
  const resumen = [];

  // 1) Titular por campaña, botón sin scroll y utm intactos, en las dos anchuras y los dos idiomas (Android).
  for (const lang of ['es', 'es-419']) for (const vista of VISTAS) {
    const ctx = await contexto(browser, vista, UA.android);
    const page = await ctx.newPage();
    const errores = [];
    page.on('pageerror', e => errores.push(e.message));
    page.on('dialog', d => { errores.push('dialog ' + d.message()); d.dismiss(); });
    for (const c of CAMPANAS) {
      const u = url(lang, c);
      await page.goto(u, { waitUntil: 'load' });
      await page.waitForTimeout(250);
      const h = await page.$eval('#titular', el => [el.firstChild.textContent, el.lastChild.textContent, el.children.length]);
      const clave = ESPERADO[lang][c] && Object.prototype.hasOwnProperty.call(ESPERADO[lang], c) ? c : 'general';
      ok(h[0] === ESPERADO[lang][clave][0] && h[1] === ESPERADO[lang][clave][1] && h[2] === 2, `${lang} ${vista.width} ${c}: titular «${h[0]} ${h[1]}»`);
      ok(page.url() === u, `${lang} ${vista.width} ${c}: la URL cambió a ${page.url()}`);
      const btn = await page.locator('.hero-cta').first().boundingBox();
      const enl = await page.locator('.sin-instalar').first().boundingBox();
      if (vista.width === 360) {
        ok(btn && btn.y >= 0 && btn.y + btn.height <= vista.height, `${lang} 360 ${c}: botón fuera del primer pantallazo (${btn && Math.round(btn.y + btn.height)})`);
        ok(enl && enl.y + enl.height <= vista.height, `${lang} 360 ${c}: enlace «sin instalar» fuera del primer pantallazo (${enl && Math.round(enl.y + enl.height)})`);
      }
      const img = await page.locator('.muestra-carta img').boundingBox();
      ok(img && img.y < vista.height, `${lang} ${vista.width} ${c}: carta de muestra no asoma`);
      const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
      ok(ancho <= vista.width, `${lang} ${vista.width} ${c}: scroll horizontal (${ancho})`);
      if (c === 'carta' && vista.width === 360) resumen.push(`${lang} 360: botón acaba en y=${Math.round(btn.y + btn.height)}, enlace en y=${Math.round(enl.y + enl.height)}`);
      if (c === 'pillado' && vista.width === 360) resumen.push(`${lang} 360 pillado: botón acaba en y=${Math.round(btn.y + btn.height)}, enlace en y=${Math.round(enl.y + enl.height)}`);
      if (c === 'cole' && vista.width === 360) resumen.push(`${lang} 360 cole: botón acaba en y=${Math.round(btn.y + btn.height)}, enlace en y=${Math.round(enl.y + enl.height)}`);
    }
    // Con la dirección exacta del QR: titular «cole», botón y enlace sin bajar en 360×800 y la URL intacta.
    {
      const u = BASE + QR_COLE[lang];
      await page.goto(u, { waitUntil: 'load' });
      await page.waitForTimeout(250);
      const h = await page.$eval('#titular', el => [el.firstChild.textContent, el.lastChild.textContent]);
      ok(h[0] === ESPERADO[lang].cole[0] && h[1] === ESPERADO[lang].cole[1], `${lang} ${vista.width} QR cole: titular «${h.join(' ')}»`);
      ok(page.url() === u, `${lang} ${vista.width} QR cole: la URL cambió a ${page.url()}`);
      if (vista.width === 360) {
        const btn = await page.locator('.hero-cta').first().boundingBox();
        const enl = await page.locator('.sin-instalar').first().boundingBox();
        ok(btn && btn.y >= 0 && btn.y + btn.height <= vista.height, `${lang} 360 QR cole: botón fuera del primer pantallazo (${btn && Math.round(btn.y + btn.height)})`);
        ok(enl && enl.y + enl.height <= vista.height, `${lang} 360 QR cole: enlace «sin instalar» fuera del primer pantallazo (${enl && Math.round(enl.y + enl.height)})`);
        resumen.push(`${lang} 360 QR cole: botón acaba en y=${Math.round(btn.y + btn.height)}, enlace en y=${Math.round(enl.y + enl.height)}`);
      }
      const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
      ok(ancho <= vista.width, `${lang} ${vista.width} QR cole: scroll horizontal (${ancho})`);
    }
    ok(errores.length === 0, `${lang} ${vista.width}: errores JS ${errores.join(' | ')}`);
    ok((ctx._plausible || 0) > 0, `${lang} ${vista.width}: no se pidió el script de Plausible`);
    await ctx.close();
  }

  // 2) Tienda según el dispositivo.
  for (const lang of ['es', 'es-419']) for (const [so, ua] of Object.entries(UA)) {
    const vista = so === 'ordenador' ? { width: 1280, height: 800 } : { width: 360, height: 800 };
    const ctx = await contexto(browser, vista, ua);
    const page = await ctx.newPage();
    await page.goto(url(lang, 'carta'), { waitUntil: 'load' });
    await page.waitForTimeout(250);
    const href = await page.locator('.hero-cta').first().getAttribute('href');
    const qr = await page.locator('.qr-app').isVisible();
    const insignias = await page.locator('.hero .badges').isVisible();
    const crear = await page.locator('.sin-instalar').first().getAttribute('href');
    ok(crear === (lang === 'es' ? '/#crear' : '/es-419/#crear'), `${lang} ${so}: enlace secundario ${crear}`);
    if (so === 'android') {
      ok(/^https:\/\/play\.google\.com\/store\/apps\/details\?id=es\.donbigotes\.app/.test(href), `${lang} android: ${href}`);
      ok(href.includes('referrer=' + encodeURIComponent('utm_source=app&utm_medium=compartir&utm_campaign=carta')), `${lang} android: referrer sin el utm de la visita: ${href}`);
      ok(lang === 'es' ? !/hl=es_419/.test(href) : /hl=es_419/.test(href), `${lang} android: hl ${href}`);
      ok(!qr && !insignias, `${lang} android: QR o insignias a la vista`);
    } else if (so === 'iphone') {
      ok(href === (lang === 'es' ? 'https://apps.apple.com/es/app/id6798414411?pt=129172273&ct=web-home&mt=8' : 'https://apps.apple.com/app/id6798414411?pt=129172273&ct=web-home&mt=8'), `${lang} iphone: ${href}`);
      ok(!qr && !insignias, `${lang} iphone: QR o insignias a la vista`);
    } else {
      ok(href === '#descargar', `${lang} ordenador: ${href}`);
      ok(qr && insignias, `${lang} ordenador: falta QR o insignias`);
    }
    resumen.push(`${lang} ${so}: botón → ${href}`);
    // El clic en el botón dispara el mismo evento que en las páginas de producto (se mira la cola del stub).
    if (so !== 'ordenador') {
      await page.evaluate(() => { window.__ev = []; window.plausible = function (n) { window.__ev.push(n); }; document.addEventListener('click', e => e.preventDefault()); });
      await page.route(/play\.google\.com|apps\.apple\.com/, r => r.abort());
      await page.locator('.hero-cta').first().click({ noWaitAfter: true }).catch(() => {});
      const ev = await page.evaluate(() => window.__ev).catch(() => null);
      ok(ev && ev[0] === (so === 'android' ? 'Clic Play Store' : 'Clic App Store'), `${lang} ${so}: evento ${JSON.stringify(ev)}`);
      resumen.push(`${lang} ${so}: evento al pulsar → ${JSON.stringify(ev)}`);
    }
    await ctx.close();
  }

  // 3) El enlace secundario abre el generador de la portada (y manda «Crear carta - clic»).
  for (const lang of ['es', 'es-419']) {
    const ctx = await contexto(browser, { width: 360, height: 800 }, UA.android);
    const page = await ctx.newPage();
    await page.goto(url(lang, 'carta'), { waitUntil: 'load' });
    await page.evaluate(() => { window.__ev = []; window.plausible = function (n, o) { window.__ev.push(n); try { sessionStorage.setItem('__ev', JSON.stringify(window.__ev)); } catch (e) {} if (o && o.callback) o.callback(); }; });
    await Promise.all([page.waitForURL(/\/(es-419\/)?(\?.*)?$/, { timeout: 5000 }).catch(() => {}), page.locator('.sin-instalar').first().click()]);
    await page.waitForTimeout(600);
    const abierto = await page.locator('#gen.open').count();
    const ev = await page.evaluate(() => sessionStorage.getItem('__ev'));
    ok(abierto === 1, `${lang}: el generador no se abrió en ${page.url()}`);
    ok(ev === '["Crear carta - clic"]', `${lang}: evento del enlace secundario ${ev}`);
    resumen.push(`${lang}: «sin instalar» → ${page.url()} con el generador ${abierto ? 'abierto' : 'CERRADO'}; evento ${ev}`);
    await ctx.close();
  }

  // 4) Capturas para Xavi (escala 2): 360×800 y 390×844, ES y es-419, carta y pillado; y página entera en 390.
  if (OUT) {
    fs.mkdirSync(OUT, { recursive: true });
    for (const lang of ['es', 'es-419']) for (const c of ['carta', 'pillado', 'cole']) for (const vista of VISTAS) {
      const ctx = await contexto(browser, vista, UA.android, 2);
      const page = await ctx.newPage();
      await page.goto(url(lang, c), { waitUntil: 'load' });
      await page.waitForTimeout(500);
      const base = `${OUT}/${lang}-${c}-${vista.width}x${vista.height}`;
      await page.screenshot({ path: base + '.png' });
      if (vista.width === 390 && c === 'carta') await page.screenshot({ path: `${OUT}/${lang}-carta-390-entera.png`, fullPage: true });
      await ctx.close();
    }
    for (const lang of ['es', 'es-419']) {
      const ctx = await contexto(browser, { width: 1280, height: 800 }, UA.ordenador, 1);
      const page = await ctx.newPage();
      await page.goto(url(lang, 'carta'), { waitUntil: 'load' });
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${OUT}/${lang}-carta-1280-ordenador.png` });
      await ctx.close();
    }
  }

  await browser.close();
  console.log(resumen.join('\n'));
  console.log(`\n${pruebas} comprobaciones, ${fallos} fallos`);
  process.exit(fallos ? 1 : 0);
})();
