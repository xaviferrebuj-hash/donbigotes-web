# La carta a la vista, paso a la app y video para LATAM · 22-dic-2026 (encargo B)

**Estado:** hecho en la rama `web/carta-visible-22dic`, que sale de `5abede2` y lleva ya `origin/main` (`7aa1829`, con las cartas por situación y «después de la carta» publicadas). Push hecho. **Sin merge ni publicación.** Créditos: 0 de ElevenLabs y 0 de fal.ai. Eventos nuevos de Plausible: ninguno. No he tocado la app, ni `web/cartas-situacion-22dic`, ni `web/despues-de-la-carta-22dic`.

**Commits:**
- `7cab28c`: la carta a la vista y el paso a la app.
- `745ee36`: `/es-419/video-raton-perez/`.
- `3f7db81`: `[fechas]` y `.md`.
- `c125ee6`: arreglos (Android y QR) y la prueba `tools/prueba_carta_visible.js`.
- `58f686f`: merge de `origin/main`.
- El último: este informe y las capturas.

## Qué he hecho

### 1 · La carta de verdad, visible (`/carta-para-imprimir/` y `/es-419/carta-para-imprimir/`)
- **Cabecera.** El dibujo con rayas grises («Querida Lucía») se sustituye por la carta del generador con el nombre «Martina»: la muestra que ya existía (`assets/img/carta/79/muestra-martina*.webp`), la carta «Tejados» de 7 o más años.
  - En ordenador se ve entera, a la derecha, con el pie «Así sale con el nombre «Martina» (carta de 7 o más años)».
  - En el móvil se ve la parte de arriba: los tejados, el membrete y «¡Hola, Martina!». Al tocarla se abre entera.
  - «Crear mi carta gratis» y «Descargar» quedan en la primera pantalla a 360, a 390 (iPhone 13, 664 px visibles) y a 1280.
- **«El texto de la carta».** Lleva la imagen del PDF que se descarga, sacada del propio PDF (`pdftoppm` a 150 ppp, 1240×1754) y entera. En ordenador va al lado del texto; en el móvil, encima. Debajo, un enlace para descargar el PDF.
- **Imágenes para Google**, como en `/certificado-raton-perez/`:
  - `carta-ratoncito-perez-para-imprimir.jpg` y `carta-raton-perez-para-imprimir.jpg`, de 816×1210 y 148 KB. Son `primaryImageOfPage`.
  - `carta-ratoncito-perez-pdf-a4.jpg` y `carta-raton-perez-pdf-a4.jpg`, de 1240×1754 y 172-188 KB.
  - Cada una lleva WebP con `srcset`, alt fiel, `width`/`height`, `ImageObject` y `image:image` en el sitemap.
  - La de cabecera va con `fetchpriority="high"` y sin `loading=lazy`; la del PDF, con `lazy`.
- **Título, descripción y H1, sin tocar.** La prueba lo comprueba.

### 2 · Paso a la app desde los cuatro imprimibles (`_includes/paso-app.html`)
- **Elegí la muestra de voz, no la imagen de «¡Pillado!».** Motivos:
  - En la voz se oye el nombre, que es lo que se vende.
  - La carta es papel y no habla: la voz es justo lo que la carta no da.
  - Ya tiene su evento («Muestra de voz»), así que se mide sin crear ninguno.
  - No se descarga nada hasta pulsar (es lo de `/voz-raton-perez/`: «Martina» en ES, «Valentina» en es-419).
- **Dónde va.** Justo detrás de la descarga y del bloque «La carta con su nombre», sin tapar nada.
- **Tienda según el móvil:**
  - en iPhone/iPad, solo la App Store;
  - en Android, solo Google Play;
  - en ordenador, las dos y el QR (`_includes/qr-app.html`, con el `svg=` que trajo main).
- **Campañas:**
  - Google Play: `utm_source=web&utm_medium=web-contenido&utm_campaign=carta-imprimir` (`certificado`, `carta-imprimir-419`, `certificado-419`).
  - App Store: `ct=` con el mismo nombre.
  - QR: `https://donbigotes.app/app/?utm_source=web&utm_medium=qr&utm_campaign=<campaña>`, cuatro SVG nuevos (segno, nivel M).
  - El enrutador las acepta: la campaña llega a Play y App Store recibe `ct=web`, porque el enrutador no le pasa campaña. `tools/comprobar-atribucion.js` las admite: las he añadido a su lista cerrada, con casos del enrutador.
- **`cta-app`:**
  - En las dos de carta, el bloque `cta-app` sigue donde estaba, tras «El texto de la carta». No quedan seguidos.
  - En los dos certificados, justo debajo había un botón «📲 Descargar la app gratis» con su nota. El bloque nuevo los sustituye (integrado) y la nota pasa a su pie. El `cta-app` del final se queda.

