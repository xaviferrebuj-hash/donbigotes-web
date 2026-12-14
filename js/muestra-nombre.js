/* ============================================================
   Don Bigotes — Muestra de la nota de voz con un nombre de ejemplo
   (páginas /voz-raton-perez/ y /es-419/voz-raton-perez/, 14-dic-2026)
   ------------------------------------------------------------
   Mismos archivos y mismo evento que la muestra post-carta
   (js/carta-gen.js): base-a, el nombre sacado del sprite de su grupo
   (assets/audio/voz/g/NN.mp3 + NN.json), base-b, el nombre otra vez y
   base-c. Es la nota completa (≈ 42 s): preview-pack.mp3 con el nombre
   en lugar de «cariño».
   - El nombre es fijo (data-clave y data-grupo en la página): aquí no
     se escribe nada y nada sale del navegador.
   - Nada se descarga hasta pulsar (≈ 270-355 KB, según el grupo del nombre).
   - Se decodifica con OfflineAudioContext, se junta en un WAV en memoria
     y suena con <audio>, como en carta-gen.js: en iPhone, Web Audio se
     calla con el interruptor de silencio. El <audio> suena un silencio
     dentro del toque para quedar desbloqueado.
   - Sin decodificador o si algo falla: preview-pack.mp3 (la misma nota
     con «cariño»), dicho en el texto.
   - Evento: «Muestra de voz», el que ya existe, sin propiedades, cada
     vez que la muestra con el nombre empieza desde el principio.
   ============================================================ */
