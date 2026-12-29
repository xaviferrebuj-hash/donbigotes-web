# Web: la llamada con el Ratoncito, sin publicar · 30-dic-2026

**En corto.** Está hecho en la rama `web/llamada-raton-30dic` (sale de main, `6e2d3bf`) y la rama está subida. **Nada a main ni publicado.** Créditos gastados: ElevenLabs 0, fal 0.
- **Páginas nuevas:** `/llamada-ratoncito-perez/` (España, 2,99 € y 7,99 €) y `/es-419/llamada-raton-perez/` (Latinoamérica, sin precio).
- **Bloques y enlaces:** van en la home, en «¿existe?», en `/app-raton-perez/` (los tres en es y es-419), en la comparativa y en el pie de todas las páginas.
- **Bandera:** todo lo anterior va detrás de `_data/llamada.yml`, que también es el único sitio de los precios.
- **Comprobado con el gem github-pages:** con la bandera apagada, el sitio sale **byte a byte igual que main**. Solo aparecen las 2 páginas nuevas (con `noindex`, fuera del sitemap y de `llms.txt`, sin ningún enlace entrante) y sus 4 imágenes.
- **Antes de encender hay que reescribir la privacidad**: hoy la web dice en 9 páginas que no recoge datos personales. Ese es el punto 1 de abajo.
- **Commits:**
  - `6bb2f4f`: las páginas.
  - `ee92604`: los bloques, el pie y la comparativa.
  - `0e94896`: la prueba y las capturas.
  - El de este informe, que lleva también `generar_md` leyendo `dt`/`dd` y las descriptions acortadas.

## Lo incómodo primero
1. **Con la bandera encendida, la web se contradiría en privacidad.** No he tocado ninguna de estas frases, porque son de la política y del abogado (fase D del diseño).
   - **«No recopilamos datos personales: solo estadísticas de uso anónimas…»** sale en `app-raton-perez`, `voz-raton-perez`, `video-raton-perez`, `cumpleanos-raton-perez`, `prensa` y `privacidad`, y en las es-419 de app, voz y vídeo.
   - **«Privado de verdad: las fotos… no se suben a ningún servidor»** sale en `/app-raton-perez/` (es y es-419).
   - **La política publicada no habla de la llamada.**
   - Con la llamada, la voz y lo que rellena el padre viajan a ElevenLabs, y la foto del cuarto viaja a fal. **Encender la bandera sin cambiar todo eso es publicar una contradicción.**
   - Las frases propias de la carta, del fotomontaje del Pack, del diario y de la nota de voz siguen siendo ciertas: hablan de esas piezas.
2. **El precio del encargo no coincide con el diseño.**
   - `docs/llamada-producto/DISENO.md` (29-dic) tiene **dos productos**: «Llamada» a 1,99 € y «Llamada + ¡Pillado!» a 2,99 €.
   - El encargo tiene **uno**: 2,99 € con la foto de propina, más un «todo junto» de 7,99 €.
   - He seguido el encargo. Cambiar el precio es una línea de `_data/llamada.yml`. Si al final fueran dos productos, cambia la página, no solo la cifra.
3. **La foto de propina aún no existe** (la fase C está sin construir).
   - Tiene una duda abierta en el diseño (§5.6): el modelo de Google que usa fal podría prohibir las apps «a las que sea probable que accedan menores».
   - **Lo que dice la web de la foto es mío, sacado del diseño, y no de una pantalla real:** tocar dónde, tres versiones, «por la mañana», la marca de IA y que «viaja sin la ubicación a fal».
   - Si la foto se retrasa o cambia, hay que tocar:
     - la sección `#foto`;
     - la cápsula bajo el hero;
     - la pregunta «¿Cuánto cuesta?», tanto la visible como el `FAQPage`;
     - las dos tarjetas de precio;
     - los textos `home-precio` y `app-precio` de `_includes/llamada.html`.
