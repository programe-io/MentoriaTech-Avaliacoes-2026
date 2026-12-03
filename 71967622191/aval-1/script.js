// =====================================================================
//  PROJETO 1 - SISTEMA DE ESTOQUE
//  Arquivos: index.html + style.css + app.js (deixe os 3 na mesma pasta)
// =====================================================================


// =====================================================================
//  PARTE 1 - PERSONALIZE AQUI
//  Mude só o que está entre aspas "" ou os números. Não apague as
//  aspas, as vírgulas nem o ponto e vírgula (;).
// =====================================================================

const NOME_DO_ALUNO = "Seu Nome Aqui";   // MUDE AQUI: escreva o seu nome
const NOME_DA_LOJA = "Minha Loja";       // MUDE AQUI: o nome da sua loja
const MOEDA = "R$";                      // MUDE AQUI (opcional): R$, US$...

// MUDE AQUI: os produtos que já começam cadastrados na sua página
// (descrição com 5 letras ou mais; quantidade 1 ou mais; valor 0 ou mais)
// Para ter mais produtos, copie uma linha e mude os dados.
const PRODUTOS_INICIAIS = [
  { descricao: "Cadeira gamer",    quantidade: 12, valor: 699 },
  { descricao: "Mouse Logitech",   quantidade: 38, valor: 99 },
  { descricao: "Teclado mecânico", quantidade: 20, valor: 250 }
];

// =====================================================================
//  FIM DA PARTE 1 - daqui para baixo NÃO precisa mudar nada
// =====================================================================


// ---------- Nome do aluno e da loja na página ----------
document.title = "Sistema de Estoque - " + NOME_DA_LOJA;
document.querySelector("h1").textContent = "Sistema de Estoque - " + NOME_DA_LOJA;
document.getElementById("subtitulo").textContent = "Aluno(a): " + NOME_DO_ALUNO;

// ---------- Lista de produtos (o estoque) ----------
let produtos = [];

// ---------- Elementos da página ----------
const form = document.getElementById("form-produto");
const inputDescricao = document.getElementById("input-descricao");
const inputQuantidade = document.getElementById("input-quantidade");
const inputValor = document.getElementById("input-valor");
const erro = document.getElementById("erro");
const tabelaProdutos = document.getElementById("tabela-produtos");
const formValor = document.getElementById("form-valor");
const formQuantidade = document.getElementById("form-quantidade");


// =====================================================================
//  REGRAS DO SISTEMA
// =====================================================================

function validarProduto(descricao, quantidade, valor) {
  if (descricao.length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }
  if (!(quantidade >= 1)) {
    throw new Error("Quantidade deve ser maior que zero");
  }
  if (!(valor >= 0)) {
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

function buscarProduto(codigoProduto) {
  const produto = produtos.find((prod) => prod.codigo === codigoProduto);
  if (!produto) {
    throw new Error("Produto não encontrado");
  }
  return produto;
}

// O novo valor SUBSTITUI o valor antigo
function atualizarValor(codigoProduto, novoValor) {
  if (!(novoValor >= 0)) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }
  const produto = buscarProduto(codigoProduto);
  produto.valor = novoValor;
}

// A nova quantidade é SOMADA à quantidade que já existe
function atualizarQuantidade(codigoProduto, novaQuantidade) {
  if (!(novaQuantidade >= 1)) {
    throw new Error("Quantidade deve ser maior que zero");
  }
  const produto = buscarProduto(codigoProduto);
  produto.quantidade = produto.quantidade + novaQuantidade;
}

// Formata dinheiro no padrão brasileiro (vírgula nos centavos)
function formatarDinheiro(valor) {
  return MOEDA + " " + valor.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}


// =====================================================================
//  MENSAGEM DE ERRO
// =====================================================================

function mostrarErro(mensagem) {
  erro.textContent = mensagem;
  erro.hidden = false;
}

function esconderErro() {
  erro.textContent = "";
  erro.hidden = true;
  [inputDescricao, inputQuantidade, inputValor].forEach((i) => i.classList.remove("invalido"));
}


// =====================================================================
//  TABELA
// =====================================================================

function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function criarLinha(produto) {
  const tr = document.createElement("tr");

  tr.appendChild(criarCelula(produto.codigo));
  tr.appendChild(criarCelula(produto.descricao));
  tr.appendChild(criarCelula(produto.quantidade));
  tr.appendChild(criarCelula(formatarDinheiro(produto.valor)));

  return tr;
}

function atualizarResumo() {
  const unidades = produtos.reduce((soma, p) => soma + p.quantidade, 0);
  const total = produtos.reduce((soma, p) => soma + p.quantidade * p.valor, 0);
  document.getElementById("resumo-produtos").textContent = produtos.length;
  document.getElementById("resumo-unidades").textContent = unidades;
  document.getElementById("resumo-total").textContent = formatarDinheiro(total);
}

function render() {
  tabelaProdutos.innerHTML = "";

  if (produtos.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.className = "vazio";
    td.textContent = "Nenhum produto cadastrado ainda";
    tr.appendChild(td);
    tabelaProdutos.appendChild(tr);
  } else {
    produtos.forEach((produto) => {
      tabelaProdutos.appendChild(criarLinha(produto));
    });
  }

  atualizarResumo();
}


// =====================================================================
//  AÇÕES: cadastrar, alterar valor, adicionar unidades
// =====================================================================

form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  const descricao = inputDescricao.value.trim();
  const quantidade = Number(inputQuantidade.value);
  const valor = Number(String(inputValor.value).replace(",", "."));

  try {
    if (inputValor.value === "") {
      throw new Error("Informe o valor do produto");
    }
    cadastrarProduto(descricao, quantidade, valor);
  } catch (e) {
    mostrarErro(e.message);
    return;
  }

  form.reset();
  esconderErro();
  inputDescricao.focus();
  render();
});

