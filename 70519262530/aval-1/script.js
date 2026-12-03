// Carrega o estoque salvo no navegador ou inicia com alguns itens de exemplo
let estoque = JSON.parse(localStorage.getItem('estoqueLojaRoupas')) || [
  { id: 1, nome: 'Camiseta Básica Preta', categoria: 'Camisetas', tamanho: 'M', quantidade: 15, preco: 49.90 },
  { id: 2, nome: 'Calça Jeans Skinny', categoria: 'Calças', tamanho: 'G', quantidade: 4, preco: 129.90 },
  { id: 3, nome: 'Vestido Floral Verão', categoria: 'Vestidos', tamanho: 'P', quantidade: 8, preco: 99.90 }
];

const formEstoque = document.getElementById('form-estoque');
const tabelaCorpo = document.getElementById('tabela-corpo');
const inputBusca = document.getElementById('busca');
const totalPecasEl = document.getElementById('total-pecas');
const valorTotalEl = document.getElementById('valor-total');

// Salva no LocalStorage
function salvarDados() {
  localStorage.setItem('estoqueLojaRoupas', JSON.stringify(estoque));
}

// Formata valores para Real (R$)
function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Atualiza os cards de resumo no topo
function atualizarResumo() {
  const totalPecas = estoque.reduce((acc, item) => acc + item.quantidade, 0);
  const valorTotal = estoque.reduce((acc, item) => acc + (item.quantidade * item.preco), 0);

  totalPecasEl.textContent = totalPecas;
  valorTotalEl.textContent = formatarMoeda(valorTotal);
}

// Renderiza a tabela na tela
function renderizarTabela(filtro = '') {
  tabelaCorpo.innerHTML = '';

  const itensFiltrados = estoque.filter(item =>
    item.nome.toLowerCase().includes(filtro.toLowerCase()) ||
    item.categoria.toLowerCase().includes(filtro.toLowerCase())
  );

  if (itensFiltrados.length === 0) {
    tabelaCorpo.innerHTML = `<tr><td colspan="7" style="text-align:center;">Nenhuma peça encontrada.</td></tr>`;
    atualizarResumo();
    return;
  }

  itensFiltrados.forEach(item => {
    const subtotal = item.quantidade * item.preco;
    const classeEstoqueBaixo = item.quantidade < 5 ? 'estoque-baixo' : '';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.nome}</td>
      <td>${item.categoria}</td>
      <td><strong>${item.tamanho}</strong></td>
      <td class="${classeEstoqueBaixo}">${item.quantidade} un.</td>
      <td>${formatarMoeda(item.preco)}</td>
      <td>${formatarMoeda(subtotal)}</td>
      <td>
        <button class="btn-acao btn-mais" title="Adicionar 1" onclick="alterarQuantidade(${item.id}, 1)">+</button>
        <button class="btn-acao btn-menos" title="Remover 1" onclick="alterarQuantidade(${item.id}, -1)">-</button>
        <button class="btn-acao btn-excluir" title="Excluir peça" onclick="excluirItem(${item.id})">X</button>
      </td>
    `;
    tabelaCorpo.appendChild(tr);
  });

  atualizarResumo();
}

// Adiciona nova peça ao estoque
formEstoque.addEventListener('submit', function(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const categoria = document.getElementById('categoria').value;
  const tamanho = document.getElementById('tamanho').value;
  const quantidade = parseInt(document.getElementById('quantidade').value);
  const preco = parseFloat(document.getElementById('preco').value);

  // Verifica se já existe a mesma peça com o mesmo tamanho para somar a quantidade
  const itemExistente = estoque.find(
    item => item.nome.toLowerCase() === nome.toLowerCase() && item.tamanho === tamanho
  );

  if (itemExistente) {
    itemExistente.quantidade += quantidade;
    itemExistente.preco = preco;
  } else {
    const novoItem = {
      id: Date.now(),
      nome,
      categoria,
      tamanho,
      quantidade,
      preco
    };
    estoque.push(novoItem);
  }

  salvarDados();
  renderizarTabela(inputBusca.value);
  formEstoque.reset();
});

// Aumenta ou diminui a quantidade de um item
function alterarQuantidade(id, delta) {
  const item = estoque.find(i => i.id === id);
  if (!item) return;

  item.quantidade += delta;

  if (item.quantidade <= 0) {
    excluirItem(id);
  } else {
    salvarDados();
    renderizarTabela(inputBusca.value);
  }
}

// Remove um item do estoque
function excluirItem(id) {
  estoque = estoque.filter(item => item.id !== id);
  salvarDados();
  renderizarTabela(inputBusca.value);
}

// Filtra itens em tempo real ao digitar na busca
inputBusca.addEventListener('input', function() {
  renderizarTabela(this.value);
});

// Inicializa a tabela ao carregar a página
renderizarTabela();