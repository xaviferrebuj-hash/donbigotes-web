# Aterrizaje de lo compartido: /c/ y /es-419/c/ · 21-dic-2026

**Estado:** hecho en la rama `web/aterrizaje-compartido-21dic` (sale de main en 0c173f9), con push. **Sin merge ni publicación.** Créditos gastados: 0 (ni ElevenLabs ni fal). No se ha tocado ningún otro repo ni la rama `web/privacidad-39-eventos-21dic`.

## A · Cómo funcionaba antes
- `/c/`, `/es-419/c/`, `/d/` y `/es-419/d/` eran páginas en blanco: GitHub Pages devuelve 200 y la página redirige por **JavaScript** (`location.replace`; sin JS, `meta refresh 0`) a la portada de su idioma. No es un 301 del servidor (lo he comprobado en producción: `/c/?utm…` da 200 y `/c` da 301 a `/c/`).
- **Los utm se conservaban:** si la URL lleva `utm_campaign`, la query pasa tal cual (`/es-419/?utm_source=app&utm_medium=compartir&utm_campaign=carta`). Sin utm, ponía `utm_source=app&utm_medium=share&utm_campaign=carta` (o `carta-419`, `diario`, `diario-419`).
- La página puente no cargaba Plausible, así que la visita se contaba en `/` o `/es-419/` con `utm_source=app`. De ahí las 21 + 2 de la portada.
- Lo que manda la app (`textos_compartir.dart`, solo lo he leído): a `/c/` llegan `carta`, `invitacion`, `pillado`, `diploma`, `video` y `pergamino`. A `/d/` llega `diario`. La canción (`cancion`) **no pasa por /c/**: va a `/cancion-cepillado-dientes/`. Por eso no tiene variante.

## B · Qué he hecho
- `/c/` y `/es-419/c/` ya no redirigen: sirven la página en la misma URL. Llevan la cabecera, el pie, los tokens y el CSS común del sitio (`base.css`).
- **Primer pantallazo** (360×800): titular, línea de apoyo, la carta de muestra «¡Hola, Martina!» (la de `/carta-ratoncito-perez-segun-edad/`, con su versión 419) recortada con un fundido, el botón de tienda y el enlace «o hazla ahora aquí, sin instalar nada», que lleva a `/#crear` o a `/es-419/#crear`.
- **Botón de tienda:** el mismo componente que las páginas de producto del 14-dic: `data-enlace="tienda"`, `_includes/producto.html` y `_includes/qr-app.html`. Android abre Play, iPhone y iPad la App Store, y el ordenador ve las insignias y el QR.
  - En el móvil he ocultado las dos insignias, porque el botón dorado ya abre la tienda que toca. Se ven en ordenador y si no hay JavaScript.
  - Eventos: los de siempre, `Clic Play Store` y `Clic App Store`. El enlace secundario manda `Crear carta - clic` con el mismo patrón que las imprimibles. **Ningún evento nuevo ni ningún tercero nuevo.**
- **Debajo:** tres puntos y la línea del Pack Mágico, que dice que es opcional y de pago único (4,99 € en ES; en es-419, «al precio local de la tienda»). Al final se repiten el botón y el enlace.
- **Titular por `utm_campaign`:** lo cambia un script en línea de 12 líneas, sin dependencias. La lista es cerrada (`pillado`, `diploma`, `video`, `pergamino`); cualquier otro valor, o ninguno, deja el titular general. Los textos viven en la página y nada de la URL se escribe en ella (lo he probado con `<img onerror>`, `__proto__` y `toString`).
- **SEO:** `noindex, follow`, fuera del sitemap y sin `hreflang` ni canonical. El CLAUDE.md del repo no fija nada para estas páginas; he seguido a los otros aterrizajes (`/carta/` y `/app/`, que van sin canonical). Un canonical a la portada contradiría el noindex con un contenido distinto. Tampoco van en `generar_md.py` ni llevan pase de fechas, igual que `/carta/` y `/app/`.
- **`/d/`, sin tocar:** sigue redirigiendo igual. Reutilizar la página pide copiarla con un titular de diario y una imagen de diario, que no hay en el primer pantallazo. No es inmediato; lo propondría si `/c/` funciona.

## Textos finales

| | ES (`/c/`) | es-419 (`/es-419/c/`) |
|---|---|---|
| General (`carta`, `invitacion`, otros, sin utm) | Te han enseñado una carta del Ratoncito Pérez. *La de tu peque, con su nombre, en un minuto.* | Te enseñaron una carta del Ratón Pérez. *La de tu hijo o hija, con su nombre, en un minuto.* |
| `pillado` | Te han enseñado al Ratoncito Pérez pillado en casa de otra familia. *Empieza por la carta de tu peque: con su nombre, en un minuto.* | Te enseñaron al Ratón Pérez sorprendido en casa de otra familia. *Empieza por la carta de tu hijo o hija: con su nombre, en un minuto.* |
| `diploma` | Te han enseñado el Diploma de Valentía del Ratoncito Pérez. *(2.ª línea como pillado)* | Te enseñaron el Diploma de Valentía del Ratón Pérez. *(ídem)* |
| `video` | Te han enseñado un vídeo desde la Oficina del Ratoncito Pérez. *(ídem)* | Te enseñaron un video desde la Oficina del Ratón Pérez. *(ídem)* |
| `pergamino` | Te han enseñado la Proclama de Cumpleaños del Ratoncito Pérez. *Y cuando se le caiga un diente, su carta: con su nombre, en un minuto.* | Te enseñaron la Proclama de Cumpleaños del Ratón Pérez. *(misma 2.ª línea)* |
| Apoyo | Escribe su nombre y el Ratoncito le deja su carta. Gratis y sin registro. | Escribe su nombre y el Ratón Pérez le deja su carta. Gratis y sin registro. |
| Botón / enlace | ✨ Crear su carta en la app · o hazla ahora aquí, sin instalar nada | (igual) |
| Puntos | **Gratis y con su nombre:** La carta no cuesta nada y saluda a tu peque por su nombre. · **Cambia según la edad:** Una para 3-4 años, otra para 5-6 y otra para 7 o más. · **Lista para imprimir o enviar:** Imprímela o guárdala en PDF; desde la app también puedes mandarla. | (igual, con «tu hijo o hija») |
| Pack | Si quieres más, en la app está el Pack Mágico, que es opcional: voz, foto, vídeo y diploma, por 4,99 € en un único pago, sin suscripciones. | …voz, foto, video y diploma, en un solo pago al precio local de la tienda, sin suscripciones. |

En ES, «pillado» sigue a la app. En es-419 he puesto «sorprendido», que es lo que dice la app en LATAM. Con `invitacion` sale el titular general, como pedía el encargo, aunque quien la recibe no ha visto una carta. Si se quiere, se le puede dar una variante.

## Ficheros
- `c/index.html` y `es-419/c/index.html`: reescritos, de redirección a página.
- `tools/prueba_aterrizaje_c.js`: las comprobaciones de abajo, para repetirlas contra producción.
- `tool/nube/capturas/aterrizaje-compartido-21dic/`: 12 capturas en JPG y `hoja-contacto-movil.jpg` (ES y es-419, carta y ¡Pillado!, 360×800). En total, 2,7 MB.

## C · Comprobaciones
- **Build:** con el gem `github-pages` 233 (Jekyll 3.10), sin errores. Hace falta `LANG=C.UTF-8`; si no, falla el Sass del tema, por el locale y no por el sitio. Diff del `_site` contra main: solo cambian `c/index.html` y `es-419/c/index.html`. El sitemap y el resto, idénticos.
- **Playwright** (`node tools/prueba_aterrizaje_c.js`): **298 comprobaciones, 0 fallos.**
  - En 360×800 y 390×844, ES y es-419, con 13 valores de utm (ninguno, las 6 piezas, `cancion`, `diario`, mayúsculas, inyección, `__proto__` y `toString`): el titular es el esperado y la URL conserva sus utm al cargar. No hay scroll horizontal, ni errores JS, y se pide el script de Plausible.
  - Botón sin scroll en 360×800: acaba en y=527 (carta) e y=580 (¡Pillado!), y el enlace secundario en y=572 e y=625, de 800.
  - Tiendas:
    - Android abre Play con `referrer=utm_source=app&utm_medium=compartir&utm_campaign=carta`, más `hl=es_419` en LATAM.
    - iPhone abre la App Store (`/es/` en ES y regional en 419).
    - Ordenador va a `#descargar`, con las insignias y el QR a la vista.
    - Al pulsar salen `Clic Play Store` y `Clic App Store`.
  - El enlace secundario abre la portada con el generador abierto y manda `Crear carta - clic`.
- `tools/hreflang.py --check`: OK. `tools/comprobar-atribucion.js`: los enlaces nuevos pasan. Su único fallo (una campaña de 41 caracteres en `es-419/cuando-se-caen-los-dientes-de-leche/`) **ya está en main** y no lo he tocado.

## Pesos
- HTML: 16 KB generado, 6 KB con gzip. La portada pesa 47 KB.
- Al abrir en el móvil se descargan 10 ficheros, unos 330 KB sin comprimir y sin contar Plausible. Lo que más pesa es la carta de muestra (92 KB), seguida de las tres fuentes (137 KB), que son las del sitio y van en caché si ya se visitó.

## Para tener en cuenta
- **Plausible:** las visitas desde la app se contarán ahora en `/c/` y `/es-419/c/` en lugar de en `/` y `/es-419/`. `utm_source=app` se sigue viendo igual. Para comparar con los 28 días anteriores, hay que filtrar por fuente `app`, no por página.
- **Referrer de Play y `ct` de la App Store propios de la página** (solo para visitas sin utm): `utm_source=web&utm_medium=web-home&utm_campaign=compartido` (`compartido-419` en LATAM) y `ct=web-home`, por continuidad con la portada, que es donde caían. Si la visita trae los utm de la app, mandan esos. Xavi puede cambiar el slug.

## Qué hace falta para publicar
1. Que Xavi vea `hoja-contacto-movil.jpg` y dé el OK.
2. Un encargo con la frase literal «**autorizado por Xavi: merge a main, <fecha>**» para fusionar `web/aterrizaje-compartido-21dic`.
3. Tras el merge: abrir `https://donbigotes.app/c/?utm_source=app&utm_medium=compartir&utm_campaign=pillado` en el móvil, o lanzar `node tools/prueba_aterrizaje_c.js https://donbigotes.app`. El workflow de IndexNow avisará a Bing de `/c/` y `/es-419/c/` al cambiar su `index.html`; es inocuo, porque son noindex.
