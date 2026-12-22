# 22-dic-2026 · «Se le ha caído un diente en clase»: sobre y justificante para imprimir

Rama `web/diente-en-clase-22dic`, que sale de main `253af45`. **Sin merge a main ni publicación.** ElevenLabs: 0 créditos. fal.ai: 0.
Rama aparte `web/certificado-sin-moneda-22dic` (T5), también desde `253af45` y sin merge.

**Para Xavi:** empieza por `tool/nube/capturas/diente-en-clase-22dic/hoja-contacto-movil-390.jpg` (las dos páginas enteras en el móvil), los cuatro `pdf-*-150ppp.jpg` (las 4 hojas) y los `sobre-montado-*-delante/detras.png`.

## Qué hay

**T1 · Los dos PDF** (2 hojas cada uno, blanco y negro, sin imágenes rasterizadas, tipografías del sitio incrustadas)
- `descargas/sobre-y-justificante-diente-en-clase.pdf` (A4) y `descargas/sobre-y-constancia-diente-en-la-escuela.pdf` (Carta).
- Toda la tinta cabe en 184,1 × 249,8 mm como mucho, centrada (medido sobre el PDF renderizado).
- Líneas: corte 0,85 pt, pliegue y trazos 0,71 pt, bordes 0,75 pt. Ninguna por debajo de 0,5 pt.
- **Hoja 1:** cuatro sobres de una pieza de 91 × 120 mm, con la solapa (con un lacre de trazo), la delantera, la trasera y las pestañas (con «PEGA»). Leyenda «Corta · Pliega · Pega» encima.
  - La trasera y la solapa van giradas 180°.
  - Comprobado montando el sobre desde el propio PDF: con la solapa arriba, «Frágil: diente de leche» y donbigotes.app se leen derechos. Ver `sobre-montado-*-detras.png`.
- **Hoja 2:** dos justificantes (o constancias) con la cabecera «Oficina del Ratoncito Pérez · desde 1894», el recuadro del sello y, en la tira, un QR de 25 mm (nivel M).
  - Los cuatro QR se leen desde el PDF a 150 ppp en gris, con zxing y con OpenCV, y llevan a su dirección.
- Fuente: `_docs/maestros/sobre-y-justificante.html` (los textos, en `TEXTOS`). Generador: `python3 tools/sobres_clase.py [carpeta-capturas]`, que hace también las imágenes de la web.

**T2 · Páginas** `/diente-caido-en-clase/` y `/es-419/diente-caido-en-la-escuela/`
- Las dos llevan los textos del encargo:
  - título, descripción y H1;
  - la respuesta, el botón y su línea;
  - la nota de seguridad en la banda noche;
  - los 3 pasos y las dos secciones con su imagen;
  - el consejo, el segundo botón y las 4 preguntas con su FAQPage literal;
  - el bloque de la app y los enlaces finales.
- La nota cabe entera en 360×800: va de y=558 a y=715.
- Imágenes webp hechas desde el PDF, de 18 KB (sobre) y 30 KB (justificante), con width/height, alt, ImageObject y entrada en el sitemap de imágenes.
- hreflang con los 20 países, `.md` generados, sitemap, fechas (22-dic) y `llms.txt`.
- CSS propio pequeño: `assets/diente-en-clase.css`. `carta-situacion.css` no se ha tocado.

**T3:** titular `cole` en `/c/` y `/es-419/c/`. Con la URL exacta del QR, el botón acaba en y=553 en 360×800. Los demás titulares no cambian.

**T4:** dos enlaces nuevos en el pie, en «Para imprimir gratis». Un enlace en cada página de diente perdido, en un bloque propio tras las preguntas; preguntas, FAQPage, título, descripción y H1 quedan intactos. Una entrada en `llms.txt`.

**T5:** en el certificado, ES y es-419, la frase queda «se merece un certificado oficial de…». El pase de fechas sale igual (ya eran del 22-dic). Se fusiona sin conflictos con la rama principal (`git merge-tree`).

## Commits
- **Principal:**
  - `b38e3e0`: PDF.
  - `388822c`: páginas.
  - `743eb65`: `/c/`.
  - `37746b2`: enlaces.
  - `212c59d`: retoque.
  - `00f1cb2`: `[fechas]`.
  - `b11123d`: ajuste de 184 mm y prueba.
  - `cb40053`: capturas.
  - El último: este informe.
