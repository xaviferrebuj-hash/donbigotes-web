#!/usr/bin/env python3
"""Pasa las capturas del pie a JPG y monta la hoja «antes / después» (28-dic-2026).
Uso: python3 hoja.py <dir_png> <dir_destino>"""
import os, sys
from PIL import Image, ImageDraw, ImageFont
SRC, DEST = sys.argv[1], sys.argv[2]
F = '/usr/share/fonts/truetype/dejavu/'
f_tit, f_lab = ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', 34), ImageFont.truetype(F + 'DejaVuSans.ttf', 24)
def jpg(n):
    im = Image.open(os.path.join(SRC, n + '.png')).convert('RGB')
    im.save(os.path.join(DEST, n + '.jpg'), quality=85)
    return im
for lang in ('es', 'es-419'):
    for vista in ('movil-390', 'ordenador-1280'):
        ims = [jpg(f'pie-{lang}-{vista}-{et}') for et in ('antes', 'despues')]
        horiz = vista.startswith('movil')
        W = sum(i.width for i in ims) + 60 if horiz else max(i.width for i in ims) + 40
        H = max(i.height for i in ims) + 120 if horiz else sum(i.height for i in ims) + 180
        hoja = Image.new('RGB', (W, H), 'white'); d = ImageDraw.Draw(hoja)
        d.text((20, 14), f'Pie {lang} · {vista} · antes (main 253af45) / después (rama)', font=f_tit, fill='black')
        x, y = 20, 70
        for et, im in zip(('ANTES', 'DESPUÉS'), ims):
            d.text((x, y), et, font=f_lab, fill='#B00020' if et == 'ANTES' else '#006B2D')
            hoja.paste(im, (x, y + 34))
            if horiz: x += im.width + 20
            else: y += im.height + 54
        hoja.save(os.path.join(DEST, f'hoja-{lang}-{vista}.jpg'), quality=85)
print('ok')
