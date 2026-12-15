(function () {
  var CHAVE = 'pesquisa-respostas';
  var respostas = [];
  try { respostas = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { respostas = []; }
  var nota = 0;

  function el(id) { return document.getElementById(id); }
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(respostas)); } catch (e) {} }

  function pintar() {
    var bts = document.querySelectorAll('.estrela');
    for (var i = 0; i < bts.length; i++) {
      var n = parseInt(bts[i].getAttribute('data-nota'), 10);
      if (n <= nota) bts[i].classList.add('ativa'); else bts[i].classList.remove('ativa');
    }
  }

  function resumo() {
    if (!el('media')) return;
    if (!respostas.length) {
      el('media').textContent = '–';
      el('total').textContent = 'Nenhuma resposta ainda';
      return;
    }
    var soma = respostas.reduce(function (s, r) { return s + r.nota; }, 0);
    el('media').textContent = (soma / respostas.length).toFixed(1).replace('.', ',') + ' ★';
    el('total').textContent = respostas.length + (respostas.length === 1 ? ' resposta' : ' respostas');
  }

  function enviar() {
    el('ok').textContent = '';
    el('e-nota').textContent = '';
    el('e-rec').textContent = '';
    var rec = document.querySelector('input[name="rec"]:checked');
    var ok = true;
    if (nota < 1) { el('e-nota').textContent = 'Escolha uma nota.'; ok = false; }
    if (!rec) { el('e-rec').textContent = 'Escolha uma opção.'; ok = false; }
    if (!ok) return;

    var gostou = [];
    var marcados = document.querySelectorAll('input[name="gostou"]:checked');
    for (var i = 0; i < marcados.length; i++) gostou.push(marcados[i].value);

    respostas.push({
      nome: el('nome').value.trim(),
      nota: nota,
      rec: rec.value,
      gostou: gostou,
      coment: el('coment').value.trim()
    });
    salvar();

    el('nome').value = '';
    el('coment').value = '';
    rec.checked = false;
    for (var j = 0; j < marcados.length; j++) marcados[j].checked = false;
    nota = 0;
    pintar();
    resumo();
    el('ok').textContent = 'Obrigado pela sua resposta!';
  }

  document.addEventListener('click', function (e) {
    var a = e.target;
    if (a.id === 'enviar') { enviar(); return; }
    if (a.id === 'zerar') {
      respostas = [];
      salvar();
      resumo();
      return;
    }
    if (a.className && String(a.className).indexOf('estrela') > -1) {
      nota = parseInt(a.getAttribute('data-nota'), 10);
      el('e-nota').textContent = '';
      pintar();
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.name === 'rec') el('e-rec').textContent = '';
  });

  pintar();
  resumo();
  setTimeout(resumo, 300);
})();