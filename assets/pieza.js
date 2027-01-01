/* pieza.js — vídeo de muestra: reproducción sin controles hasta pulsar. */
(function () {
  "use strict";
  var marcos = document.querySelectorAll(".pz-marco");
  for (var i = 0; i < marcos.length; i++) {
    (function (marco) {
      var video = marco.querySelector("video");
      var boton = marco.querySelector(".pz-play");
      if (!video) return;
      video.removeAttribute("controls");

      function abrir() {
        video.setAttribute("controls", "");
        marco.classList.add("pz-abierto");
        if (boton) boton.hidden = true;
        var p = video.play();
        if (p && p.catch) {
          p.catch(function () { /* play() rechazado: quedan los controles del vídeo */ });
        }
      }

      if (boton) boton.addEventListener("click", abrir);
      video.addEventListener("click", function () {
        if (!marco.classList.contains("pz-abierto")) abrir();
      });
      video.addEventListener("ended", function () {
        marco.classList.remove("pz-abierto");
        if (boton) boton.hidden = false;
        video.removeAttribute("controls");
        video.load();
      });
    })(marcos[i]);
  }
})();