4. **«Lo borramos al colgar» tiene un hueco conocido.**
   - Si la app se cierra a media llamada y no vuelve a pedir nada con esa compra, la conversación se queda en ElevenLabs hasta que la borre su retención (informe de la app `2026-12-29-llamada-borrado.md`).
   - La web copia la frase de la app letra por letra, como pediste, y no dice «no se guarda nada».
   - Si la frase cambia en la app, `tools/prueba_llamada.py` falla hasta que se cambie aquí.
5. **La web dice algo más que la app sobre la recepcionista.**
   - La pantalla «Antes de llamar» solo dice que **el Ratón** es una voz de IA.
   - La tarjeta «La voz es inteligencia artificial» de la web dice que **el Ratoncito y la recepcionista** son voces creadas con IA. Es verdad: Lydia también es una voz de ElevenLabs.
   - El informe de la app del 29-dic ya proponía ese mismo cambio en la app.
6. **Las capturas de la app son de la fase A (build de debug).**
   - Las dos llevan el pie «versión en pruebas: puede cambiar algún detalle». Las de es-419 las he generado con el arnés de captura de la app, con el locale `es_MX`, en una copia fuera del repo: en `don-bigotes` no se ha escrito nada.
   - **No he puesto la pantalla de la llamada**, por dos motivos:
     - El diseño (§5.6) pide no enseñar la pantalla pensada para el niño, porque Play revisa si la app atrae a menores.
     - En Linux el 🦷 del contacto sale como un cuadro.
   - Solo salen el formulario y «Antes de llamar», que son pantallas del padre.
7. **El Ratón habla con acento de España**: el agente es uno solo y el valor de cada opción va en es-ES. La página es-419 lo dice dos veces. Si un día hay agente latino, hay que quitarlo.
8. **Hay dos banderas, una por idioma** (`es` y `es-419`). El encargo decía una. Las he separado porque el precio de Latinoamérica está sin decidir y el diseño recomienda salir primero en España. Si salen juntos, se ponen las dos a `true`.
9. **«Los cuentos de regalo»** del «todo junto» los he escrito como «"La historia de Don Bigotes" entera y los cuentos clásicos para dormir». Los cuatro clásicos de pago van con la historia. Confirmar.
10. **Cosas sacadas de la app y del servidor:**
    - «De 3 a 10 años» sale de `edadesLlamada`.
    - «Borra ese apunte a los 120 días» sale de `DIAS_DE_REGISTRO` (`servidor-llamada/src/compra.ts`).
    - «Si no llega al minuto, otra sin coste» sale de la regla de reposición del diseño (§3.4).
    - Si cambian allí, hay que cambiarlas aquí.
11. **Las respuestas a las dudas del niño** (la tabla «¿Eres de verdad?»…) son un resumen del prompt v6 del agente, no frases grabadas. La página lo dice: «con sus palabras en cada llamada».

## Qué hay y dónde
- **`_data/llamada.yml`:** las banderas `encendida.es` y `encendida.es-419` (las dos a `false`) y los precios `llamada: "2.99"` y `todo: "7.99"`. Se pintan con coma; en es-419 no se pinta ninguno.
- **Las dos páginas:**
  - **Orden:** hero (con el aviso de IA en una caja visible, no en letra pequeña) → cápsula → para quién es (el que duda / el que quiere hablar con él) → qué pasa en la llamada → cómo se prepara (con captura) → lo que pregunta un niño que duda y lo que contesta → lo que no hace nunca → la foto de propina → sin letra pequeña (IA, el padre al lado, no es telefonía, una llamada por compra) → **la pantalla «Antes de llamar» palabra por palabra** (con captura) → precio → 6 preguntas frecuentes con su `FAQPage` literal → relacionado → bloque de la app → pie con el aviso de no afiliación.
  - **robots:** `noindex, nofollow` con la bandera apagada, `index, follow` con ella encendida.
  - **hreflang:** la pareja está registrada en `tools/hreflang.py` (23 alternates).
