# 2026-11-23 · Merge de `web/latam-google` a main (publicado)

1. **Autorización:** «autorizado por Xavi: merge a main, 23-nov-2026» (OK en el chat a las 11:02, «ok a la rama del certificado»).
2. **Antes de fusionar (10:03 UTC):** `origin/main` seguía en `8a4a132` y `web/latam-google` (`b15f353`) solo añadía `97c1ace` (title, description y og: de `es-419/certificado-raton-perez/index.html`) y `b15f353` (informe del 16-nov). Main no tenía nada que la rama no tuviera.
3. **Merge:** `710e013` (merge normal, sin squash), push `8a4a132..710e013` a `origin/main`. No he tocado ninguna otra página ni la palabra «oficial».
4. **Publicación:** GitHub Pages sirvió la página nueva a las **10:04:50 UTC** (11:04 en España; `last-modified: Mon, 23 Nov 2026 10:04:41 GMT`).
5. **Comprobación es-419 (curl, 10:05 UTC, HTTP 200):** `<title>Certificado gratis del Ratón Pérez (Ratón de los Dientes)</title>` y description «Certificado mágico del Ratón Pérez (Ratón de los Dientes) para imprimir gratis: escribe su nombre y sale ya puesto, con la fecha. PDF A4, sin registro.»; `og:title` y `og:description` iguales. El diff contra lo que servía antes del merge son solo esas cuatro líneas.
6. **Comprobación España (curl, 10:05 UTC, HTTP 200):** `https://donbigotes.app/certificado-raton-perez/` idéntica byte a byte a la de antes del merge (sha256 `2c7314dd5cb5785d…` en las dos). Title «Certificado del Ratón Pérez para imprimir gratis (PDF)».
7. **Sin pase de fechas ni `.md` que regenerar:** solo cambian metadatos (el generador ignora title y meta). Créditos y gasto: 0.
8. **Medir:** CTR del certificado es-419 en México a 4 semanas, el **21-dic-2026** (Search Console, filtro país = México).
9. **Sigue pendiente (fuera de este encargo):** «oficial» en la description del certificado de España y en otras 17 páginas.
