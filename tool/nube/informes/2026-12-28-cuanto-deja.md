# «¿Cuánto deja el Ratoncito Pérez?»: dos páginas nuevas, ES y es-419 · 28-dic-2026

**Estado:** está hecho en la rama `web/cuanto-deja-28dic`, que sale de main (`a47256b`). La rama está subida, pero **sin merge ni publicación**. Créditos gastados: ElevenLabs 0, fal 0. No hay imágenes nuevas ni eventos nuevos de Plausible, y no he tocado la política.

## Qué hay
- **`/cuanto-deja-el-ratoncito-perez/`** (España: «Ratoncito Pérez», vosotros, euros).
- **`/es-419/cuanto-deja-el-raton-perez/`** (Latinoamérica: «Ratón Pérez», ustedes). Lleva un apartado con ancla por país: `#mexico`, `#argentina`, `#colombia` y `#chile`, cada uno con su moneda.
- **Orden de cada página:**
  1. H1 y respuesta directa en 3 frases: cada familia deja lo que quiere, no hay encuesta fiable, conviene una cifra que se pueda repetir con los 20 dientes y lo que no se olvida es la carta con su nombre.
  2. «Lo que dicen los datos (y lo que no)», con la referencia de Estados Unidos con fuente y «Nuestro propio dato».
  3. «Por qué conviene no subir la cifra»: 20 dientes, el cole y los hermanos.
  4. «Lo que no es dinero»: la carta, una moneda especial, un detalle y el certificado gratis.
  5. La carta con su nombre, con la muestra «Martina» que ya existía y el botón «Crear la carta gratis» a `/#crear` (o `/es-419/#crear`).
  6. Las 5 preguntas frecuentes, con su `FAQPage` copiado literal.
  7. El bloque de la app.
  8. Tres enlaces: primer diente, «no ha venido» y «¿existe?».
- **Lo que no hay:**
  - Ninguna cantidad recomendada.
  - Ninguna cifra de España ni de Latinoamérica.
  - Ningún «oficial» ni «auténtico».
  - Nada de cepillado, miedo ni castigos.
  - Ningún texto para el niño.
- **Bloque de la app:** `cta-app.html` con estilo noche. España va con `medio=web-contenido`, `campana=cuanto-deja` y `ct=web-otras`. LATAM va con `campana=cuanto-deja-latam` y `ct=web-419` (los `ct` son de lista cerrada: no puede haber uno propio por página).
- **Evento:** el botón «Crear la carta gratis» manda **«Crear carta - clic»**, el mismo evento de `/carta-para-imprimir/`. No es nuevo, y Plausible lo separa por página. Si no lo quieres, se quita en una línea.
- **Estilos:** son los de `assets/carta-situacion.css`, más un `assets/cuanto-deja.css` pequeño. Este `<main>` no lleva `.sit-main`, porque el `@media print` de las cartas dejaría la hoja en blanco: así se imprime el texto, y la prueba lo comprueba.
- **También registradas en:** `tools/hreflang.py` (pareja con 23 alternates), `tools/generar_md.py`, `sitemap.xml` y `llms.txt` (una entrada en «Páginas clave», como las del 22-dic). Los `.md` están generados.

**Commits:**
- `b8d8edb`: las páginas.
- `445543e`: los enlaces desde las páginas hermanas.
- `26de026`: `[fechas]` y `.md`.
- `431f1cd`: la prueba, las capturas y el color del enlace en «Primer diente».
- El de este informe.

## Fuentes por país (búsqueda del 28-dic: unas 25 búsquedas)
| País | ¿Hay encuesta fiable? | Quién | Año | Enlace | Qué dice |
|---|---|---|---|---|---|
| España | **No** | — | — | — | Solo hay blogs, clínicas y guías con rangos sin fuente («1-3 €»), un «4,20 €» sin origen (mezcla libras e Irlanda) y un blog de Fintonic que atribuye a Visa unos «2,83 € en 2015», sin el informe original (parecen dólares de EE. UU. convertidos). La RCOE y la OCU no tienen nada sobre esto. |
| México | **No** | — | — | — | Notas virales (100 o 1.000 pesos) y guías con «20-50 pesos» sin fuente. Profeco, Condusef, Mitofsky y El Financiero no tienen nada. |
| Argentina | **No** | — | — | — | Anécdotas de famosos y virales. No hay relevamiento de bancos, billeteras ni consultoras. |
| Colombia | **No** | — | — | — | Una columna de opinión de El Colombiano y una nota antigua de El Tiempo que convierte la encuesta de Visa (EE. UU.) a pesos. |
| Chile | **No** | — | — | — | Cadem (Plaza Pública) no lo ha preguntado. Lo del Banco Central es sobre medios de pago, no sobre esto. |
| EE. UU. (referencia de fuera) | **Sí** | Delta Dental, Original Tooth Fairy Poll | 2026 | https://www.deltadental.com/about-us/press-center/2026-press-releases/the-tooth-fairy-gives-kids-a-raise/ | 5,84 $ de media por diente (5,01 $ en 2025) y 7,17 $ por el primero; el 32 % recibió un regalo que no era dinero. Encuesta del 5 al 15 de enero de 2026 a 1.000 padres de niños de 6 a 12 años, con un margen de ±3 %. Nota de prensa del 25 de febrero de 2026. |

