// Uso: node verifica.js <dir_site> <puerto> <salida.json>
// Las 12 páginas con generador × dispositivos: carta «Martina», bloque de la app, tienda, QR, solapes, eventos.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const [, , SITE, PUERTO, OUT] = process.argv;

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg',
  '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((req, res) => {
  let f = path.join(SITE, decodeURIComponent(req.url.split('?')[0].split('#')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(+PUERTO);

const AND = 'Mozilla/5.0 (Linux; Android 14; SM-A156B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36';
const IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
const WIN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';
const DISP = {
  'android-360': { viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true, userAgent: AND, so: 'android' },
  'android-390': { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: AND, so: 'android' },
  'iphone-390': { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: IOS, so: 'ios' },
  'ordenador-1024': { viewport: { width: 1024, height: 768 }, userAgent: WIN, so: 'otros' },
  'ordenador-1199': { viewport: { width: 1199, height: 800 }, userAgent: WIN, so: 'otros' },
  'ordenador-1280': { viewport: { width: 1280, height: 800 }, userAgent: WIN, so: 'otros' },
  'ordenador-1920': { viewport: { width: 1920, height: 1080 }, userAgent: WIN, so: 'otros' }
};
const PAGINAS = ['/', '/editable/', '/primer-diente/', '/ultimo-diente/', '/el-ratoncito-perez-existe/', '/carta-ratoncito-perez-segun-edad/',
  '/es-419/', '/es-419/editable/', '/es-419/primer-diente/', '/es-419/ultimo-diente/', '/es-419/el-ratoncito-perez-existe/', '/es-419/carta-raton-perez-segun-edad/'];

(async () => {
  const browser = await chromium.launch();
  const filas = [];
  for (const ruta of PAGINAS) for (const [nd, c] of Object.entries(DISP)) {
    const { so, ...cfg } = c;
    const ctx = await browser.newContext({ ...cfg, deviceScaleFactor: 1 });
    await ctx.addInitScript(() => { window.__ev = []; window.plausible = function (n, o) { window.__ev.push(n); if (o && o.callback) setTimeout(o.callback, 0); }; });
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => /play\.google\.com|apps\.apple\.com/.test(r.request().url())
      ? r.fulfill({ status: 200, contentType: 'text/html', body: 'tienda' }) : r.abort());
    const page = await ctx.newPage();
    const errores = [];
    page.on('pageerror', e => errores.push(String(e)));
    await page.goto('http://127.0.0.1:' + PUERTO + ruta, { waitUntil: 'load' });
    const antesDeGenerar = await page.evaluate(() => { const b = document.querySelector('.pc-llevar'); return !!b && b.offsetParent !== null; });
    await page.evaluate(() => window.openGen());
    await page.fill('#gnombre', 'Martina');
    await page.click('.gen-go');
    await page.waitForTimeout(400);
    const r = await page.evaluate(() => {
      const vis = el => !!el && el.offsetParent !== null && !el.closest('[hidden]');
      const caja = el => { const q = el.getBoundingClientRect(); return { x: Math.round(q.left), y: Math.round(q.top), w: Math.round(q.width), h: Math.round(q.height) }; };
      const o = document.getElementById('gen');
      const llevar = document.querySelector('.pc-llevar');
      const dentro = document.querySelector('.pc-llevar-in');
      const titulo = [...document.querySelectorAll('.pc-llevar-t')].filter(vis).map(e => e.textContent);
      const botones = [...document.querySelectorAll('#pcPantalla .pc-tienda-b')].filter(vis).map(a => ({ txt: a.textContent, href: a.getAttribute('href') }));
      const qr = document.querySelector('.pc-qr img');
      const insignias = [...document.querySelectorAll('#pcPantalla .pc-insignias a')].filter(vis).length;
      const lateral = getComputedStyle(llevar).position === 'absolute';
      // Al crear la carta (scroll arriba): ¿se ve el bloque en la primera pantalla?
      const cIn = caja(dentro);
      const enPrimeraPantalla = cIn.y < innerHeight && cIn.y + cIn.h > 0 && cIn.x >= 0 && cIn.x + cIn.w <= innerWidth;
      // Solape con Imprimir / Crear otra en cada posición de scroll (de 100 en 100 px)
      let tapa = false;
      const max = o.scrollHeight - o.clientHeight;
      for (let s = 0; s <= max; s += 100) {
        o.scrollTop = s;
        document.querySelectorAll('.gen-actions button').forEach(b => {
          const q = b.getBoundingClientRect();
          if (q.bottom < 0 || q.top > innerHeight) return;
          const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2);
          if (t && t !== b && !b.contains(t)) tapa = true;
          const d = dentro.getBoundingClientRect();
          if (vis(dentro) && !(d.right <= q.left || d.left >= q.right || d.bottom <= q.top || d.top >= q.bottom)) tapa = true;
        });
      }
      // ¿Sigue a la vista al bajar hasta Imprimir? (sticky)
      const acc = document.querySelector('.gen-actions');
      o.scrollTop = 0; o.scrollTop += acc.getBoundingClientRect().top - 100;
      const cIn2 = caja(dentro);
      const aLaVistaEnImprimir = cIn2.y >= 0 && cIn2.y + cIn2.h <= innerHeight;
      o.scrollTop = 0;
      return { titulo, botones, insignias, lateral, enPrimeraPantalla, aLaVistaEnImprimir, tapa,
        qr: qr ? { visible: vis(qr), w: Math.round(qr.getBoundingClientRect().width) } : null,
        desbordeX: o.scrollWidth > o.clientWidth, cajaBloque: cIn,
        textoMotivo: document.querySelector('.pc-motivo').innerText };
    });
    // Pulsar la tienda visible (botón en el móvil, insignia de Play en el ordenador)
    const sel = so === 'otros' ? '#pcPantalla .pc-insignias a.pc-a-play' : '#pcPantalla .pc-tienda-b:not([hidden])';
    await page.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), sel);
    const esp = ctx.waitForEvent('page', { timeout: 3000 }).catch(() => null);
    await page.click(sel);
    const p2 = await esp;
    const abierta = p2 ? p2.url() : null;
    const ev = await page.evaluate(() => window.__ev);
    filas.push({ ruta, disp: nd, so, errores, antesDeGenerar, ...r, abierta, eventos: ev });
    await ctx.close();
  }
  fs.writeFileSync(OUT, JSON.stringify(filas, null, 1));
  // Resumen y fallos
  let fallos = 0;
  for (const f of filas) {
    const problemas = [];
    if (f.errores.length) problemas.push('errores JS');
    if (f.antesDeGenerar) problemas.push('bloque visible antes de generar');
    if (f.tapa) problemas.push('tapa imprimir/crear otra');
    if (f.desbordeX) problemas.push('scroll horizontal');
    if (f.so === 'android' && !/play\.google\.com/.test(f.abierta || '')) problemas.push('no abre Play');
    if (f.so === 'ios' && !/apps\.apple\.com/.test(f.abierta || '')) problemas.push('no abre App Store');
    if (f.so === 'otros' && !(f.qr && f.qr.visible)) problemas.push('sin QR');
    if (f.so !== 'otros' && f.qr && f.qr.visible) problemas.push('QR en móvil');
    if (f.so !== 'otros' && f.botones.length !== 1) problemas.push('botones tienda: ' + f.botones.length);
    if (f.so === 'otros' && f.botones.length) problemas.push('botón de tienda en ordenador');
    if (f.titulo.length !== 1) problemas.push('títulos: ' + f.titulo.length);
    const play = f.eventos.includes('Clic Play Store postcarta'), ios = f.eventos.includes('Clic App Store postcarta');
    if (!f.eventos.includes('Carta generada')) problemas.push('sin Carta generada');
    if ((f.so === 'ios' && !ios) || (f.so !== 'ios' && !play)) problemas.push('sin evento de tienda postcarta');
    const anchoLateral = f.disp === 'ordenador-1280' || f.disp === 'ordenador-1920';
    if (anchoLateral && !(f.lateral && f.enPrimeraPantalla && f.aLaVistaEnImprimir)) problemas.push('lateral no a la vista');
    if (!anchoLateral && f.lateral) problemas.push('lateral donde no cabe');
    if (problemas.length) fallos++;
    console.log((problemas.length ? 'FALLO ' : 'ok    ') + f.ruta.padEnd(42) + f.disp.padEnd(16) + (f.titulo[0] || '').padEnd(44) + (problemas.join(', ')));
  }
  console.log('combinaciones', filas.length, 'fallos', fallos);
  await browser.close();
  srv.close();
})().catch(e => { console.error(e); process.exit(1); });
