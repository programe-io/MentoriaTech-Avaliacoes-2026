(function () {
  var CHAVE = 'cadastros';
  var lista = [];
  try { lista = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { lista = []; }

  function el(id) { return document.getElementById(id); }
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(lista)); } catch (e) {} }

  function erro(campo, msg) {
    el('e-' + campo).textContent = msg || '';
    var c = el(campo);
    if (msg) c.classList.add('erro'); else c.classList.remove('erro');
    return !msg;
  }

  function validar() {
    var nome = el('nome').value.trim();
    var email = el('email').value.trim();
    var tel = el('tel').value.replace(/\D/g, '');
    var nasc = el('nasc').value;
    var senha = el('senha').value;
    var senha2 = el('senha2').value;
    var ok = true;

    ok = erro('nome', nome.length < 3 ? 'Digite seu nome completo.' : '') && ok;
    ok = erro('email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Digite um e-mail válido.' : '') && ok;
    ok = erro('tel', tel.length < 10 ? 'Digite DDD + número.' : '') && ok;

    var msgN = '';
    if (!nasc) msgN = 'Informe a data.';
    else if (new Date(nasc) > new Date() || nasc < '1900-01-01') msgN = 'Data inválida.';
    ok = erro('nasc', msgN) && ok;

    var msgS = '';
    if (senha.length < 8) msgS = 'Mínimo de 8 caracteres.';
    else if (!/[A-Za-z]/.test(senha) || !/[0-9]/.test(senha)) msgS = 'Use letras e números.';
    ok = erro('senha', msgS) && ok;
    ok = erro('senha2', senha2 !== senha ? 'As senhas não são iguais.' : '') && ok;
    ok = erro('termos', !el('termos').checked ? 'Você precisa aceitar os termos.' : '') && ok;

    return ok ? { nome: nome, email: email, tel: el('tel').value, nasc: nasc } : null;
  }

  function desenhar() {
    var ul = el('lista');
    if (!ul) return;
    ul.innerHTML = '';
    el('vazio').hidden = lista.length > 0;
    lista.forEach(function (d, i) {
      var li = document.createElement('li');
      var b = document.createElement('b');
      b.textContent = d.nome;
      var s = document.createElement('small');
      s.textContent = d.email + ' · ' + d.tel + ' · ' + d.data;
      var x = document.createElement('button');
      x.type = 'button';
      x.className = 'apagar';
      x.textContent = 'Apagar';
      x.setAttribute('data-i', i);
      x.setAttribute('aria-label', 'Apagar cadastro de ' + d.nome);
      li.appendChild(b);
      li.appendChild(s);
      li.appendChild(x);
      ul.appendChild(li);
    });
  }

  function enviar() {
    el('ok').textContent = '';
    var d = validar();
    if (!d) return;
    d.data = new Date().toLocaleDateString('pt-BR');
    lista.unshift(d);
    salvar();
    ['nome', 'email', 'tel', 'nasc', 'senha', 'senha2'].forEach(function (id) { el(id).value = ''; });
    el('termos').checked = false;
    el('ok').textContent = 'Conta criada com sucesso!';
    desenhar();
  }

  document.addEventListener('click', function (e) {
    var a = e.target;
    if (a.id === 'enviar') { enviar(); return; }
    if (a.className === 'apagar') {
      lista.splice(parseInt(a.getAttribute('data-i'), 10), 1);
      salvar();
      desenhar();
    }
  });

  document.addEventListener('input', function (e) {
    var a = e.target;
    if (a.id === 'tel') {
      var n = a.value.replace(/\D/g, '').slice(0, 11);
      var t = n;
      if (n.length > 10) t = '(' + n.slice(0, 2) + ') ' + n.slice(2, 7) + '-' + n.slice(7);
      else if (n.length > 6) t = '(' + n.slice(0, 2) + ') ' + n.slice(2, 6) + '-' + n.slice(6);
      else if (n.length > 2) t = '(' + n.slice(0, 2) + ') ' + n.slice(2);
      else if (n.length > 0) t = '(' + n;
      a.value = t;
    }
    if (a.classList && a.classList.contains('erro')) erro(a.id, '');
  });

  document.addEventListener('change', function (e) {
    if (e.target.id === 'termos') erro('termos', '');
  });

  desenhar();
  setTimeout(desenhar, 300);
})();