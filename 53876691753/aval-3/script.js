(function () {
  'use strict';
  var KEY = 'gestao-controle-imc:registros';
  var $ = function (id) { return document.getElementById(id); };
  var records = load();

  function load() {
    try { var r = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(r) ? r : []; }
    catch (e) { return []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(records)); }
    catch (e) { showErr('Não foi possível salvar neste navegador (armazenamento bloqueado ou cheio).'); }
  }

  /* ---------- cálculo e classificação ---------- */
  function calcImc(peso, altura) { return peso / (altura * altura); }
  function fmt(n) { return n.toFixed(2).replace('.', ','); }
  function fmtDate(iso) { var p = iso.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  // Retorna {nome, texto, aviso}. Menores de 20 anos não recebem faixa adulta.
  function classify(imc, idade) {
    if (idade < 20) {
      return { nome: 'Requer avaliação profissional', aviso: true,
        texto: 'Para crianças e adolescentes (menores de 20 anos) o IMC deve ser interpretado em curvas de crescimento que consideram idade e sexo. Como essas referências não estão disponíveis aqui, as faixas de adultos não foram aplicadas. Procure um pediatra, médico ou nutricionista.' };
    }
    if (idade >= 60) {
      if (imc < 22) return { nome: 'Baixo peso', texto: 'Para pessoas idosas (60 anos ou mais) a referência é abaixo de 22 kg/m². Vale conversar com um profissional de saúde, pois baixo peso nessa fase merece atenção.' };
      if (imc <= 27) return { nome: 'Peso adequado', texto: 'Dentro da faixa de referência para pessoas idosas (22 a 27 kg/m²).' };
      return { nome: 'Sobrepeso', texto: 'Acima da faixa de referência para pessoas idosas (mais de 27 kg/m²). Um profissional pode avaliar o contexto completo.' };
    }
    if (imc < 18.5) return { nome: 'Abaixo do peso', texto: 'Abaixo da faixa de referência para adultos (menos de 18,5 kg/m²). Uma avaliação profissional ajuda a entender as causas e o que fazer.' };
    if (imc < 25) return { nome: 'Peso adequado', texto: 'Dentro da faixa de referência para adultos (18,5 a 24,9 kg/m²).' };
    if (imc < 30) return { nome: 'Sobrepeso', texto: 'Faixa de 25,0 a 29,9 kg/m². Sobrepeso indica atenção, mas não é um diagnóstico.' };
    if (imc < 35) return { nome: 'Obesidade grau I', texto: 'Faixa de 30,0 a 34,9 kg/m². Recomenda-se avaliação por um profissional de saúde.' };
    if (imc < 40) return { nome: 'Obesidade grau II', texto: 'Faixa de 35,0 a 39,9 kg/m². Recomenda-se avaliação por um profissional de saúde.' };
    return { nome: 'Obesidade grau III', texto: 'Faixa de 40,0 kg/m² ou mais. Recomenda-se avaliação por um profissional de saúde.' };
  }
  function shortClass(r) { return r.idade < 20 ? 'Avaliação profissional' : classify(r.imc, r.idade).nome; }

  /* ---------- validação ---------- */
  function readForm() {
    var nome = $('nome').value.trim();
    var idade = parseInt($('idade').value, 10);
    var peso = parseFloat($('peso').value.replace(',', '.'));
    var altura = parseFloat($('altura').value.replace(',', '.'));
    var data = $('data').value;
    var e = null;
    if (nome.length < 2) e = 'Informe o nome (mínimo de 2 letras).';
    else if (!isFinite(idade) || idade < 0 || idade > 120 || String($('idade').value).indexOf('.') > -1) e = 'Informe uma idade inteira entre 0 e 120 anos.';
    else if (!isFinite(peso) || peso < 2 || peso > 500) e = 'Informe um peso entre 2 e 500 kg.';
    else if (!isFinite(altura) || altura < 0.5 || altura > 2.8) e = 'Informe a altura em metros, entre 0,50 e 2,80 (ex.: 1,75).';
    else if (!data) e = 'Informe a data do registro.';
    else if (data > today()) e = 'A data do registro não pode estar no futuro.';
    return { e: e, v: { nome: nome, idade: idade, peso: peso, altura: altura, data: data } };
  }
  function showErr(m) { $('err').textContent = m || ''; }

  /* ---------- eventos ---------- */
  $('form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var r = readForm();
    if (r.e) { showErr(r.e); return; }
    showErr('');
    var v = r.v;
    v.imc = Math.round(calcImc(v.peso, v.altura) * 100) / 100;
    var id = $('editId').value;
    if (id) {
      var i = records.findIndex(function (x) { return x.id === id; });
      if (i > -1) { v.id = id; records[i] = v; }
    } else {
      v.id = String(Date.now()) + Math.random().toString(36).slice(2, 6);
      records.push(v);
    }
    save();
    showResult(v);
    resetForm();
    $('chartPerson').value = v.nome;
    renderAll();
    $('resultado').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  ['peso', 'altura'].forEach(function (id) { $(id).addEventListener('input', liveCalc); });
  function liveCalc() {
    var p = parseFloat($('peso').value.replace(',', '.')), a = parseFloat($('altura').value.replace(',', '.'));
    $('live').textContent = (p > 0 && a > 0 && a < 3) ? 'IMC calculado: ' + fmt(calcImc(p, a)) + ' kg/m²' : 'Preencha peso e altura para ver o IMC.';
  }

  $('cancel').addEventListener('click', resetForm);
  $('busca').addEventListener('input', renderTable);
  $('chartPerson').addEventListener('change', renderChart);
  $('dlgClose').addEventListener('click', function () { $('dlg').close(); });

  $('tbody').addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-a]');
    if (!b) return;
    var id = b.getAttribute('data-id');
    var rec = records.find(function (x) { return x.id === id; });
    if (!rec) return;
    var a = b.getAttribute('data-a');
    if (a === 'view') viewRecord(rec);
    if (a === 'edit') editRecord(rec);
    if (a === 'del' && confirm('Excluir o registro de ' + rec.nome + ' (' + fmtDate(rec.data) + ')?')) {
      records = records.filter(function (x) { return x.id !== id; });
      save();
      if ($('editId').value === id) resetForm();
      renderAll();
    }
  });

  /* ---------- ações ---------- */
  function resetForm() {
    $('form').reset();
    $('editId').value = '';
    $('data').value = today();
    $('formTitle').textContent = 'Novo registro';
    $('save').textContent = 'Calcular e salvar';
    $('cancel').hidden = true;
    showErr('');
    liveCalc();
  }
  function editRecord(r) {
    $('editId').value = r.id;
    $('nome').value = r.nome; $('idade').value = r.idade; $('peso').value = r.peso;
    $('altura').value = r.altura; $('data').value = r.data;
    $('formTitle').textContent = 'Editar registro';
    $('save').textContent = 'Salvar alterações';
    $('cancel').hidden = false;
    liveCalc();
    $('registro').scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('nome').focus({ preventScroll: true });
  }
  function el(tag, text, cls) {
    var n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  }
  function showResult(r) {
    var c = classify(r.imc, r.idade), box = $('resultado');
    box.innerHTML = '';
    box.hidden = false;
    box.className = 'panel result' + (c.aviso ? ' warn' : '');
    box.appendChild(el('h2', 'Resultado de ' + r.nome));
    box.appendChild(el('div', fmt(r.imc), 'big'));
    box.appendChild(el('span', c.nome, 'tag'));
    box.appendChild(el('p', c.texto));
    box.appendChild(el('p', 'O IMC é apenas uma medida de triagem e não representa sozinho a saúde de uma pessoa. Não é um diagnóstico.', 'note strong'));
  }
  function viewRecord(r) {
    var c = classify(r.imc, r.idade), body = $('dlgBody');
    body.innerHTML = '';
    body.appendChild(el('h3', r.nome));
    var dl = el('dl');
    [['Data', fmtDate(r.data)], ['Idade', r.idade + ' anos'], ['Peso', r.peso.toString().replace('.', ',') + ' kg'],
     ['Altura', r.altura.toFixed(2).replace('.', ',') + ' m'], ['IMC', fmt(r.imc)], ['Classificação', c.nome]]
      .forEach(function (p) { dl.appendChild(el('dt', p[0])); dl.appendChild(el('dd', p[1])); });
    body.appendChild(dl);
    body.appendChild(el('p', c.texto, 'note'));
    body.appendChild(el('p', 'O IMC é uma medida de triagem, não um diagnóstico.', 'note'));
    $('dlg').showModal();
  }

  /* ---------- renderização ---------- */
  function sorted() {
    return records.slice().sort(function (a, b) { return a.data < b.data ? -1 : a.data > b.data ? 1 : a.id < b.id ? -1 : 1; });
  }
  function renderCards() {
    $('kTotal').textContent = records.length;
    var s = sorted(), last = s[s.length - 1];
    $('kImc').textContent = last ? fmt(last.imc) : '—';
    $('kWho').textContent = last ? last.nome + ' · ' + fmtDate(last.data) : '';
    $('kClass').textContent = last ? shortClass(last) : '—';
  }
  function renderTable() {
    var q = $('busca').value.trim().toLowerCase();
    var list = sorted().reverse().filter(function (r) { return r.nome.toLowerCase().indexOf(q) > -1; });
    var tb = $('tbody'); tb.innerHTML = '';
    list.forEach(function (r) {
      var tr = document.createElement('tr');
      [r.nome, fmtDate(r.data), r.peso.toString().replace('.', ',') + ' kg', r.altura.toFixed(2).replace('.', ',') + ' m', fmt(r.imc)]
        .forEach(function (t) { tr.appendChild(el('td', t)); });
      var td = document.createElement('td');
      [['view', 'Ver', ''], ['edit', 'Editar', ''], ['del', 'Excluir', ' del']].forEach(function (a) {
        var b = el('button', a[1], 'mini' + a[2]);
        b.type = 'button'; b.setAttribute('data-a', a[0]); b.setAttribute('data-id', r.id);
        b.setAttribute('aria-label', a[1] + ' registro de ' + r.nome);
        td.appendChild(b);
      });
      tr.appendChild(td); tb.appendChild(tr);
    });
    var em = $('empty');
    em.hidden = list.length > 0;
    em.textContent = records.length ? 'Nenhum registro encontrado para essa busca.' : 'Nenhum registro ainda. Preencha o formulário acima para começar.';
  }
  function renderPeople() {
    var sel = $('chartPerson'), cur = sel.value, names = [];
    records.forEach(function (r) { if (names.indexOf(r.nome) < 0) names.push(r.nome); });
    names.sort(function (a, b) { return a.localeCompare(b, 'pt-BR'); });
    sel.innerHTML = '';
    names.forEach(function (n) { var o = el('option', n); o.value = n; sel.appendChild(o); });
    if (names.indexOf(cur) > -1) sel.value = cur;
    else { var s = sorted(), l = s[s.length - 1]; if (l) sel.value = l.nome; }
    sel.hidden = names.length === 0;
  }
  function renderChart() {
    var box = $('chart'), name = $('chartPerson').value;
    var pts = sorted().filter(function (r) { return r.nome === name; });
    if (pts.length < 2) {
      box.innerHTML = '<p class="msg">' + (records.length ? 'Adicione ao menos 2 registros da mesma pessoa para ver a evolução.' : 'Os registros aparecerão aqui em forma de gráfico.') + '</p>';
      return;
    }
    var W = 640, H = 260, L = 44, R = 16, T = 16, B = 34;
    var vals = pts.map(function (p) { return p.imc; });
    var lo = Math.floor(Math.min.apply(null, vals) - 1), hi = Math.ceil(Math.max.apply(null, vals) + 1);
    var X = function (i) { return L + (W - L - R) * i / (pts.length - 1); };
    var Y = function (v) { return T + (H - T - B) * (1 - (v - lo) / (hi - lo)); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Evolução do IMC de ' + name.replace(/[<>&"]/g, '') + '">';
    for (var g = 0; g <= 4; g++) {
      var gv = lo + (hi - lo) * g / 4, gy = Y(gv);
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + gy + '" y2="' + gy + '" stroke="#e5e7eb"/><text x="' + (L - 6) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="11" fill="#6b7280">' + gv.toFixed(1).replace('.', ',') + '</text>';
    }
    if (lo < 25 && hi > 18.5) { // faixa de referência adulta, apenas se todos os pontos forem de adultos
      if (pts.every(function (p) { return p.idade >= 20 && p.idade < 60; })) {
        var y1 = Y(Math.min(24.9, hi)), y2 = Y(Math.max(18.5, lo));
        s += '<rect x="' + L + '" y="' + y1 + '" width="' + (W - L - R) + '" height="' + (y2 - y1) + '" fill="#dbeafe" opacity=".45"/>';
      }
    }
    s += '<polyline fill="none" stroke="#1d4ed8" stroke-width="2.5" stroke-linejoin="round" points="' + pts.map(function (p, i) { return X(i) + ',' + Y(p.imc); }).join(' ') + '"/>';
    var step = Math.ceil(pts.length / 6);
    pts.forEach(function (p, i) {
      s += '<circle cx="' + X(i) + '" cy="' + Y(p.imc) + '" r="4.5" fill="#fff" stroke="#1d4ed8" stroke-width="2.5"><title>' + fmtDate(p.data) + ': IMC ' + fmt(p.imc) + '</title></circle>';
      if (i % step === 0 || i === pts.length - 1) s += '<text x="' + X(i) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" fill="#6b7280">' + fmtDate(p.data).slice(0, 5) + '</text>';
    });
    box.innerHTML = s + '</svg>';
  }
  function renderAll() { renderCards(); renderPeople(); renderChart(); renderTable(); }

  /* menu: destaca a seção visível */
  var links = document.querySelectorAll('.menu a');
  links.forEach(function (a) { a.addEventListener('click', function () { links.forEach(function (l) { l.classList.remove('on'); }); a.classList.add('on'); }); });

  resetForm();
  renderAll();
})();
