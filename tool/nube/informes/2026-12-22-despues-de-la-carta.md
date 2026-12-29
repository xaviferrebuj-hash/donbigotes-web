# 22-dic-2026 · Después de la carta: motivo y camino a la app

Rama `web/despues-de-la-carta-22dic`, que sale de main `0c173f9`. **Sin merge a main.** ElevenLabs: 0 créditos. fal.ai: 0. No se han tocado `c/`, `es-419/c/` ni la rama `web/aterrizaje-compartido-21dic`.

**Resumen**
- En las 12 páginas con generador, el «después de la carta» lleva ahora el motivo para instalar esa noche, con lo gratis delante y el Pack como opción.
- **Ordenador:** el bloque lleva el QR a `/app/`.
  - Con 1200 px o más, sale **a la derecha de la carta desde que se crea**, como en la captura de 1280 px. Sigue a la vista al bajar y no tapa «Imprimir o guardar en PDF» ni «Crear otra».
  - Por debajo de 1200 px, va en el panel, debajo de la muestra de voz.
- **Móvil:** el botón de su tienda (Play o App Store), debajo del motivo.
- Sin eventos nuevos.
- El certificado no se ha tocado: no comparte componente.
- Comprobado con Playwright en 12 páginas y 7 tamaños: **84 de 84 correctas**. La carta impresa sigue saliendo en 1 hoja (30 de 30).

**Commits**
- `0f6947e`: contenido.
- `98c4c0e`: `[fechas]` y `.md`.
- El último: capturas y este informe.

**Para Xavi:** mira `tool/nube/capturas/despues-de-la-carta-22dic/hoja-de-contacto-antes-despues.jpg`.

## A · Cómo estaba (main `0c173f9`)

Capturas `*-antes-*.jpg` a 360×800 (Android), 390×844 (iPhone) y 1280×800, en ES y es-419.

**Al crear la carta**
- El overlay se abre arriba, con la carta.
- En el ordenador se ve solo la carta, centrada en una caja de 560 px y con 360 px vacíos a cada lado.
- Para ver algo de la app hay que bajar unos 1.100 px, hasta pasar «Imprimir o guardar en PDF» / «Crear otra».
- En el móvil pasa lo mismo, pero hay que bajar entre 1.150 y 1.400 px.

**Debajo de los botones** (panel azul noche `#pcPantalla`, igual en las 6 páginas ES y en las 6 es-419):
1. «✨ Tu carta está lista».
2. **Tarjeta de voz:**
   - Título: «Esta noche también puede oírle» (es-419: «oírlo»).
   - Texto: «Pulsa y escucha al Ratoncito decir «Martina»» (es-419: «Toca y escucha al Ratón Pérez…»).
   - Botón «▶ Escuchar (4 s)».
3. **Frase de la app:** «La nota de voz con su nombre, la foto del Ratoncito pillado en casa, el vídeo desde su oficina y el Diploma de Valentía están en la app».
4. **Tienda:**
   - Android: «Abrir en Google Play».
   - iPhone: «Consíguelo en el App Store».
   - Ordenador: las dos insignias. En el ordenador no llevan a instalar nada.
5. **Letra pequeña:** «Gratis en la app: la carta y el diario de dientes. Con el Pack Mágico (4,99 €, un solo pago): voz, foto, vídeo y diploma». En es-419, «(un solo pago)», sin precio ni «precio local».
6. **Cuento:** «¿Y esta noche?» y el capítulo 1.
7. Barómetro.
8. «Seguir solo con la carta».

No había QR. El motivo era una lista de lo que trae el Pack, sin un porqué para esa noche, y lo gratis iba en letra pequeña.

**Eventos de Plausible de la carta** (todos sin propiedades salvo donde se indica)

| Existen | Cuándo sale |
|---|---|
| «Crear carta - clic» | Se abre el generador. |
| «Carta generada» | Se crea la carta. Lleva la propiedad `tramo`. |
| «Preview voz postcarta» | Se pulsa «Escuchar (4 s)». |
| «Muestra de voz» | Suena con el nombre. |
| «Clic Play Store postcarta» y «Clic App Store postcarta» | Botón o insignia de tienda de la post-carta. Salen a la vez que los genéricos «Clic Play Store» / «Clic App Store», que dispara cualquier enlace a tienda. |
| «Cuento web: desde carta» | Botón del cuento en la post-carta. |
| «Barómetro <país>: <tramo>» | Respuesta del barómetro. |

