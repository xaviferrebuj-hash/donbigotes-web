#!/usr/bin/env python3
"""Prueba de la llamada con el Ratoncito en un build de Jekyll (30-dic-2026).

Uso:  python3 tools/prueba_llamada.py <carpeta _site> apagada|encendida
      (build con el gem github-pages; «encendida» = las dos banderas de _data/llamada.yml a true)

Comprueba, en las dos páginas de la llamada (es y es-419):
  - robots: noindex con la bandera apagada, index con ella encendida;
  - ni «{{» ni «{%» sueltos; FAQ visible = FAQPage, letra por letra; JSON-LD que se lee;
  - en es-419 ningún «€»; en ninguna «oficial», «auténtico» ni «verdadero Ratoncito»; el aviso de no afiliación;
  - el texto de «Antes de llamar» copiado literal de la app (versión llamada-previa-v4-31dic2026);
  - (31-dic) ni rastro de la foto de propina; precios 3,99 / 2,99 / 7,99 € en es; las dos muestras en <video> sin
    reproducción automática, con póster y su rótulo de IA, y sus ficheros en el build; la foto, antes de acostarle,
    con el truco del cojín y sin que salga nadie.
Y en el resto del sitio: con la bandera apagada, ningún enlace a las páginas de la llamada y ninguna en sitemap.xml
ni en llms.txt; encendida, el bloque en existe, home, /app-raton-perez/ y la comparativa (es y es-419).
Sale con 1 si algo falla.
"""
import html
import json
import re
import sys
from pathlib import Path

if len(sys.argv) != 3 or sys.argv[2] not in ("apagada", "encendida"):
    sys.exit(__doc__)
SITE, MODO = Path(sys.argv[1]), sys.argv[2]
ON = MODO == "encendida"
fallos = 0


def falla(msg):
    global fallos
    fallos += 1
    print("  ✗", msg)


PAGINAS = {
    "es": "llamada-ratoncito-perez/index.html",
    "es-419": "es-419/llamada-raton-perez/index.html",
}
# Literal de ratoncito_app/lib/llamada/catalogo_cuarto.dart, puntosAntesDeLlamar y casillasAntesDeLlamar
# (versión llamada-previa-v4-31dic2026, rama nube/llamada-fase-c2-31dic de don-bigotes).
ANTES_DE_LLAMAR = {
    "es": [
        "El Ratón es una voz hecha con IA (ElevenLabs); su recepcionista se lo dice a tu peque.",
        "Lo que digáis y el formulario van en directo a ElevenLabs; lo borramos al colgar.",
        "La foto va a fal y a Kling para crear el vídeo; Kling puede conservar un registro un tiempo limitado. Nuestro servidor solo guarda la compra.",
        "Unos 3 minutos (máximo 3:40).",
        "Soy mayor de 18 y estoy con mi peque, altavoz puesto.",
        "Sé que es IA. No diremos apellidos ni direcciones.",
    ],
    "es-419": [
        "El Ratón es una voz hecha con IA (ElevenLabs); su recepcionista se lo dice a tu hijo o hija.",
        "Lo que digan y el formulario van en directo a ElevenLabs; lo borramos al colgar.",
        "La foto va a fal y a Kling para crear el video; Kling puede conservar un registro un tiempo limitado. Nuestro servidor solo guarda la compra.",
        "Unos 3 minutos (máximo 3:40).",
        "Soy mayor de 18 y estoy con mi hijo o hija, con el altavoz activado.",
        "Sé que es IA. No diremos apellidos ni direcciones.",
    ],
}
# Las dos muestras: vídeo, póster y rótulo de IA visible (31-dic-2026). La foto: antes de acostarle, sin nadie.
MUESTRAS = {
    "es": [("/assets/video/llamada/ejemplo-cuarto-v1.mp4", "/assets/img/llamada/ejemplo-cuarto-v1-poster.webp", "Vídeo de ejemplo · creado con IA"),
           ("/assets/video/llamada/asi-suena-v1.mp4", "/assets/img/llamada/asi-suena-v1-poster.webp", "Ejemplo de llamada · voces creadas con IA")],
    "es-419": [("/assets/video/llamada/ejemplo-cuarto-v1.mp4", "/assets/img/llamada/ejemplo-cuarto-v1-poster.webp", "Video de ejemplo · creado con IA"),
               ("/assets/video/llamada/asi-suena-v1.mp4", "/assets/img/llamada/asi-suena-v1-poster.webp", "Ejemplo de llamada · voces creadas con IA")],
}
FOTO = {
    "es": ["La foto, antes de acostarle.", "pon un cojín bajo la manta y parecerá que duerme", "Que no salga nadie."],
    "es-419": ["La foto, antes de que se acueste.", "pon un cojín bajo la cobija y parecerá que duerme", "Que no salga nadie."],
}
limpio = lambda t: html.unescape(re.sub(r"<[^>]+>", "", t)).strip()