// Alterar o valor de um produto (o novo valor substitui o antigo)
formValor.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const codigo = Number(document.getElementById("input-codigo-valor").value);
  const novoValor = Number(String(document.getElementById("input-novo-valor").value).replace(",", "."));

  try {
    if (document.getElementById("input-novo-valor").value === "") {
      throw new Error("Informe o novo valor");
    }
    atualizarValor(codigo, novoValor);
  } catch (e) {
    mostrarErro(e.message);
    return;
  }

  formValor.reset();
  esconderErro();
  render();
});

// Adicionar unidades ao estoque (a quantidade é somada)
formQuantidade.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const codigo = Number(document.getElementById("input-codigo-quantidade").value);
  const unidades = Number(document.getElementById("input-unidades").value);

  try {
    atualizarQuantidade(codigo, unidades);
  } catch (e) {
    mostrarErro(e.message);
    return;
  }

  formQuantidade.reset();
  esconderErro();
  render();
});

// ---------- Cadastra os produtos iniciais e mostra a tabela ----------
PRODUTOS_INICIAIS.forEach((p) => cadastrarProduto(p.descricao, p.quantidade, p.valor));
render();// =====================================================================
//  PROJETO 1 - SISTEMA DE ESTOQUE
//  Arquivos: index.html + style.css + app.js (deixe os 3 na mesma pasta)
// =====================================================================


// =====================================================================
//  PARTE 1 - PERSONALIZE AQUI
//  Mude só o que está entre aspas "" ou os números. Não apague as
//  aspas, as vírgulas nem o ponto e vírgula (;).
// =====================================================================

const NOME_DO_ALUNO = "Seu Nome Aqui";   // MUDE AQUI: escreva o seu nome
const NOME_DA_LOJA = "Minha Loja";       // MUDE AQUI: o nome da sua loja
const MOEDA = "R$";                      // MUDE AQUI (opcional): R$, US$...

// MUDE AQUI: os produtos que já começam cadastrados na sua página
// (descrição com 5 letras ou mais; quantidade 1 ou mais; valor 0 ou mais)
// Para ter mais produtos, copie uma linha e mude os dados.
const PRODUTOS_INICIAIS = [
  { descricao: "Cadeira gamer",    quantidade: 12, valor: 699 },
  { descricao: "Mouse Logitech",   quantidade: 38, valor: 99 },
  { descricao: "Teclado mecânico", quantidade: 20, valor: 250 }
];

// =====================================================================
//  FIM DA PARTE 1 - daqui para baixo NÃO precisa mudar nada
// =====================================================================


// ---------- Nome do aluno e da loja na página ----------
document.title = "Sistema de Estoque - " + NOME_DA_LOJA;
document.querySelector("h1").textContent = "Sistema de Estoque - " + NOME_DA_LOJA;
document.getElementById("subtitulo").textContent = "Aluno(a): " + NOME_DO_ALUNO;

// ---------- Lista de produtos (o estoque) ----------
let produtos = [];

// ---------- Elementos da página ----------
const form = document.getElementById("form-produto");
const inputDescricao = document.getElementById("input-descricao");
const inputQuantidade = document.getElementById("input-quantidade");
const inputValor = document.getElementById("input-valor");
const erro = document.getElementById("erro");
const tabelaProdutos = document.getElementById("tabela-produtos");
const formValor = document.getElementById("form-valor");
const formQuantidade = document.getElementById("form-quantidade");