(function () {
  "use strict";

  var caja = document.querySelector(".muestra-voz");
  if (!caja) return;
  var boton = caja.querySelector(".mv-play");
  var estado = caja.querySelector(".mv-estado");
  var audio = caja.querySelector("audio");
  var CLAVE = caja.getAttribute("data-clave");
  var GRUPO = caja.getAttribute("data-grupo");
  if (!boton || !estado || !audio || !CLAVE || !GRUPO) return;

  var RUTA = "/assets/audio/voz/";
  var GENERICA = "/assets/audio/preview-pack.mp3";
  var SR = 48000;
  var MARGEN = 0.05; /* s de silencio a cada lado del nombre: el sprite deja 120 ms */
  var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  var TXT = {
    inicial: estado.textContent,
    cargando: "Cargando…",
    generica: caja.getAttribute("data-generica") || estado.textContent
  };

  var conNombre = null;   /* blob: del WAV con el nombre, cuando está listo */
  var cargando = null;    /* Promise de la carga (una sola vez) */
  var dec = null;
  var silencio = null;
  var generica = !OAC;

  function plausible(nombre) {
    window.plausible = window.plausible || function () {
      (window.plausible.q = window.plausible.q || []).push(arguments);
    };
    try { window.plausible(nombre); } catch (e) { /* nada */ }
  }

  function icono(sonando) {
    boton.innerHTML = sonando ? '<span aria-hidden="true">&#10074;&#10074;</span>' : '<span aria-hidden="true">&#9654;</span>';
    boton.setAttribute("aria-pressed", sonando ? "true" : "false");
  }

  function bajar(archivo, json) {
    return fetch(RUTA + archivo).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return json ? r.json() : r.arrayBuffer();
    });
  }

  /* Contexto sin salida (no hace falta desbloquearlo), a 48 kHz. */
  function decodificar(datos) {
    if (!dec) dec = new OAC(1, 1, SR);
    return new Promise(function (ok, ko) {
      var r;
      try { r = dec.decodeAudioData(datos, ok, ko); } catch (e) { ko(e); return; } /* callbacks: Safari antiguo */
      if (r && typeof r.then === "function") r.then(ok, ko);
    });
  }

  /* WAV mono de 16 bits con los trozos {buffer, desde, dur} uno detrás de otro (como carta-gen.js). */
  function wav(trozos) {
    var n = 0;
    trozos.forEach(function (t) { t.n = Math.round(t.dur * SR); t.i = Math.round(t.desde * SR); n += t.n; });
    var b = new ArrayBuffer(44 + n * 2), v = new DataView(b), o = 44;
    function txt(p, s) { for (var k = 0; k < s.length; k++) v.setUint8(p + k, s.charCodeAt(k)); }
    txt(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); txt(8, "WAVE"); txt(12, "fmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, SR, true); v.setUint32(28, SR * 2, true); v.setUint16(32, 2, true);
    v.setUint16(34, 16, true); txt(36, "data"); v.setUint32(40, n * 2, true);
    trozos.forEach(function (t) {
      var d = t.buffer ? t.buffer.getChannelData(0) : null;
      for (var k = 0; k < t.n; k++, o += 2) {
        var x = d ? (d[t.i + k] || 0) : 0;
        v.setInt16(o, x < 0 ? Math.max(-1, x) * 0x8000 : Math.min(1, x) * 0x7fff, true);
      }
    });
    return URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
  }

  function cargar() {
    if (cargando) return cargando;
    var bases = ["base-a.mp3", "base-b.mp3", "base-c.mp3", "g/" + GRUPO + ".mp3"].map(function (f) {
      return bajar(f).then(decodificar);
    });
    bases.push(bajar("g/" + GRUPO + ".json", true));
    cargando = Promise.all(bases).then(function (r) {
      var c = r[4] && r[4].clips && r[4].clips[CLAVE];
      if (!c) throw new Error("sin nombre");
      var desde = Math.max(0, c.start - MARGEN);
      var nombre = { buffer: r[3], desde: desde, dur: c.start + c.dur + MARGEN - desde };
      function entera(buf) { return { buffer: buf, desde: 0, dur: buf.duration }; }
      conNombre = wav([entera(r[0]), nombre, entera(r[1]), { buffer: r[3], desde: nombre.desde, dur: nombre.dur }, entera(r[2])]);
    });
    cargando.catch(function () { cargando = null; });
    return cargando;
  }

  function suena(src) {
    if (audio.getAttribute("src") !== src) audio.setAttribute("src", src);
    var desdeElPrincipio = audio.ended || audio.currentTime === 0;
    var p = audio.play();
    if (p && p.catch) p.catch(function () { icono(false); });
    if (src === conNombre && desdeElPrincipio) plausible("Muestra de voz");
  }

  function pasarAGenerica() {
    generica = true;
    estado.textContent = TXT.generica;
    suena(GENERICA);
  }

  boton.addEventListener("click", function () {
    if (!audio.paused && audio.getAttribute("src") !== silencio) { audio.pause(); return; }
    if (generica) { pasarAGenerica(); return; }
    if (conNombre) { suena(conNombre); return; }
    /* Dentro del toque: el <audio> suena un silencio y queda desbloqueado para cuando llegue la muestra. */
    try {
      if (!silencio) silencio = wav([{ buffer: null, desde: 0, dur: 0.05 }]);
      audio.setAttribute("src", silencio);
      var desbloqueo = audio.play();
      if (desbloqueo && desbloqueo.catch) desbloqueo.catch(function () { /* se intenta igualmente */ });
    } catch (e) { /* seguimos */ }
    boton.disabled = true;
    estado.textContent = TXT.cargando;
    cargar().then(function () {
      boton.disabled = false;
      estado.textContent = TXT.inicial;
      suena(conNombre);
    }, function () {
      boton.disabled = false;
      pasarAGenerica();
    });
  });

  audio.addEventListener("playing", function () { if (audio.getAttribute("src") !== silencio) icono(true); });
  audio.addEventListener("pause", function () { icono(false); });
  audio.addEventListener("ended", function () {
    icono(false);
    if (audio.getAttribute("src") !== silencio && !generica) estado.textContent = TXT.inicial;
  });
  icono(false);
})();
