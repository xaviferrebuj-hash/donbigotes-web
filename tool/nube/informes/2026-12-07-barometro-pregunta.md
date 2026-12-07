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
