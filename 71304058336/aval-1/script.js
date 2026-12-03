const form = document.getElementById('form-produto');
const listaProdutos = document.getElementById('lista-produtos');
const totalItensEl = document.getElementById('total-itens');
const valorTotalEl = document.getElementById('valor-total');

let estoque = JSON.parse(localStorage.getItem('estoque')) || [
  { nome: 'Teclado Mecânico', quantidade: 10, preco: 150.00 },
  { nome: 'Mouse Sem Fio', quantidade: 3, preco: 85.50 }
];

function salvarERenderizar() {
  localStorage.setItem('estoque', JSON.stringify(estoque));
  renderizarTabela();
}

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function renderizarTabela() {
  listaProdutos.innerHTML = '';
  let totalItens = 0;
  let valorTotal = 0;

  estoque.forEach((produto, index) => {
    const subtotal = produto.quantidade * produto.preco;
    totalItens += produto.quantidade;
    valorTotal += subtotal;

    const classeAlerta = produto.quantidade < 5 ? 'estoque-baixo' : '';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${produto.nome}</td>
      <td class="${classeAlerta}">${produto.quantidade} un.</td>
      <td>${formatarMoeda(produto.preco)}</td>
      <td>${formatarMoeda(subtotal)}</td>
      <td>
        <button class="btn-acao btn-mais" onclick="alterarQtd(${index}, 1)">+</button>
        <button class="btn-acao btn-menos" onclick="alterarQtd(${index}, -1)">-</button>
        <button class="btn-acao btn-excluir" onclick="removerProduto(${index})">Excluir</button>
      </td>
    `;
    listaProdutos.appendChild(tr);
  });

  totalItensEl.textContent = totalItens;
  valorTotalEl.textContent = formatarMoeda(valorTotal);
}

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const quantidade = parseInt(document.getElementById('quantidade').value);
  const preco = parseFloat(document.getElementById('preco').value);

  estoque.push({ nome, quantidade, preco });
  form.reset();
  salvarERenderizar();
});

function alterarQtd(index, delta) {
  if (estoque[index].quantidade + delta > 0) {
    estoque[index].quantidade += delta;
  } else {
    removerProduto(index);
    return;
  }
  salvarERenderizar();
}

function removerProduto(index) {
  estoque.splice(index, 1);
  salvarERenderizar();
}

renderizarTabela();
