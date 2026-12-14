# 14-dic-2026 · Publicadas las páginas de producto y ¡Pillado! sin niños

Autorizado por Xavi: merge a main, 14-dic-2026 (22:39, «ok publica»). ElevenLabs: 0 créditos. fal.ai: 0.

**Merge:** `4aa1569` = `web/paginas-producto-14dic` (`2cfe54b`) sobre main `83a2ad4`, sin cambios añadidos. No había conflicto posible, porque main no se había movido. El contenido es idéntico byte a byte al de la rama. Antes del push, build con el gem github-pages (Jekyll 3.10.0): sin errores, 0 páginas envueltas en el tema y sin Liquid suelto.

**Despliegue:** push a las 22:41:41 (hora de España). «pages build and deployment» (run 49399928031) terminó en verde a las **22:42:26**, sin cola. IndexNow ping, en verde.

**Comprobado en producción** (con `?v=4aa1569`). Las 6 páginas son idénticas byte a byte al build local. Playwright con iPhone a 390 px, con plausible.io bloqueado: no se envió ni una página vista ni un evento.
- **/video-raton-perez/:** 200. Lleva el vídeo `oficina-v3b-martina.mp4`, que responde 200 con el mismo sha256 que el repo. El póster (540×960) y los subtítulos responden 200. Sin autoplay. «ya ha llegado», 3 veces. ✅
- **/voz-raton-perez/:** 200. Tiene la tarjeta «Escucha una muestra». Al pulsarla, los 5 audios responden 200 y la nota suena: a los 6 s llevaba 5,8 s de 41,8. ✅
- **/foto-raton-perez/ y /es-419/foto-raton-perez/:** 200. Muestran `pillado-web-v2.webp` (800×600, sha256 igual al repo) y no hay ninguna referencia a `pillado-web.webp`. Esa imagen da ya 404, igual que `js/muestra-voz.js`. ✅
- **/app-raton-perez/:** 200. Dice «Un vídeo personalizado para la mañana siguiente: desde su Oficina, el Ratoncito le enseña que su diente ya ha llegado.». También lo comprobé en `/es-419/app-raton-perez/`. ✅
- **/assets/img/qr-app.svg:** 200, image/svg+xml, sha256 igual al repo. ✅
- **Errores de JS:** 0 en las 5 cargas.

**Capturas:** están en `tool/nube/capturas/publicacion-14dic/` (5 a 390 px y `comprobacion.json`).

**Para Xavi:** falta oírlo en tu móvil: que suene el vídeo, y en iPhone, que suene la muestra con el interruptor de silencio puesto. Una cosa más: el título de /foto-raton-perez/ dice «junto a tu hijo» y la imagen de ejemplo ahora sale sin niño. Encaja, porque el montaje se hace sobre la foto del padre, pero te lo señalo. Siguen pendientes los puntos del informe de la rama: el QR sin utm, el «antes de dormir» de `/viaje-del-diente/` y `/comparativa-apps-ratoncito-perez/` y la niña ilustrada del cuento.
