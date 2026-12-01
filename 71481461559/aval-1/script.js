
const CHAVE_STORAGE = "sistema_estoque_simples_v1";

const formProduto = document.querySelector("#form-produto");
const inputNome = document.querySelector("#nome-produto");
const inputCategoria = document.querySelector("#categoria-produto");
const inputQuantidade = document.querySelector("#quantidade-produto");
const campoBusca = document.querySelector("#campo-busca");
const btnLimparTudo = document.querySelector("#btn-limpar-tudo");
const corpoTabela = document.querySelector("#corpo-tabela");
const mensagemErro = document.querySelector("#mensagem-erro");

const totalProdutosEl = document.querySelector("#total-produtos");
const totalUnidadesEl = document.querySelector("#total-unidades");
const totalBaixoEl = document.querySelector("#total-baixo");

let produtos = carregarProdutos();
let proximoId = obterProximoId(produtos);
let termoBusca = "";

function carregarProdutos() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE);
    const dados = salvo ? JSON.parse(salvo) : [];
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

function salvarProdutos() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(produtos));
}

function obterProximoId(lista) {
  const maiorId = lista.reduce((maior, item) => (item.id > maior ? item.id : maior), 0);
  return maiorId + 1;
}

function mostrarErro(texto) {
  mensagemErro.textContent = texto;
  mensagemErro.hidden = false;
}

function limparErro() {
  mensagemErro.textContent = "";
  mensagemErro.hidden = true;
}

function obterStatusEstoque(quantidade) {
  if (quantidade <= 0) {
    return { texto: "Sem estoque", classe: "selo-zerado" };
  }
  if (quantidade <= 5) {
    return { texto: "Estoque baixo", classe: "selo-baixo" };
  }
  return { texto: "Disponível", classe: "selo-ok" };
}

function atualizarResumo() {
  const totalSkus = produtos.length;
  const totalUnidades = produtos.reduce((soma, item) => soma + item.quantidade, 0);
  const estoqueBaixo = produtos.filter((item) => item.quantidade <= 5).length;

  totalProdutosEl.textContent = String(totalSkus);
  totalUnidadesEl.textContent = String(totalUnidades);
  totalBaixoEl.textContent = String(estoqueBaixo);
}

function filtrarProdutos() {
  const busca = termoBusca.trim().toLowerCase();
  if (!busca) {
    return produtos;
  }

  return produtos.filter((item) => {
    const nome = item.nome.toLowerCase();
    const categoria = item.categoria.toLowerCase();
    return nome.includes(busca) || categoria.includes(busca);
  });
}

function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function render() {
  atualizarResumo();
  corpoTabela.innerHTML = "";

  const listaVisivel = filtrarProdutos();

  if (listaVisivel.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 6;
    td.className = "vazio";
    td.textContent = termoBusca
      ? "Nenhum produto encontrado para a busca informada."
      : "Nenhum produto cadastrado no estoque.";
    tr.appendChild(td);
    corpoTabela.appendChild(tr);
    return;
  }

  listaVisivel.forEach((produto) => {
    const tr = document.createElement("tr");
    tr.dataset.id = String(produto.id);

    const status = obterStatusEstoque(produto.quantidade);

    tr.appendChild(criarCelula(String(produto.id)));
    tr.appendChild(criarCelula(produto.nome));
    tr.appendChild(criarCelula(produto.categoria || "Geral"));
    tr.appendChild(criarCelula(String(produto.quantidade)));

    const tdStatus = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `selo ${status.classe}`;
    badge.textContent = status.texto;
    tdStatus.appendChild(badge);
    tr.appendChild(tdStatus);

    const tdAcoes = document.createElement("td");
    const grupo = document.createElement("div");
    grupo.className = "acoes-grupo";

    const btnSomar = document.createElement("button");
    btnSomar.type = "button";
    btnSomar.className = "btn btn-acao";
    btnSomar.dataset.acao = "somar";
    btnSomar.textContent = "+1";

    const btnSubtrair = document.createElement("button");
    btnSubtrair.type = "button";
    btnSubtrair.className = "btn btn-acao";
    btnSubtrair.dataset.acao = "subtrair";
    btnSubtrair.textContent = "-1";

    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.className = "btn btn-excluir";
    btnExcluir.dataset.acao = "excluir";
    btnExcluir.textContent = "Excluir";

    grupo.append(btnSomar, btnSubtrair, btnExcluir);
    tdAcoes.appendChild(grupo);
    tr.appendChild(tdAcoes);

    corpoTabela.appendChild(tr);
  });
}

formProduto.addEventListener("submit", (event) => {
  event.preventDefault();
  limparErro();

  const nome = inputNome.value.trim();
  const categoria = inputCategoria.value.trim();
  const quantidade = Number(inputQuantidade.value);

  if (!nome) {
    mostrarErro("Informe o nome do produto antes de adicionar.");
    inputNome.focus();
    return;
  }

  if (!Number.isInteger(quantidade) || quantidade < 0) {
    mostrarErro("A quantidade inicial deve ser um número inteiro maior ou igual a zero.");
    inputQuantidade.focus();
    return;
  }

  const novoProduto = {
    id: proximoId++,
    nome,
    categoria,
    quantidade,
  };

  produtos.push(novoProduto);
  salvarProdutos();
  render();

  formProduto.reset();
  inputQuantidade.value = "0";
  inputNome.focus();
});

campoBusca.addEventListener("input", (event) => {
  termoBusca = event.target.value;
  render();
});

corpoTabela.addEventListener("click", (event) => {
  const botao = event.target.closest("button[data-acao]");
  if (!botao) return;

  const linha = botao.closest("tr[data-id]");
  if (!linha) return;

  const id = Number(linha.dataset.id);
  const produto = produtos.find((item) => item.id === id);
  if (!produto) return;

  const acao = botao.dataset.acao;

  if (acao === "somar") {
    produto.quantidade += 1;
  } else if (acao === "subtrair") {
    produto.quantidade = Math.max(0, produto.quantidade - 1);
  } else if (acao === "excluir") {
    produtos = produtos.filter((item) => item.id !== id);
  }

  salvarProdutos();
  render();
});

btnLimparTudo.addEventListener("click", () => {
  if (produtos.length === 0) return;
  produtos = [];
  proximoId = 1;
  salvarProdutos();
  render();
});

render();