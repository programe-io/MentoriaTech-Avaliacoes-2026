(function () {
  function el(id) { return document.getElementById(id); }
  function sorteio(n) {
    var a = new Uint32Array(1);
    window.crypto.getRandomValues(a);
    return a[0] % n;
  }
  function gerar() {
    var letras = 'abcdefghijklmnopqrstuvwxyz';
    var pool = letras;
    var obrig = [letras];
    if (el('maius').checked) { pool += letras.toUpperCase(); obrig.push(letras.toUpperCase()); }
    if (el('nums').checked) { pool += '0123456789'; obrig.push('0123456789'); }
    if (el('simb').checked) { pool += '!@#$%&*?'; obrig.push('!@#$%&*?'); }
    var tam = parseInt(el('tamanho').value, 10);
    var r = obrig.map(function (g) { return g[sorteio(g.length)]; });
    while (r.length < tam) r.push(pool[sorteio(pool.length)]);
    for (var i = r.length - 1; i > 0; i--) {
      var j = sorteio(i + 1);
      var t = r[i]; r[i] = r[j]; r[j] = t;
    }
    el('senha').textContent = r.join('');
    el('aviso').textContent = '';
  }
  document.addEventListener('click', function (e) {
    if (e.target.id === 'gerar') gerar();
    if (e.target.id === 'copiar') {
      var s = el('senha').textContent;
      if (!s || s === 'Clique em gerar') return;
      try {
        navigator.clipboard.writeText(s).then(function () { el('aviso').textContent = 'Copiada!'; },
          function () { el('aviso').textContent = 'Selecione e copie manualmente.'; });
      } catch (err) { el('aviso').textContent = 'Selecione e copie manualmente.'; }
    }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'tamanho') el('tam').textContent = e.target.value;
  });
})();