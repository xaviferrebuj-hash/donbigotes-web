# 14-dic-2026 · Páginas de producto que enseñan lo que se vende

Rama `web/paginas-producto-14dic` (sale de main 83a2ad4). **Sin merge a main.** ElevenLabs: 0 créditos. fal.ai: 0.

**Páginas tocadas (11):** `/video-raton-perez/`, `/voz-raton-perez/`, `/foto-raton-perez/`, `/fotomontaje-ratoncito-perez/`, `/certificado-raton-perez/`, `/diploma-raton-perez/` y en es-419 `voz`, `foto`, `fotomontaje-raton-perez`, `certificado` y `diploma`. No existe `/es-419/video-raton-perez/`. `/fotomontaje-raton-perez/` es una redirección: sin tocar. El resto del sitio sale idéntico byte a byte en el build.

**Qué hay ahora**
- **Vídeo:** el de la Oficina de la app (`oficina_app_v3-b.mp4`) con la frase de «Martina» mezclada en el hueco del nombre, como hace el exportador de la app (sin ella quedaban 7 s sin voz). 2,55 MB (H.264, veryfast, CRF 27), póster del propio vídeo (29 KB), subtítulos, `controls playsinline preload="none"`, sin autoplay. Contenido comprobado con fotogramas y con Whisper medium: «…apuntarlo en el Gran Libro. A ver, tu nombre es… Martina. ¡Ya está! Tu diente guardará…». No usé «Lucía» por la prohibición de la skill de parecerse a «Lucía y el Ratón Pérez».
- **Voz:** tarjeta «Escucha una muestra» bajo la frase de entrada. Monta en el navegador la nota completa (42 s) con «Martina» (ES) o «Valentina» (es-419), con los archivos de la muestra post-carta y el evento existente «Muestra de voz», sin propiedades (`js/muestra-nombre.js`). Transcrita: «Hola, Martina… Buenas noches, Martina».
- **Foto:** `pillado-web.webp` arriba. **No hay «antes»** en ningún repo: el ejemplo de la app (`assets/ejemplos/ejemplo-pillado.webp`) es la misma imagen.
- **Certificado y diploma:** la imagen de ejemplo ya salía arriba en el móvil (capturas). No se ha tocado.
- **Tienda por dispositivo** (`_includes/producto.html`): en iPhone/iPad, App Store primero; en Android, Google Play primero. En ordenador, las dos insignias y el QR a `https://donbigotes.app/app/` (`assets/img/qr-app.svg`, generado con segno y leído de vuelta con OpenCV). Se cambia solo el orden visual: los href y sus utm, idénticos (comprobado). Comprobado con Playwright: 33 de 33 combinaciones de página y dispositivo correctas.
- **Textos:** el vídeo, «A la mañana siguiente, el Ratoncito le enseña desde su Oficina que su diente ya ha llegado» (fuera «prepara la visita de esta noche», en tres sitios). «Más de 200» → **386**: 1 en vídeo y 4 en cada página de voz, FAQPage incluido.

**La cifra: 386.** Sale de `don-bigotes-config`. El paquete publicado es `nombres_es` v3 (`enabled`, min_build 27 / iOS 13), con `audio/nombres/es/3/indice/indice.json` = 386 claves. Las 386 tienen frase de vídeo, con `inicio_ms` dentro del hueco 15.840-22.948 ms (los 16 `video/NN/grupo.zip`), y frases m1, m2, m3 y cumple. Coincide con CLAUDE.md y RELEASE.md («386 nombres»). El índice que viaja dentro de la app es el de la v1, con 285 claves: solo vale hasta que se baja el de la v3. En Latinoamérica suena la misma voz mientras no se publique `nombres_419`.

**Pesos** (KB descargados al cargar, iPhone/Android/ordenador; tabla completa en `tool/nube/capturas/paginas-producto-14dic/pesos.md`):
- vídeo, de 209,8 a 240,8 (póster);
- voz, de 212,1 a 221,9;
- foto, de 210,8 a 245,8;
- fotomontaje, certificado y diploma, +2,3 en el móvil y +4 en ordenador (QR).

El mp4 (2.494,6 KB) y la muestra de voz (350,8 KB con «Martina», 280,4 KB con «Valentina») solo se descargan al pulsar. Terceros: solo plausible.io, como antes. Eventos nuevos: ninguno. La política no se ha tocado.

