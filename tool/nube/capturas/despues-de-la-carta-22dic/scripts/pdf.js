const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const [, , SITE, PUERTO] = process.argv;
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { let f = path.join(SITE, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(+PUERTO);
(async () => {
  const b = await chromium.launch();
  for (const ruta of ['/', '/es-419/', '/editable/', '/ultimo-diente/', '/es-419/ultimo-diente/']) for (const ed of ['t34', 't56', 't79']) for (const w of [390, 1280]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
    const p = await ctx.newPage();
    await p.goto('http://127.0.0.1:' + PUERTO + ruta, { waitUntil: 'load' });
    await p.evaluate(() => window.openGen());
    await p.fill('#gnombre', 'Martina');
    await p.click('#gedad .chip[data-v="' + ed + '"]');
    await p.click('.gen-go');
    await p.waitForTimeout(500);
    await p.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    const pdf = await p.pdf({ format: 'A4', margin: { top: '12.7mm', bottom: '12.7mm', left: '12.7mm', right: '12.7mm' } });
    const n = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log(ruta.padEnd(24), ed, w, 'hojas', n);
    await ctx.close();
  }
  await b.close(); srv.close();
})();
