# Cartas por situación: tres páginas en ES y en es-419 · 22-dic-2026

**Estado:** hecho en la rama `web/cartas-situacion-22dic`, que sale de main en `8b4149c`, con push. **Sin merge ni publicación.** No he gastado créditos (ni ElevenLabs ni fal). No hay eventos nuevos de Plausible. No he tocado la portada, `/c/`, `/d/` ni otros repos.

## Qué he hecho
- **Seis páginas nuevas**, de la familia papel:
  - `/el-ratoncito-perez-no-ha-venido/` y `/es-419/el-raton-perez-no-vino/`
  - `/diente-perdido-ratoncito-perez/` y `/es-419/diente-perdido-raton-perez/`
  - `/se-ha-tragado-el-diente/` y `/es-419/se-trago-el-diente/`
- **Orden de cada página:**
  1. H1 con la respuesta directa debajo. En la página 3 va también la nota del pediatra.
  2. «Qué hacer hoy», en tres pasos.
  3. La carta: el campo del nombre, la carta y el botón «Imprimir la carta».
  4. Las preguntas frecuentes, con su FAQPage copiado literal.
  5. El bloque de la app.
  6. Enlaces a las otras dos noches y a la carta normal.
  - Además: cabecera, pie y bloque de la app por include, hreflang de las parejas (23 alternates) y el aviso «¿Estás en Latinoamérica?» / «¿Estás en España?».
- **La carta** reproduce el aspecto de la carta «Tejados» de muestra de `/c/`, sin el mensaje en clave:
  - Lleva la franja de tejados, la cabecera «Oficina del Ratoncito Pérez» («del Ratón Pérez» en es-419), el sello, la firma, la rosa y la Oficina. Usa las piezas que ya están en `assets/img`, sin imágenes nuevas.
  - En la página 1 lleva la marca «AVISO URGENTE».
- **El nombre:**
  - Solo lo usa `js/carta-situacion.js`. Se escribe con `textContent`, no hace peticiones de red ni guarda nada, y el campo lleva `autocomplete="off"`.
  - Sin nombre, la carta dice «¡Hola!» y cierra sin coma.
- **Al imprimir** sale solo la carta, en una hoja. Lo he comprobado en A4 y en Carta con un nombre de 24 letras, el máximo del campo.
- **Estilos:** `assets/carta-situacion.css`.
  - Lleva un `ponytail:`: copia las medidas de `.edad-t79` de `carta-gen.css`.
  - No cargo `carta-gen.css` porque su `@media print` oculta todo lo que no sea el `#gen` del generador.
  - Techo: si cambia el diseño «Tejados» allí, aquí no cambia solo.
- **Debajo de la carta** va «Texto e ilustraciones generados digitalmente.» (regla 7), igual que en el generador. No se imprime.
- **Bloque «¿No ha sido una noche normal?»** al final de `/carta-para-imprimir/`, y «¿No fue una noche normal?» en `/es-419/carta-para-imprimir/`. Usa los chips que ya tenía la página, dentro de un `<ul>` para que los enlaces salgan también en el `.md`.
- **Otros ficheros tocados:**
  - `sitemap.xml`: seis URLs.
  - `llms.txt`: una entrada por pareja en «Páginas clave», sin atribuirlo a la app.
  - `tools/generar_md.py`: añadidas a `PAGINAS`.
  - `tools/hreflang.py`: tres parejas en `PAREJAS`, para que `--check` las cubra.
  - Pase de fechas y `.md` regenerados.

**Commits:**
- `6579f3d`: las páginas.
- `0f966a5`: separador «: » solo para lectores de pantalla en «¿Ha sido otra cosa?», y bloque de carta para imprimir en lista.
- `2ef2872`: `[fechas]` y `.md`.
- Un último commit con este informe y las capturas.

## Títulos y descripciones (caracteres)
| Página | Título | Descripción |
|---|---|---|
| ES 1 | 62 | 155 |
| ES 2 | 62 | 160 |
| ES 3 | 60 | 158 |
| 419 1 | 56 | 159 |
| 419 2 | 58 | 156 (recortada: pasaba de 160) |
| 419 3 | 65 | 159 (recortada) |

Los textos de España van tal cual: ninguno se pasaba.

## Textos de es-419 tal como han quedado (para revisar)
Las tres cartas van literales del encargo.