**Commits:**
- `024d72d`: contenido;
- `9bb1428`: fechas de vídeo, voz y foto (ES y es-419) y `.md` regenerados;
- el último: capturas, pesos y este informe.

**Capturas:** `tool/nube/capturas/paginas-producto-14dic/`, antes y después a 390 px con iPhone, a 390 px con Android y a 1280 px. De cada una, la primera pantalla y la página entera, más el bloque de la app con el QR en ordenador.

**Qué falta / para Xavi**
1. **Merge a main:** necesita tu OK con fecha. Después, comprobar en producción con el móvil: que el vídeo suene, que la muestra suene en iPhone con el interruptor de silencio y que salga primero tu tienda.
2. **Mismo error, fuera de estas páginas:** `/app-raton-perez/` y `/es-419/app-raton-perez/` siguen diciendo que el vídeo «prepara la visita a tu casa… para ver en familia antes de dormir». Sin tocar: no estaba en el encargo.
3. **«Muestra de voz» ahora también sale desde las dos páginas de voz.** En Plausible, filtrar por página para no mezclarlo con la post-carta (ratio de [W6]).
4. **El QR lleva a `/app/` sin utm,** así que en las tiendas entra como canal «otros». Si quieres atribuirlo, hay que decidir el utm y regenerar el SVG.
5. **Imagen de la foto:** `pillado-web.webp` (Pexels, con licencia) muestra a una niña real dormida, y ahora sale arriba en las dos páginas de foto. Te lo señalo por la regla de «nunca niños reales o realistas».
6. **Otros pendientes:**
   - `tools/actualiza-fechas.sh` usa el `sed -i ''` de macOS. En Linux lo ejecuté con un envoltorio temporal, sin cambiar el script.
   - `js/muestra-voz.js` no lo usa ninguna página y aún dice «más de 200».
   - Se podría añadir `VideoObject` al JSON-LD del vídeo para que Google muestre la miniatura.

## v2 · ¡Pillado! sin niños (opción 3 de Xavi, 22:06)

Misma rama, sobre `b0fbaab`. **Sin merge a main.** fal.ai: 0. ElevenLabs: 0. Resuelve los puntos 2 y 5 de arriba y lo de `muestra-voz.js`.

**Hecho**
- **Imagen nueva: `pillado-web-v2.webp`.**
  - Origen: `compuesta-3-neutra-sigiloso.webp` (don-bigotes, rama `nube/ejemplo-pillado-14dic`, commit `ca88167`).
  - Formato: reducida a 800×600, WebP q85, como la anterior. No había variantes por tamaño ni `srcset`. Pesa 40,9 KB; la anterior, 33,0.
  - Contenido, comprobado a ojo: habitación vacía, el Ratoncito de puntillas en la almohada, sello «VERIFICADO».
  - Dónde: sustituida en las **14 páginas** que usaban la vieja (home, foto, fotomontaje, el-ratoncito-perez-existe, editable, primer-diente y ultimo-diente, ES y es-419). No salía en `/app/` ni en ningún `og:image`.
  - **`pillado-web.webp` borrada.**
  - Los 14 `alt` ya no hablan de «la niña» (ahora «…de puntillas sobre la cama…»).
  - El pie «…sobre la foto de una habitación» se queda.
  - `LICENCIA-PILLADO-WEB.md` recoge el origen nuevo: habitación generada con IA (Nano Banana 3), sin personas.
- **Fotomontaje (ES y es-419):** la etiqueta «03:12 h» del marco tapaba el sello «VERIFICADO» de la imagen nueva y se leía «03:12 HADO». La he pasado a la esquina superior derecha (`.flash`: `right:12px` en vez de `left:12px`).
- **`/app-raton-perez/`:** «Un vídeo personalizado para la mañana siguiente: desde su Oficina, el Ratoncito le enseña que su diente ya ha llegado.»
- **`/es-419/app-raton-perez/`:** «Un video personalizado para la mañana siguiente: desde su Oficina, el Ratón Pérez le muestra que su diente ya llegó.»
- **`js/muestra-voz.js` borrado:** no lo cargaba ninguna página. En el build no hay `<script>` que lo pida; solo lo nombra un comentario de `carta-gen.js`. El sprite `assets/audio/voz/nombres.mp3` + `.json` (987 KB) se queda: lo lee `tools/sprites_voz.py`.
- **Fechas:**
  - pase en las 16 páginas (las 14 + las dos de app) al 14-dic; las de foto ya lo estaban;
  - `.md` regenerados;
  - `actualiza-fechas.sh`, otra vez con el envoltorio temporal de `sed`.