- **`_includes/llamada.html`:** los cinco bloques breves.
  - `existe`: bajo «La respuesta corta», detrás de la carta gratis. Dice «¿Y si se lo pregunta a él?» y enlaza con el «¿tú qué crees?» que la página ya recomienda de 6 a 8 años.
  - `home-noche`: la primera tarjeta del hito «Esa noche».
  - `home-precio` y `app-precio`: una tarjeta en «Qué es gratis y qué se paga».
  - `app-tarjeta`: una tarjeta en «Qué puedes crear».
  - Con la bandera apagada no pinta ni un espacio: cada página lo llama pegado al final de una línea que ya existía.
- **Pie:** «Llamada con el Ratoncito» va en la columna «La app» (`_data/navegacion.yml`, con `llamada: true`). `_includes/pie.html` lo salta si la bandera está apagada.
- **Comparativa (es y es-419):** con la bandera encendida cambia lo siguiente.
  - La respuesta a «¿Se puede hablar en directo…?» deja de decir «Don Bigotes no hace llamadas», tanto la visible como el `FAQPage`, y siguen siendo literales.
  - El párrafo «Quieres que hable con él en directo» gana una frase con el enlace.
- **Plausible:** no hay eventos nuevos. La página manda la visita y los clics a la tienda de siempre («Clic Play Store», «Clic App Store»). Las campañas son `llamada-raton-perez` y `llamada-raton-perez-latam`, con `ct=web-producto`.

## Por qué esas URL y por qué no canibalizan
- **Intención:** «llamada del Ratoncito Pérez» y «hablar con el Ratoncito Pérez» son búsquedas de alguien que quiere comprar.
- **Lo que ya había no cubría esa intención:**
  - `/voz-raton-perez/` es la nota de voz: grabada, de ida, se escucha siempre.
  - `/app-raton-perez/` es la app entera.
  - `/el-ratoncito-perez-existe/` es informativa: qué contestar.
  - No había ninguna página de llamada: la llamada simulada de siempre no la tiene.
- **Slug:** `llamada-ratoncito-perez` en España y `llamada-raton-perez` en es-419, como `fotomontaje` y `cuento`.
- **Title:** «Llamada para hablar con el Ratoncito Pérez | Don Bigotes» (56 caracteres) recoge las dos búsquedas. No he puesto «Llamada del Ratoncito Pérez» tal cual porque es el nombre de una app competidora de la comparativa.
- **Descriptions:**
  - es (150): «Tu hijo habla con el Ratoncito Pérez y él le contesta: una llamada en directo de unos tres minutos que preparas tú desde el móvil. 2,99 €, pago único.»
  - es-419 (144): «Tu hijo o hija habla con el Ratón Pérez y él le contesta: una llamada en directo de unos tres minutos que preparas desde tu celular. Pago único.»

## Comprobaciones
- **Builds** con el gem github-pages 233 (Jekyll 3.10.0, Gemfile fuera del repo, `LANG=C.UTF-8`): main, la rama con la bandera apagada y la rama con la bandera encendida (en una copia).
  - **Bandera apagada frente a main:** `diff -r` solo da las dos carpetas nuevas y `assets/img/llamada/`. Ningún otro fichero cambia, tampoco el sitemap, `llms.txt` ni los `.md`. Los `.md` los he regenerado y salen idénticos.
  - **Bandera encendida:** cambian las 61 páginas (por el enlace del pie), más los bloques en las 8 páginas del encargo y en la comparativa.
- **`python3 tools/prueba_llamada.py <_site> apagada|encendida`:** OK en los dos modos. Es nueva y comprueba:
  - el robots, que no quede Liquid suelto, que el FAQ sea literal y que el JSON-LD se lea;
  - que en es-419 no haya «€»;
  - que no aparezcan palabras de marca prohibidas y que esté el aviso de no afiliación;
  - que el texto de «Antes de llamar» sea literal en los dos idiomas y que no diga «no se guarda nada»;
  - que con la bandera apagada no la enlace nadie ni esté en el sitemap ni en `llms.txt`;
  - que con ella encendida la enlacen las 8 páginas.
  - Contra main falla, como debe: allí la página no existe.