**1 · `/es-419/el-raton-perez-no-vino/`**
- **Título:** El Ratón Pérez no vino: qué decir y su carta de disculpa
- **Descripción:** ¿Se les olvidó el diente anoche? Qué decirle a tu hijo o hija en la mañana y la carta de disculpa del Ratón de los Dientes (Ratón Pérez) con su nombre. Gratis.
- **H1:** El Ratón Pérez no vino: qué decirle y la carta que lo arregla
- **Respuesta:** Pasa en todas las casas. La explicación del Ratón Pérez es sencilla: anoche se cayeron tantos dientes que se le hizo de día, y de día no puede entrar a ninguna casa. Esta noche vuelve. Imprime su carta de disculpa con el nombre de tu hijo o hija y deja el diente otra vez debajo de la almohada.
- **Pasos:**
  1. En la mañana, cuéntale que el Ratón Pérez viene con retraso y que su diente es el primero de la lista.
  2. Imprime la carta y déjala donde la encuentre hoy: en la ventana, en el buzón o junto al desayuno.
  3. Esta noche, el diente debajo de la almohada. Ponte una alarma en el celular.
- **Preguntas:**
  - ¿Qué le digo si pregunta por qué no vino? → Que anoche se cayeron muchos dientes al mismo tiempo y se le hizo de día antes de llegar. De día no entra a ninguna casa para que nadie lo vea. Su carta lo cuenta con sus palabras.
  - ¿Pasa algo si el diente lleva dos noches debajo de la almohada? → No. El Ratón Pérez lo recoge cuando llega, y en la carta explica que lo tiene anotado primero en su lista.
  - ¿La carta de disculpa es gratis? → Sí. Escribes el nombre, la imprimes y listo: sin registro, y el nombre no sale de tu navegador.

**2 · `/es-419/diente-perdido-raton-perez/`**
- **Título:** Diente perdido: ¿viene el Ratón Pérez? Carta para imprimir
- **Descripción:** Se le cayó el diente y no aparece: en la escuela, el parque o el desagüe. Qué decirle y la carta del Ratón de los Dientes (Ratón Pérez) que lo deja anotado.
- **H1:** Se perdió el diente: el Ratón Pérez viene igual
- **Respuesta:** Sí, viene igual. Al Ratón Pérez le basta con saber que el diente se cayó. Imprime esta carta con el nombre de tu hijo o hija: le cuenta que su diente queda anotado en el libro de la Oficina aunque no esté debajo de la almohada.
- **Pasos:**
  1. Calma sus nervios: no hizo nada malo, pasa casi todas las semanas.
  2. Si quiere, que deje debajo de la almohada una nota o un dibujo contando dónde se perdió.
  3. En la mañana, que encuentre la carta del Ratón Pérez.
- **Preguntas:**
  - ¿Viene el Ratón Pérez si se perdió el diente? → Sí. No necesita el diente: le basta con saber que se cayó.
  - ¿Hace falta dejar algo debajo de la almohada? → No hace falta. Una nota o un dibujo contando dónde se perdió le da tranquilidad a tu hijo o hija.
  - Se le cayó en la escuela y no lo encuentran, ¿qué hacemos? → Lo mismo: la nota debajo de la almohada esta noche y la carta del Ratón Pérez en la mañana.

**3 · `/es-419/se-trago-el-diente/`**
- **Título:** Se tragó el diente: ¿viene el Ratón Pérez? Su carta para imprimir
- **Descripción:** Se le cayó comiendo o durmiendo y se lo tragó. Qué decirle para que no se ponga triste y la carta del Ratón de los Dientes (Ratón Pérez) con su nombre. Gratis.
- **H1:** Se tragó el diente: el Ratón Pérez viene igual
- **Respuesta:** Sí, viene igual: el Ratón Pérez no necesita el diente, le basta con saber que se cayó. Imprime esta carta con el nombre de tu hijo o hija y déjala debajo de su almohada: le cuenta que su diente cuenta como todos los demás.
- **Nota:** Esta página habla del Ratón Pérez, no de salud. Si tienes cualquier duda, consulta con su pediatra.
- **Pasos:**
  1. Que no se ponga triste: el Ratón Pérez ya lo sabe y viene igual.
  2. Si quiere, que deje debajo de la almohada una nota o un dibujo.
  3. En la mañana, la carta del Ratón Pérez.
- **Preguntas:**
  - ¿Viene el Ratón Pérez si se tragó el diente? → Sí. Le basta con saber que se cayó; la carta se lo explica a tu hijo o hija.
  - ¿Qué dejamos debajo de la almohada? → Nada, o una nota o un dibujo si a tu hijo o hija le emociona.
  - ¿Tengo que preocuparme? → Esta página no da consejos de salud. Si tienes cualquier duda, consulta con su pediatra.

**Comunes a las tres de es-419:**
- **Encima de la carta:** «La carta de disculpa del Ratón Pérez» / «La carta del Ratón Pérez para el diente perdido» / «… para el diente tragado».
- **Otras noches:** «¿Fue otra cosa?», con «El Ratón Pérez no vino», «Se perdió el diente», «Se tragó el diente» y «Una noche normal».
- **Bloque de la app:** «Para el próximo diente, la app Don Bigotes». *La carta con su nombre es gratis y cambia según su edad. Con el Pack Mágico, el Ratón Pérez le dice su nombre con su propia voz, aparece en la foto «¡Pillado!» y le entrega su Diploma de Valentía, en un solo pago al precio local de la tienda.* En ES dice lo mismo con «el Ratoncito» y «4,99 € en un único pago».