- 🔴 **Antes de publicar, abre ese enlace y confirma las cuatro cifras.** Desde esta sesión no se puede abrir deltadental.com: la red de la sesión lo bloquea, tanto con WebFetch como con curl (403).
  - Las cifras están leídas con el buscador **limitado al dominio deltadental.com**: la nota de 2026 y su página del poll.
  - Coinciden con las copias de la misma nota en Delta Dental de Virginia, Massachusetts y Oklahoma, y con Axios.
- **Trampa que no hay que usar:** la página del hada de los dientes de Delta Dental tiene una tabla con «Spain € 4.96» y «Brazil R$ 30.57».
  - Es el dato de EE. UU. pasado a cada moneda: 5,84 $ ≈ 4,96 €, y la versión antigua daba 3,64 € ≈ 4,03 $.
  - No es un dato de España. La prueba comprueba que no aparece.
- **Página por país:** no propongo ninguna, porque no ha salido ningún dato propio con fuente sólida.

## Barómetro y política
- **No he puesto la pregunta en las páginas.** `privacidad/index.html` la ata a la carta en dos sitios:
  - En el «En corto»: «si contestas la pregunta del Barómetro **tras crear la carta**».
  - En el punto 13: «Si respondes a la pregunta del Barómetro **tras crear la carta**».
  - Ponerla aquí obligaría a cambiar ese texto. Además, el código vive dentro de la pantalla post-carta (`#pcPantalla` en `js/carta-gen.js`): reutilizarlo pide sacarlo de ahí.
  - No he tocado ni la política ni `carta-gen.js`.
- **Qué dicen las páginas en su lugar:** que después de crear la carta gratis la web hace una pregunta anónima, y que publicaremos nuestro propio dato cuando haya respuestas suficientes. No enseñan resultados. En es-419, cada país dice en qué moneda se responde.
- **Para ponerla en las páginas** haría falta cambiar las dos frases de la política (por ejemplo, «en algunas páginas de la web») y sacar el bloque a una función reutilizable, con los mismos eventos. Eso lo decide el chat.

## Páginas hermanas tocadas (llevan pase de fechas: 28-dic-2026)
- **`/cuando-se-caen-los-dientes-de-leche/` y su es-419.** La respuesta a «¿Cuántas visitas hace…?» ahora dice «Veinte por hijo, así que conviene pensar bien *cuánto deja con el primero*.». El enlace va en esas palabras, y el `FAQPage` está cambiado igual, literal.
- **`/primer-diente/` y su es-419.** Una frase debajo de las preguntas frecuentes, fuera del `FAQPage`: «¿Dudas con la moneda? Te contamos *cuánto deja el Ratoncito Pérez* (o el Ratón Pérez) y por qué no conviene subir la cifra con el primero.».
- **El pase de fechas:** `tools/actualiza-fechas.sh` usa el `sed -i ''` del Mac y en Linux falla. Lo he pasado con un `sed` envoltorio en el scratchpad, sin tocar el script. En el Mac funciona tal cual.

## Títulos y descripciones
| Página | Sin año (**la que va**) | Con año |
|---|---|---|
| ES | ¿Cuánto deja el Ratoncito Pérez por un diente? Datos e ideas (60) | ¿Cuánto deja el Ratoncito Pérez en 2027? Datos e ideas (54) |
| es-419 | ¿Cuánto deja el Ratón Pérez por un diente? Datos e ideas (56) | ¿Cuánto deja el Ratón Pérez en 2027? Datos e ideas (50) |

- **Descripciones (sin año, las que van):**
  - ES (158): «¿Cuánto deja el Ratoncito Pérez? Cada familia, lo que quiere. Qué dicen los datos, por qué no conviene subir la cifra e ideas que no son dinero. Carta gratis.»
  - es-419 (154): «Cuánto deja el Ratón Pérez en México, Argentina, Colombia y Chile: qué dicen los datos, por qué no subir la cifra e ideas que no son dinero. Carta gratis.»
- **Descripciones con año (para comparar):**
  - ES (147): «Cuánto deja el Ratoncito Pérez por diente en 2027: qué dicen los datos, por qué no conviene subir la cifra e ideas que no son dinero. Carta gratis.»
  - es-419 (135): «Cuánto deja el Ratón Pérez en 2027 en México, Argentina, Colombia y Chile: qué dicen los datos e ideas que no son dinero. Carta gratis.»
