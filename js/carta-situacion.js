/* Cartas por situación (22-dic-2026): el nombre de #nombre se escribe en vivo en los huecos
   [data-nombre] de la carta y «Imprimir la carta» abre la ventana de imprimir.
   El nombre no sale del navegador: ni red ni almacenamiento, y se escribe con textContent,
   nunca como HTML. Sin nombre, el hueco queda vacío: «¡Hola!» y el cierre sin la coma.
   Con data-rojo, el nombre va en rojo (el del saludo, como en la carta «Tejados»). */
(function () {
  var campo = document.getElementById('nombre');
  var huecos = document.querySelectorAll('.carta-sit [data-nombre]');
  function pinta() {
    var n = (campo.value || '').replace(/\s+/g, ' ').trim();
    if (n) n = n.charAt(0).toUpperCase() + n.slice(1);
    for (var i = 0; i < huecos.length; i++) {
      var h = huecos[i];
      h.textContent = '';
      if (!n) continue;
      h.appendChild(document.createTextNode(', '));
      if (h.hasAttribute('data-rojo')) {
        var s = document.createElement('span');
        s.className = 'cs-nombre';
        s.textContent = n;
        h.appendChild(s);
      } else {
        h.appendChild(document.createTextNode(n));
      }
    }
  }
  campo.addEventListener('input', pinta);
  /* Al volver atrás, algunos navegadores devuelven el campo relleno: la carta lo recoge. */
  window.addEventListener('pageshow', pinta);
  pinta();
  document.getElementById('imprimir').addEventListener('click', function () { window.print(); });
})();
