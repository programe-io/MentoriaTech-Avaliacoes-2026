/* Configurações e Referências do DOM */
const CHAVE_PRODUTOS = "cadastro_produtos";
let produtos = [];
let contadorCodigo = 0;
let temporizadorMensagem = null;

const formProduto = document.getElementById("formProduto");
const inputDescricao = document.getElementById("descricao");
const inputQuantidade = document.getElementById("quantidade");
const inputValor = document.getElementById("valor");
const mensagem = document.getElementById("mensagem");
const listaProdutos = document.getElementById("listaProdutos");
const listaVazia = document.getElementById("listaVazia");
const tabelaContainer = document.querySelector(".tabela-container");

const totalProdutos = document.getElementById("totalProdutos");
const totalItens = document.getElementById("totalItens");
const valorTotal = document.getElementById("valorTotal");

function gerarCodigo() {
  contadorCodigo += 1;
  return contadorCodigo;
}

function lerFormulario() {
  return {
    descricao: inputDescricao.value.trim(),
    quantidade: Number(inputQuantidade.value),
    valor: Number(inputValor.value)
  };
}

/* Formatação */
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function formatarNumero(valor) {
  return valor.toLocaleString("pt-BR");
}

/* LocalStorage */
function salvarProdutos() {
  localStorage.setItem(CHAVE_PRODUTOS, JSON.stringify(produtos));
}

function carregarProdutos() {
  const texto = localStorage.getItem(CHAVE_PRODUTOS);
  if (texto === null) {
    return [];
  }
  try {
    const dados = JSON.parse(texto);
    if (Array.isArray(dados)) {
      return dados;
    }
  } catch (erro) {
    console.log("Dados salvos inválidos:", erro);
  }
  return [];
}

function ajustarContadorCodigo() {
  let maior = 0;
  produtos.forEach((produto) => {
    if (produto.codigo > maior) {
      maior = produto.codigo;
    }
  });
  contadorCodigo = maior;
}

/* Mensagens */
function mostrarMensagem(texto, tipo) {
  clearTimeout(temporizadorMensagem);
  mensagem.textContent = texto;
  mensagem.className = tipo;

  temporizadorMensagem = setTimeout(() => {
    mensagem.textContent = "";
    mensagem.className = "";
  }, 3500);
}

/* Validação */
function validarProduto(dados) {
  if (dados.descricao.length < 2) {
    return "Informe a descrição (mínimo 2 letras).";
  }
  if (!Number.isInteger(dados.quantidade) || dados.quantidade < 1) {
    return "A quantidade deve ser um número inteiro maior que 0.";
  }
  if (Number.isNaN(dados.valor) || dados.valor < 0 || inputValor.value === "") {
    return "O valor deve ser um número maior ou igual a 0.";
  }
  return "";
}

/* Manipulação de Dados */
function adicionarProduto(dados) {
  produtos.push({
    codigo: gerarCodigo(),
    descricao: dados.descricao,
    quantidade: dados.quantidade,
    valor: dados.valor
  });
  salvarProdutos();
}

function buscarProduto(codigo) {
  return produtos.find((produto) => produto.codigo === codigo);
}

function lerNumeroDigitado(texto) {
  // aceita "10,50" e "10.50"
  return Number(texto.trim().replace(",", "."));
}

function alterarValor(codigo) {
  const produto = buscarProduto(codigo);
  if (!produto) return;

  const digitado = prompt(
    "Novo valor para \"" + produto.descricao + "\" (R$):",
    produto.valor.toFixed(2).replace(".", ",")
  );
  if (digitado === null) return; // cancelou

  const novoValor = lerNumeroDigitado(digitado);
  if (digitado.trim() === "" || Number.isNaN(novoValor) || novoValor < 0) {
    mostrarMensagem("Valor inválido. Nada foi alterado.", "erro");
    return;
  }

  produto.valor = novoValor;
  salvarProdutos();
  render();
  mostrarMensagem("Valor de \"" + produto.descricao + "\" atualizado.", "sucesso");
}

