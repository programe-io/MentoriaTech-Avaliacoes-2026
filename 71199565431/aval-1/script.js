// ===== Dados =====
// Chave usada para guardar os produtos no localStorage do navegador
const CHAVE_ARMAZENAMENTO = "estoque-produtos";

// Array de objetos: { codigo, descricao, quantidade, valor }
let produtos = carregarProdutos();

// ===== Elementos da página =====
const formCadastro = document.getElementById("form-cadastro");
const formValor = document.getElementById("form-valor");
const formQuantidade = document.getElementById("form-quantidade");
const tabelaProdutos = document.getElementById("tabela-produtos");
const caixaMensagem = document.getElementById("mensagem");

let temporizadorMensagem;

// ===== Armazenamento (localStorage) =====
function carregarProdutos() {
  try {
    const dadosSalvos = localStorage.getItem(CHAVE_ARMAZENAMENTO);
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  } catch (erro) {
    return [];
  }
}

// Indica se o navegador bloqueou o salvamento (ex.: localStorage desativado)
let salvamentoFalhou = false;

function salvarProdutos() {
  try {
    localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(produtos));
    salvamentoFalhou = false;
  } catch (erro) {
    // O sistema continua funcionando, mas os dados não sobrevivem ao fechar a página
    salvamentoFalhou = true;
  }
}

// ===== Funções auxiliares =====
// Mostra uma mensagem de sucesso ou erro por alguns segundos
function mostrarMensagem(texto, tipo) {
  clearTimeout(temporizadorMensagem);
  if (tipo === "sucesso" && salvamentoFalhou) {
    texto += " Atenção: o navegador bloqueou o salvamento e os dados serão perdidos ao fechar a página.";
  }
  caixaMensagem.textContent = texto;
  caixaMensagem.className = "mensagem mensagem--" + tipo + " mensagem--visivel";
  temporizadorMensagem = setTimeout(function () {
    caixaMensagem.classList.remove("mensagem--visivel");
  }, 4000);
}

// Converte o texto de um campo em número (retorna NaN se estiver vazio)
// Aceita vírgula ou ponto como separador decimal (10,50 ou 10.50)
function lerNumero(texto) {
  const limpo = texto.trim().replace(",", ".");
  if (limpo === "") {
    return NaN;
  }
  return Number(limpo);
}

function formatarValor(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Procura um produto pelo código (ignora maiúsculas e espaços nas pontas)
function buscarProdutoPorCodigo(codigo) {
  const codigoBuscado = codigo.trim().toLowerCase();
  return produtos.find(function (produto) {
    return produto.codigo.toLowerCase() === codigoBuscado;
  });
}

// ===== Cadastrar produto =====
function cadastrarProduto(evento) {
  evento.preventDefault();

  const codigo = document.getElementById("cad-codigo").value.trim();
  const descricao = document.getElementById("cad-descricao").value.trim();
  const quantidade = lerNumero(document.getElementById("cad-quantidade").value);
  const valor = lerNumero(document.getElementById("cad-valor").value);

  if (codigo === "" || descricao === "" || isNaN(quantidade) || isNaN(valor)) {
    mostrarMensagem("Preencha todos os campos para cadastrar o produto.", "erro");
    return;
  }
  if (quantidade < 0 || valor < 0) {
    mostrarMensagem("Quantidade e valor não podem ser negativos.", "erro");
    return;
  }
  if (!Number.isInteger(quantidade)) {
    mostrarMensagem("A quantidade deve ser um número inteiro.", "erro");
    return;
  }
  if (buscarProdutoPorCodigo(codigo)) {
    mostrarMensagem("Já existe um produto com o código " + codigo + ".", "erro");
    return;
  }

  produtos.push({
    codigo: codigo,
    descricao: descricao,
    quantidade: quantidade,
    valor: valor
  });

  salvarProdutos();
  listarProdutos();
  formCadastro.reset();
  mostrarMensagem("Produto " + codigo + " cadastrado com sucesso.", "sucesso");
}

// ===== Listar produtos =====
function listarProdutos() {
  tabelaProdutos.innerHTML = "";

  if (produtos.length === 0) {
    const linhaVazia = document.createElement("tr");
    const celula = document.createElement("td");
    celula.colSpan = 5;
    celula.className = "tabela-vazia";
    celula.textContent = "Nenhum produto cadastrado. Use o formulário para cadastrar o primeiro.";
    linhaVazia.appendChild(celula);
    tabelaProdutos.appendChild(linhaVazia);
    return;
  }

  produtos.forEach(function (produto) {
    const linha = document.createElement("tr");

    linha.appendChild(criarCelula(produto.codigo, ""));
    linha.appendChild(criarCelula(produto.descricao, ""));
    linha.appendChild(criarCelula(String(produto.quantidade), "num"));
    linha.appendChild(criarCelula(formatarValor(produto.valor), "num"));

    // Coluna de ações com os dois botões
    const celulaAcoes = document.createElement("td");
    const grupo = document.createElement("div");
    grupo.className = "acoes";
    grupo.appendChild(criarBotaoAcao("Editar valor", "valor", produto.codigo));
    grupo.appendChild(criarBotaoAcao("Editar quantidade", "quantidade", produto.codigo));
    celulaAcoes.appendChild(grupo);
    linha.appendChild(celulaAcoes);

    tabelaProdutos.appendChild(linha);
  });
}

function criarCelula(texto, classe) {
  const celula = document.createElement("td");
  celula.textContent = texto; // textContent evita problemas com caracteres especiais
  if (classe) {
    celula.className = classe;
  }
  return celula;
}

function criarBotaoAcao(texto, acao, codigo) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao botao--secundario";
  botao.textContent = texto;
  botao.dataset.acao = acao;
  botao.dataset.codigo = codigo;
  return botao;
}

