let produtos = [];

function adicionar() {
  const nome  = document.getElementById('nome').value.trim();
  const qtd   = parseInt(document.getElementById('qtd').value);
  const preco = parseFloat(document.getElementById('preco').value);

  if (!nome || isNaN(qtd) || isNaN(preco) || qtd < 0 || preco < 0) {
    alert('Preencha todos os campos corretamente.');
    return;
  }

  produtos.push({ nome, qtd, preco });

  document.getElementById('nome').value  = '';
  document.getElementById('qtd').value   = '';
  document.getElementById('preco').value = '';
  document.getElementById('nome').focus();

  render();
}

function remover(i) {
  produtos.splice(i, 1);
  render();
}

function badge(qtd) {
  if (qtd === 0) return '<span class="badge badge-out">Esgotado</span>';
  if (qtd <= 5)  return '<span class="badge badge-low">Estoque baixo</span>';
  return '<span class="badge badge-ok">Disponível</span>';
}

function fmt(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function render() {
  const tbody = document.getElementById('lista');
  const vazio = document.getElementById('vazio');

  tbody.innerHTML = produtos.map((p, i) => `
    <tr>
      <td>${p.nome}</td>
      <td>${p.qtd}</td>
      <td>${fmt(p.preco)}</td>
      <td>${fmt(p.qtd * p.preco)}</td>
      <td>${badge(p.qtd)}</td>
      <td><button class="btn-del" onclick="remover(${i})">Remover</button></td>
    </tr>
  `).join('');

  vazio.style.display = produtos.length ? 'none' : 'block';

  document.getElementById('total-itens').textContent = produtos.length;
  document.getElementById('total-pecas').textContent = produtos.reduce((s, p) => s + p.qtd, 0);
  document.getElementById('total-valor').textContent = fmt(produtos.reduce