- **`hreflang.py --check`:** 52 páginas OK.
- **`comprobar-atribucion.js`:** el mismo fallo que ya tiene main, y ninguno nuevo. Es `cuando-se-caen-los-dientes-de-leche-latam`, de 41 caracteres.
- **Sin scroll horizontal** a 360, 390 y 1280. Las imágenes cargan.

## Lo que hay que tocar el día del lanzamiento
0. **Fuera de la web, antes de nada:**
   - la fase D del diseño: el abogado, el riesgo con ElevenLabs y las condiciones del modelo de la foto;
   - los productos creados en las dos tiendas;
   - el precio de Latinoamérica.
1. **Privacidad:**
   - el apartado nuevo de la política (`/privacidad/`, DISENO §5.8);
   - las frases del punto 1 de «Lo incómodo», en las 9 páginas.
2. **`_data/llamada.yml`:**
   - `es: true` (y `es-419: true` cuando le toque);
   - repasar los dos precios.
3. **`sitemap.xml`:** añadir las dos URL, con el mismo formato que las de `cuanto-deja` (`monthly`, `0.8`).
4. **`llms.txt`:** una entrada en «Páginas clave», como la de `cuanto-deja`.
5. **`tools/generar_md.py`:**
   - añadir `"llamada-ratoncito-perez", "es-419/llamada-raton-perez"` a `PAGINAS`;
   - ejecutar `jekyll build` y luego `python3 tools/generar_md.py`. Ya lee `dt`/`dd`: sin eso, la sección de las preguntas del niño no salía en el `.md`.
6. **Fechas:**
   - commit del contenido;
   - `bash tools/actualiza-fechas.sh llamada-ratoncito-perez es-419/llamada-raton-perez . es-419 el-ratoncito-perez-existe es-419/el-ratoncito-perez-existe app-raton-perez es-419/app-raton-perez comparativa-apps-ratoncito-perez es-419/comparativa-apps-ratoncito-perez`, con las páginas ya en el sitemap;
   - `generar_md` y commit `[fechas]`.
   - El enlace del pie no lleva pase de fechas, como se hizo el 28-dic con el pie sin WhatsApp.
   - En Linux el script falla por el `sed -i ''`; en el Mac va tal cual.
7. **Comparativa:** repasar la tabla (la fila de Don Bigotes) y la columna «Última act.».
8. **Capturas de la app:**
   - volver a sacar el formulario y «Antes de llamar» con la versión que se publique, con nombre nuevo por versión (`antes-de-llamar-v4.webp`…);
   - si la frase cambia, cambiar también la caja literal.
9. **Comprobar el build:** `python3 tools/prueba_llamada.py _site encendida` sobre el build encendido.
10. **Publicar:** merge a main con «autorizado por Xavi: merge a main, <fecha>».
    - IndexNow avisará solo de las páginas cuyo `index.html` cambie.
    - Enviar las dos URL en Search Console.
- **Si se quiere tener en main antes del lanzamiento** (por ejemplo, para enseñarla), se puede mergear con la bandera apagada: nadie la enlaza y lleva `noindex`. Pero la URL sería pública para quien la conozca. No lo he hecho.

## Capturas (`tool/nube/capturas/llamada-raton-30dic/`, 5,4 MB, build con la bandera encendida)
- **Páginas enteras:**
  - `es-390.jpg` y `es419-390.jpg`: móvil, página entera, ×2.
  - `es-1280.jpg` y `es419-1280.jpg`: ordenador, página entera.
- **`bloque-*.jpg`:** cada bloque en su página, a 390 (y el de la home también a 1280):
  - existe (es y es-419);
  - home, «Esa noche» y precios (es y es-419);
  - app, tarjeta y precios;
  - comparativa.

