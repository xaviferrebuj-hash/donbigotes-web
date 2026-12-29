# 28-dic-2026 · Pie sin «Escríbenos por WhatsApp»

Rama `web/pie-sin-whatsapp-28dic`, que sale de main `253af45`. **Sin merge a main.** ElevenLabs: 0 créditos. fal.ai: 0.

**Resumen**
- El enlace salía de un único sitio común: `_includes/pie.html`, con el texto en `_data/navegacion.yml`. Lo he quitado en España y en es-419. También he borrado la clave `whatsapp` del YAML, que ya no usa nadie.
- Lo que publicar arreglaría: en las **59 páginas** con pie común desaparece esa línea y no cambia nada más.
- El resto del pie queda igual: «Don Bigotes», hola@donbigotes.app, el cambio a la versión España/LATAM, Privacidad y Términos de uso. No queda hueco ni separador: cada enlace es un bloque propio y no hay separadores en el CSS.
- Sin pase de fechas, sin `.md` cambiados (los he regenerado y salen idénticos), sin eventos nuevos y sin cambios de título, descripción ni H1.

**Commits**
- `192248b`: el cambio (2 ficheros, 3 líneas borradas).
- El último de la rama: capturas, scripts de comprobación y este informe.
- **Para fusionar:** la punta de `web/pie-sin-whatsapp-28dic`. Todo el cambio de la web está en `192248b`.

## Comprobaciones

- **Build:** gem github-pages 233 (Jekyll 3.10), `LANG=C.UTF-8`, con el Gemfile fuera del repo. Correcto: 76 HTML, sin errores y sin Liquid sin procesar.
- **Apariciones en el sitio compilado:**

  | | main `253af45` | Rama |
  |---|---|---|
  | `wa.me/34696646314` | 59 páginas | 0 |
  | «Escríbenos por WhatsApp» | 59 páginas | 0 |
  | El número en cualquier forma | 59 páginas | 0 |

  Las 17 páginas sin pie común (redirecciones, `/app/`, `/carta/`, `/es-419/carta/`…) no lo llevaban.
- **hola@donbigotes.app** sigue en la columna de marca del pie en las 59 páginas.
- **Diff del sitio compilado contra main:** cambian exactamente esas 59 páginas, y en cada una solo desaparece la línea del enlace.
- **Playwright** (main → rama, con los mismos números):

  | Prueba | main | Rama |
  |---|---|---|
  | Aterrizaje `/c/` (`tools/prueba_aterrizaje_c.js`) | 298 comprobaciones, 0 fallos | 298, 0 fallos |
  | Cartas por situación (`tools/prueba_cartas_situacion.js`) | 274, 0 fallos | 274, 0 fallos |
  | Carta visible (`tools/prueba_carta_visible.js`) | 469, 0 fallos | 469, 0 fallos |
  | Después de la carta (`tool/nube/capturas/despues-de-la-carta-22dic/scripts/verifica.js`) | 84 combinaciones, 0 fallos | 84, 0 fallos |
- **`git diff --stat` contra main:**
  - `_includes/pie.html` y `_data/navegacion.yml`, que son el pie.
  - `tool/nube/…`: capturas, scripts y este informe. `tool/` está excluida del build y no se publica.

  Ningún fichero es contenido de página.
- **Capturas:** `tool/nube/capturas/pie-sin-whatsapp-28dic/`.
  - `pie-<es|es-419>-<movil-390|ordenador-1280>-<antes|despues>.jpg`.
  - Para verlo de un vistazo, las hojas `hoja-*.jpg`, con antes y después lado a lado.
  - Los enlaces del pie, volcados en `pie-antes.json` y `pie-despues.json`.

## Punto 3: búsqueda en todo el repo

- **Datos estructurados (JSON-LD):** no hay `contactPoint` ni `telephone` en ninguna página. Los `sameAs` son YouTube, Pinterest e Instagram, más `ratonperez.com` en 2 páginas, que es la Casa Museo. Ninguno lleva WhatsApp. Nada que quitar.
- **`llms.txt`, `/prensa/` (kit incluido), `/privacidad/` y `/terminos/`:** ni el número ni WhatsApp como vía de contacto. La política y los términos solo dan hola@donbigotes.app. **No hay nada que tengas que decidir ahí.**
- **Notas internas de `_docs/`** (no se publican; no las he tocado porque son registro histórico). Ahora describen un pie que ya no existe:
  - `_docs/ES419-FOOTER-PENDIENTE.md`, línea 13: «El mismo día, «Escríbenos por WhatsApp» pasó a «Escríbannos» en las 8 páginas».
  - El mismo fichero, línea 57: «`https://wa.me/34696646314`, la privacidad en `don-bigotes-config` y `#seal`. Se dejan igual.»
  - `_docs/COPY-ES419-ULTIMO-DIENTE-20SEP.md`, línea 85: «el WhatsApp y la privacidad, igual que el resto de páginas `/es-419/`.»
- **WhatsApp para compartir:** las menciones de WhatsApp que quedan son todas para compartir. Ninguna es una vía de contacto con nosotros, y no las he tocado:
  - la ficha del diario para los abuelos;
  - la cápsula de la home y de `/app-raton-perez/`;
  - el kit de prensa;
  - `utm_medium=whatsapp` en `js/enrutador.js`.

  En la web no hay ningún botón `wa.me/?text=…`, así que el punto 2 no tenía nada que proteger.

## Cosas raras o a tener en cuenta

- **Fuera del encargo, solo lectura:** en los clones locales de la app (`don-bigotes` main `570fd92`) y de `don-bigotes-config` (main `5d312e2`) el número no está en el código ni en la config. Solo aparece en un parche viejo de la web que hay guardado en `ratoncito_app/tool/nube/informes/2026-11-04-web-parche/`, que no hace nada.
- **Fuera de mi alcance:** no he podido mirar la ficha de Play ni la de App Store, las bios de Instagram, YouTube o Pinterest, ni Google Business. Si el número está en alguno de esos sitios, sigue a la vista.
- **IndexNow:** al publicar, el workflow no avisará a Bing. Solo avisa de las páginas cuyo `index.html` cambia, y aquí cambia el include, no las páginas. Google y Bing verán el pie nuevo cuando vuelvan a pasar. Si lo quieres antes, haría falta un ping manual.

## Qué falta

1. **Tu OK de merge a main, con fecha.** Después, comprueba en producción el pie de la home ES y el de `/es-419/`.
