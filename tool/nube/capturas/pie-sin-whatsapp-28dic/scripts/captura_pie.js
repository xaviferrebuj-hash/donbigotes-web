// Uso: node captura_pie.js <dir_site> <puerto> <etiqueta antes|despues> <dir_salida>
// Captura el pie común (footer.db-pie) de la home ES y es-419 a 390 (móvil) y 1280 (ordenador),
// y vuelca a JSON los enlaces de la columna de marca. Corta toda petición que no sea local (Plausible incluido).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const [, , SITE, PUERTO, ETQ, OUT] = process.argv;
fs.mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json' };
const srv = http.createServer((q, r) => {
  let f = path.join(SITE, decodeURIComponent(q.url.split('?')[0].split('#')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(+PUERTO);
const VISTAS = {
  'movil-390': { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  'ordenador-1280': { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 },
};
const RUTAS = { es: '/', 'es-419': '/es-419/' };
(async () => {
  const b = await chromium.launch();
  const datos = [];
  for (const [lang, ruta] of Object.entries(RUTAS)) for (const [vista, opc] of Object.entries(VISTAS)) {
    const ctx = await b.newContext(opc);
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
    const p = await ctx.newPage();
    await p.goto(`http://127.0.0.1:${PUERTO}${ruta}`, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    const pie = p.locator('footer.db-pie');
    await pie.scrollIntoViewIfNeeded();
    await p.waitForTimeout(400);
    // Sin animaciones de entrada ni elementos fijos encima del pie en la captura.
    await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}' });
    await pie.screenshot({ path: path.join(OUT, `pie-${lang}-${vista}-${ETQ}.png`) });
    const marca = await p.$$eval('.db-pie-marca a', as => as.map(a => ({ texto: a.textContent.trim(), href: a.getAttribute('href') })));
    datos.push({ lang, vista, marca });
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, `pie-${ETQ}.json`), JSON.stringify(datos, null, 2));
  await b.close(); srv.close();
  console.log('capturas', datos.length);
})().catch(e => { console.error(e); process.exit(1); });