function alterarQuantidade(codigo) {
  const produto = buscarProduto(codigo);
  if (!produto) return;

  const digitado = prompt(
    "Nova quantidade para \"" + produto.descricao + "\":",
    produto.quantidade
  );
  if (digitado === null) return; // cancelou

  const novaQuantidade = lerNumeroDigitado(digitado);
  if (digitado.trim() === "" || !Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
    mostrarMensagem("Quantidade inválida. Use um número inteiro (0 ou mais).", "erro");
    return;
  }

  produto.quantidade = novaQuantidade;
  salvarProdutos();
  render();
  mostrarMensagem("Quantidade de \"" + produto.descricao + "\" atualizada.", "sucesso");
}

function excluirProduto(codigo) {
  const produto = buscarProduto(codigo);
  if (!produto) return;

  if (!confirm("Excluir o produto \"" + produto.descricao + "\"?")) return;

  produtos = produtos.filter((item) => item.codigo !== codigo);
  salvarProdutos();
  render();
  mostrarMensagem("Produto excluído.", "sucesso");
}

/* Renderização */
function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function criarBotao(texto, classe, acao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = texto;
  botao.classList.add(classe);
  botao.dataset.acao = acao;
  return botao;
}

function criarLinha(produto) {
  const tr = document.createElement("tr");
  tr.dataset.codigo = produto.codigo;

  const tdCodigo = criarCelula(produto.codigo);
  tdCodigo.classList.add("codigo");
  tr.appendChild(tdCodigo);

  tr.appendChild(criarCelula(produto.descricao));

  const tdQuantidade = criarCelula(formatarNumero(produto.quantidade));
  if (produto.quantidade === 0) {
    tdQuantidade.textContent = "";
    const selo = document.createElement("span");
    selo.classList.add("sem-estoque");
    selo.textContent = "Sem estoque";
    tdQuantidade.appendChild(selo);
  }
  tr.appendChild(tdQuantidade);

  tr.appendChild(criarCelula(formatarMoeda(produto.valor)));

  const tdAcoes = document.createElement("td");
  const divAcoes = document.createElement("div");
  divAcoes.classList.add("acoes");
  divAcoes.appendChild(criarBotao("Alterar valor", "btn-valor", "valor"));
  divAcoes.appendChild(criarBotao("Alterar quantidade", "btn-quantidade", "quantidade"));
  divAcoes.appendChild(criarBotao("Excluir", "btn-excluir", "excluir"));
  tdAcoes.appendChild(divAcoes);
  tr.appendChild(tdAcoes);

  return tr;
}

function renderResumo() {
  let itens = 0;
  let total = 0;

  produtos.forEach((produto) => {
    itens += produto.quantidade;
    total += produto.quantidade * produto.valor;
  });

  totalProdutos.textContent = formatarNumero(produtos.length);
  totalItens.textContent = formatarNumero(itens);
  valorTotal.textContent = formatarMoeda(total);
}

function render() {
  listaProdutos.innerHTML = "";

  const vazio = produtos.length === 0;
  listaVazia.hidden = !vazio;
  tabelaContainer.hidden = vazio;

  produtos.forEach((produto) => {
    listaProdutos.appendChild(criarLinha(produto));
  });

  renderResumo();
}

/* Eventos */
formProduto.addEventListener("submit", (e) => {
  e.preventDefault();
  const dados = lerFormulario();
  const erro = validarProduto(dados);

  if (erro !== "") {
    mostrarMensagem(erro, "erro");
    return;
  }

  adicionarProduto(dados);
  formProduto.reset();
  inputDescricao.focus();
  render();
  mostrarMensagem("Produto \"" + dados.descricao + "\" cadastrado com sucesso!", "sucesso");
});

// Um único listener para todos os botões da tabela
listaProdutos.addEventListener("click", (e) => {
  const botao = e.target.closest("button[data-acao]");
  if (!botao) return;

  const codigo = Number(botao.closest("tr").dataset.codigo);

  if (botao.dataset.acao === "valor") alterarValor(codigo);
  if (botao.dataset.acao === "quantidade") alterarQuantidade(codigo);
  if (botao.dataset.acao === "excluir") excluirProduto(codigo);
});

/* Inicialização */
produtos = carregarProdutos();
ajustarContadorCodigo();
render();