# 2026-12-07 · Pregunta del Barómetro del Ratoncito Pérez tras la carta

- **Hecho.** Rama `web/barometro-pregunta` (sale de main `fff1bf7`). Cambian solo `js/carta-gen.js` y `assets/carta-gen.css`; ninguna página HTML. El bloque lo crea el JS dentro de la pantalla post-carta (`#pcPantalla`), detrás del cuento y antes de «Seguir solo con la carta», como el módulo del cuento. No tapa voz, tiendas ni «Imprimir». Commits: `4c869ef` (código) y el de este informe con las capturas.
- **Dónde sale.** En las 12 páginas con generador: las dos home, `editable`, `primer-diente`, `ultimo-diente`, `el-ratoncito-perez-existe`, `carta-ratoncito-perez-segun-edad` y sus versiones `/es-419/`. Las dos `/carta-para-imprimir/` no tienen generador: su botón lleva a `/#crear` y `/es-419/#crear`, así que el bloque sale ahí.
- **Cómo funciona.** País preseleccionado con `navigator.language` (es-ES, es-MX, es-AR, es-CO, es-CL, es-PE; cualquier otro idioma: España en las páginas de España y México en las es-419). Sin red ni geolocalización. Cinco tramos en la moneda del país (una línea «Importes en euros (€).», que cambia con el país) y «Otra cosa (un regalo, una nota)». Un toque manda **un** evento y el bloque pasa a «Gracias. En enero contamos cuánto deja en cada país.». En `localStorage` solo queda `db_barometro=1`, dentro de try/catch. Con esa marca, el bloque no vuelve a salir en ese navegador.
- **Evento.** `plausible('Barómetro <País>: <tramo> <moneda>')`, **sin propiedades**: la regla 12 del CLAUDE.md dice que el plan no enseña propiedades (aunque «Carta generada» manda `tramo`). No sale nada más: ni nombre, ni carta, ni identificadores. Comprobado en local con Playwright, con plausible.io bloqueado: la cola recibe solo «Carta generada» y «Barómetro España: 1-2 €» (o «México: 10-20 MX$»). La preselección se probó con 10 idiomas y páginas, sin errores JS.
- **Objetivos a crear en Plausible (42, Custom event, nombre exacto).** Mejor crearlos antes del merge:

```
Barómetro España: menos de 1 €
Barómetro España: 1-2 €
Barómetro España: 3-5 €
Barómetro España: 6-10 €
Barómetro España: más de 10 €
Barómetro España: otra cosa
Barómetro México: menos de 10 MX$
Barómetro México: 10-20 MX$
Barómetro México: 21-50 MX$
Barómetro México: 51-100 MX$
Barómetro México: más de 100 MX$
Barómetro México: otra cosa
Barómetro Argentina: menos de 1.000 ARS
Barómetro Argentina: 1.000-2.000 ARS
Barómetro Argentina: 2.001-5.000 ARS
Barómetro Argentina: 5.001-10.000 ARS
Barómetro Argentina: más de 10.000 ARS
Barómetro Argentina: otra cosa
Barómetro Colombia: menos de 2.000 COP
Barómetro Colombia: 2.000-5.000 COP
Barómetro Colombia: 5.001-10.000 COP
Barómetro Colombia: 10.001-20.000 COP
Barómetro Colombia: más de 20.000 COP
Barómetro Colombia: otra cosa
Barómetro Chile: menos de 500 CLP
Barómetro Chile: 500-1.000 CLP
Barómetro Chile: 1.001-2.000 CLP
Barómetro Chile: 2.001-5.000 CLP
Barómetro Chile: más de 5.000 CLP
Barómetro Chile: otra cosa
Barómetro Perú: menos de 1 S/
Barómetro Perú: 1-2 S/
Barómetro Perú: 3-5 S/
Barómetro Perú: 6-10 S/
Barómetro Perú: más de 10 S/
Barómetro Perú: otra cosa
Barómetro Otro país: menos de 1 US$
Barómetro Otro país: 1-2 US$
Barómetro Otro país: 3-5 US$
Barómetro Otro país: 6-10 US$
Barómetro Otro país: más de 10 US$
Barómetro Otro país: otra cosa
```

