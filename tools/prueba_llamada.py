#!/usr/bin/env python3
"""Prueba de la llamada con el Ratoncito en un build de Jekyll (30-dic-2026).

Uso:  python3 tools/prueba_llamada.py <carpeta _site> apagada|encendida
      (build con el gem github-pages; «encendida» = las dos banderas de _data/llamada.yml a true)

Comprueba, en las dos páginas de la llamada (es y es-419):
  - robots: noindex con la bandera apagada, index con ella encendida;
  - ni «{{» ni «{%» sueltos; FAQ visible = FAQPage, letra por letra; JSON-LD que se lee;
  - en es-419 ningún «€»; en ninguna «oficial», «auténtico» ni «verdadero Ratoncito»; el aviso de no afiliación;
  - el texto de «Antes de llamar» copiado literal de la app (versión llamada-previa-v3-29dic2026).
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
# Literal de ratoncito_app/lib/llamada/catalogo_llamada.dart (rama nube/llamada-fase-a-29dic de don-bigotes).
ANTES_DE_LLAMAR = {
    "es": [
        "El Ratón de la llamada es una voz creada con inteligencia artificial. Al empezar, la recepcionista de su Oficina se lo cuenta a tu peque, dentro del cuento.",
        "Para hablar con él, la app usa el micrófono. La voz de quien hable cerca del móvil y lo que has rellenado viajan en directo, cifrados, a ElevenLabs, el servicio que da voz al Ratón. La app no graba la llamada. El servicio de voz guarda lo hablado y lo que has rellenado mientras dura, y lo borramos al colgar.",
        "Dura unos tres minutos y se corta sola a los 3:40. Puedes colgar cuando quieras.",
        "Estoy al lado de mi peque y el altavoz está puesto.",
        "Sé que el Ratón es una voz hecha con inteligencia artificial y que lo que se diga cerca del móvil viaja en directo al servicio de voz. No diremos apellidos ni direcciones.",
    ],
    "es-419": [
        "El Ratón de la llamada es una voz creada con inteligencia artificial. Al empezar, la recepcionista de su Oficina se lo cuenta a tu hijo o hija, dentro del cuento.",
        "Para hablar con él, la app usa el micrófono. La voz de quien hable cerca del celular y lo que llenaste viajan en directo, cifrados, a ElevenLabs, el servicio que da voz al Ratón. La app no graba la llamada. El servicio de voz guarda lo hablado y lo que llenaste mientras dura, y lo borramos al colgar.",
        "Dura unos tres minutos y se corta sola a los 3:40. Puedes colgar cuando quieras.",
        "Estoy al lado de mi hijo o hija y el altavoz del celular está activado.",
        "Sé que el Ratón es una voz hecha con inteligencia artificial y que lo que se diga cerca del celular viaja en directo al servicio de voz. No diremos apellidos ni direcciones.",
    ],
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
