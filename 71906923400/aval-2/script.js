(function () {
  var cur = '0', prev = null, op = null, novo = false;
  function tela() { document.getElementById('visor').textContent = cur.replace('.', ','); }
  function calc(a, b, o) {
    a = parseFloat(a); b = parseFloat(b);
    if (o === '+') return a + b;
    if (o === '-') return a - b;
    if (o === '*') return a * b;
    if (o === '/') return b === 0 ? 'Erro' : a / b;
    return b;
  }
  function fmt(n) { return n === 'Erro' ? 'Erro' : String(parseFloat(n.toFixed(10))); }
  document.addEventListener('click', function (e) {
    var v = e.target.getAttribute && e.target.getAttribute('data-v');
    if (v === null || v === undefined) return;
    if (/^[0-9]$/.test(v)) {
      if (cur === 'Erro' || novo || cur === '0') { cur = v; novo = false; }
      else if (cur.length < 14) cur += v;
    } else if (v === '.') {
      if (novo || cur === 'Erro') { cur = '0.'; novo = false; }
      else if (cur.indexOf('.') < 0) cur += '.';
    } else if (v === 'C') {
      cur = '0'; prev = null; op = null; novo = false;
    } else if (v === 'B') {
      cur = (cur.length > 1 && cur !== 'Erro') ? cur.slice(0, -1) : '0';
    } else {
      if (cur === 'Erro') return;
      if (op && !novo) {
        cur = fmt(calc(prev, cur, op));
        if (cur === 'Erro') { prev = null; op = null; novo = true; tela(); return; }
      }
      if (v === '=') { prev = null; op = null; novo = true; }
      else { prev = cur; op = v; novo = true; }
    }
    tela();
  });
  tela();
})();