## Texto completo de la página en España (`/llamada-ratoncito-perez/`)
*Title:* Llamada para hablar con el Ratoncito Pérez | Don Bigotes
*Description:* Tu hijo habla con el Ratoncito Pérez y él le contesta: una llamada en directo de unos tres minutos que preparas tú desde el móvil. 2,99 €, pago único.
*Antes del H1, la etiqueta «Llamada en directo». Botones: «✨ Preparar la llamada en la app», Google Play y App Store, y el QR en ordenador. Al final, «Relacionado»: «¿Prefieres una nota de voz?», «El fotomontaje "¡Pillado!"», «Todo en una app» y «¿El Ratoncito Pérez existe?».*

---

# Que tu peque hable con el Ratoncito Pérez

Una llamada de unos tres minutos en la que tu peque le habla y el Ratoncito le contesta: por su nombre, sabiendo qué diente se le ha caído y algo que ha hecho bien. La preparas tú desde el móvil y estás a su lado todo el rato.

Su voz está hecha con inteligencia artificial, y la llamada se lo cuenta a tu peque al empezar, dentro del cuento.

¿Estás en el ordenador? Escanéalo con el móvil para descargar la app.

2,99 € pago único · Un solo uso · Sin suscripción

Contesta desde su despacho de la Oficina.

Para que tu hijo hable en directo con el Ratoncito Pérez está la llamada de la app Don Bigotes (Android e iPhone): una conversación de unos tres minutos, por internet y dentro de la app, en la que el Ratoncito le escucha y le contesta. Tú la preparas en medio minuto con su nombre, su edad, el diente y algo que haya hecho bien, y estás a su lado mientras dura. La voz está hecha con inteligencia artificial y se le dice al empezar. Cuesta 2,99 € en un solo pago y trae de propina una foto de «¡Pillado!» hecha con IA en su habitación.

## Para el que empieza a dudar, y para el que solo quiere hablar con él

### Si empieza a dudar

Hacia los seis o siete años llegan las preguntas, casi siempre porque alguien en el cole ha dicho que son los padres. La llamada no intenta convencerle de nada. Le deja preguntar lo que quiera y, si pregunta si el Ratoncito es de verdad, él le devuelve la pregunta y le manda a vosotros, que sois quienes sabéis qué contestarle.