### 3 · `/es-419/video-raton-perez/`
- Misma estructura, el mismo vídeo (`oficina-v3b-martina.mp4`, con su `.vtt`) y los mismos componentes que la de España.
- **Verdad comprobada:**
  - Leí el `.vtt`, pasé Whisper (small) sobre el audio y miré 6 fotogramas.
  - Dice «¿Lo oyes? Acaba de llegar. Tu diente ha viajado hasta mi Oficina… A ver, tu nombre es… Martina. ¡Ya está!…».
  - **En ningún momento dice cómo se llama** y no hay rótulo con su nombre. Así lo cuenta la pregunta frecuente.
- **Enlaces y ficheros:**
  - hreflang recíproco (pareja nueva en `tools/hreflang.py`) y aviso de región en las dos.
  - Sitemap, `llms.txt` (en «Páginas clave» y en «Versiones markdown»), `generar_md.py` y el pie es-419 de `_data/navegacion.yml`.
  - Los 4 enlaces es-419 que iban a `/video-raton-perez/` (certificado, foto, firma y sello, diploma) apuntan ahora a la nueva.
  - FAQPage, copia literal del texto visible.

## Textos finales

**Pie de la carta de cabecera:**
- ES: «Así sale con el nombre «Martina» (carta de 7 o más años).»
- es-419: «… (carta de 7 años o más).»

**Bajo el PDF:**
- ES: «Así es el PDF que se descarga, en A4. Descargar la carta en PDF»
- es-419: «Así es el PDF que se descarga, listo para imprimir. Descargar la carta en PDF»

**Bloque, ES:**
- **Antetítulo:** En la app · Pack Mágico
- **Título:** Que el Ratoncito le diga su nombre
- **Muestra:** Escucha una muestra / La nota de voz con el nombre «Martina» · 42 s
- **Frase:** En la app Don Bigotes, el Ratoncito Pérez le dice su nombre con su propia voz (386 nombres grabados) y lo escuchas antes de pagar.
- **Precio:** Es del Pack Mágico, de pago: 4,99 € en un único pago.
- **Enlace:** Así es la nota de voz → `/voz-raton-perez/`
- **Solo en el certificado:** Gratis en la app: la carta con su nombre, el diario de dientes y los dos primeros capítulos del cuento.

**Bloque, es-419:**
- **Título:** Que el Ratón Pérez le diga su nombre
- **Muestra:** «Valentina»
- **Frase:** En la app Don Bigotes, el Ratón Pérez le dice su nombre con su propia voz (386 nombres grabados, con acento de España) y lo escuchas antes de pagar.
- **Precio:** Es del Pack Mágico, de pago: un solo pago, al precio local de la tienda.
- **Enlace:** a `/es-419/voz-raton-perez/`.

**Video es-419:**
- **Título (53):** Video del Ratón Pérez con el nombre de tu hijo o hija
- **Descripción (153):** A la mañana siguiente, el Ratón de los Dientes (Ratón Pérez) le muestra desde su Oficina que su diente ya llegó y dice su nombre. Lo creas en tu celular.
- **H1:** El video del Ratón Pérez desde su Oficina Mágica
- **Entradilla:** A la mañana siguiente, el Ratón Pérez le muestra desde su Oficina que su diente ya llegó. Lo creas en tu celular en un minuto.
- **Pie del vídeo:** Muestra con el nombre «Martina», con acento de España. En la app dice el de tu hijo o hija si está entre los 386 grabados.
- **Nota:** Un solo pago · Sin esperas · Sin suscripciones
- **Pregunta nueva:** «¿En el video dice «Ratón Pérez» o «Ratoncito Pérez»?» → Ninguno de los dos: en el video no dice cómo se llama. Habla con acento de España, recibe el diente en su Oficina y lo anota en el Gran Libro con el nombre de tu hijo o hija. Es el mismo ratón que en tu casa se llama Ratón Pérez o Ratón de los Dientes.
- **«¿Es gratis?»:** La carta con su nombre y el diario de dientes son gratis siempre. El video forma parte del Pack Mágico, que se paga una sola vez, sin suscripciones; el precio local aparece en la tienda antes de pagar.
- **«¿Puedo crear más de un video?»:** Sí, los que quieras. Cada vez que a tu hijo o hija se le caiga un diente puedes crear un video nuevo. (Fuera «visita».)
- **Pasos:** Escribe su nombre / Se crea el video / Muéstraselo («Guarda el video y muéstraselo al despertar: lo que pasó anoche en la Oficina»).
- **Tarjeta «Sin sorpresas»:** la de `/es-419/voz-raton-perez/`.

