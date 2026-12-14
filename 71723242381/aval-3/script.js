(function () {
  var CHAVE = 'imc-registros';
  var registros = [];
  try { registros = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { registros = []; }

  function classificar(imc) {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Sobrepeso';
    if (imc < 35) return 'Obesidade I';
    if (imc < 40) return 'Obesidade II';
    return 'Obesidade III';
  }
  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(registros)); } catch (e) {}
  }
  function desenhar() {
    var lista = document.getElementById('lista');
    var vazio = document.getElementById('vazio');
    if (!lista) return;
    lista.innerHTML = '';
    vazio.hidden = registros.length > 0;
    registros.forEach(function (r, i) {
      var tr = document.createElement('tr');
      [r.nome, r.peso + ' kg', r.altura + ' m', r.imc.toFixed(1)].forEach(function (t) {
        var td = document.createElement('td');
        td.textContent = t;
        tr.appendChild(td);
      });
      var tdS = document.createElement('td');
      var tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = classificar(r.imc);
      tdS.appendChild(tag);
      tr.appendChild(tdS);
      var tdA = document.createElement('td');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'apagar';
      btn.textContent = 'Apagar';
      btn.setAttribute('data-i', i);
      btn.setAttribute('aria-label', 'Apagar cadastro de ' + r.nome);
      tdA.appendChild(btn);
      tr.appendChild(tdA);
      lista.appendChild(tr);
    });
  }
  function numero(id) {
    return parseFloat(String(document.getElementById(id).value).replace(',', '.'));
  }
  function calcular() {
    var nome = document.getElementById('nome').value.trim();
    var peso = numero('peso');
    var altura = numero('altura');
    if (!nome || !(peso > 0) || !(altura > 0)) {
      alert('Preencha nome, peso e altura com números válidos.');
      return;
    }
    if (altura > 3) altura = altura / 100;
    registros.push({ nome: nome, peso: peso, altura: altura, imc: peso / (altura * altura) });
    salvar();
    ['nome', 'peso', 'altura'].forEach(function (id) { document.getElementById(id).value = ''; });
    desenhar();
  }
  document.addEventListener('click', function (e) {
    var alvo = e.target;
    if (alvo.id === 'calcular') { calcular(); return; }
    if (alvo.className === 'apagar') {
      registros.splice(parseInt(alvo.getAttribute('data-i'), 10), 1);
      salvar();
      desenhar();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.closest && e.target.closest('#form')) {
      e.preventDefault();
      calcular();
    }
  });
  desenhar();
  setTimeout(desenhar, 300);
})();