# Política de privacidad: los 4 eventos de «¿Qué te frenó?» · 15-dic-2026

**Rama:** `web/privacidad-freno-15dic`, que sale de main `78ee0e9`. **Sin merge a main:** se publica con el OK de Xavi, junto con la 0.14.2.
**Texto:** don-bigotes, rama `feature/compra-0142`, `ratoncito_app/tool/nube/informes/2026-12-14-compra-0142.md`, sección «Texto para la política de privacidad de la web», puntos 1 a 4, copiados literalmente.
**Créditos:** ElevenLabs 0 · fal.ai 0.

## Qué cambia en `privacidad/index.html` (y en su `.md`)
- **Punto 6 (Compras).** Al final del párrafo entra la frase sobre el país de la cuenta de la tienda: solo se usa en la pantalla, y no se guarda ni se envía.
- **Punto 7.** «envía treinta y dos eventos» pasa a «treinta y seis».
- **Punto 9.** La frase de entrada también pasa a «treinta y seis». Hay un `<li>` nuevo justo después del de `compra_sin_respuesta`, con `freno_caro`, `freno_sin_pago`, `freno_solo_precio` y `freno_pensarlo`.
- **Fecha visible:** «Última actualización: 15 de diciembre de 2026».

## Recuento de eventos
- La lista del punto 9 tiene **36 nombres distintos** repartidos en 31 `<li>`.
- Son **los mismos 36** que la lista de `lib/analitica/plausible.dart` en `feature/compra-0142`: ninguno sobra y ninguno falta.
- «treinta y dos» ya no aparece en la página. No hay otra página del sitio que cuente los eventos.

## Commits
| Commit | Qué |
|---|---|
| `cb76d05` | Texto de los puntos 6, 7 y 9 |
| `ed32784` | Fecha y `.md` regenerado `[fechas]` |
| `834db9e` | Capturas |
| (este) | Informe |

- **Por qué la fecha va a mano:** la política no está en `sitemap.xml` y no lleva JSON-LD, así que `tools/actualiza-fechas.sh` la rechaza. La línea visible es su única fecha, y se cambia en un commit `[fechas]` aparte, igual que en `75b3272`.
- **Fecha del commit:** `cb76d05` tiene fecha UTC del 14-dic. El encargo fija el 15-dic, que ya era la fecha en Madrid.

## Build y capturas
- **Build:** gem github-pages 233 (Jekyll 3.10.0), con el Gemfile fuera del repo.
  - Salen 69 HTML, sin errores.
  - En `/privacidad/` no queda Liquid sin procesar, y salen la cabecera y el pie.
- **`generar_md.py`:** lo he pasado sobre ese build. Solo cambia `privacidad/index.md`.
- **Capturas:** en `tool/nube/capturas/privacidad-freno-15dic/`.
  - Por cada ancho (`android-390` y `escritorio-1280`) hay cuatro: `pantalla`, `entera`, `puntos-6-a-9` y `li-freno`.
  - No hay scroll horizontal en ninguno de los dos anchos.

## Qué falta
- [ ] **OK de Xavi para fusionar la rama**, junto con la 0.14.2. Después hay que comprobar en producción que se ven la fecha y el `<li>` nuevo.
- [ ] **Data Safety y App Privacy**, como dice el informe de la app (a juicio de esa sesión, no cambian).
- **Una cosa para revisar:** en iOS la app lee el país pero de momento no enseña formas de pago por país. La frase del punto 6 sigue siendo cierta en lo que importa (el país no se guarda ni se envía), pero su «para enseñarte…» describe lo que pasa en Android.
