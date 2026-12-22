#!/usr/bin/env python3
"""Genera los PDF para maestras y maestros y sus imágenes (encargo «diente en clase», 22-dic-2026).

Uso (desde la raíz del repo):  python3 tools/sobres_clase.py [carpeta-capturas]

Hace, para España (A4) y es-419 (Carta):
  1. El QR de la tira (segno, corrección M, negro sobre blanco con 4 módulos de margen) en _docs/maestros/.
  2. El PDF de 2 hojas desde _docs/maestros/sobre-y-justificante.html con el Chromium de Playwright
     (tipografías del sitio incrustadas): descargas/sobre-y-justificante-diente-en-clase.pdf y
     descargas/sobre-y-constancia-diente-en-la-escuela.pdf.
  3. Las imágenes de la página, a partir del PDF renderizado: el sobre montado (delantera y trasera, con la
     solapa ya plegada sobre la trasera) y el justificante, en webp, en assets/img/clase/.
  4. Con [carpeta-capturas]: las 4 hojas en JPG a 150 ppp y el sobre montado por delante y por detrás en PNG.

Necesita: segno y Pillow (pip install --break-system-packages segno pillow), pdftoppm (poppler) y node con playwright.
"""
import json
import os
import subprocess
import sys
import tempfile

import segno
from PIL import Image, ImageDraw, ImageFilter

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FUENTE = os.path.join(RAIZ, '_docs', 'maestros', 'sobre-y-justificante.html')

VERSIONES = [
    {
        'lang': 'es', 'papel': 'A4',
        'qr': 'qr-cole-es.svg',
        'url': 'https://donbigotes.app/c/?utm_source=cole&utm_medium=papel&utm_campaign=cole',
        'pdf': 'descargas/sobre-y-justificante-diente-en-clase.pdf',
        'sobre': 'assets/img/clase/sobre-ratoncito-perez-para-imprimir.webp',
        'justi': 'assets/img/clase/justificante-diente-ratoncito-perez.webp',
        'titulo': 'Sobre y justificante del diente',
    },
    {
        'lang': 'es-419', 'papel': 'Letter',
        'qr': 'qr-cole-419.svg',
        'url': 'https://donbigotes.app/es-419/c/?utm_source=cole&utm_medium=papel&utm_campaign=cole',
        'pdf': 'descargas/sobre-y-constancia-diente-en-la-escuela.pdf',
        'sobre': 'assets/img/clase/sobre-raton-perez-para-imprimir.webp',
        'justi': 'assets/img/clase/constancia-diente-raton-perez.webp',
        'titulo': 'Sobre y constancia del diente',
    },
]

# Render del PDF con Chromium. Devuelve las cajas (en mm, relativas a la hoja) del primer sobre y del primer justificante.
RENDER_JS = r"""
const { chromium } = require('playwright');
const [url, salida, titulo] = process.argv.slice(1);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto(url, { waitUntil: 'load' });
  await p.evaluate(async () => { await document.fonts.ready; });
  const cajas = await p.evaluate(() => {
    const mm = v => v * 25.4 / 96;
    const caja = (el, hoja) => { const r = el.getBoundingClientRect(), h = hoja.getBoundingClientRect();
      return { x: mm(r.x - h.x), y: mm(r.y - h.y), w: mm(r.width), h: mm(r.height) }; };
    const hojas = document.querySelectorAll('.hoja');
    const fuentes = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.style + ' ' + f.weight);
    return { sobre: caja(document.querySelector('.sobres svg'), hojas[0]), justi: caja(document.querySelector('.justi'), hojas[1]),
             hoja: caja(hojas[0], hojas[0]), fuentes };
  });
  await p.pdf({ path: salida, preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
  await b.close();
  console.log(JSON.stringify(cajas));
})().catch(e => { console.error(e); process.exit(1); });
"""