// =====================================================================
//  REGRAS DO SISTEMA
// =====================================================================

function validarProduto(descricao, quantidade, valor) {
  if (descricao.length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }
  if (!(quantidade >= 1)) {
    throw new Error("Quantidade deve ser maior que zero");
  }
  if (!(valor >= 0)) {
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

function buscarProduto(codigoProduto) {
  const produto = produtos.find((prod) => prod.codigo === codigoProduto);
  if (!produto) {
    throw new Error("Produto não encontrado");
  }
  return produto;
}

// O novo valor SUBSTITUI o valor antigo
function atualizarValor(codigoProduto, novoValor) {
  if (!(novoValor >= 0)) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }
  const produto = buscarProduto(codigoProduto);
  produto.valor = novoValor;
}

// A nova quantidade é SOMADA à quantidade que já existe
function atualizarQuantidade(codigoProduto, novaQuantidade) {
  if (!(novaQuantidade >= 1)) {
    throw new Error("Quantidade deve ser maior que zero");
  }
  const produto = buscarProduto(codigoProduto);
  produto.quantidade = produto.quantidade + novaQuantidade;
}

// Formata dinheiro no padrão brasileiro (vírgula nos centavos)
function formatarDinheiro(valor) {
  return MOEDA + " " + valor.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}


// =====================================================================
//  MENSAGEM DE ERRO
// =====================================================================

function mostrarErro(mensagem) {
  erro.textContent = mensagem;
  erro.hidden = false;
}

function esconderErro() {
  erro.textContent = "";
  erro.hidden = true;
  [inputDescricao, inputQuantidade, inputValor].forEach((i) => i.classList.remove("invalido"));
}


// =====================================================================
//  TABELA
// =====================================================================

function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

function criarLinha(produto) {
  const tr = document.createElement("tr");

  tr.appendChild(criarCelula(produto.codigo));
  tr.appendChild(criarCelula(produto.descricao));
  tr.appendChild(criarCelula(produto.quantidade));
  tr.appendChild(criarCelula(formatarDinheiro(produto.valor)));

  return tr;
}

function atualizarResumo() {
  const unidades = produtos.reduce((soma, p) => soma + p.quantidade, 0);
  const total = produtos.reduce((soma, p) => soma + p.quantidade * p.valor, 0);
  document.getElementById("resumo-produtos").textContent = produtos.length;
  document.getElementById("resumo-unidades").textContent = unidades;
  document.getElementById("resumo-total").textContent = formatarDinheiro(total);
}

function render() {
  tabelaProdutos.innerHTML = "";

  if (produtos.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.className = "vazio";
    td.textContent = "Nenhum produto cadastrado ainda";
    tr.appendChild(td);
    tabelaProdutos.appendChild(tr);
  } else {
    produtos.forEach((produto) => {
      tabelaProdutos.appendChild(criarLinha(produto));
    });
  }

  atualizarResumo();
}


// =====================================================================
//  AÇÕES: cadastrar, alterar valor, adicionar unidades
// =====================================================================

form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  const descricao = inputDescricao.value.trim();
  const quantidade = Number(inputQuantidade.value);
  const valor = Number(String(inputValor.value).replace(",", "."));

  try {
    if (inputValor.value === "") {
      throw new Error("Informe o valor do produto");
    }
    cadastrarProduto(descricao, quantidade, valor);
  } catch (e) {
    mostrarErro(e.message);
    return;
  }

  form.reset();
  esconderErro();
  inputDescricao.focus();
  render();
});

// Alterar o valor de um produto (o novo valor substitui o antigo)
formValor.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const codigo = Number(document.getElementById("input-codigo-valor").value);
  const novoValor = Number(String(document.getElementById("input-novo-valor").value).replace(",", "."));

  try {
    if (document.getElementById("input-novo-valor").value === "") {
      throw new Error("Informe o novo valor");
    }
    atualizarValor(codigo, novoValor);
  } catch (e) {
    mostrarErro(e.message);
    return;
  }

  formValor.reset();
  esconderErro();
  render();
});

// Adicionar unidades ao estoque (a quantidade é somada)
formQuantidade.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const codigo = Number(document.getElementById("input-codigo-quantidade").value);
  const unidades = Number(document.getElementById("input-unidades").value);

  try {
    atualizarQuantidade(codigo, unidades);
  } catch (e) {
    mostrarErro(e.message);
    return;
  }

  formQuantidade.reset();
  esconderErro();
  render();
});

// ---------- Cadastra os produtos iniciais e mostra a tabela ----------
PRODUTOS_INICIAIS.forEach((p) => cadastrarProduto(p.descricao, p.quantidade, p.valor));
render();