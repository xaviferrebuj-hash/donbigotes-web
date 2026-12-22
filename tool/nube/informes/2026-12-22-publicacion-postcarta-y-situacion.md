# 22-dic-2026 · Encargo A: corregir y publicar la post-carta y las cartas por situación

**Estado: corregido y probado, SIN PUBLICAR.** Al hacer `git push origin main` (01:24 de Madrid), el modo automático de la sesión lo bloqueó como acción destructiva, pese a la autorización del encargo (22-dic-2026, 01:08). No he buscado otra vía. **main sigue en `8b4149c`**: en producción no ha cambiado nada y no hay nada que revertir. Créditos: 0 (ElevenLabs y fal). Sin eventos nuevos. No he tocado `web/carta-visible-22dic` (aún no estaba en GitHub).

## Qué he hecho

**Rama `web/despues-de-la-carta-22dic`**, ahora en `611cdb2`:
- `e6caef0`: correcciones en las 12 páginas.
  - Frase ES: «**Gratis:** apunta este diente en su diario de dientes; en la app, cada diente guarda su carta.»
  - Frase es-419: «**Gratis:** anota este diente en su diario de dientes; en la app, cada diente guarda su carta.»
  - QR propio en `assets/img/qr-postcarta.svg` y `assets/img/qr-postcarta-419.svg` (segno, nivel M, versión 6).
  - `_includes/qr-app.html` admite `svg=` opcional. Sin ese parámetro sale el QR de siempre, así que las páginas de producto no cambian (comprobado en el `_site`).
- `611cdb2`: trae main (`8b4149c`), sin conflictos.
- Pase de fechas y `.md`: sin cambios, porque ya decían 22 de diciembre y la post-carta no llega a los `.md`.

**Rama `web/cartas-situacion-22dic`:**
- `338fc9e`: correcciones en las seis páginas.
  - Sello: es el de la cabecera de carta para imprimir. Lleva «OFICINA DEL RATONCITO PÉREZ» (es-419: «OFICINA DEL RATÓN PÉREZ») y «· DESDE 1894 ·» con el diente, en SVG en línea.
  - Va en la tinta azul del sello anterior (`#33296f`), con la misma caja (27 %, máximo 104 px: 104 en el ordenador y 85 en un móvil de 390).
  - Para que se lea, la letra va más grande que la de la cabecera. Es vectorial, también al imprimir.
  - Las demás cartas siguen con su sello de siempre.
  - Título del bloque: «Para esta noche, la app Don Bigotes».
  - Paso 1 de «diente perdido»: «…, le pasa a muchos niños». La carta no cambia.
  - `tools/prueba_cartas_situacion.js` comprueba ahora las tres cosas. Sobre el build anterior da 14 fallos, así que distingue.
- `e387372`: `[fechas]` 22 de diciembre en las seis páginas y `.md` regenerados (título del bloque y paso 1).
- El último commit: este informe y `tool/nube/capturas/publicacion-22dic/`.

## Enrutador y QR

- **`enrutador.js` no necesita cambios.** Acepta `web` (lista de canales) y `qr-postcarta` (cumple `[a-z0-9-]`, ≤20).
- **En Android** el QR llega a Play como `referrer=utm_source=web&utm_medium=qr-postcarta&utm_campaign=postcarta`. En es-419, con `postcarta-419`.
- **En iPhone** llega a App Store con `ct=web`, como dice el diseño del enrutador: App Store recibe solo el canal.
  - Ningún otro enlace a `/app/` usa `web`, así que en App Store Connect `ct=web` es solo este QR.
  - Lo que no distingue es España de LATAM.
- **Descodificación:**
  - Los SVG, a 104, 128 y 300 px: correctos.
  - Las capturas del QR en las 12 páginas a 1024 y 1280 px (1×): **ZXing lee 24 de 24** con la dirección exacta.
  - OpenCV falla en 3 de es-419 a 104 px. Lo he probado con varias versiones del QR y falla al azar a ese tamaño, así que lo apunto como dato.

## Pruebas (antes de publicar, sobre el main combinado de las dos fusiones)

- **Build:** gem github-pages 233 (Jekyll 3.10). Sin errores y sin Liquid suelto, 75 HTML.
- **`_site` frente a main:** solo cambian los ficheros de las dos ramas.
- **Resultados:**
  - Post-carta: **84 de 84**.
  - Impresión: **30 de 30 en una hoja**.
  - `prueba_cartas_situacion.js`: **274 de 274**.
  - `prueba_aterrizaje_c.js` (`/c/`): **298 de 298**.
  - Frase, QR y destino: 36 de 36, más 4 de 4.
  - `hreflang --check`: OK.
  - Las cartas impresas en A4 salen en 1 hoja.
- **`comprobar-atribucion.js`:** 2 fallos, los mismos que ya tiene main (`cuando-se-caen-los-dientes-de-leche-latam`, de 41 caracteres).
- **Capturas que he mirado yo** (`tool/nube/capturas/publicacion-22dic/`, empieza por `hoja-de-contacto.jpg`):
  - el sello en pantalla (390 a 2×, 1280 a 1× y 2×);
  - el sello impreso (página entera y detalle a 300 ppp);
  - el bloque con el QR (1280, 1024 y 390, ES y es-419).

## Qué no he podido comprobar

Nada en producción:
- las seis páginas con 200;
- el bloque al generar la carta en `/`, `/editable/` y `/es-419/`;
- el QR en vivo;
- `/c/`, `/d/` y las dos páginas de carta para imprimir;
- el workflow de IndexNow.

No he escaneado el QR con un móvil real.

## Para publicar (lo que bloqueó el modo automático)

Desde un clon con permiso de push, o desde una sesión en la que Xavi apruebe el push:
```
git checkout main && git pull
git merge --no-ff origin/web/despues-de-la-carta-22dic -m "Publica el después de la carta: frase de lo gratis exacta y QR propio medible (web/despues-de-la-carta-22dic, 611cdb2; autorizado por Xavi: merge a main, 22-dic-2026 01:08)"
git merge --no-ff e387372 -m "Publica las cartas por situación con sello sin «Diente recibido» y bloque «Para esta noche» (web/cartas-situacion-22dic, e387372; autorizado por Xavi: merge a main, 22-dic-2026 01:08)"
git push origin main
```
- El segundo merge es de `e387372`, el commit probado, sin este informe.
- El único fichero en común es `sitemap.xml`, y se fusiona solo.
- Después:
  - `node tools/prueba_cartas_situacion.js https://donbigotes.app`;
  - el script de la post-carta contra producción;
  - comprobar el run de IndexNow.