// Ao clicar em um botão da tabela, leva o código para o formulário correto
function aoClicarNaTabela(evento) {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) {
    return;
  }

  const codigo = botao.dataset.codigo;

  if (botao.dataset.acao === "valor") {
    document.getElementById("val-codigo").value = codigo;
    document.getElementById("alterar-valor").scrollIntoView();
    document.getElementById("val-novo").focus({ preventScroll: true });
  } else {
    document.getElementById("qtd-codigo").value = codigo;
    document.getElementById("alterar-quantidade").scrollIntoView();
    document.getElementById("qtd-nova").focus({ preventScroll: true });
  }
}

// ===== Alterar valor =====
function alterarValor(evento) {
  evento.preventDefault();

  const codigo = document.getElementById("val-codigo").value;
  const novoValor = lerNumero(document.getElementById("val-novo").value);

  if (codigo.trim() === "" || isNaN(novoValor)) {
    mostrarMensagem("Informe o código e o novo valor.", "erro");
    return;
  }
  if (novoValor < 0) {
    mostrarMensagem("O valor não pode ser negativo.", "erro");
    return;
  }

  const produto = buscarProdutoPorCodigo(codigo);
  if (!produto) {
    mostrarMensagem("Produto não encontrado: " + codigo.trim() + ".", "erro");
    return;
  }

  produto.valor = novoValor;
  salvarProdutos();
  listarProdutos();
  formValor.reset();
  mostrarMensagem("Valor do produto " + produto.codigo + " atualizado.", "sucesso");
}

// ===== Alterar quantidade =====
function alterarQuantidade(evento) {
  evento.preventDefault();

  const codigo = document.getElementById("qtd-codigo").value;
  const novaQuantidade = lerNumero(document.getElementById("qtd-nova").value);

  if (codigo.trim() === "" || isNaN(novaQuantidade)) {
    mostrarMensagem("Informe o código e a nova quantidade.", "erro");
    return;
  }
  if (novaQuantidade < 0) {
    mostrarMensagem("A quantidade não pode ser negativa.", "erro");
    return;
  }
  if (!Number.isInteger(novaQuantidade)) {
    mostrarMensagem("A quantidade deve ser um número inteiro.", "erro");
    return;
  }

  const produto = buscarProdutoPorCodigo(codigo);
  if (!produto) {
    mostrarMensagem("Produto não encontrado: " + codigo.trim() + ".", "erro");
    return;
  }

  produto.quantidade = novaQuantidade;
  salvarProdutos();
  listarProdutos();
  formQuantidade.reset();
  mostrarMensagem("Quantidade do produto " + produto.codigo + " atualizada.", "sucesso");
}

// ===== Eventos e início =====
formCadastro.addEventListener("submit", cadastrarProduto);
formValor.addEventListener("submit", alterarValor);
formQuantidade.addEventListener("submit", alterarQuantidade);
tabelaProdutos.addEventListener("click", aoClicarNaTabela);

// Mostra os produtos salvos assim que a página abre
listarProdutos();