**Comprobación**
- **Build:** gem github-pages 233 (Jekyll 3.10.0). 69 HTML, sin errores ni Liquid suelto, 0 referencias a `pillado-web.webp`.
- **Playwright:** iPhone 13 a 390 px y escritorio a 1280 px.
  - 32 de 32 cargas con 200;
  - 28 de 28 imágenes servidas como v2 a 800×600;
  - 0 errores de JS;
  - solo se bloqueó plausible.io.
- **Capturas:** en `tool/nube/capturas/paginas-producto-14dic/v2/` (12 MB), dos por página y tamaño:
  - `-imagen`: la imagen centrada en pantalla. En `app-raton-perez`, `-video`: la tarjeta del vídeo.
  - `-pantalla`: la primera pantalla.
  - Más `comprobacion.json`.

**Commits**
- `c451805`: contenido;
- `2bbe1d6`: `[fechas]` y `.md`;
- el último: etiqueta de fotomontaje, capturas y esta sección.

**Punto 2: imágenes con personas (solo la lista; nada cambiado)**

Revisé a ojo:
- las 102 imágenes que publica el sitio (`assets/`, raíz, `descargas/` y `prensa/kit/`);
- el zip del kit de prensa;
- los 10 PDF de `descargas/`;
- 8 fotogramas del vídeo de la Oficina.

**No queda ninguna foto real ni fotorrealista de una persona.** La única era `pillado-web.webp`, ya retirada. Lo único con persona es una **niña ilustrada** del cuento: estilo fieltro de la casa, no es una foto.

- `assets/img/cuento/cap01-1.webp` y `cap01-2.webp`: la niña despierta en la pastelería, de frente. Salen en `/cuento-ratoncito-perez/`, `/es-419/cuento-raton-perez/` y `/prensa/`, en las imágenes del capítulo 1 que cambian con el audio.
- `assets/img/cuento/cap01-3.webp`: pelo y lazo de la niña dormida, de espaldas. Mismas 3 páginas.
- `assets/img/cuento/cap01-6.webp`: la niña dormida, con la cara visible. Mismas 3 páginas.
- `prensa/kit/cuento/cap01-1.png`: la misma `cap01-1`, en grande. Ninguna página la muestra, pero se publica en su URL y va dentro de `prensa/kit/press-kit-don-bigotes.zip`, enlazado desde `/prensa/`.
- `prensa/kit/cuento/captura-reproductor-android.png`: miniatura de `cap01-1` dentro del reproductor. Igual: URL suelta y zip.

Sin personas: las capturas de ¡Pillado! del kit (la habitación tiene dos cuadros con dibujos de animales), los clásicos (solo animales), el diario, los diplomas y certificados, la carta y las descargas.

**Para Xavi**
1. **Merge a main:** necesita tu OK con fecha (lleva v1 y v2).
2. **Cuento:** decide si la niña ilustrada cabe en la regla de «nunca niños reales o realistas». Es dibujo de fieltro, no foto.
3. **Pie «sobre la foto de una habitación»:** la habitación es fotorrealista y está generada con IA. Si quieres avisarlo, se puede añadir «generada con IA» al pie. No lo he tocado: el encargo dice que el texto se queda.
4. **La app** sigue enseñando a la niña en `assets/ejemplos/ejemplo-pillado.webp`, y `miniatura-pillado.webp` sale de esa misma foto (informe de la rama `nube/ejemplo-pillado-14dic`). Fuera de la web; pendiente.
5. **Momento del vídeo:**
   - `/viaje-del-diente/` (paso 5 y su HowTo) y `/comparativa-apps-ratoncito-perez/` lo ponen «antes de dormir» del día siguiente;
   - `/video-raton-perez/` y ahora `/app-raton-perez/` dicen «a la mañana siguiente».
   
   Sin tocar.
6. **Siguen igual:** el QR sin utm, `VideoObject` y el `sed` de macOS en `actualiza-fechas.sh`.