- **Build.** Compila con el gem github-pages 233 (Jekyll 3.10.0, Gemfile fuera del repo), sin errores y sin Liquid sin procesar. No he pasado `tools/actualiza-fechas.sh` ni `generar_md.py`, y no he tocado el sitemap: no cambia ninguna página HTML y el bloque no llega a los `.md`.
- **Capturas** (JPEG, 2x) en `tool/nube/capturas/barometro/`: `es-` y `es419-` × `390-` y `1280-`, cada una en tres versiones. `-pantalla`: panel post-carta entero, con el bloque. `-bloque`: vista con el bloque. `-respondido`: después de tocar un tramo.
- **Dudas para Xavi antes del merge.** (1) **Privacidad:** la Parte B dice que la web «no tiene formularios ni te pide datos», y el punto 13 solo nombra eventos como «se ha generado una carta». Propongo añadir al punto 13: «Si respondes a la pregunta del Barómetro tras crear la carta, contamos tu respuesta (país y tramo) como un evento anónimo más; tu navegador guarda solo que ya has respondido, para no volver a preguntarte.» No lo he tocado; si entra, lleva su pase de fechas con el merge. (2) La línea de moneda «Importes en …» no estaba en el encargo: la he puesto para no repetir la moneda en cada botón. (3) No hay evento de «bloque visto»: el denominador sería «Carta generada». (4) La muestra solo incluye a quien genera la carta en la web: conviene decirlo al publicar el dato en enero.
- Créditos: ElevenLabs 0, fal 0. Nada a main ni a producción.

## Política (20:40)

- **Hecho.** La frase aprobada, literal, como párrafo propio al final del punto 13 (tras la base legal, antes del 14). Fuera de la lista a propósito: el primer punto de la lista dice que Plausible no guarda nada en el navegador, y así queda claro que la marca es nuestra. Archivos: `privacidad/index.html` y `privacidad/index.md`. No hay versión es-419 de la política ni FAQPage.
- **Commits.** `e55e6ec` (contenido) y `75b3272` (`[fechas]`: «Última actualización: 7 de diciembre de 2026» y `.md` regenerado; el resto de `.md` sale idéntico). `tools/actualiza-fechas.sh privacidad` aborta porque `/privacidad/` **no está en `sitemap.xml`** y la página no tiene `fecha-actualizacion` ni JSON-LD: apliqué su mismo cálculo a la línea visible, como en los cambios del 9 y 10-nov. No la he añadido al sitemap (fuera del encargo).
- **Build.** github-pages 233 (Jekyll 3.10.0): sale sin errores; `_site/privacidad/` lleva la frase y la fecha, sin Liquid sin procesar.
- **Captura.** `tool/nube/capturas/barometro/politica-390.jpg` (390 px, 2x): el punto 13 entero, con la frase al final. Sin errores JS.
- **Contradicciones (no tocadas; frase que propongo):**
  - «En corto» (no es la Parte B, pero es donde está la cita): «no tiene formularios ni te pide datos: solo medimos las visitas…» → «La web donbigotes.app no tiene formularios ni te pide datos personales: solo medimos las visitas de forma anónima y sin cookies, y, si contestas la pregunta del Barómetro tras crear la carta, contamos tu respuesta sin saber quién eres.»
  - Punto 12, en negrita: «…no recoge correos ni ningún otro dato.» Choca de forma literal con contar país y tramo → «Desde el 9 de noviembre de 2026 la web no tiene formularios y no recoge correos ni ningún otro dato personal.»
  - Punto 14: «La web no instala cookies… no hay nada que consentir.» `db_barometro` no es una cookie, pero la guía de cookies de la AEPD también cubre `localStorage`. **Esto ya pasaba antes del Barómetro:** `js/enlaces-app.js` guarda `db_utm` en `sessionStorage` (los parámetros de campaña de la visita) y `db_banda_android` en `localStorage` (banda de la app cerrada, 7 días). Las marcas que recuerdan una elección de la persona deberían estar entre las exentas, pero no soy abogado: que lo confirme quien revise la política. Si se quiere decir: «La web no instala cookies, ni propias ni de terceros. Sí guarda en tu navegador alguna marca suelta, que no te identifica y no sale de tu dispositivo: por ejemplo, que ya has respondido a la pregunta del Barómetro (punto 13) o que has cerrado el aviso de la app. Por eso no verás ningún aviso de cookies: no hay nada que consentir.» (`db_utm` viene del UTM de campaña: el texto que lo cubra lo decide el chat, no esta sesión.)
- Créditos: ElevenLabs 0, fal 0. Nada a main.

## Política, correcciones (21:11)