**No existen:**
- clic en «Imprimir o guardar en PDF»;
- «Crear otra»;
- «Seguir solo con la carta»;
- nada que mida el QR. Va a `/app/` sin utm, y en tiendas cae en el canal «otros».

**Certificado** (`/certificado-raton-perez/` y es-419). Es un componente aparte: `#dgPc`, `js/diploma-gen.js` y sus propios estilos.
- Existen: «Certificado generado», «Preview voz postcertificado», «Clic Play Store postcertificado» y «Clic App Store postcertificado», más los genéricos.
- No existen: imprimir, ni «Muestra de voz» desde el certificado.

## B · Qué he hecho

- **Bloque nuevo `.pc-llevar`** en las 12 páginas. Sustituye a la frase de la app y a la letra pequeña. Se mantienen, sin tocar:
  - la tarjeta de voz, que queda justo encima del motivo;
  - el cuento, el barómetro y «Seguir solo con la carta».
- **Móvil:** título, motivo y botón de su tienda.
  - Es el mismo botón por dispositivo que ya había, con `utm_medium=postcarta` / `ct=web-postcarta(-419)` y los eventos «Clic … postcarta».
  - **No he usado `data-enlace="tienda"`.** En esta pantalla, `enlaces-app.js` le pondría al enlace de App Store el `ct` del primer enlace de App Store de la página (`web-home` en la home). Además, en el ordenador mandaría a `#descargar`. Se perdería la atribución de la post-carta, y el botón que ya había hace lo mismo según el dispositivo.
- **Ordenador:** título, motivo, el QR de `_includes/qr-app.html` (el include tal cual, sin tocarlo) y las dos insignias, más pequeñas en el lateral.
  - **Lateral (1200 px o más):** el bloque sale a la derecha de la caja de la carta y se queda a la vista al bajar (sticky).
  - **Por debajo de 1200 px:** va en el panel.
  - El QR solo se descarga en el ordenador: `loading=lazy` y oculto en el móvil.
- **`js/carta-gen.js`:** una línea. `data-so` admite varios sistemas («android ios»), para el título del móvil.
- **`assets/carta-gen.css`:** estilos del bloque y del lateral, y fuera `.pc-texto` y `.pc-letra`, que ya no se usan.
- **Fechas:** pase en las 12 páginas al 22-dic.
  - Los commits van con hora de Madrid: el `+0000` de la nube los habría fechado el 21.
  - `tools/actualiza-fechas.sh` usa el `sed -i ''` de macOS. Lo ejecuté con un envoltorio temporal, sin tocar el script.
  - `.md` regenerados: solo cambia la línea de la fecha. La post-carta no llega a los `.md`.
- **FAQ y JSON-LD:** sin tocar, salvo `dateModified`, que cambia con el pase de fechas.

## Textos finales

**ES**
- Título en el móvil: «Sigue en la app, gratis».
- Título en el ordenador: «Llévate Don Bigotes al móvil esta noche».
- ✓ «**Gratis:** apunta este diente en su diario de dientes y guarda la carta para el siguiente».
- ✨ «**Si quieres, el Pack Mágico** (4,99 €, un único pago): el Ratoncito dice su nombre en una nota de voz, la foto «¡Pillado!» y el vídeo de la mañana siguiente, con su diente ya en la Oficina».
- Bajo el QR (texto del include): «¿Estás en el ordenador? Escanéalo con el móvil para descargar la app».

**es-419**
- Título en el celular: «Sigue en la app, gratis».
- Título en la computadora: «Lleva Don Bigotes a tu celular esta noche».
- ✓ «**Gratis:** anota este diente en su diario de dientes y guarda la carta para el siguiente».
- ✨ «**Si quieres, el Pack Mágico** (un solo pago, al precio local de la tienda): el Ratón Pérez dice su nombre en una nota de voz, la foto «¡Pillado!» y el video de la mañana siguiente, con su diente ya en la Oficina».
- Bajo el QR: «¿Estás en la computadora? Escanéalo con el celular para descargar la app».

No hay monedas ni dinero del Ratón. «Guarda la carta para el siguiente» es tu frase del encargo; confírmalo contra la app antes de publicar.

## Ficheros

