(function () {
  var CHAVE = 'formulario-envios';
  var envios = [];
  try { envios = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { envios = []; }

  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(envios)); } catch (e) {}
  }

  function el(id) { return document.getElementById(id); }

  function erro(campo, msg) {
    el('e-' + campo).textContent = msg || '';
    var input = el(campo);
    if (msg) input.classList.add('erro'); else input.classList.remove('erro');
    return !msg;
  }

  function validar() {
    var nome = el('nome').value.trim();
    var email = el('email').value.trim();
    var tel = el('tel').value.trim();
    var assunto = el('assunto').value;
    var msg = el('msg').value.trim();
    var ok = true;

    ok = erro('nome', nome.length < 3 ? 'Digite seu nome (mínimo 3 letras).' : '') && ok;
    ok = erro('email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Digite um e-mail válido.' : '') && ok;
    ok = erro('tel', tel && tel.replace(/\D/g, '').length < 10 ? 'Telefone deve ter DDD + número.' : '') && ok;
    ok = erro('assunto', !assunto ? 'Escolha um assunto.' : '') && ok;
    ok = erro('msg', msg.length < 10 ? 'Escreva pelo menos 10 caracteres.' : '') && ok;

    return ok ? { nome: nome, email: email, tel: tel, assunto: assunto, msg: msg } : null;
  }

  function desenhar() {
    var lista = el('lista');
    if (!lista) return;
    lista.innerHTML = '';
    el('vazio').hidden = envios.length > 0;
    envios.forEach(function (d, i) {
      var li = document.createElement('li');

      var n = document.createElement('b');
      n.textContent = d.nome + ' · ' + d.assunto;

      var c = document.createElement('small');
      c.textContent = d.email + (d.tel ? ' · ' + d.tel : '') + ' · ' + d.data;

      var m = document.createElement('p');
      m.textContent = d.msg;

      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'apagar';
      b.textContent = 'Apagar';
      b.setAttribute('data-i', i);
      b.setAttribute('aria-label', 'Apagar mensagem de ' + d.nome);

      li.appendChild(n);
      li.appendChild(c);
      li.appendChild(m);
      li.appendChild(b);
      lista.appendChild(li);
    });
  }

  function enviar() {
    el('ok').textContent = '';
    var dados = validar();
    if (!dados) return;
    dados.data = new Date().toLocaleString('pt-BR');
    envios.unshift(dados);
    salvar();
    ['nome', 'email', 'tel', 'assunto', 'msg'].forEach(function (id) { el(id).value = ''; });
    el('ok').textContent = 'Mensagem enviada com sucesso!';
    desenhar();
  }

  document.addEventListener('click', function (e) {
    var alvo = e.target;
    if (alvo.id === 'enviar') { enviar(); return; }
    if (alvo.className === 'apagar') {
      envios.splice(parseInt(alvo.getAttribute('data-i'), 10), 1);
      salvar();
      desenhar();
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.classList && e.target.classList.contains('erro')) erro(e.target.id, '');
  });

  desenhar();
  setTimeout(desenhar, 300);
})();