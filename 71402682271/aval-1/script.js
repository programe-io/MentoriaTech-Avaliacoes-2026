
// ======================================
// STOCKTECH - SISTEMA DE CONTROLE DE ESTOQUE
// ======================================

// Carregar produtos salvos no navegador
let produtos = JSON.parse(localStorage.getItem("stocktech_produtos")) || [];

// Elementos da página
const form = document.getElementById("productForm");
const tabela = document.getElementById("productTable");
const pesquisa = document.getElementById("searchInput");

// Formatar valores em reais
function formatarMoeda(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// Proteger os textos exibidos na tabela
function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caractere]);
}

// Salvar produtos
function salvarProdutos() {
  localStorage.setItem(
    "stocktech_produtos",
    JSON.stringify(produtos)
  );
}

// Atualizar os indicadores
function atualizarPainel() {
  const totalProdutos = produtos.length;

  const totalUnidades = produtos.reduce(
    (total, produto) => total + produto.quantidade,
    0
  );

  const valorEstoque = produtos.reduce(
    (total, produto) => total + produto.quantidade * produto.valor,
    0
  );

  document.getElementById("totalProducts").textContent =
    totalProdutos;

  document.getElementById("totalUnits").textContent =
    totalUnidades;

  document.getElementById("totalValue").textContent =
    formatarMoeda(valorEstoque);

  document.getElementById("productCount").textContent =
    totalProdutos + (totalProdutos === 1 ? " produto" : " produtos");
}

// Listar produtos cadastrados
function listarProdutos(filtro = "") {
  tabela.innerHTML = "";

  const filtrados = produtos.filter(produto =>
    produto.codigo.toLowerCase().includes(filtro.toLowerCase()) ||
    produto.descricao.toLowerCase().includes(filtro.toLowerCase())
  );

  if (filtrados.length === 0) {
    tabela.innerHTML = `
      <tr>
        <td colspan="6" class="empty">
          ${produtos.length === 0
            ? "Nenhum produto cadastrado."
            : "Nenhum produto encontrado."}
        </td>
      </tr>
    `;
    return;
  }

  filtrados.forEach(produto => {
    const linha = document.createElement("tr");

    linha.innerHTML = `
      <td>${escaparHTML(produto.codigo)}</td>

      <td>${escaparHTML(produto.descricao)}</td>

      <td>${produto.quantidade} un.</td>

      <td>${formatarMoeda(produto.valor)}</td>

      <td>${formatarMoeda(produto.quantidade * produto.valor)}</td>

      <td>
        <div class="action-buttons">
          <button
            class="action-btn edit-price"
            data-action="preco"
            data-code="${escaparHTML(produto.codigo)}">
            Editar valor
          </button>

          <button
            class="action-btn edit-quantity"
            data-action="quantidade"
            data-code="${escaparHTML(produto.codigo)}">
            Editar qtd.
          </button>
        </div>
      </td>
    `;

    tabela.appendChild(linha);
  });
}

// Atualizar a tela inteira
function atualizarSistema() {
  salvarProdutos();
  atualizarPainel();
  listarProdutos(pesquisa.value);
}

// CADASTRAR NOVO PRODUTO
form.addEventListener("submit", function(event) {
  event.preventDefault();

  const codigo = document.getElementById("code").value.trim();
  const descricao = document.getElementById("description").value.trim();
  const quantidade = Number(document.getElementById("quantity").value);
  const valor = Number(document.getElementById("price").value);

  if (!codigo || !descricao) {
    alert("Preencha todos os campos!");
    return;
  }

  if (
    !Number.isInteger(quantidade) ||
    quantidade < 0 ||
    !Number.isFinite(valor) ||
    valor < 0
  ) {
    alert("Informe uma quantidade inteira e valores válidos.");
    return;
  }

  const existe = produtos.some(
    produto => produto.codigo.toLowerCase() === codigo.toLowerCase()
  );

  if (existe) {
    alert("Já existe um produto cadastrado com esse código!");
    return;
  }

  const novoProduto = {
    codigo,
    descricao,
    quantidade,
    valor
  };

  produtos.push(novoProduto);

  atualizarSistema();

  form.reset();

  alert("Produto cadastrado com sucesso!");
});

// ALTERAR VALOR OU QUANTIDADE
tabela.addEventListener("click", function(event) {
  const botao = event.target.closest("button[data-action]");

  if (!botao) return;

  const codigo = botao.dataset.code;
  const acao = botao.dataset.action;

  const produto = produtos.find(
    item => item.codigo === codigo
  );

  if (!produto) return;

  if (acao === "preco") {
    const novoValor = prompt(
      `Produto: ${produto.descricao}\nValor atual: ${formatarMoeda(produto.valor)}\n\nDigite o novo valor:`,
      produto.valor
    );

    if (novoValor === null) return;

    if (novoValor.trim() === "") {
      alert("Digite um valor válido.");
      return;
    }

    const valor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(valor) || valor < 0) {
      alert("Valor inválido!");
      return;
    }

    produto.valor = valor;

    atualizarSistema();

    alert("Valor atualizado com sucesso!");
  }

  if (acao === "quantidade") {
    const novaQuantidade = prompt(
      `Produto: ${produto.descricao}\nQuantidade atual: ${produto.quantidade}\n\nDigite a nova quantidade:`,
      produto.quantidade
    );

    if (novaQuantidade === null) return;

    if (novaQuantidade.trim() === "") {
      alert("Digite uma quantidade válida.");
      return;
    }

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
      alert("Informe uma quantidade inteira e não negativa!");
      return;
    }

    produto.quantidade = quantidade;

    atualizarSistema();

    alert("Quantidade atualizada com sucesso!");
  }
});

// PESQUISAR PRODUTOS
pesquisa.addEventListener("input", function() {
  listarProdutos(this.value);
});

// MOSTRAR DATA ATUAL
document.getElementById("currentDate").textContent =
  new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

// INICIAR SISTEMA
atualizarPainel();
listarProdutos();

console.log("StockTech iniciado com sucesso!");