- `assets/carta-gen.css`
- `js/carta-gen.js`
- `index.html`, `editable/`, `primer-diente/`, `ultimo-diente/`, `el-ratoncito-perez-existe/` y `carta-ratoncito-perez-segun-edad/`
- Las 6 hermanas `es-419/`: la home, `editable`, `primer-diente`, `ultimo-diente`, `el-ratoncito-perez-existe` y `carta-raton-perez-segun-edad`
- Sus 12 `index.md`
- `sitemap.xml`
- Capturas y scripts de comprobación: `tool/nube/capturas/despues-de-la-carta-22dic/`. No se publican, porque `tool/` está excluida.

## C · Comprobaciones

- **Build:** gem github-pages 233 (Jekyll 3.10.0), `LANG=C.UTF-8`, con el Gemfile fuera del repo. 69 HTML, sin errores ni Liquid sin procesar.
- **Diff del `_site` contra main:** 27 ficheros, y ninguno más:
  - los 12 HTML;
  - sus 12 `.md`;
  - `carta-gen.css` y `carta-gen.js`;
  - `sitemap.xml`.

  En los HTML solo cambian el bloque y las dos fechas.
- **Playwright** (`comprobacion-12-paginas.json`): carta «Martina» en las 12 páginas. Tamaños: Android 360×800 y 390×844, iPhone 390×844 y ordenador 1024, 1199, 1280 y 1920. En las 84 combinaciones:
  - el bloque no está antes de generar y aparece después;
  - nada tapa «Imprimir» ni «Crear otra» en ningún punto del scroll;
  - en Android abre Play con `utm…postcarta`; en iPhone, App Store con `ct=web-postcarta(-419)`; en el ordenador, QR visible y ningún botón de tienda;
  - a 1280 y 1920 px, el lateral está a la vista al crear la carta y al llegar a «Imprimir»;
  - sin scroll horizontal y sin errores de JS;
  - siguen saliendo «Crear carta - clic», «Carta generada», «Preview voz postcarta», «Muestra de voz», «Clic Play/App Store postcarta» y los genéricos.
- **Impresión:** 5 páginas × 3 edades × 2 anchos. 30 de 30 en 1 hoja A4, igual que en main (`impresion-una-hoja.txt`).
- **Capturas:** `*-antes-*` y `*-despues-*`, con cuatro vistas de cada una:
  - `1-al-generar`;
  - `2-botones`;
  - `3-entera`;
  - `4-bajo-imprimir` (solo móvil).

  La hoja de contacto es `hoja-de-contacto-antes-despues.jpg`.
- **Sin comprobar:** iPad en horizontal (iOS con 1200 px o más). Debería salir el lateral con el botón de App Store.

## Lo que propongo medir (sin añadir nada; regla 12)

1. **Evento «Imprimir carta»**: clic en «Imprimir o guardar en PDF» de la carta. Y «Imprimir certificado» para el certificado. Sin propiedades. Daría el número de quienes se llevan la carta, que es el denominador real de la conversión a la app.
2. **QR atribuible** (no es un evento): un QR propio de la post-carta a `/app/?utm_source=web&utm_medium=qr-postcarta`. Haría falta un SVG nuevo, y `enrutador.js` ya acepta `web` y ese medio. Hoy el QR cae en «otros» y no se distingue del de las páginas de producto.
3. **Sin cambios, para comparar:** con lo de hoy ya se mide «Clic Play Store postcarta» + «Clic App Store postcarta» / «Carta generada», y también «Preview voz postcarta». Corte limpio: desde el día del merge, frente a 23-nov → 20-dic (19 de 206 y 22 de 206).

## Qué falta para publicar

1. **Tu OK de merge a main, con fecha.** Mientras trabajaba, main avanzó a `8b4149c` con la publicación de `/c/`. No hay ningún fichero en común con esta rama, así que el merge no debería dar conflictos. No he fusionado nada. Al publicar, en producción:
   - en el ordenador, crear una carta y escanear el QR con el móvil;
   - en el móvil, comprobar que sale tu tienda.
2. **Confirmar «guarda la carta para el siguiente»** contra lo que hace la app.
3. **No hace falta tocar la política:** no hay eventos nuevos ni terceros nuevos, y el QR es un SVG del propio sitio.
4. **Pendiente aparte:** el «después del certificado» sigue como estaba. Llevarle el mismo bloque supone copiar el marcado y los estilos a `diploma-gen.css` y a 2 páginas, más pruebas. Merece un encargo propio.
5. `_docs/CRECIMIENTO-WEB-7OCT.md` sigue describiendo la post-carta de octubre; no lo he tocado.