## Lo que he cambiado del encargo, y por qué
- **Regla de verdad:** no ha hecho falta quitar ninguna frase del encargo. Ningún texto dice que estas cartas estén en la app.
  - El bloque de la app solo cuenta lo que ya dicen otras páginas: la carta por edad (`/c/`, según la edad), la voz (`/voz-raton-perez/`), «¡Pillado!» (`/fotomontaje-ratoncito-perez/`), el diploma y el precio del include.
  - El título del bloque no es el de por defecto («Crea la experiencia completa **en la app** Don Bigotes»), para que ninguna de estas páginas diga «en la app».
  - Que el nombre no sale del navegador lo comprueba la prueba.
- **Campañas en es-419:** `no-vino-latam`, `diente-perdido-latam` y `tragado-latam`, siguiendo la costumbre del sitio. Si no, Play no distingue la visita de España de la de LATAM. ES lleva `no-vino`, `diente-perdido` y `tragado` tal cual. Medio `web-contenido` y `ct=web-imprimibles` en las seis.
- **Fechas:** dicen **21 de diciembre**, no 22. El script toma la fecha del commit, y el contenido se commiteó a las 23:4x UTC (00:4x en España).
- **Sin fecha en la carta:** la carta de muestra de `/c/` no la lleva.

## Comprobaciones
- **Build** con el gem `github-pages` 233 (Jekyll 3.10, `LANG=C.UTF-8`): sin errores ni Liquid suelto.
  - El `_site` frente al de main solo cambia en las seis páginas, las dos de carta para imprimir (`.html` y `.md`), el sitemap, `llms.txt`, `carta-situacion.css` y `carta-situacion.js`.
  - En el repo, además: `generar_md.py`, `hreflang.py`, la prueba, este informe y las capturas.
- **`node tools/prueba_cartas_situacion.js http://127.0.0.1:8765`: 248 comprobaciones, 0 fallos.** Comprueba en las seis páginas:
  - Que responden 200, y título, descripción, H1, canonical y los 23 hreflang exactos.
  - El nombre en vivo y en rojo en el saludo; `<b>` e `<img onerror>` se ven como texto.
  - Sin nombre, ni «{nombre}» ni comas sueltas.
  - Que el FAQPage es idéntico al texto visible.
  - **Ninguna petición de red ni nada guardado al escribir.**
  - Que no aparece «en la app» en el contenido y que las cartas no hablan de dinero.
  - En la página 3, ninguna de las 12 frases de salud prohibidas.
  - Los enlaces a las otras noches y la campaña de Play.
  - Sin scroll horizontal a 360 ni a 390.
  - Al imprimir, solo la carta y **1 hoja en A4 y en Carta**.
  - Los dos bloques nuevos de carta para imprimir.
- **Otras herramientas:**
  - `tools/hreflang.py --check`: OK, 46 páginas.
  - `tools/comprobar-atribucion.js`: las campañas nuevas pasan. Su único fallo (`cuando-se-caen-los-dientes-de-leche-latam`, de 41 caracteres) ya está en main.
- **La otra rama abierta,** `web/despues-de-la-carta-22dic`: solo coincide en `sitemap.xml` y en líneas distintas. `git merge-tree` lo fusiona sin conflictos.

## Capturas (`tool/nube/capturas/cartas-situacion-22dic/`, 6,5 MB en total)
- **`hoja-contacto-movil.jpg`:** las seis páginas en el móvil, con «Martina».
- **`*-390.jpg`:** cada página entera a 390, a ×2.
- **`*-1280.jpg`:** cada página entera en ordenador.
- **`impresion-*.jpg`:** la hoja impresa de las tres cartas de España, en A4.
- **`bloque-*.jpg`:** el bloque nuevo de las dos páginas de carta para imprimir.

## Qué falta
1. Que Xavi vea la hoja de contacto y lea los textos de es-419 de arriba.
2. Para publicar, un encargo con «**autorizado por Xavi: merge a main, <fecha>**».
3. Tras el merge:
   - Lanzar `node tools/prueba_cartas_situacion.js https://donbigotes.app`.
   - El workflow de IndexNow avisará a Bing de las ocho páginas. `llms.txt` necesita un ping manual si se quiere (regla 9).
   - Enviar las seis URLs en Search Console.
4. **Detalles menores, sin tocar:**
   - En el PDF, la firma deja un recuadro muy tenue. Es el mismo velo que en el generador.
   - Las seis `index.md` nuevas no están en la lista «Versiones markdown» de `llms.txt`. El encargo pedía solo las páginas clave.
