// Uso: node captura.js <dir_site> <puerto> <etiqueta> <dir_salida> [rutas separadas por coma]
// Genera la carta «Martina» en cada página y dispositivo, saca capturas y un JSON con lo que se ve.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const [, , SITE, PUERTO, ETQ, OUT, RUTAS] = process.argv;
fs.mkdirSync(OUT, { recursive: true });

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg',
  '.json': 'application/json', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.mp4': 'video/mp4' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  let f = path.join(SITE, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); res.end('404'); return; }
  res.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(+PUERTO);

const BASE = 'http://127.0.0.1:' + PUERTO;
const DISP = {
  'android-360': { viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-A156B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36' },
  'iphone-390': { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1' },
  'ordenador-1280': { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1,
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' }
};
const rutas = (RUTAS || '/,/es-419/').split(',');

(async () => {
  const browser = await chromium.launch();
  const informe = [];
  for (const ruta of rutas) {
    for (const [nd, cfg] of Object.entries(DISP)) {
      const ctx = await browser.newContext(cfg);
      const externas = [];
      const popups = [];
      await ctx.addInitScript(() => {
        window.__ev = [];
        window.plausible = function (n, o) { window.__ev.push(n); if (o && o.callback) setTimeout(o.callback, 0); };
      });
      await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => {
        const u = r.request().url();
        externas.push(u);
        if (/play\.google\.com|apps\.apple\.com/.test(u)) return r.fulfill({ status: 200, contentType: 'text/html', body: '<title>tienda</title>' });
        return r.abort();
      });
      ctx.on('page', p => popups.push(p));
      const page = await ctx.newPage();
      const errores = [];
      page.on('pageerror', e => errores.push(String(e)));
      await page.goto(BASE + ruta, { waitUntil: 'load' });
      await page.evaluate(() => window.openGen());
      await page.fill('#gnombre', 'Martina');
      await page.click('.gen-go');
      await page.waitForTimeout(700);
      const slug = (ruta === '/' ? 'home' : ruta.replace(/^\/|\/$/g, '').replace(/\//g, '_')) + '-' + nd + '-' + ETQ;
      // 1) Lo que se ve justo después de generar
      await page.screenshot({ path: path.join(OUT, slug + '-1-al-generar.png') });
      // 2) Bajando hasta los botones de imprimir / crear otra
      const datos = await page.evaluate(() => {
        const o = document.getElementById('gen');
        const acc = document.querySelector('.gen-actions');
        const ra = acc.getBoundingClientRect();
        o.scrollTop += ra.top - 70;
        const vis = el => el && !el.hidden && el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden';
        const pan = document.getElementById('pcPantalla');
        const hijos = pan ? [...pan.querySelectorAll('h4,p,a,button,img,audio,div[class]')].filter(vis).map(e => ({
          tag: e.tagName.toLowerCase(), cls: e.className, txt: (e.innerText || e.alt || '').trim().slice(0, 220),
          href: e.getAttribute && e.getAttribute('href') || undefined })) : [];
        return { hijos };
      });
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(OUT, slug + '-2-botones.png') });
      // Solapes: ¿algo visible tapa Imprimir / Crear otra?
      const solape = await page.evaluate(() => {
        const r = [];
        document.querySelectorAll('.gen-actions button').forEach(b => {
          const q = b.getBoundingClientRect();
          const x = q.left + q.width / 2, y = q.top + q.height / 2;
          const top = document.elementFromPoint(x, y);
          r.push({ boton: b.innerText.trim(), libre: !!top && (top === b || b.contains(top)) });
        });
        return r;
      });
      // 3) La pantalla post-carta entera: se agranda la ventana a la altura del panel
      const alto = await page.evaluate(() => {
        const o = document.getElementById('gen'); o.scrollTop = 0;
        return document.querySelector('.gen-box').getBoundingClientRect().height + 60;
      });
      await page.setViewportSize({ width: cfg.viewport.width, height: Math.ceil(alto) });
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(OUT, slug + '-3-entera.png') });
      const recorte = await page.evaluate(() => {
        const a = document.querySelector('.gen-actions').getBoundingClientRect();
        const fin = document.querySelector('#pcPantalla .pc-llevar') || document.querySelector('#pcPantalla .pc-letra');
        const f = fin.getBoundingClientRect();
        return { y0: Math.round(a.top - 16), y1: Math.round(f.bottom + 20) };
      });
      await page.setViewportSize(cfg.viewport);
      // Voz: pulsar escuchar (si existe) y ver el evento
      if (await page.$('#pcEscuchar')) {
        await page.evaluate(() => document.getElementById('pcEscuchar').scrollIntoView({ block: 'center' }));
        await page.click('#pcEscuchar').catch(() => {});
        await page.waitForTimeout(400);
      }
      // Tienda: pulsar el primer enlace de tienda visible de la post-carta
      const tiendas = await page.evaluate(() => [...document.querySelectorAll('#pcPantalla a[href*="play.google.com"], #pcPantalla a[href*="apps.apple.com"]')]
        .filter(a => a.offsetParent !== null).map((a, i) => { if (i === 0) a.setAttribute('data-pwclic', '1'); return a.getAttribute('href'); }));
      let abierta = null;
      if (tiendas.length) {
        const sel = '[data-pwclic]';
        const esp = ctx.waitForEvent('page', { timeout: 3000 }).catch(() => null);
        await page.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), sel);
        await page.click(sel);
        const p2 = await esp;
        if (p2) { await p2.waitForLoadState().catch(() => {}); abierta = p2.url(); }
      }
      const qr = await page.evaluate(() => {
        const im = [...document.querySelectorAll('#pcPantalla img[src*="qr-app"]')];
        return im.map(i => ({ visible: i.offsetParent !== null && getComputedStyle(i.closest('.qr-app') || i).display !== 'none', w: i.getBoundingClientRect().width }));
      });
      const ev = await page.evaluate(() => window.__ev);
      informe.push({ ruta, disp: nd, etiqueta: ETQ, recorte, dpr: cfg.deviceScaleFactor, errores, solape, tiendas_visibles: tiendas, tienda_abierta: abierta, qr, eventos: ev, contenido: datos.hijos,
        externas: [...new Set(externas.map(u => u.split('?')[0]))] });
      await ctx.close();
    }
  }
  fs.writeFileSync(path.join(OUT, 'comprobacion-' + ETQ + '.json'), JSON.stringify(informe, null, 1));
  await browser.close();
  srv.close();
  console.log('hecho', informe.length);
})().catch(e => { console.error(e); process.exit(1); });
