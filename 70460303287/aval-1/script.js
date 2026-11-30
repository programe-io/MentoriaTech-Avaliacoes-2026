// Produtos iniciais para exemplo (caso o navegador ainda não tenha nada salvo)
const produtosIniciais = [
  { id: 1, nome: "Sérum Facial Vitamina C", categoria: "Skincare", quantidade: 15, preco: 69.90 },
  { id: 2, nome: "Batom Líquido Matte Rosé", categoria: "Maquiagem", quantidade: 4, preco: 34.50 },
  { id: 3, nome: "Máscara Capilar Hidratação", categoria: "Cabelos", quantidade: 0, preco: 52.00 }
];

let estoque = JSON.parse(localStorage.getItem("estoqueBeleza")) || produtosIniciais;

const form = document.getElementById("form-produto");
const listaProdutos = document.getElementById("lista-produtos");
const campoBusca = document.getElementById("busca");

// Salvar no navegador e atualizar a tela
function salvarERenderizar() {
  localStorage.setItem("estoqueBeleza", JSON.stringify(estoque));
  renderizarTabela(campoBusca.value);
  atualizarResumo();
}

// Formatar moeda para Real (BRL)
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Atualizar os 3 cards do topo
function atualizarResumo() {
  const totalProdutos = estoque.length;
  const totalItens = estoque.reduce((soma, item) => soma + item.quantidade, 0);
  const valorTotal = estoque.reduce((soma, item) => soma + (item.quantidade * item.preco), 0);

  document.getElementById("total-produtos").textContent = totalProdutos;
  document.getElementById("total-itens").textContent = totalItens;
  document.getElementById("valor-total").textContent = formatarMoeda(valorTotal);
}

// Definir status visual de acordo com a quantidade
function obterStatus(qtd) {
  if (qtd === 0) return '<span class="badge esgotado">Esgotado</span>';
  if (qtd <= 5) return '<span class="badge baixo">Estoque Baixo</span>';
  return '<span class="badge ok">Disponível</span>';
}

// Desenhar linhas na tabela
function renderizarTabela(filtro = "") {
  listaProdutos.innerHTML = "";
  const termo = filtro.toLowerCase();

  const filtrados = estoque.filter(item =>
    item.nome.toLowerCase().includes(termo) ||
    item.categoria.toLowerCase().includes(termo)
  );

  filtrados.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${item.nome}</strong></td>
      <td>${item.categoria}</td>
      <td>${formatarMoeda(item.preco)}</td>
      <td>${item.quantidade} un.</td>
      <td>${obterStatus(item.quantidade)}</td>
      <td>
        <button class="btn-acao btn-mais" onclick="alterarQtd(${item.id}, 1)" title="Entrada">+</button>
        <button class="btn-acao btn-menos" onclick="alterarQtd(${item.id}, -1)" title="Saída">-</button>
        <button class="btn-acao btn-excluir" onclick="removerProduto(${item.id})" title="Excluir">🗑️</button>
      </td>
    `;
    listaProdutos.appendChild(tr);
  });
}

// Adicionar novo produto
form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const categoria = document.getElementById("categoria").value;
  const quantidade = parseInt(document.getElementById("quantidade").value);
  const preco = parseFloat(document.getElementById("preco").value);

  const novoProduto = {
    id: Date.now(),
    nome,
    categoria,
    quantidade,
    preco
  };

  estoque.push(novoProduto);
  form.reset();
  salvarERenderizar();
});

// Aumentar ou diminuir quantidade
function alterarQtd(id, delta) {
  const produto = estoque.find(item => item.id === id);
  if (produto && produto.quantidade + delta >= 0) {
    produto.quantidade += delta;
    salvarERenderizar();
  }
}

// Excluir produto
function removerProduto(id) {
  estoque = estoque.filter(item => item.id !== id);
  salvarERenderizar();
}

// Filtro de pesquisa em tempo real
campoBusca.addEventListener("input", (e) => {
  renderizarTabela(e.target.value);
});

// Inicializar sistema
salvarERenderizar();
