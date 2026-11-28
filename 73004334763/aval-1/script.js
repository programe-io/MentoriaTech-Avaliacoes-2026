/* ===== Regras de negócio (Aula 14) ===== */
let produtos = [];

function validarProduto(descricao, quantidade, valor) {
  if (descricao.length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }
  if (Number.isNaN(quantidade) || quantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero");
  }
  if (Number.isNaN(valor) || valor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }
}

function cadastrarProduto(descricao, quantidade, valor) {
  validarProduto(descricao, quantidade, valor);
  let novoProduto = {
    codigo: produtos.length + 1,
    descricao: descricao,
    quantidade: quantidade,
    valor: valor
  };
  produtos.push(novoProduto);
}

function listarProdutos() {
  console.log(produtos);
}

function buscarProdutoPorCodigo(codigoProduto) {
  return produtos.find((prod) => prod.codigo === codigoProduto);
}

function atualizarValor(codigoProduto, novoValor) {
  if (Number.isNaN(novoValor) || novoValor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }
  const produto = buscarProdutoPorCodigo(codigoProduto);
  if (produto) {
    produto.valor = novoValor;
  } else {
    throw new Error("Produto não encontrado");
  }
}

function atualizarQuantidade(codigoProduto, novaQuantidade) {
  if (Number.isNaN(novaQuantidade) || novaQuantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero");
  }
  const produto = buscarProdutoPorCodigo(codigoProduto);
  if (produto) {
    produto.quantidade = produto.quantidade + novaQuantidade;
  } else {
    throw new Error("Produto não encontrado");
  }
}

/* ===== Interface ===== */
const $ = (id) => document.getElementById(id);
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const KEY = "estoque-produtos";

function salvar() {
  try { localStorage.setItem(KEY, JSON.stringify(produtos)); } catch (e) {}
}
function carregar() {
  try {
    const dados = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(dados)) { produtos = dados; return; }
  } catch (e) {}
  cadastrarProduto("Cadeira gamer", 12, 699);
  cadastrarProduto("Mouse Logitech", 38, 99);
}

function mostrar(texto, tipo) {
  const m = $("msg");
  m.textContent = texto;
  m.className = tipo;
  clearTimeout(mostrar.t);
  mostrar.t = setTimeout(() => { m.className = ""; }, 5000);
}

function num(id) {
  const v = $(id).value.trim();
  return v === "" ? NaN : Number(v);
}

let selecionado = null;
function render() {
  const tb = $("tbody");
  tb.textContent = "";
  if (produtos.length === 0) {
    const tr = tb.insertRow();
    const td = tr.insertCell();
    td.colSpan = 4;
    td.className = "empty";
    td.textContent = "Nenhum produto cadastrado. Use o formulário ao lado para cadastrar o primeiro.";
  }
  produtos.forEach((p) => {
    const tr = tb.insertRow();
    if (p.codigo === selecionado) tr.className = "sel";
    tr.insertCell().textContent = p.codigo;
    const d = tr.insertCell(); d.className = "desc"; d.textContent = p.descricao;
    const q = tr.insertCell(); q.className = "num"; q.textContent = p.quantidade;
    const v = tr.insertCell(); v.className = "num"; v.textContent = brl.format(p.valor);
    tr.addEventListener("click", () => {
      selecionado = p.codigo;
      $("vCod").value = p.codigo;
      $("qCod").value = p.codigo;
      render();
    });
  });
  $("tProd").textContent = produtos.length;
  $("tUn").textContent = produtos.reduce((s, p) => s + p.quantidade, 0);
  $("tVal").textContent = brl.format(produtos.reduce((s, p) => s + p.quantidade * p.valor, 0));
}

function executar(acao, sucesso) {
  try {
    acao();
    salvar();
    render();
    mostrar(sucesso, "ok");
    return true;
  } catch (e) {
    mostrar(e.message, "err");
    return false;
  }
}

$("fCad").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const desc = $("cDesc").value.trim();
  const ok = executar(
    () => cadastrarProduto(desc, num("cQtd"), num("cVal")),
    "Produto cadastrado com o código " + (produtos.length + 1) + "."
  );
  if (ok) { ev.target.reset(); $("cDesc").focus(); }
});

$("fVal").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const cod = num("vCod");
  if (executar(() => atualizarValor(cod, num("vNovo")), "Valor do produto " + cod + " atualizado.")) {
    $("vNovo").value = "";
  }
});

$("fQtd").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const cod = num("qCod");
  if (executar(() => atualizarQuantidade(cod, num("qNova")), "Unidades adicionadas ao produto " + cod + ".")) {
    $("qNova").value = "";
  }
});

$("btnListar").addEventListener("click", () => {
  listarProdutos();
  mostrar("Lista enviada ao console do navegador (F12).", "ok");
});

carregar();
render();