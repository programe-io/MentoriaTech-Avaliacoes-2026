let estoque = JSON.parse(localStorage.getItem('estoque')) || [];

const form = document.getElementById('form-produto');
const lista = document.getElementById('lista-produtos');

function salvarERenderizar() {
  localStorage.setItem('estoque', JSON.stringify(estoque));
  renderizarTabela();
}

function renderizarTabela() {
  lista.innerHTML = '';

  estoque.forEach((item, index) => {
    const tr = document.createElement('tr');
    if (item.quantidade < 5) tr.classList.add('estoque-baixo');

    tr.innerHTML = `
      <td>${item.nome}</td>
      <td>${item.quantidade}</td>
      <td>R$ ${item.preco.toFixed(2)}</td>
      <td>R$ ${(item.quantidade * item.preco).toFixed(2)}</td>
      <td>
        <button onclick="alterarQtd(${index}, 1)">+1</button>
        <button onclick="alterarQtd(${index}, -1)">-1</button>
        <button onclick="removerItem(${index})">Excluir</button>
      </td>
    `;
    lista.appendChild(tr);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const quantidade = parseInt(document.getElementById('quantidade').value);
  const preco = parseFloat(document.getElementById('preco').value);

  estoque.push({ nome, quantidade, preco });
  form.reset();
  salvarERenderizar();
});

function alterarQtd(index, delta) {
  if (estoque[index].quantidade + delta >= 0) {
    estoque[index].quantidade += delta;
    salvarERenderizar();
  }
}

function removerItem(index) {
  estoque.splice(index, 1);
  salvarERenderizar();
}

renderizarTabela();