Lo que le digáis después es cosa vuestra. Si te ayuda, aquí tienes [qué contestarle según su edad](https://donbigotes.app/el-ratoncito-perez-existe/).

### Si le hace ilusión hablar con él

Hay peques que no dudan nada: lo que quieren es contarle cómo se les cayó el diente, preguntarle cómo sube a la cama o dónde guarda tantos dientes.

Para ellos, la llamada es eso: tres minutos con el Ratoncito, que les escucha, les llama por su nombre y sabe eso que han hecho bien.

## Qué pasa en la llamada

No es una grabación: el Ratoncito contesta a lo que oye, así que cada llamada es distinta. Pero siempre sigue el mismo camino.

### Contesta la Oficina

Al descolgar, la recepcionista de su Oficina saluda y le cuenta, dentro del cuento, que como el Ratoncito es tan pequeño, por teléfono su voz la pone una inteligencia artificial. Luego le pasa con él.

### Hablan del diente

El Ratoncito le saluda por su nombre y le pregunta cómo se le cayó el diente. Le escucha, le dice que sus ayudantes le han contado eso que ha hecho bien y contesta a lo que pregunte.

### Buenas noches

Le explica dónde dejar el diente y que se duerma pronto, porque solo pasa cuando todos duermen. Hacia los tres minutos se despide, porque le llaman de otra casa, y cuelga él.

Dura unos tres minutos y nunca pasa de 3:40. Tú puedes colgar cuando quieras, y si le pides al Ratoncito que se despida, se despide.

## Medio minuto para prepararla

Desde tu móvil, antes de llamar, le cuentas al Ratoncito unas pocas cosas de tu peque. Casi todo es tocar una opción; si ninguna encaja, completas una frase corta («ha… aprendido a montar en bici»).

- Su nombre y su edad. Solo el nombre de pila, y de 3 a 10 años. Si ya tienes a tu peque en la app, vienen puestos.

- El diente. Si es el primero y cuál se le ha caído.

- Algo que ha hecho bien. Recoger sus juguetes, ayudar a poner la mesa, ser valiente con el diente…

- Algo en lo que animarle. Cepillarse antes de dormir, dormirse pronto, leer un ratito cada día…

- Quién le acompaña. Mamá, papá, la abuela, el abuelo… El Ratoncito sabe que estás ahí.

Después, la pantalla «Antes de llamar» te cuenta qué pasa con la voz y con los datos, y no deja llamar hasta que marcas dos casillas.

El formulario de la llamada (versión en pruebas: puede cambiar algún detalle).

## Lo que pregunta un niño que duda, y lo que contesta el Ratoncito

Entre los seis y los nueve años preguntan para pillarle. El Ratoncito contesta con humor y con cosas de su oficio, con sus palabras en cada llamada, pero nunca da nada que se pueda comprobar.

**«¿Eres de verdad?»**

Ni sí ni no. Le devuelve la pregunta, «¿tú qué crees?», y si insiste, le dice que eso se lo pregunte a papá o a mamá.

**«¿Eres un robot?»**

Sí, sin salirse del cuento: como es tan pequeño, por teléfono la voz se la pone una inteligencia artificial de la Oficina. No lo niega nunca.

**«¿Por dónde vas a entrar?»**

Por donde haga falta: después de tantos años, un ratón encuentra agujeritos que nadie ve. Nunca dice cuál, ni a qué hora pasa.

**«¿Cuánto me vas a dejar?»**

Es una sorpresa, y lo que deja nunca se sabe hasta la mañana. No dice cantidades ni promete regalos.

**«¿Cómo sabes cuál es mi casa?»**

En la Oficina, su prima Clementina marca en sus mapas cada casa donde se ha caído un diente.

**«No se lo digas a mis padres»**

Él no guarda secretos a los mayores que le cuidan: eso se lo puede contar a ellos.

### Lo que el Ratoncito no hace nunca

Pedir apellidos, dirección o colegio (y si alguien los dice, no los repite). Prometer dinero o regalos. Dar miedo o hablar de castigos. Describir su casa o su cuarto. Nombrar la app, precios o compras, o animar a pedir otra llamada. Si tu peque cuenta algo que preocupa, no le pregunta más: le pide que se lo cuente a quien está con él, y se despide.

## «¡Pillado!» en su propia habitación

Con la llamada viene una foto hecha con inteligencia artificial. Haces una foto de su cuarto y tocas dónde quieres que aparezca el Ratoncito; la app te propone tres versiones y te quedas con la que más te guste. Por la mañana, ahí está la prueba de que pasó por su habitación.

No es el fotomontaje «¡Pillado!» del Pack Mágico: aquí la imagen la crea una inteligencia artificial con la foto de su propio cuarto, y lleva una marca discreta que dice que está hecha con IA. Para hacerla, la foto del cuarto viaja, sin la ubicación, a fal, el servicio que crea la imagen.

## Lo que conviene saber antes de comprarla

### La voz es inteligencia artificial, y se lo dice

El Ratoncito y la recepcionista de su Oficina son voces creadas con inteligencia artificial. Ella se lo cuenta a tu peque nada más descolgar, dentro del cuento, y si lo pregunta durante la llamada, el Ratoncito le dice que sí.

### Tú estás al lado

La llamada la abres tú, en tu móvil, con el altavoz puesto. La app no deja llamar hasta que marcas que estás al lado de tu peque, y puedes colgar cuando quieras.

### No es una llamada de teléfono

No hace falta número ni operadora: va por internet, dentro de la app, y usa el micrófono del móvil. No se crea ninguna cuenta, y no sale ni tu teléfono ni tu correo.

### Una llamada por compra

Para que cada compra sirva para una sola llamada, nuestro servidor apunta la compra, sin tu nombre ni el de tu peque, y borra ese apunte a los 120 días.

La pantalla «Antes de llamar», palabra por palabra

El Ratón de la llamada es una voz creada con inteligencia artificial. Al empezar, la recepcionista de su Oficina se lo cuenta a tu peque, dentro del cuento.

Para hablar con él, la app usa el micrófono. La voz de quien hable cerca del móvil y lo que has rellenado viajan en directo, cifrados, a ElevenLabs, el servicio que da voz al Ratón. La app no graba la llamada. El servicio de voz guarda lo hablado y lo que has rellenado mientras dura, y lo borramos al colgar.

Dura unos tres minutos y se corta sola a los 3:40. Puedes colgar cuando quieras.

Estoy al lado de mi peque y el altavoz está puesto.

Sé que el Ratón es una voz hecha con inteligencia artificial y que lo que se diga cerca del móvil viaja en directo al servicio de voz. No diremos apellidos ni direcciones.

Hasta marcar las dos casillas, el botón «Llamar al Ratón» no se enciende.

## Qué cuesta y qué incluye

### 2,99 €, un solo pago

Una llamada de unos tres minutos, de un solo uso, con la foto de «¡Pillado!» hecha con IA de propina. Sin suscripción.

Si se corta antes del minuto, tienes otra sin coste. Si no llega a empezar, no se gasta.

### 7,99 €, un solo pago

La llamada con su foto, el Pack Mágico (nota de voz con su nombre, fotomontaje «¡Pillado!», vídeo desde la Oficina y Diploma de Valentía) y, de regalo, los cuentos: [«La historia de Don Bigotes»](https://donbigotes.app/cuento-ratoncito-perez/) entera y los [cuentos clásicos para dormir](https://donbigotes.app/cuentos-clasicos-para-dormir/).

La carta del Ratoncito con su nombre sigue siendo gratis, con llamada o sin ella.

## Preguntas frecuentes

**¿Es una llamada de teléfono de verdad?**

No. Va por internet, dentro de la app Don Bigotes: no hace falta número ni operadora. Usa el micrófono y el altavoz de tu móvil, y dura unos tres minutos.

**¿Mi hijo sabrá que la voz es de una inteligencia artificial?**

Sí. Al empezar, la recepcionista de su Oficina se lo cuenta, dentro del cuento: como el Ratoncito es tan pequeño, por teléfono su voz la pone una inteligencia artificial. Si lo pregunta durante la llamada, el Ratoncito le dice que sí. No lo niega nunca.

**¿Qué contesta si le pregunta si es de verdad?**

Ni sí ni no. Le devuelve la pregunta («¿tú qué crees?») y, si insiste, le dice que eso se lo pregunte a papá o a mamá. Lo que le contestéis después lo decidís vosotros.

**¿Qué datos se envían y a quién?**

Mientras dura la llamada, la voz de quien hable cerca del móvil y lo que has rellenado (nombre de pila, edad, el diente, algo que ha hecho bien, algo en lo que animarle y quién está con él) viajan en directo, cifrados, a ElevenLabs, el servicio que da voz al Ratoncito. La app no graba la llamada. El servicio de voz guarda lo hablado y lo que has rellenado mientras dura, y lo borramos al colgar.

**¿Cuánto cuesta?**

2,99 € en un solo pago, sin suscripción: una llamada, con la foto de «¡Pillado!» hecha con IA de propina. Con el Pack Mágico y los cuentos de regalo, todo junto sale por 7,99 €.

**¿Y si se corta?**

Si no llega al minuto, tienes otra llamada sin coste. Si no llega a empezar, no se gasta. Además, puedes colgar cuando quieras, y se corta sola a los 3:40.

¿Tu hijo te pregunta si el Ratoncito Pérez existe? [Qué contestarle según su edad](https://donbigotes.app/el-ratoncito-perez-existe/).

## Prepara la llamada en la app Don Bigotes

La llamada con el Ratoncito, 2,99 € en un solo pago. La carta con su nombre, gratis siempre.

Última actualización: 30 de diciembre de 2026

App no afiliada a ningún titular de marcas relacionadas con el personaje tradicional, que pertenece al folclore español. Todas las ilustraciones y la marca «Don Bigotes» son propias. © Don Bigotes.