- **Certificado:**
  - `f6c70cb`: la frase.
  - `41f945d`: `[fechas]` y `.md`.

## Pruebas (build con github-pages 233 / Jekyll 3.10, sin Liquid suelto)
- `tools/prueba_diente_en_clase.js` (nueva): **174 de 174**.
- `prueba_aterrizaje_c.js` (ampliada con `cole`): 354 de 354.
- `prueba_cartas_situacion.js`: 274 de 274.
- `prueba_carta_visible.js`: 469 de 469.
- `hreflang.py --check`: OK, 50 páginas.
- `comprobar-atribucion.js`: 1 fallo, **que ya estaba en main** (`es-419/cuando-se-caen-los-dientes-de-leche`, con un `utm_campaign` de 41 caracteres). No lo he tocado.
- En los PDF no sale ninguna de las palabras prohibidas. «app» se busca como palabra suelta, porque el dominio donbigotes.app lo pide el propio encargo.

## Textos de es-419 tal como quedan
- **Nota:** «¿Fue por un golpe? Esto es para el diente de leche que ya se movía. Un diente permanente que se cae por un golpe es una urgencia: avisa enseguida a la familia y a un dentista.» Enlace: «Qué hacer, según la Academia Americana de Pediatría».
- **Botón:** «Descargar el PDF (2 hojas)». Debajo: «Gratis y sin registro. Cuatro sobres y dos constancias, en blanco y negro.»
- **Pasos:**
  1. «Envuelve el diente en un pedacito de papel, mételo en el sobre y ciérralo con cinta.»
  2. «Llena la constancia a mano, marca si va el diente o si se perdió, y fírmala.»
  3. «Las dos cosas a la mochila, y avisa a la familia a la salida.»
- **H2:** «El sobre del Ratón Pérez para imprimir» y «La constancia del diente».
- **Sobre:** «Cuatro sobres por hoja, cada uno de una sola pieza: se recorta por la línea continua, se dobla por la discontinua y se pegan las dos pestañas. Al frente, «Para el Ratón Pérez» y una línea para su nombre; atrás, «Frágil: diente de leche».» Pie de imagen: «El sobre ya armado, al frente y atrás.»
- **Constancia:** «Dos por hoja, con el encabezado de la Oficina y un recuadro para el sello de la escuela. Marcas si el diente va en el sobre o si se perdió y la firmas: así queda constancia de que se cayó en la escuela.»
- **Consejo:** «Imprime una hoja de cada una y guárdalas recortadas en el cajón.»
- **Preguntas:**
  - «¿Y si el diente no aparece?» → «Marca «Lo buscamos y no aparece» en la constancia. Al Ratón Pérez le basta con saber que se cayó, y tu firma se lo confirma.»
  - «¿Hay que escribir el nombre del niño en la web?» → «No. El PDF va en blanco y se llena a mano: aquí no se pide ni se guarda ningún dato.»
  - «¿Puedo fotocopiarlo y compartirlo con otros salones?» → «Sí, todas las copias que necesites para la escuela. Es gratis.»
  - «¿Qué verá la familia?» → «Una línea al pie con un código que lleva a donbigotes.app, donde puede preparar gratis la carta del Ratón Pérez con su nombre.»
- **Bloque de la app:**
  - Título: «Si eres de la familia: para esta noche, la app Don Bigotes».
  - Lead: el de diente perdido con «aparece en una foto en tu casa».
  - Campaña: `diente-en-clase-latam`.
- **Enlaces finales:** «Se perdió el diente», «Carta para imprimir» y «Certificado del primer diente».
- **Pie:** «Sobre y constancia para la escuela». En diente perdido: «¿Se le cayó en la escuela? Para la maestra o el maestro: el sobre y la constancia del diente, para imprimir.»

## Qué he cambiado del encargo y por qué
- **Sobre:** «Para el» va en cursiva más pequeña, encima de «Ratoncito Pérez» / «Ratón Pérez» en grande, como un remite. El diente va dentro de un sello de correos dibujado.
- **Frase del justificante:** salta de línea tras el hueco del nombre, para dejar sitio a escribir.
- **es-419:**
  - «definitivo» pasa a «permanente», que es como lo dice la fuente de la AAP.
  - «cole» y «clase» pasan a «escuela» y «salón» en las preguntas («otros salones», «para la escuela»).
