let produtos = [];
let proximoCodigo = 1;

function validarProduto(descricao, quantidade, valor) {
  if (typeof descricao !== "string" || descricao.trim().length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }

  if (typeof quantidade !== "number" || !Number.isFinite(quantidade) || quantidade < 1) {
    throw new Error("Quantidade deve ser um número maior que zero");
  }

  if (typeof valor !== "number" || !Number.isFinite(valor) || valor < 0) {
    throw new Error("Valor deve ser um número maior ou igual a zero");
  }
}

function cadastrarProduto(descricao, quantidade, valor) {
  validarProduto(descricao, quantidade, valor);

  let novoProduto = {
    codigo: proximoCodigo++,
    descricao: descricao.trim(),
    quantidade: quantidade,
    valor: valor
  };

  produtos.push(novoProduto);
  return novoProduto;
}

function listarProdutos() {
  console.log(produtos);
}

function atualizarValor(codigoProduto, novoValor) {
  if (typeof novoValor !== "number" || !Number.isFinite(novoValor) || novoValor < 0) {
    throw new Error("Valor deve ser um número maior ou igual a zero");
  }

  const produto = produtos.find(
    (prod) => prod.codigo === codigoProduto
  );

  if (produto) {
    produto.valor = novoValor;
    return produto;
  } else {
    throw new Error("Produto não encontrado");
  }
}

/* ===== Interface ===== */

const formProduto = document.getElementById("formProduto");
const formAtualizar = document.getElementById("formAtualizar");
const corpoTabela = document.getElementById("corpoTabela");
const mensagem = document.getElementById("mensagem");

const formatarMoeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

// Cria a célula por textContent para evitar injeção de HTML na tabela
function criarCelula(texto, classe) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (classe) td.className = classe;
  return td;
}

function renderizarTabela() {
  corpoTabela.innerHTML = "";

  if (produtos.length === 0) {
    const linha = document.createElement("tr");
    const td = criarCelula("Nenhum produto cadastrado.", "vazio");
    td.colSpan = 4;
    linha.appendChild(td);
    corpoTabela.appendChild(linha);
    return;
  }

  produtos.forEach((produto) => {
    const linha = document.createElement("tr");
    linha.appendChild(criarCelula(String(produto.codigo)));
    linha.appendChild(criarCelula(produto.descricao));
    linha.appendChild(criarCelula(String(produto.quantidade), "numero"));
    linha.appendChild(criarCelula(formatarMoeda(produto.valor), "numero"));
    corpoTabela.appendChild(linha);
  });

  listarProdutos();
}

formProduto.addEventListener("submit", (evento) => {
  evento.preventDefault();

  try {
    const descricao = document.getElementById("descricao").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    const produto = cadastrarProduto(descricao, quantidade, valor);

    mostrarMensagem(`Produto "${produto.descricao}" cadastrado com o código ${produto.codigo}.`, "sucesso");
    formProduto.reset();
    renderizarTabela();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});

formAtualizar.addEventListener("submit", (evento) => {
  evento.preventDefault();

  try {
    const codigo = Number(document.getElementById("codigoProduto").value);
    const novoValor = Number(document.getElementById("novoValor").value);

    const produto = atualizarValor(codigo, novoValor);

    mostrarMensagem(`Valor do produto ${produto.codigo} atualizado para ${formatarMoeda(produto.valor)}.`, "sucesso");
    formAtualizar.reset();
    renderizarTabela();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});