## Lo que he cambiado del encargo, y por qué
1. **En el móvil, la entradilla va detrás de los botones** (solo con `order` de CSS). La nota de la edad («La carta cambia según la edad…») va ahora detrás de las descargas, también en ordenador. Sin eso, «Descargar» no cabía en la primera pantalla del iPhone.
2. **Cabecera con la muestra que ya existía (1210 px de alto), no con una captura nueva.** La captura del generador lleva la fecha del día («22 de diciembre de 2026»), y en una imagen para Google eso envejece.
3. **Campañas `-419` como pedía el encargo.** La costumbre del sitio era `-latam`.
4. **En el QR, `utm_medium=qr`.** El de la post-carta que publicó la otra sesión usa `qr-postcarta`, así que en Play se distinguen.
5. **`js/enlaces-app.js` (fuera del encargo, pero hacía falta).** Los enlaces con `data-enlace` copiaban la campaña de App Store del **primer** enlace de la página, que ahora sería el bloque nuevo. El `cta-app` de abajo y «Abrir la app ahora» en iPhone se habrían apuntado `carta-imprimir`. Ahora usan la suya o la del enlace más cercano. Lo comprueba la prueba, y la verificación de «después de la carta» sale con 84 de 84.
6. **En `/es-419/video-raton-perez/`, «El Diploma de Valentía» lleva a `/es-419/diploma-raton-perez/`.** En España lleva al certificado. No enlaza «el viaje del diente», que no existe en es-419.
7. **Más allá de lo pedido:** `/video-raton-perez/` gana el aviso «¿Estás en Latinoamérica?» (51 de sus 92 visitantes son de fuera), y `/es-419/voz-raton-perez/` gana «¿Prefieres un video?».
8. **`tools/comprobar-atribucion.js` acepta una carpeta** (`node tools/comprobar-atribucion.js _site`). Así revisa los enlaces que montan los includes, que en el código fuente no se ven.

## Resultados
- **Build** con el gem `github-pages` 233: sin errores y sin `{{` ni `{%` sueltos.
- **`node tools/prueba_carta_visible.js http://127.0.0.1:8765`: 469 comprobaciones, 0 fallos.** A 360 (Android), 390 (iPhone) y 1280 comprueba:
  - que las imágenes cargan y no hay scroll horizontal;
  - Crear y Descargar en la primera pantalla;
  - la tienda correcta por dispositivo;
  - el QR leído con OpenCV desde la captura;
  - que la muestra baja sus archivos y lanza «Muestra de voz», y ningún evento más;
  - FAQPage idéntico al texto visible y hreflang de 23;
  - `ImageObject` con las medidas reales, `image:image` en el sitemap;
  - título, descripción y H1 sin tocar;
  - los textos de es-419: sin €, sin «vídeo», sin «visita», sin moneda ni dinero;
  - los enlaces es-419 a la página nueva.
- **Otras pruebas, ya con main dentro:**
  - `prueba_cartas_situacion.js`: 274 de 274.
  - Verificación de «después de la carta»: 84 de 84.
  - `tools/hreflang.py --check`: OK, 48 páginas.
  - `tools/comprobar-atribucion.js`, en código fuente y en el build: solo queda el fallo que ya estaba en main (`cuando-se-caen-los-dientes-de-leche-latam`, 41 caracteres).
- **Peso** (KB al cargar y bajar hasta el final; tabla en `tool/nube/capturas/carta-visible-22dic/pesos.md`):

  | Página | Móvil | Ordenador |
  |---|---|---|
  | Carta | de 252 a 459 | de 252 a 344 |
  | Certificados | +10 | +13 |
  | Vídeo ES | +4 | +4 |
  | Vídeo es-419 | 246 | 248 |

  En la carta, en el móvil, son las dos imágenes (90 + 102 KB) a la resolución de un iPhone.

**Capturas** (`tool/nube/capturas/carta-visible-22dic/`, 11 MB):
- `antes/` y `despues/`: primera pantalla y página entera a 390 y 1280.
- `despues/*-bloque-despues.jpg`: el bloque nuevo.
- `hoja-de-contacto.jpg`: antes, después y el bloque en el móvil, más la página nueva.

## Qué falta
1. **Publicar:** un encargo con «autorizado por Xavi: merge a main, <fecha>». Después:
   - lanzar `node tools/prueba_carta_visible.js https://donbigotes.app`;
   - enviar en Search Console `/es-419/video-raton-perez/` y el sitemap;
   - mirar las cuatro imágenes nuevas en Google Imágenes;
   - IndexNow avisa solo de los `index.html` cambiados; `llms.txt` necesita ping manual si se quiere.
2. **Medir:**
   - «Muestra de voz» ahora sale también desde los cuatro imprimibles: filtrar por página.
   - Play Console, por `utm_campaign`: `carta-imprimir`, `certificado` y `-419`.
   - App Store Connect, por `ct`: los mismos nombres, ahora fuera del grupo `web-imprimibles`.
   - El QR: visitas a `/app/` con `utm_medium=qr` en Plausible.
3. **Sin tocar (ya estaban así):**
   - El párrafo de los dos certificados dice «se merece algo más que una moneda».
   - En `/video-raton-perez/`, «El Diploma de Valentía» lleva al certificado.
   - Falta `VideoObject` en las dos páginas del vídeo.
   - `tools/actualiza-fechas.sh` usa el `sed -i ''` de macOS: lo ejecuté con un envoltorio temporal.
