/* Calculadora de nota de postulación — Preuniversitario Equinoccio
   Para actualizar las ponderaciones de un periodo, edita solo el objeto U. */
(function () {
  'use strict';
  var U = {
    UCE: {
      nombre: 'Universidad Central del Ecuador', examen: 0.50, grado: 0.50,
      grupos: [{ id: 'g', nombre: 'Todas las carreras', preguntas: 150 }],
      nota: 'La UCE toma la nota de evaluación más alta de tus últimos cuatro procesos.'
    },
    EPN: {
      nombre: 'Escuela Politécnica Nacional', examen: 0.75, grado: 0.25,
      grupos: [
        { id: 'ing', nombre: 'Ingeniería, Ciencias y Tecnología', preguntas: 90 },
        { id: 'adm', nombre: 'Administración de Empresas', preguntas: 50 }
      ],
      nota: 'En la EPN, Matemática es habilitante: debes alcanzar su puntaje mínimo para que se califiquen las demás áreas.'
    },
    ESPE: {
      nombre: 'Universidad de las Fuerzas Armadas ESPE', examen: 0.50, grado: 0.50,
      grupos: [{ id: 'g', nombre: 'Todas las carreras', preguntas: 0 }],
      nota: 'Ponderación del último protocolo de admisión publicado por la ESPE. Confírmala cuando publique el del nuevo periodo.'
    }
  };

  var root = document.getElementById('calc');
  if (!root) return;
  function $(s) { return root.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }
  var st = { u: 'UCE', modo: 'nota', grupo: 0 };

  function num(v) {
    if (v == null) return NaN;
    v = String(v).trim().replace(/\s/g, '').replace(',', '.');
    if (v === '' || !/^\d*\.?\d*$/.test(v)) return NaN;
    return parseFloat(v);
  }
  function fmt(n, d) {
    return n.toLocaleString('es-EC', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function acciones() {
    var t = 0;
    $$('.aa input[type=checkbox]:checked').forEach(function (c) { t += parseInt(c.value, 10); });
    t += parseInt($('#aa-vul').value, 10) * 5;
    return t;
  }

  function pintarUni() {
    var u = U[st.u];
    $$('.calc-uni .chip').forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-u') === st.u ? 'true' : 'false'); });
    $('#calc-peso').innerHTML = 'Examen <b>' + Math.round(u.examen * 100) + ' %</b> · Nota de grado <b>' + Math.round(u.grado * 100) + ' %</b> · Acciones afirmativas: puntos adicionales';
    var g = $('#calc-grupo-wrap');
    if (u.grupos.length > 1) {
      g.hidden = false;
      $('#calc-grupo').innerHTML = u.grupos.map(function (x, i) { return '<option value="' + i + '">' + x.nombre + ' · ' + x.preguntas + ' preguntas</option>'; }).join('');
      if (st.grupo >= u.grupos.length) st.grupo = 0;
      $('#calc-grupo').value = st.grupo;
    } else { g.hidden = true; st.grupo = 0; }
    $('#calc-nota-u').textContent = u.nota;
  }
  function pintarModo() {
    $$('.calc-modo button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-m') === st.modo ? 'true' : 'false'); });
    $('#f-examen').hidden = st.modo !== 'nota';
    $('#f-meta').hidden = st.modo !== 'meta';
  }

  function calcular() {
    var u = U[st.u], grupo = u.grupos[st.grupo];
    var nota = num($('#c-nota').value), ex = num($('#c-examen').value), meta = num($('#c-meta').value), aa = acciones();
    var out = $('#calc-res'), err = [];
    $('#aa-total').textContent = aa ? '+' + aa + ' puntos' : '';
    if (isNaN(nota)) { out.className = 'calc-res vacio'; out.innerHTML = '<p>Escribe tu nota de grado para empezar.</p>'; return; }
    if (nota < 0 || nota > 10) err.push('La nota de grado va de 0 a 10.');
    var grado = nota * 100; // nota de grado llevada a 1000 puntos
    var aporteGrado = grado * u.grado;

    if (st.modo === 'nota') {
      if (isNaN(ex)) { out.className = 'calc-res vacio'; out.innerHTML = '<p>Ahora escribe tu puntaje del examen, sobre 1000.</p>'; return; }
      if (ex < 0 || ex > 1000) err.push('El puntaje del examen va de 0 a 1000.');
      if (err.length) { out.className = 'calc-res error'; out.innerHTML = '<p>' + err.join(' ') + '</p>'; return; }
      var aporteEx = ex * u.examen, total = Math.min(1000, aporteGrado + aporteEx + aa);
      out.className = 'calc-res';
      out.innerHTML =
        '<span class="calc-k">Tu nota de postulación en la ' + st.u + '</span>' +
        '<div class="calc-big">' + fmt(total, 2) + '<small> / 1000</small></div>' +
        '<div class="calc-bar" aria-hidden="true"><i style="width:' + (aporteGrado / 10) + '%"></i><i class="ex" style="width:' + (aporteEx / 10) + '%"></i><i class="aa" style="width:' + Math.min(aa, 1000 - aporteGrado - aporteEx) / 10 + '%"></i></div>' +
        '<ul class="calc-desg">' +
        '<li><span class="dot"></span><span>Nota de grado ' + fmt(nota, 2) + ' → ' + fmt(grado, 0) + ' × ' + Math.round(u.grado * 100) + ' %</span><b class="v">' + fmt(aporteGrado, 2) + '</b></li>' +
        '<li><span class="dot ex"></span><span>Examen ' + fmt(ex, 2) + ' × ' + Math.round(u.examen * 100) + ' %</span><b class="v">' + fmt(aporteEx, 2) + '</b></li>' +
        (aa ? '<li><span class="dot aa"></span><span>Acciones afirmativas</span><b class="v">+' + aa + '</b></li>' : '') +
        '</ul>' + (aporteGrado + aporteEx + aa > 1000 ? '<p class="calc-mini">La nota de postulación no puede pasar de 1000 puntos.</p>' : '');
    } else {
      if (isNaN(meta)) { out.className = 'calc-res vacio'; out.innerHTML = '<p>Ahora escribe la nota de postulación que quieres alcanzar, sobre 1000.</p>'; return; }
      if (meta <= 0 || meta > 1000) err.push('La meta va de 1 a 1000.');
      if (err.length) { out.className = 'calc-res error'; out.innerHTML = '<p>' + err.join(' ') + '</p>'; return; }
      var necesita = (meta - aporteGrado - aa) / u.examen;
      var maximo = Math.min(1000, aporteGrado + 1000 * u.examen + aa);
      if (necesita > 1000) {
        out.className = 'calc-res alerta';
        out.innerHTML = '<span class="calc-k">Meta de ' + fmt(meta, 2) + ' en la ' + st.u + '</span>' +
          '<div class="calc-big sm">No alcanzable</div>' +
          '<p>Con tu nota de grado, aunque obtengas 1000 en el examen llegarías a <b>' + fmt(maximo, 2) + '</b>. Revisa carreras con un puntaje de referencia más cercano o consulta si te corresponden acciones afirmativas.</p>';
        return;
      }
      if (necesita <= 0) {
        out.className = 'calc-res';
        out.innerHTML = '<span class="calc-k">Meta de ' + fmt(meta, 2) + ' en la ' + st.u + '</span><div class="calc-big sm">Ya la alcanzas</div><p>Tu nota de grado y tus puntos adicionales ya suman esa meta. Igual debes rendir el examen.</p>';
        return;
      }
      var pct = necesita / 10, extra = '';
      if (grupo.preguntas) {
        extra = '<li><span class="dot ex"></span><span>Equivale a unas <b>' + Math.ceil(grupo.preguntas * necesita / 1000 - 1e-9) + ' de ' + grupo.preguntas + '</b> preguntas correctas' +
          (st.u === 'EPN' ? ', si aciertas el mismo porcentaje en cada área' : '') + '</span></li>';
      }
      out.className = 'calc-res';
      out.innerHTML =
        '<span class="calc-k">Para llegar a ' + fmt(meta, 2) + ' en la ' + st.u + ' necesitas en el examen</span>' +
        '<div class="calc-big">' + fmt(necesita, 2) + '<small> / 1000</small></div>' +
        '<div class="calc-bar" aria-hidden="true"><i class="ex" style="width:' + pct + '%"></i></div>' +
        '<ul class="calc-desg"><li><span class="dot ex"></span><span>Es el <b>' + fmt(pct, 1) + ' %</b> del puntaje del examen</span></li>' + extra +
        '<li><span class="dot"></span><span>Tu nota de grado ya aporta</span><b class="v">' + fmt(aporteGrado, 2) + '</b></li>' +
        (aa ? '<li><span class="dot aa"></span><span>Acciones afirmativas</span><b class="v">+' + aa + '</b></li>' : '') + '</ul>';
    }
  }

  $$('.calc-uni .chip').forEach(function (c) { c.addEventListener('click', function () { st.u = c.getAttribute('data-u'); pintarUni(); calcular(); }); });
  $$('.calc-modo button').forEach(function (b) { b.addEventListener('click', function () { st.modo = b.getAttribute('data-m'); pintarModo(); calcular(); }); });
  $('#calc-grupo').addEventListener('change', function () { st.grupo = parseInt(this.value, 10); calcular(); });
  $$('input, select').forEach(function (i) { i.addEventListener('input', calcular); i.addEventListener('change', calcular); });
  pintarUni(); pintarModo(); calcular();
})();