print(f"Páginas de la llamada ({MODO})")
for lang, rel in PAGINAS.items():
    s = (SITE / rel).read_text(encoding="utf-8")
    robots = re.search(r'<meta name="robots" content="([^"]+)">', s).group(1)
    if robots != ("index, follow" if ON else "noindex, nofollow"):
        falla(f"{rel}: robots «{robots}»")
    if "{{" in s or "{%" in s:
        falla(f"{rel}: Liquid suelto")
    bloques = re.findall(r'<script type="application/ld\+json">\s*(.*?)\s*</script>', s, re.S)
    try:
        datos = [json.loads(b) for b in bloques]
    except ValueError as e:
        falla(f"{rel}: JSON-LD no se lee ({e})")
        datos = []
    faq = next((d for d in datos if d.get("@type") == "FAQPage"), {"mainEntity": []})
    vis = re.findall(r'<details[^>]*><summary>(.*?)</summary><div class="ans">(.*?)</div></details>', s, re.S)
    if len(vis) != len(faq["mainEntity"]) or not 5 <= len(vis) <= 6:
        falla(f"{rel}: {len(vis)} preguntas visibles y {len(faq['mainEntity'])} en el FAQPage")
    for (q, a), e in zip(vis, faq["mainEntity"]):
        if limpio(q) != e["name"] or limpio(a) != e["acceptedAnswer"]["text"]:
            falla(f"{rel}: la pregunta «{limpio(q)}» no es literal en el FAQPage")
    texto = limpio(s)
    if lang == "es-419" and "€" in texto:
        falla(f"{rel}: lleva precio en euros")
    for prohibida in ("oficial", "auténtic", "verdadero Ratoncito", "verdadero Ratón"):
        if prohibida.lower() in texto.lower():
            falla(f"{rel}: dice «{prohibida}»")
    if "App no afiliada a ningún titular de marcas" not in texto:
        falla(f"{rel}: falta el aviso de no afiliación")
    for frase in ANTES_DE_LLAMAR[lang]:
        if frase not in texto:
            falla(f"{rel}: falta, literal, «{frase[:60]}…»")
    if "no se guarda nada" in texto.lower():
        falla(f"{rel}: dice «no se guarda nada»")
    for vieja in ("propina", "foto de «¡Pillado!» hecha con IA", "tres versiones"):
        if vieja in texto:
            falla(f"{rel}: aún habla de la foto de propina («{vieja}»)")
    if lang == "es":
        for precio in ("3,99 €", "2,99 €", "7,99 €"):
            if precio not in texto:
                falla(f"{rel}: falta el precio {precio}")
    for frase in FOTO[lang]:
        if frase not in texto:
            falla(f"{rel}: falta «{frase}»")
    videos = re.findall(r"<figure[^>]*>(.*?)</figure>", s, re.S)
    videos = [v for v in videos if "<video" in v]
    if len(videos) != 2:
        falla(f"{rel}: {len(videos)} vídeos (son dos muestras)")
    if re.search(r"<video[^>]*\bautoplay\b", s):
        falla(f"{rel}: un vídeo se reproduce solo")
    for mp4, poster, rotulo in MUESTRAS[lang]:
        fig = next((v for v in videos if mp4 in v), None)
        if fig is None:
            falla(f"{rel}: falta la muestra {mp4}")
            continue
        etiqueta = re.search(r"<video([^>]*)>", fig).group(1)
        if 'preload="none"' not in etiqueta or f'poster="{poster}"' not in etiqueta:
            falla(f"{rel}: {mp4} sin preload=none o sin su póster")
        if rotulo not in limpio(fig):
            falla(f"{rel}: {mp4} sin el rótulo «{rotulo}»")
        for f in (mp4, poster):
            if not (SITE / f.lstrip("/")).is_file():
                falla(f"{rel}: {f} no está en el build")

print("Resto del sitio")
enlace = re.compile(r'href="(?:https://donbigotes\.app)?/(?:es-419/llamada-raton-perez|llamada-ratoncito-perez)/')
con_enlace = sorted(
    str(p.relative_to(SITE)) for p in SITE.rglob("*.html")
    if str(p.relative_to(SITE)) not in PAGINAS.values() and enlace.search(p.read_text(encoding="utf-8", errors="ignore"))
)
for extra in ("sitemap.xml", "llms.txt"):
    if "llamada-ra" in (SITE / extra).read_text(encoding="utf-8"):
        (falla if not ON else print)(f"  · {extra} ya lleva la llamada")
if not ON and con_enlace:
    falla(f"con la bandera apagada la enlazan: {con_enlace}")
if ON:
    for rel in ("index.html", "es-419/index.html", "el-ratoncito-perez-existe/index.html",
                "es-419/el-ratoncito-perez-existe/index.html", "app-raton-perez/index.html",
                "es-419/app-raton-perez/index.html", "comparativa-apps-ratoncito-perez/index.html",
                "es-419/comparativa-apps-ratoncito-perez/index.html"):
        if rel not in con_enlace:
            falla(f"encendida, {rel} no enlaza la llamada")
    print(f"  · la enlazan {len(con_enlace)} páginas (el pie va en todas)")

print("OK" if not fallos else f"{fallos} fallo(s)")
sys.exit(1 if fallos else 0)
