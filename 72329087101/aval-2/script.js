(function () {
  var CHAVE = 'tarefas';
  var tarefas = [];
  try { tarefas = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { tarefas = []; }

  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(tarefas)); } catch (e) {}
  }

  function desenhar() {
    var lista = document.getElementById('lista');
    var contador = document.getElementById('contador');
    if (!lista) return;
    lista.innerHTML = '';
    tarefas.forEach(function (t, i) {
      var li = document.createElement('li');
      if (t.feita) li.className = 'feita';

      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = t.feita;
      cb.setAttribute('data-acao', 'marcar');
      cb.setAttribute('data-i', i);
      cb.setAttribute('aria-label', 'Concluir ' + t.texto);

      var span = document.createElement('span');
      span.textContent = t.texto;

      var x = document.createElement('button');
      x.type = 'button';
      x.textContent = '×';
      x.setAttribute('data-acao', 'remover');
      x.setAttribute('data-i', i);
      x.setAttribute('aria-label', 'Remover ' + t.texto);

      li.appendChild(cb);
      li.appendChild(span);
      li.appendChild(x);
      lista.appendChild(li);
    });
    var pend = tarefas.filter(function (t) { return !t.feita; }).length;
    contador.textContent = tarefas.length
      ? pend + ' pendente(s) de ' + tarefas.length
      : 'Tudo livre por aqui.';
  }

  function adicionar() {
    var campo = document.getElementById('texto');
    var texto = campo.value.trim();
    if (!texto) return;
    tarefas.push({ texto: texto, feita: false });
    salvar();
    campo.value = '';
    desenhar();
    campo.focus();
  }

  document.addEventListener('click', function (e) {
    var alvo = e.target;
    if (alvo.id === 'add') { adicionar(); return; }
    var acao = alvo.getAttribute && alvo.getAttribute('data-acao');
    var i = alvo.getAttribute && parseInt(alvo.getAttribute('data-i'), 10);
    if (acao === 'remover') { tarefas.splice(i, 1); salvar(); desenhar(); }
  });

  document.addEventListener('change', function (e) {
    var alvo = e.target;
    if (alvo.getAttribute('data-acao') === 'marcar') {
      tarefas[parseInt(alvo.getAttribute('data-i'), 10)].feita = alvo.checked;
      salvar();
      desenhar();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.id === 'texto') { e.preventDefault(); adicionar(); }
  });

  desenhar();
  setTimeout(desenhar, 300);
})();