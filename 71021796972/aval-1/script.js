const CHAVE_STORAGE = "sistema_estoque_produtos_v1";
const LIMITE_ESTOQUE_BAIXO = 5;

let produtos = carregarProdutos();

// Elementos do DOM
const formProduto = document.getElementById("form-produto");
const inputId = document.getElementById("produto-id");
const inputNome = document.getElementById("nome");
const inputCategoria = document.getElementById("categoria");
const inputQuantidade = document.getElementById("quantidade");
const inputPreco = document.getElementById("preco");
const tituloFormulario = document.getElementById("titulo-formulario");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const btnLimparTudo = document.getElementById("btn-limpar-tudo");
const mensagemErro = document.getElementById("mensagem-erro");

const inputBusca = document.getElementById("busca");
const selectCategoria = document.getElementById("filtro-categoria");
const corpoTabela = document.getElementById("corpo-tabela");

const totalProdutosEl = document.getElementById("total-produtos");
const totalUnidadesEl = document.getElementById("total-unidades");
const totalBaixoEl = document.getElementById("total-baixo");
const valorTotalEl = document.getElementById("valor-total");

// Persistência
function carregarProdutos() {
  try {
    const dados = localStorage.getItem(CHAVE_STORAGE);
    return dados ? JSON.parse(dados) : [];
  } catch {
    return [];
  }
}

function salvarProdutos() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(produtos));
}

// Formatação
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function obterStatusEstoque(quantidade) {
  if (quantidade <= 0) {
    return { texto: "Sem estoque", classe: "sem" };
  }
  if (quantidade <= LIMITE_ESTOQUE_BAIXO) {
    return { texto: "Estoque baixo", classe: "baixo" };
  }
  return { texto: "Disponível", classe: "ok" };
}

// Mensagens de erro no formulário
function mostrarErro(texto) {
  mensagemErro.textContent = texto;
  mensagemErro.classList.remove("escondido");
}

function limparErro() {
  mensagemErro.textContent = "";
  mensagemErro.classList.add("escondido");
}

function resetarFormulario() {
  formProduto.reset();
  inputId.value = "";
  tituloFormulario.textContent = "Novo produto";
  btnSalvar.textContent = "Adicionar produto";
  btnCancelar.classList.add("escondido");
  limparErro();
}

function validarFormulario(nome, categoria, quantidade, preco) {
  if (!nome) return "Informe o nome do produto.";
  if (!categoria) return "Informe a categoria do produto.";
  if (!Number.isInteger(quantidade) || quantidade < 0) {
    return "A quantidade deve ser um número inteiro maior ou igual a 0.";
  }
  if (Number.isNaN(preco) || preco < 0) {
    return "O preço unitário deve ser um número maior ou igual a 0.";
  }
  return "";
}

// Atualização de resumo e filtros
function atualizarResumo() {
  const qtdProdutos = produtos.length;
  const qtdUnidades = produtos.reduce((acc, p) => acc + p.quantidade, 0);
  const qtdBaixo = produtos.filter((p) => p.quantidade <= LIMITE_ESTOQUE_BAIXO).length;
  const valorTotal = produtos.reduce((acc, p) => acc + p.quantidade * p.preco, 0);

  totalProdutosEl.textContent = qtdProdutos;
  totalUnidadesEl.textContent = qtdUnidades;
  totalBaixoEl.textContent = qtdBaixo;
  valorTotalEl.textContent = formatarMoeda(valorTotal);
}

function atualizarCategoriasFiltro() {
  const categoriaAtual = selectCategoria.value;
  const categoriasUnicas = [...new Set(produtos.map((p) => p.categoria))].sort((a, b) =>
    a.localeCompare(b, "pt-BR")
  );

  selectCategoria.innerHTML = `<option value="todas">Todas as categorias</option>`;
  categoriasUnicas.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    selectCategoria.appendChild(option);
  });

  if (categoriasUnicas.includes(categoriaAtual)) {
    selectCategoria.value = categoriaAtual;
  } else {
    selectCategoria.value = "todas";
  }
}

function obterProdutosFiltrados() {
  const termo = inputBusca.value.trim().toLowerCase();
  const categoriaSelecionada = selectCategoria.value;

  return produtos.filter((produto) => {
    const bateNome = produto.nome.toLowerCase().includes(termo);
    const bateCategoria =
      categoriaSelecionada === "todas" || produto.categoria === categoriaSelecionada;
    return bateNome && bateCategoria;
  });
}