def qr_svg(v):
    q = segno.make(v['url'], error='m', boost_error=False, micro=False)
    assert q.designator.endswith('-M'), q.designator
    ruta = os.path.join(RAIZ, '_docs', 'maestros', v['qr'])
    svg = q.svg_inline(scale=1, border=4, dark='#000', light='#fff', omitsize=True)
    with open(ruta, 'w', encoding='utf-8') as f:
        f.write('<!-- QR a %s (segno, nivel M, %s). Tira del justificante del diente en clase, 22-dic-2026. -->\n' % (v['url'], q.designator))
        f.write(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1) if 'xmlns=' not in svg else svg)
        f.write('\n')
    return q.designator


def render(v):
    url = 'file://' + FUENTE + '?lang=' + v['lang'] + '&papel=' + v['papel']
    out = subprocess.run(['node', '-e', RENDER_JS, url, os.path.join(RAIZ, v['pdf']), v['titulo']],
                         check=True, capture_output=True, text=True)
    return json.loads(out.stdout.strip().splitlines()[-1])


def png(pdf, dpi, pagina, gris=False):
    d = tempfile.mkdtemp()
    base = os.path.join(d, 'p')
    args = ['pdftoppm', '-r', str(dpi), '-f', str(pagina), '-l', str(pagina), '-png']
    if gris:
        args.append('-gray')
    subprocess.run(args + [pdf, base], check=True)
    f = [x for x in os.listdir(d) if x.endswith('.png')][0]
    return Image.open(os.path.join(d, f)).convert('RGB')


def px(mm, dpi):
    return int(round(mm / 25.4 * dpi))


def tarjeta(cara, forma=None, dpi=300):
    """Pone una cara recortada sobre fondo transparente con su borde y una sombra suave (ilustración, no papel)."""
    w, h = cara.size
    m = px(4, dpi)
    lienzo = Image.new('RGBA', (w + 2 * m, h + 2 * m), (0, 0, 0, 0))
    sombra = Image.new('L', lienzo.size, 0)
    ImageDraw.Draw(sombra).rectangle([m, m + px(.8, dpi), m + w, m + h + px(.8, dpi)], fill=70)
    sombra = sombra.filter(ImageFilter.GaussianBlur(px(1.6, dpi)))
    lienzo.paste((60, 45, 30, 255), (0, 0), sombra)
    lienzo.paste(cara, (m, m))
    ImageDraw.Draw(lienzo).rectangle([m, m, m + w - 1, m + h - 1], outline=(40, 40, 40, 255), width=max(2, px(.25, dpi)))
    return lienzo


def montar(v, cajas, dpi=300):
    """El sobre montado, desde la hoja 1 del PDF: delantera tal cual; trasera y solapa giradas 180° (así quedan al plegar)."""
    hoja = png(os.path.join(RAIZ, v['pdf']), dpi, 1)
    s = cajas['sobre']
    ox, oy = s['x'], s['y']

    def recorte(x0, y0, x1, y1, margen=.45):
        # Tamaño fijo en píxeles (el de la medida en mm), para que la imagen salga siempre igual al regenerarla.
        caja = (px(ox + x0 + margen, dpi), px(oy + y0 + margen, dpi), px(ox + x1 - margen, dpi), px(oy + y1 - margen, dpi))
        return hoja.crop(caja).resize((px(x1 - x0 - 2 * margen, dpi), px(y1 - y0 - 2 * margen, dpi)), Image.LANCZOS)

    delantera = recorte(8, 20, 83, 70)
    trasera = recorte(8, 70, 83, 120).rotate(180)
    solapa = recorte(8, 0, 83, 20).rotate(180)
    # La solapa plegada: su forma (trapecio de esquinas redondeadas) sobre la parte de arriba de la trasera.
    # En mm de la solapa ya girada: base de 0 a 75 arriba, punta de 9,5 a 65,5 abajo (y = 20).
    mascara = Image.new('L', solapa.size, 0)
    k = dpi / 25.4

    def p(x, y):
        return ((x - .45) * k, (y - .45) * k)
    pts = [p(0, 0), p(75, 0), p(69.8, 16.8), p(65.5, 20), p(9.5, 20), p(5.2, 16.8)]
    ImageDraw.Draw(mascara).polygon(pts, fill=255)
    mascara = mascara.filter(ImageFilter.GaussianBlur(.6))
    sombra = Image.new('L', trasera.size, 0)
    ImageDraw.Draw(sombra).polygon([(x, y + px(.7, dpi)) for x, y in pts], fill=90)
    sombra = sombra.filter(ImageFilter.GaussianBlur(px(.9, dpi)))
    trasera = trasera.convert('RGB')
    trasera.paste((90, 75, 55), (0, 0), sombra)
    trasera.paste(solapa, (0, 0), mascara)
    ImageDraw.Draw(trasera).line(pts + [pts[0]], fill=(40, 40, 40), width=max(2, px(.25, dpi)), joint='curve')
    return tarjeta(delantera, dpi=dpi), tarjeta(trasera, dpi=dpi)


