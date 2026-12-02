let produtos = [];
let proximoCodigo = 0;

function validarProduto(descricao, quantidade, valor) {
  if (typeof descricao !== "string" || descricao.trim().length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }

  if (typeof quantidade !== "number" || Number.isNaN(quantidade) || quantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero");
  }

  if (typeof valor !== "number" || Number.isNaN(valor) || valor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }
}

function buscarProdutoPorCodigo(codigoProduto) {
  const produto = produtos.find((prod) => prod.codigo === codigoProduto);

  if (!produto) {
    throw new Error("Produto não encontrado");
  }

  return produto;
}

function cadastrarProduto(descricao, quantidade, valor) {
  validarProduto(descricao, quantidade, valor);

  proximoCodigo += 1;

  const novoProduto = {
    codigo: proximoCodigo,
    descricao: descricao.trim(),
    quantidade: quantidade,
    valor: valor
  };

  produtos.push(novoProduto);
  return novoProduto;
}

function listarProdutos() {
  return produtos;
}

function atualizarValor(codigoProduto, novoValor) {
  if (typeof novoValor !== "number" || Number.isNaN(novoValor) || novoValor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }

  const produto = buscarProdutoPorCodigo(codigoProduto);
  produto.valor = novoValor;
  return produto;
}

function atualizarQuantidade(codigoProduto, novaQuantidade) {
  if (typeof novaQuantidade !== "number" || Number.isNaN(novaQuantidade) || novaQuantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero");
  }

  const produto = buscarProdutoPorCodigo(codigoProduto);
  produto.quantidade = produto.quantidade + novaQuantidade;
  return produto;
}

// --- Elementos da tela ---
const formProduto = document.getElementById("form-produto");
const inputDescricao = document.getElementById("descricao");
const inputQuantidade = document.getElementById("quantidade");
const inputValor = document.getElementById("valor");
const tabelaProdutos = document.getElementById("tabela-produtos");
const contadorEl = document.getElementById("contador");
const mensagemEl = document.getElementById("mensagem");

function mostrarMensagem(texto, tipo) {
  mensagemEl.textContent = texto;
  mensagemEl.className = `mensagem ${tipo}`;
}

function lerNumeroValido(texto) {
  if (texto === null) return null;
  const limpo = texto.trim();
  if (limpo === "") return Number.NaN;
  return Number(limpo);
}

function renderizarTabela() {
  const lista = listarProdutos();
  tabelaProdutos.innerHTML = "";
  contadorEl.textContent = `${lista.length} ${lista.length === 1 ? "produto" : "produtos"}`;

  for (const prod of lista) {
    const tr = document.createElement("tr");

    const tdCodigo = document.createElement("td");
    tdCodigo.textContent = `#${prod.codigo}`;

    const tdDescricao = document.createElement("td");
    tdDescricao.textContent = prod.descricao;

    const tdQuantidade = document.createElement("td");
    tdQuantidade.textContent = String(prod.quantidade);

    const tdValor = document.createElement("td");
    tdValor.textContent = `R$ ${prod.valor.toFixed(2)}`;

    const tdAcoes = document.createElement("td");
    tdAcoes.className = "acoes";

    const btnValor = document.createElement("button");
    btnValor.type = "button";
    btnValor.className = "btn-secundario";
    btnValor.textContent = "Alterar valor";
    btnValor.addEventListener("click", () => {
      const entrada = window.prompt(`Novo valor para "${prod.descricao}" (atual: R$ ${prod.valor.toFixed(2)}):`);
      const novoValor = lerNumeroValido(entrada);
      if (novoValor === null) return;

      try {
        atualizarValor(prod.codigo, novoValor);
        mostrarMensagem(`Valor do produto #${prod.codigo} atualizado.`, "sucesso");
        renderizarTabela();
      } catch (erro) {
        mostrarMensagem(erro.message, "erro");
      }
    });

    const btnQtd = document.createElement("button");
    btnQtd.type = "button";
    btnQtd.className = "btn-secundario";
    btnQtd.textContent = "+ Quantidade";
    btnQtd.addEventListener("click", () => {
      const entrada = window.prompt(`Quantidade a somar em "${prod.descricao}" (atual: ${prod.quantidade}):`);
      const novaQtd = lerNumeroValido(entrada);
      if (novaQtd === null) return;

      try {
        atualizarQuantidade(prod.codigo, novaQtd);
        mostrarMensagem(`Quantidade do produto #${prod.codigo} atualizada.`, "sucesso");
        renderizarTabela();
      } catch (erro) {
        mostrarMensagem(erro.message, "erro");
      }
    });

    tdAcoes.append(btnValor, btnQtd);
    tr.append(tdCodigo, tdDescricao, tdQuantidade, tdValor, tdAcoes);
    tabelaProdutos.appendChild(tr);
  }
}

formProduto.addEventListener("submit", (event) => {
  event.preventDefault();

  try {
    const descricao = inputDescricao.value;
    const quantidade = lerNumeroValido(inputQuantidade.value);
    const valor = lerNumeroValido(inputValor.value);

    cadastrarProduto(descricao, quantidade, valor);

    inputDescricao.value = "";
    inputQuantidade.value = "";
    inputValor.value = "";
    mostrarMensagem("Produto cadastrado com sucesso!", "sucesso");
    renderizarTabela();
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
  }
});

renderizarTabela();