// Renderização da tabela
function renderizar() {
  salvarProdutos();
  atualizarResumo();
  atualizarCategoriasFiltro();

  const lista = obterProdutosFiltrados();
  corpoTabela.innerHTML = "";

  if (lista.length === 0) {
    corpoTabela.innerHTML = `
      <tr>
        <td colspan="7" class="vazio">
          Nenhum produto encontrado. Cadastre um item ou ajuste os filtros.
        </td>
      </tr>
    `;
    return;
  }

  lista.forEach((produto) => {
    const tr = document.createElement("tr");
    const subtotal = produto.quantidade * produto.preco;
    const status = obterStatusEstoque(produto.quantidade);

    tr.innerHTML = `
      <td><strong>${escaparHTML(produto.nome)}</strong></td>
      <td>${escaparHTML(produto.categoria)}</td>
      <td>${produto.quantidade}</td>
      <td>${formatarMoeda(produto.preco)}</td>
      <td>${formatarMoeda(subtotal)}</td>
      <td><span class="badge ${status.classe}">${status.texto}</span></td>
      <td>
        <div class="grupo-acoes">
          <button type="button" class="btn-acao" data-acao="mais" data-id="${produto.id}" title="Adicionar 1 unidade">+1</button>
          <button type="button" class="btn-acao" data-acao="menos" data-id="${produto.id}" title="Remover 1 unidade">-1</button>
          <button type="button" class="btn-acao" data-acao="editar" data-id="${produto.id}">Editar</button>
          <button type="button" class="btn-acao excluir" data-acao="excluir" data-id="${produto.id}">Excluir</button>
        </div>
      </td>
    `;

    corpoTabela.appendChild(tr);
  });
}

function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

// Ações do formulário e da tabela
formProduto.addEventListener("submit", (event) => {
  event.preventDefault();
  limparErro();

  const idEditando = inputId.value;
  const nome = inputNome.value.trim();
  const categoria = inputCategoria.value.trim();
  const quantidade = Number(inputQuantidade.value);
  const preco = Number(inputPreco.value);

  const erro = validarFormulario(nome, categoria, quantidade, preco);
  if (erro) {
    mostrarErro(erro);
    return;
  }

  if (idEditando) {
    const produto = produtos.find((p) => p.id === Number(idEditando));
    if (produto) {
      produto.nome = nome;
      produto.categoria = categoria;
      produto.quantidade = quantidade;
      produto.preco = preco;
    }
  } else {
    const novoProduto = {
      id: Date.now(),
      nome,
      categoria,
      quantidade,
      preco,
    };
    produtos.push(novoProduto);
  }

  resetarFormulario();
  renderizar();
});

btnCancelar.addEventListener("click", resetarFormulario);

corpoTabela.addEventListener("click", (event) => {
  const botao = event.target.closest("button[data-acao]");
  if (!botao) return;

  const acao = botao.dataset.acao;
  const id = Number(botao.dataset.id);
  const produto = produtos.find((p) => p.id === id);
  if (!produto) return;

  if (acao === "mais") {
    produto.quantidade += 1;
    renderizar();
  } else if (acao === "menos") {
    if (produto.quantidade > 0) {
      produto.quantidade -= 1;
      renderizar();
    }
  } else if (acao === "editar") {
    inputId.value = String(produto.id);
    inputNome.value = produto.nome;
    inputCategoria.value = produto.categoria;
    inputQuantidade.value = String(produto.quantidade);
    inputPreco.value = String(produto.preco);

    tituloFormulario.textContent = "Editar produto";
    btnSalvar.textContent = "Salvar alterações";
    btnCancelar.classList.remove("escondido");
    limparErro();
    inputNome.focus();
  } else if (acao === "excluir") {
    produtos = produtos.filter((p) => p.id !== id);
    if (inputId.value === String(id)) {
      resetarFormulario();
    }
    renderizar();
  }
});

btnLimparTudo.addEventListener("click", () => {
  if (produtos.length === 0) return;
  const confirmar = confirm("Deseja realmente apagar todos os produtos do estoque?");
  if (!confirmar) return;

  produtos = [];
  resetarFormulario();
  renderizar();
});

inputBusca.addEventListener("input", renderizar);
selectCategoria.addEventListener("change", renderizar);

// Inicialização
renderizar();