def webp(img, ruta, ancho, calidad=80, fondo=(251, 247, 236)):
    img = img.copy()
    if img.mode == 'RGBA':
        base = Image.new('RGB', img.size, fondo)
        base.paste(img, (0, 0), img)
        img = base
    alto = round(img.size[1] * ancho / img.size[0])
    img = img.resize((ancho, alto), Image.LANCZOS)
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    img.save(ruta, 'WEBP', quality=calidad, method=6)
    return img.size


def main():
    capturas = sys.argv[1] if len(sys.argv) > 1 else None
    if capturas:
        os.makedirs(capturas, exist_ok=True)
    resumen = {}
    for v in VERSIONES:
        disenyo = qr_svg(v)
        cajas = render(v)
        pdf = os.path.join(RAIZ, v['pdf'])
        delante, detras = montar(v, cajas)
        # Imagen de la página: delantera y trasera, una al lado de la otra, sobre el papel de la web.
        hueco = 40
        junto = Image.new('RGBA', (delante.size[0] + detras.size[0] + hueco, max(delante.size[1], detras.size[1])), (0, 0, 0, 0))
        junto.paste(delante, (0, 0), delante)
        junto.paste(detras, (delante.size[0] + hueco, 0), detras)
        tam_sobre = webp(junto, os.path.join(RAIZ, v['sobre']), 1200)
        # El justificante, entero, desde la hoja 2.
        h2 = png(pdf, 300, 2)
        j = cajas['justi']
        justi = h2.crop((px(j['x'] - 1.5, 300), px(j['y'] - 1.5, 300), px(j['x'] + j['w'] + 1.5, 300), px(j['y'] + j['h'] + 1.5, 300)))
        justi = justi.resize((px(187, 300), px(123, 300)), Image.LANCZOS)   # 184 × 120 mm y 1,5 mm de aire por lado
        tam_justi = webp(justi, os.path.join(RAIZ, v['justi']), 1000, calidad=78)
        resumen[v['lang']] = {'qr': disenyo, 'cajas': cajas, 'sobre_webp': tam_sobre, 'justi_webp': tam_justi,
                              'kb': [os.path.getsize(os.path.join(RAIZ, v[k])) // 1024 for k in ('pdf', 'sobre', 'justi')]}
        if capturas:
            pref = os.path.join(capturas, 'pdf-' + v['lang'])
            for n in (1, 2):
                png(pdf, 150, n).save('%s-hoja%d-150ppp.jpg' % (pref, n), quality=90)
            for nombre, img in (('delante', delante), ('detras', detras)):
                fondo = Image.new('RGB', img.size, (251, 247, 236))
                fondo.paste(img, (0, 0), img)
                fondo.save(os.path.join(capturas, 'sobre-montado-%s-%s.png' % (v['lang'], nombre)))
    print(json.dumps(resumen, indent=1, ensure_ascii=False))


if __name__ == '__main__':
    main()