- **Por qué sin año:** el dato de fuera es de 2026, y la encuesta de 2027 de Delta Dental saldrá hacia febrero (la de 2026 salió el 25-feb). Un «2027» en el título obligaría a cambiar la cifra en cuanto salga.

## Comprobaciones
- **Build** con el gem github-pages 233 (Jekyll 3.10.0, Gemfile fuera del repo, `LANG=C.UTF-8`): sin errores ni Liquid suelto. El `_site`, frente al de main, solo cambia en:
  - las 2 páginas nuevas y `cuanto-deja.css`;
  - las 4 páginas hermanas (`.html` y `.md`);
  - `sitemap.xml` y `llms.txt`.
- **Pruebas del repo, en main y en la rama:**

| Prueba | main | rama |
|---|---|---|
| `prueba_cartas_situacion.js` | 274 / 0 fallos | 274 / 0 fallos |
| `prueba_aterrizaje_c.js` | 298 / 0 | 298 / 0 |
| `prueba_carta_visible.js` (con opencv) | 469 / 0 | 469 / 0 |
| `hreflang.py --check` | 48 páginas OK | 50 páginas OK |
| `comprobar-hreflang.py` | 6 fallos | los mismos 6 |
| `comprobar-atribucion.js _site` | 1 fallo | el mismo 1 |
| `generador_papel.js` | se para en `#form-email` | igual |
| `noche_igual_papel.js` | — | 0 diferencias |

  - Los 6 fallos de `comprobar-hreflang.py` son títulos de `es-419/el-ratoncito-perez-existe` y `es-419/certificado-raton-perez`.
  - El fallo de `comprobar-atribucion.js` es `cuando-se-caen-los-dientes-de-leche-latam`, de 41 caracteres.
  - `generador_papel.js` se para porque busca un formulario de correo que ya no existe.
  - En la carpeta del repo, sin argumento, `comprobar-atribucion.js` cuenta 2 fallos, pero es el mismo contado dos veces: el de la fuente y el de `_site`.
- **Contraste** de las páginas nuevas y las hermanas: el mínimo es 5,16:1.
- **`node tools/prueba_cuanto_deja.js http://127.0.0.1:8765`: 136 comprobaciones, 0 fallos.** Es la prueba nueva. Comprueba:
  - title, description, H1, canonical y los 23 hreflang;
  - que la respuesta tiene 2-3 frases;
  - que las cifras solo aparecen junto al dato de Estados Unidos y con la fuente enlazada;
  - que no está el Barómetro, ni palabras prohibidas, ni teléfonos;
  - que el `FAQPage` es literal y que las campañas son las de esta página;
  - los apartados por país, en su moneda y sin cifra;
  - que no hay peticiones a terceros, que no se guarda nada en el navegador y que no hay scroll horizontal a 360 ni a 390;
  - que el texto sale al imprimir;
  - que «Crear la carta gratis» manda un solo evento y abre el generador;
  - los enlaces de las 4 páginas hermanas, con su `FAQPage` literal.
  - Contra main falla, como debe: allí las páginas no existen.
- **Teléfonos:** no hay ningún número de teléfono en ningún fichero de la rama.

## Capturas (`tool/nube/capturas/cuanto-deja-28dic/`, 3,3 MB)
- **`es-390.jpg` y `es419-390.jpg`:** móvil a 390, ×2, la página entera con las preguntas abiertas.
- **`es-1280.jpg` y `es419-1280.jpg`:** ordenador.
- **`enlace-*.png`:** el enlace nuevo en cada página hermana.

## Qué queda para publicar
1. **Lo que tiene que hacer Xavi:**
   - Ver las capturas y leer los textos, sobre todo los de es-419: «Ratón de los Dientes» solo sale en México, «calcomanía», «lápiz de color».
   - Confirmar las cifras de Delta Dental en el enlace.
   - Decidir si se queda el evento «Crear carta - clic» del botón.
2. **Para publicar:** un encargo con «**autorizado por Xavi: merge a main, <fecha>**».
3. **Después del merge:**
   - Lanzar `node tools/prueba_cuanto_deja.js https://donbigotes.app`.
   - IndexNow avisará a Bing de las 6 páginas. `llms.txt` necesita ping manual si se quiere.
   - Enviar las dos URL en Search Console.
4. **Cuando haya respuestas suficientes del Barómetro:** cambiar las cajas «Nuestro propio dato» por el resultado.
5. **Cuando salga la encuesta de Delta Dental de 2027 (hacia febrero):** actualizar la cifra, el año y la fuente en las dos páginas.
6. **Fuera del encargo, sin tocar:** la description de `/certificado-raton-perez/` dice «Certificado **oficial** de la Oficina del Ratón Pérez», y la regla de marca prohíbe «oficial».
