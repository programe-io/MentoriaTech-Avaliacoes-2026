const form = document.getElementById('form-produto');
const listaProdutos = document.getElementById('lista-produtos');
const totalItensEl = document.getElementById('total-itens');
const valorTotalEl = document.getElementById('valor-total');

// Carrega produtos salvos ou inicia com alguns exemplos
let estoque = JSON.parse(localStorage.getItem('estoqueCosmeticos')) || [
  { id: 1, nome: 'Hidratante Facial Ácido Hialurônico', categoria: 'Skincare', quantidade: 15, preco: 59.90 },
  { id: 2, nome: 'Batom Matte Vermelho Intenso', categoria: 'Maquiagem', quantidade: 4, preco: 34.50 },
  { id: 3, nome: 'Shampoo Reconstrutor 300ml', categoria: 'Cabelos', quantidade: 10, preco: 45.00 }
];

function salvarDados() {
  localStorage.setItem('estoqueCosmeticos', JSON.stringify(estoque));
}

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function atualizarResumo() {
  const totalItens = estoque.reduce((soma, item) => soma + item.quantidade, 0);
  const valorTotal = estoque.reduce((soma, item) => soma + (item.quantidade * item.preco), 0);

  totalItensEl.textContent = totalItens;
  valorTotalEl.textContent = formatarMoeda(valorTotal);
}

function renderizarTabela() {
  listaProdutos.innerHTML = '';

  estoque.forEach((produto) => {
    const tr = document.createElement('tr');
    const alertaEstoque = produto.quantidade <= 5 ? 'baixo-estoque' : '';

    tr.innerHTML = `
      <td>${produto.nome}</td>
      <td>${produto.categoria}</td>
      <td>${formatarMoeda(produto.preco)}</td>
      <td class="${alertaEstoque}">${produto.quantidade} un.</td>
      <td class="acoes">
        <button class="btn-mais" onclick="alterarQuantidade(${produto.id}, 1)" title="Entrada">+</button>
        <button class="btn-menos" onclick="alterarQuantidade(${produto.id}, -1)" title="Saída">-</button>
        <button class="btn-excluir" onclick="removerProduto(${produto.id})" title="Excluir">Excluir</button>
      </td>
    `;
    listaProdutos.appendChild(tr);
  });

  atualizarResumo();
  salvarDados();
}

form.addEventListener('submit', function(evento) {
  evento.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const categoria = document.getElementById('categoria').value;
  const quantidade = parseInt(document.getElementById('quantidade').value);
  const preco = parseFloat(document.getElementById('preco').value);

  const novoProduto = {
    id: Date.now(),
    nome,
    categoria,
    quantidade,
    preco
  };

  estoque.push(novoProduto);
  form.reset();
  renderizarTabela();
});

function alterarQuantidade(id, delta) {
  const produto = estoque.find(item => item.id === id);
  if (produto) {
    produto.quantidade += delta;
    if (produto.quantidade <= 0) {
      removerProduto(id);
      return;
    }
    renderizarTabela();
  }
}

function removerProduto(id) {
  estoque = estoque.filter(item => item.id !== id);
  renderizarTabela();
}

// Inicializa a tabela na tela
renderizarTabela();
