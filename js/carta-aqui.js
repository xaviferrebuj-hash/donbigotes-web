/* Bloque «Y esta noche, su carta gratis» de las páginas de una pieza (1-ene-2027).
   El nombre viaja al generador de la portada por sessionStorage: nunca va en la URL, no sale del navegador y
   carta-gen.js lo borra al leerlo. El evento es «Crear carta - clic», el que ya existía, sin propiedades. */
(function () {
  'use strict';
  var f = document.querySelector('form[data-carta]');
  if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var campo = f.querySelector('input');
    var nombre = ((campo && campo.value) || '').trim().slice(0, 24);
    try {
      if (nombre) sessionStorage.setItem('dbNombre', nombre);
      else sessionStorage.removeItem('dbNombre');
    } catch (err) { /* sin sessionStorage: el generador lo vuelve a pedir */ }
    if (window.plausible) window.plausible('Crear carta - clic');
    location.href = f.getAttribute('data-carta');
  });
})();