- **Hecho.** Las tres frases que Xavi aprobó a las 21:11 están en `privacidad/index.html`, cambiadas con str_replace y sin tocar nada más. El arranque de «En corto» ya era «La web donbigotes.app» (en negrita) y se queda igual. También siguen como estaban la negrita del punto 12 y la de «no instala cookies».
- **Commits.** `bc2c846` (contenido) y `4237617` (`[fechas]`: solo `privacidad/index.md` regenerado; el resto de `.md` sale idéntico). La fecha visible sigue en «7 de diciembre de 2026», que es la del último commit. `tools/actualiza-fechas.sh privacidad` vuelve a abortar sin tocar nada, porque `/privacidad/` no está en el sitemap.
- **Texto final en el HTML:**
  1. «En corto» (línea 123): `<strong>La web donbigotes.app</strong> no tiene formularios ni te pide datos personales: solo medimos las visitas de forma anónima y sin cookies, y, si contestas la pregunta del Barómetro tras crear la carta, contamos tu respuesta sin saber quién eres.` (sigue «Si nos dejaste tu correo…», sin cambios).
  2. Punto 12 (línea 223): `<strong>Desde el 9 de noviembre de 2026 la web no tiene formularios y no recoge correos ni ningún otro dato personal.</strong>`
  3. Punto 14 (línea 244): `La web <strong>no instala cookies</strong>, ni propias ni de terceros. Sí guarda en tu navegador alguna marca suelta, que no te identifica y no sale de tu dispositivo: por ejemplo, que ya has respondido a la pregunta del Barómetro (punto 13) o que has cerrado el aviso de la app. Por eso no verás ningún aviso de cookies: no hay nada que consentir.`
- **Build.** Con el gem github-pages 233 (Jekyll 3.10.0, Gemfile fuera del repo) compila sin errores. `_site/privacidad/` lleva las tres frases y la fecha, con cabecera y pie y sin Liquid sin procesar.
- **Captura.** `tool/nube/capturas/barometro/politica-correcciones-390.jpg` (390 px, 2x): una hoja con tres recortes, el «En corto» entero, el punto 12 y el punto 14, cada uno con su título. Sin errores JS.
- **Falta.** El merge a main, que necesita el OK de Xavi; se publica con el resto de la rama. Sigue pendiente lo de `db_utm` en el punto 14, que decide el chat.
- Créditos: ElevenLabs 0, fal 0. Nada a main.

## Publicación (21:22)

- **Merge.** `7298111` (`--no-ff` de `web/barometro-pregunta` en main, «autorizado por Xavi: merge a main, 7-dic-2026»). Antes: la rama acababa exactamente en `0ecd8a2` y main seguía en `fff1bf7`, que era la base de la rama, así que no había conflictos posibles. El árbol fusionado es idéntico byte a byte al de la rama compilada. Push `fff1bf7..7298111`.
- **Build.** Sobre la rama, con el gem github-pages 233 (Jekyll 3.10.0, Gemfile fuera del repo): sin errores, 69 HTML, sin Liquid sin procesar ni el tema. `_site/privacidad/` lleva las tres frases.
- **Pages.** Run `47911047012` («pages build and deployment»): success en ~1 min. Con el mismo push se lanzó solo `IndexNow ping` (run `47911049732`, success), porque cambió `privacidad/index.html`.
- **Producción (curl con `?v=<timestamp>`, HTTP 200).** `/js/carta-gen.js` es idéntico al del build: «Barómetro» ×4 y «db_barometro» ×1. `/privacidad/`: «Si respondes a la pregunta del Barómetro», «ningún otro dato personal» y «Sí guarda en tu navegador alguna marca suelta», cada una una vez.
- **Playwright (390 px, 2x, plausible.io bloqueado).** Se generó una carta de prueba («Prueba») en `/` (es-ES) y en `/es-419/` (es-MX). Las dos sacan el bloque con 6 tramos: España en euros (€) y México en pesos mexicanos (MX$). No se pulsó ningún tramo: sin marca `db_barometro` y sin evento del Barómetro en la cola. La única petición a plausible.io fue la carga del script, y quedó bloqueada: «Crear carta - clic» y «Carta generada» se quedaron en la cola local y no salieron. Sin errores JS.
- **Capturas.** `tool/nube/capturas/barometro/produccion-es-390.jpg` y `tool/nube/capturas/barometro/produccion-es419-390.jpg`.
- **Falta.** Los 42 objetivos del Barómetro en Plausible (lista arriba), si no están creados: esta sesión no toca cuentas y no lo ha comprobado. Sigue pendiente lo de `db_utm` en el punto 14, que decide el chat. Créditos: ElevenLabs 0, fal 0.