- **Enlace en diente perdido:** va en un bloque propio y no dentro de «¿Ha sido otra cosa?». Así no cambia la lista que mide `prueba_cartas_situacion.js`.
- **Imágenes:** quedan en blanco, sin «Martina», para que enseñen lo que se descarga.

## Qué falta o decide Xavi
- **Fuentes de la nota** (cerrado en «Retoques»: las dos páginas enlazan ya a la AAP)**: NO verificadas con WebFetch.** Desde esta sesión no resuelven `enfamilia.aeped.es` ni `www.healthychildren.org`: la red de la nube no las deja pasar. Las he dejado como venían en el encargo.
  - Con el buscador, la de la AAP existe con ese título en español y dice que hay que ir al dentista o a urgencias de inmediato.
  - De la AEP no he podido confirmar ni el contenido ni la ruta exacta. El buscador da `enfamilia.aeped.es/temas-salud/golpes-en-dientes` y no `/prevencion/…`.
  - **Ábrelas tú antes del merge.**
- **Evento nuevo de Plausible**, sin propiedades: «Descarga sobre clase ES» y «Descarga sobre clase 419», al pulsar cualquiera de los dos botones de descarga. Tienes que decidir si se queda. Si sí, hay que crear los objetivos en Plausible.
- **Canal nuevo:** quien entra por el QR lleva `utm_source=cole&utm_medium=papel` hasta Play (`js/enlaces-app.js` lo copia en el referrer). `cole` no está en la lista cerrada de canales de `comprobar-atribucion.js` ni del TRACKING. No falla nada, porque la comprobación solo mira enlaces fijos. Decide si lo añades.
- **Leyenda del PDF en es-419** (cerrado en «Retoques»: ya dice «Dobla»)**:** dice «Pliega», como pide el encargo. En Latinoamérica es más natural «Dobla». Es un cambio de una palabra en `TEXTOS` si lo quieres.
- **Certificado (T5):** mantiene «un certificado oficial», como manda el encargo. Ojo con la regla de marca de no usar «oficial», por si prefieres quitarlo también.
- **Avisos técnicos:**
  - `tools/actualiza-fechas.sh` usa el `sed -i ''` de macOS y en Linux falla antes de escribir nada. Lo he pasado con un envoltorio de GNU sed fuera del repo, sin tocar el script.
  - Las tipografías van incrustadas como Type 3, porque Chromium no incrusta de otra forma las fuentes variables. Se imprimen bien, pero es distinto de los PDF anteriores (CID TrueType).

## Retoques (22-dic-2026, segundo encargo)
- **ES, nota de seguridad:** el enlace a `enfamilia.aeped.es` pasa al mismo de es-419 (healthychildren.org, «First-Aid-for-a-Knocked-Out-Permanent-Tooth»), con el texto «Qué hacer, según la Academia Americana de Pediatría». El resto de la nota, igual. Prueba y `.md` al día. Commit `1398c25`.
- **es-419, «Pliega» → «Dobla»:** en la leyenda del PDF (`TEXTOS` de es-419) y «se dobla por la discontinua» en la página. Regenerados solo `descargas/sobre-y-constancia-diente-en-la-escuela.pdf` y `pdf-es-419-hoja1-150ppp.jpg` (las imágenes webp no llevan la leyenda y no se han tocado). Commit `c760782`.
- **PDF de España, sha256:** antes `af00eb29be8c2682daa23a3f0b9e0d642798dfdeee2e6c5120f060617b773cb3`, después `af00eb29be8c2682daa23a3f0b9e0d642798dfdeee2e6c5120f060617b773cb3`. Igual: no ha cambiado ni un byte.
- **Pruebas:** build con github-pages 233 (Jekyll 3.10) sin errores; `prueba_diente_en_clase.js` **174 de 174**; `hreflang.py --check` OK (50 páginas). Los dos QR del PDF de es-419 llevan a `https://donbigotes.app/es-419/c/?utm_source=cole&utm_medium=papel&utm_campaign=cole`, leídos a 150 ppp en gris con zxing y con OpenCV.
- **Fechas:** sin pase; las dos páginas ya eran del 22-dic y seguirían igual.
- **Sin tocar:** el evento de descarga, «certificado oficial» y la rama del certificado. Sin merge a main. ElevenLabs 0, fal 0.
