#!/usr/bin/env python3
"""Capturas en JPG para el repo y hoja de contacto «antes / después» (22-dic-2026)."""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

SP = sys.argv[1]
DEST = sys.argv[2]
os.makedirs(DEST, exist_ok=True)
F = '/usr/share/fonts/truetype/dejavu/'
f_tit = ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', 30)
f_sec = ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', 22)
f_lab = ImageFont.truetype(F + 'DejaVuSans.ttf', 17)

datos = {}
for et in ('antes', 'despues'):
    for r in json.load(open(f'{SP}/cap-{et}/comprobacion-{et}.json')):
        datos[(et, r['ruta'], r['disp'])] = r

def slug(ruta):
    return 'home' if ruta == '/' else ruta.strip('/').replace('/', '_')

def img(et, ruta, disp, paso):
    return Image.open(f'{SP}/cap-{et}/{slug(ruta)}-{disp}-{et}-{paso}.png').convert('RGB')

def bloque(et, ruta, disp):
    r = datos[(et, ruta, disp)]
    im = img(et, ruta, disp, '3-entera')
    d = r['dpr']
    return im.crop((0, r['recorte']['y0'] * d, im.width, r['recorte']['y1'] * d))

def a1x(im, ancho):
    return im.resize((ancho, round(im.height * ancho / im.width)), Image.LANCZOS)

# 1) Capturas sueltas en JPG
for (et, ruta, disp), r in datos.items():
    base = f'{slug(ruta)}-{disp}-{et}'
    ancho = 1280 if disp.startswith('ordenador') else (360 if '360' in disp else 390)
    for paso in ('1-al-generar', '2-botones'):
        img(et, ruta, disp, paso).save(f'{DEST}/{base}-{paso}.jpg', quality=82, optimize=True)
    a1x(img(et, ruta, disp, '3-entera'), ancho).save(f'{DEST}/{base}-3-entera.jpg', quality=75, optimize=True)
    if not disp.startswith('ordenador'):
        bloque(et, ruta, disp).save(f'{DEST}/{base}-4-bajo-imprimir.jpg', quality=82, optimize=True)

# 2) Hoja de contacto
W = 1660
M = 28
filas = []  # (título de sección, [(etiqueta, imagen_antes, imagen_despues), ...], ancho de celda)
ord_ = []
for ruta, nom in (('/', 'España (/)'), ('/es-419/', 'Latinoamérica (/es-419/)')):
    ord_.append((nom + ' · al crear la carta', img('antes', ruta, 'ordenador-1280', '1-al-generar'), img('despues', ruta, 'ordenador-1280', '1-al-generar')))
ord_.append(('España (/) · al bajar hasta «Imprimir»', img('antes', '/', 'ordenador-1280', '2-botones'), img('despues', '/', 'ordenador-1280', '2-botones')))
mov = []
for ruta, nom in (('/', 'España'), ('/es-419/', 'Latinoamérica')):
    for disp, dn in (('android-360', 'Android 360×800'), ('iphone-390', 'iPhone 390×844')):
        mov.append((f'{nom} · {dn}', bloque('antes', ruta, disp), bloque('despues', ruta, disp)))

celda_o = (W - 3 * M) // 2          # dos columnas: antes | después
celda_m = (W - 5 * M) // 4          # cuatro columnas: antes | después | antes | después
alto = 140
for _, a, d in ord_:
    alto += 34 + round(a.height * celda_o / a.width) + M
alto += 60
pares = [mov[0:2], mov[2:4]]
for par in pares:
    alto += 34 + max(round(x.height * celda_m / x.width) for _, a, d in par for x in (a, d)) + M
alto += 40

hoja = Image.new('RGB', (W, alto), (251, 247, 236))
dw = ImageDraw.Draw(hoja)
NOCHE = (11, 20, 55)
dw.text((M, 26), 'Después de la carta · antes / después', font=f_tit, fill=NOCHE)
dw.text((M, 68), 'Rama web/despues-de-la-carta-22dic · carta de prueba «Martina» · 22-dic-2026 · build local (gem github-pages)', font=f_lab, fill=(90, 90, 110))
y = 110
dw.text((M, y), 'ORDENADOR 1280×800', font=f_sec, fill=NOCHE)
y += 32
dw.text((M, y), 'ANTES', font=f_sec, fill=(150, 60, 40))
dw.text((2 * M + celda_o, y), 'DESPUÉS', font=f_sec, fill=(30, 120, 60))
y += 32
for lab, a, d in ord_:
    a2, d2 = a1x(a, celda_o), a1x(d, celda_o)
    hoja.paste(a2, (M, y)); hoja.paste(d2, (2 * M + celda_o, y))
    dw.rectangle((M, y, M + celda_o - 1, y + a2.height - 1), outline=(200, 190, 170))
    dw.rectangle((2 * M + celda_o, y, 2 * M + 2 * celda_o - 1, y + d2.height - 1), outline=(200, 190, 170))
    dw.text((M, y + a2.height + 4), lab, font=f_lab, fill=NOCHE)
    y += a2.height + 34 + M - 34 + 30
y += 20
dw.text((M, y), 'MÓVIL · lo que hay justo debajo de «Imprimir o guardar en PDF»', font=f_sec, fill=NOCHE)
y += 34
for par in pares:
    x = M
    h = 0
    for lab, a, d in par:
        for k, im in enumerate((a, d)):
            im2 = a1x(im, celda_m)
            hoja.paste(im2, (x, y))
            dw.rectangle((x, y, x + celda_m - 1, y + im2.height - 1), outline=(200, 190, 170))
            dw.text((x, y + im2.height + 4), ('ANTES · ' if k == 0 else 'DESPUÉS · ') + lab, font=f_lab,
                    fill=(150, 60, 40) if k == 0 else (30, 120, 60))
            h = max(h, im2.height)
            x += celda_m + M
    y += h + 34 + M
hoja = hoja.crop((0, 0, W, y + 10))
hoja.save(f'{DEST}/hoja-de-contacto-antes-despues.jpg', quality=85, optimize=True)
print('hoja', hoja.size)
