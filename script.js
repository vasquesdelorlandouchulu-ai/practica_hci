// Muestra u oculta cualquier elemento indicado en data-alternar="id"
document.querySelectorAll('[data-alternar]').forEach(function (b) {
  b.addEventListener('click', function () {
    document.getElementById(b.dataset.alternar).classList.toggle('oculto');
  });
});

function mostrarMensaje(idBoton, idMensaje, texto) {
  var b = document.getElementById(idBoton);
  if (!b) return;
  b.addEventListener('click', function () {
    var m = document.getElementById(idMensaje);
    m.textContent = texto;
    m.classList.remove('oculto');
  });
}

/* Segmento 1: asistente de IA simulado */
mostrarMensaje('btn-inscribir', 'msg-taller', 'Inscripción registrada (simulación).');
mostrarMensaje('btn-postular', 'msg-postular', 'Postulación iniciada (simulación).');

var versiones = [
  'En palabras simples: ETL es copiar datos de varios lugares, ordenarlos y guardarlos en un solo sitio.',
  'Otra forma: te piden saber preparar datos desordenados para poder analizarlos después.'
];
var n = 0;
var respuesta = document.getElementById('respuesta');
if (respuesta) {
  document.getElementById('btn-explicar').addEventListener('click', function () {
    n = 0;
    respuesta.textContent = versiones[n];
    respuesta.classList.remove('oculto');
  });
  document.getElementById('btn-reintentar').addEventListener('click', function () {
    n = (n + 1) % versiones.length;
    respuesta.textContent = versiones[n];
    respuesta.classList.remove('oculto');
  });
}

/* Segmento 2: confirmar antes de enviar y editar criterios */
var btnEnviar = document.getElementById('btn-enviar');
if (btnEnviar) {
  var confirmar = document.getElementById('confirmar');
  btnEnviar.addEventListener('click', function () { confirmar.classList.remove('oculto'); });
  document.getElementById('btn-si').addEventListener('click', function () {
    confirmar.classList.add('oculto');
    document.getElementById('estado').textContent = 'Estado: currículum enviado, en revisión.';
    btnEnviar.disabled = true;
  });
  document.getElementById('btn-no').addEventListener('click', function () { confirmar.classList.add('oculto'); });
  document.querySelectorAll('.criterio').forEach(function (c) {
    c.addEventListener('change', function () {
      document.getElementById(c.dataset.fila).classList.toggle('oculto', !c.checked);
    });
  });
}

/* Segmento 3: rechazar una recomendación y deshacer */
var btnNoInteresa = document.getElementById('btn-no-interesa');
if (btnNoInteresa) {
  btnNoInteresa.addEventListener('click', function () {
    document.getElementById('sector1').classList.add('oculto');
    document.getElementById('msg-sector').classList.remove('oculto');
  });
  document.getElementById('btn-deshacer').addEventListener('click', function () {
    document.getElementById('sector1').classList.remove('oculto');
    document.getElementById('msg-sector').classList.add('oculto');
  });
}
