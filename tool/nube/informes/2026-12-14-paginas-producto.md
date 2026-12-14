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
