/* Configurações e Referências do DOM */
const CHAVE_TAREFAS = "gerenciador_tarefas";
let tarefas = [];
let filtroAtual = "todas";

const taskForm = document.getElementById("taskForm");
const inputCodigo = document.getElementById("codigo");
const inputTitulo = document.getElementById("titulo");
const selectPrioridade = document.getElementById("prioridade");

const codigoErro = document.getElementById("codigoErro");
const tituloErro = document.getElementById("tituloErro");
const prioridadeErro = document.getElementById("prioridadeErro");

const listaTarefas = document.getElementById("listaTarefas");
const contador = document.getElementById("contador");
const botoesFiltro = document.querySelectorAll(".filtro");
const btnLimparConcluidas = document.getElementById("btnLimparConcluidas");

const NOMES_PRIORIDADE = { 1: "Alta", 2: "Média", 3: "Baixa" };

function lerFormulario() {
  return {
    codigo: inputCodigo.value.trim().toUpperCase(),
    titulo: inputTitulo.value.trim(),
    prioridade: Number(selectPrioridade.value)
  };
}

/* LocalStorage */
function salvarTarefas() {
  localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}

function carregarTarefas() {
  const texto = localStorage.getItem(CHAVE_TAREFAS);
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

/* Validação */
function codigoJaExiste(codigo) {
  return tarefas.some((tarefa) => tarefa.codigo === codigo);
}

function validarDados(dados) {
  const erros = { codigo: "", titulo: "", prioridade: "" };

  if (dados.codigo === "") {
    erros.codigo = "Informe o código.";
  } else if (codigoJaExiste(dados.codigo)) {
    erros.codigo = "Já existe uma tarefa com esse código.";
  }

  if (dados.titulo.length < 3) {
    erros.titulo = "O título deve ter pelo menos 3 letras.";
  }

  if (![1, 2, 3].includes(dados.prioridade)) {
    erros.prioridade = "Selecione a prioridade.";
  }

  return erros;
}

function temErro(erros) {
  return erros.codigo !== "" || erros.titulo !== "" || erros.prioridade !== "";
}

function mostrarErros(erros) {
  codigoErro.textContent = erros.codigo;
  tituloErro.textContent = erros.titulo;
  prioridadeErro.textContent = erros.prioridade;

  inputCodigo.classList.toggle("invalido", erros.codigo !== "");
  inputTitulo.classList.toggle("invalido", erros.titulo !== "");
  selectPrioridade.classList.toggle("invalido", erros.prioridade !== "");
}

function limparErros() {
  mostrarErros({ codigo: "", titulo: "", prioridade: "" });
}

/* Manipulação de Dados */
function adicionarTarefa(dados) {
  tarefas.push({
    codigo: dados.codigo,
    titulo: dados.titulo,
    prioridade: dados.prioridade,
    concluida: false
  });
  salvarTarefas();
}

function buscarTarefa(codigo) {
  return tarefas.find((tarefa) => tarefa.codigo === codigo);
}

function alternarConclusao(codigo) {
  const tarefa = buscarTarefa(codigo);
  if (!tarefa) return;

  tarefa.concluida = !tarefa.concluida;
  salvarTarefas();
  render();
}

function excluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);
  if (!tarefa) return;

  if (!confirm("Excluir a tarefa \"" + tarefa.titulo + "\"?")) return;

  tarefas = tarefas.filter((item) => item.codigo !== codigo);
  salvarTarefas();
  render();
}

function limparConcluidas() {
  const quantidade = tarefas.filter((tarefa) => tarefa.concluida).length;

  if (quantidade === 0) {
    alert("Não há tarefas concluídas para limpar.");
    return;
  }

  if (!confirm("Remover " + quantidade + " tarefa(s) concluída(s)?")) return;

  tarefas = tarefas.filter((tarefa) => !tarefa.concluida);
  salvarTarefas();
  render();
}

/* Filtro e ordenação */
function tarefasVisiveis() {
  let lista = tarefas.filter((tarefa) => {
    if (filtroAtual === "pendentes") return !tarefa.concluida;
    if (filtroAtual === "concluidas") return tarefa.concluida;
    return true;
  });

  // Pendentes primeiro; dentro de cada grupo, da prioridade mais alta para a mais baixa.
  // O sort é estável, então a ordem de cadastro é mantida em caso de empate.
  lista = lista.slice().sort((a, b) => {
    if (a.concluida !== b.concluida) {
      return a.concluida ? 1 : -1;
    }
    return a.prioridade - b.prioridade;
  });

  return lista;
}

/* Renderização */
function criarBadge(texto, classes) {
  const span = document.createElement("span");
  span.classList.add("badge", ...classes);
  span.textContent = texto;
  return span;
}

function criarBotao(texto, classes, acao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.classList.add(...classes);
  botao.textContent = texto;
  botao.dataset.acao = acao;
  return botao;
}

function criarTarefa(tarefa) {
  const article = document.createElement("article");
  article.classList.add("tarefa", "borda-" + tarefa.prioridade);
  if (tarefa.concluida) {
    article.classList.add("concluida");
  }
  article.dataset.codigo = tarefa.codigo;

  const codigo = document.createElement("div");
  codigo.classList.add("codigo");
  codigo.textContent = tarefa.codigo;

  const corpo = document.createElement("div");

  const titulo = document.createElement("div");
  titulo.classList.add("titulo");
  titulo.textContent = tarefa.titulo;

  const info = document.createElement("div");
  info.classList.add("info");
  info.appendChild(
    criarBadge(
      "Prioridade " + NOMES_PRIORIDADE[tarefa.prioridade].toLowerCase(),
      ["prioridade-" + tarefa.prioridade]
    )
  );
  info.appendChild(
    criarBadge(
      tarefa.concluida ? "Concluída" : "Pendente",
      tarefa.concluida ? ["status", "concluida"] : ["status"]
    )
  );

  corpo.appendChild(titulo);
  corpo.appendChild(info);

  const acoes = document.createElement("div");
  acoes.classList.add("acoes");
  if (tarefa.concluida) {
    acoes.appendChild(criarBotao("Reabrir", ["btn-secondary"], "alternar"));
  } else {
    acoes.appendChild(criarBotao("Concluir", ["btn-success"], "alternar"));
  }
  acoes.appendChild(criarBotao("Excluir", ["btn-danger"], "excluir"));

  article.appendChild(codigo);
  article.appendChild(corpo);
  article.appendChild(acoes);

  return article;
}

function textoVazio() {
  if (tarefas.length === 0) return "Nenhuma tarefa cadastrada.";
  if (filtroAtual === "pendentes") return "Nenhuma tarefa pendente. 🎉";
  if (filtroAtual === "concluidas") return "Nenhuma tarefa concluída ainda.";
  return "Nenhuma tarefa cadastrada.";
}

function renderContador() {
  const total = tarefas.length;
  const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length;

  let texto = total + (total === 1 ? " tarefa" : " tarefas");
  if (concluidas > 0) {
    texto += " · " + concluidas + (concluidas === 1 ? " concluída" : " concluídas");
  }
  contador.textContent = texto;
}

function render() {
  listaTarefas.innerHTML = "";

  const lista = tarefasVisiveis();

  if (lista.length === 0) {
    const vazio = document.createElement("div");
    vazio.classList.add("vazio");
    vazio.textContent = textoVazio();
    listaTarefas.appendChild(vazio);
  } else {
    lista.forEach((tarefa) => {
      listaTarefas.appendChild(criarTarefa(tarefa));
    });
  }

  botoesFiltro.forEach((botao) => {
    botao.classList.toggle("ativo", botao.dataset.filtro === filtroAtual);
  });

  renderContador();
}

/* Eventos */
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const dados = lerFormulario();
  const erros = validarDados(dados);

  if (temErro(erros)) {
    mostrarErros(erros);
    return;
  }

  limparErros();
  adicionarTarefa(dados);
  taskForm.reset();
  inputCodigo.focus();
  render();
});

// Some o erro de um campo assim que a pessoa volta a digitar nele
inputCodigo.addEventListener("input", () => {
  codigoErro.textContent = "";
  inputCodigo.classList.remove("invalido");
});
inputTitulo.addEventListener("input", () => {
  tituloErro.textContent = "";
  inputTitulo.classList.remove("invalido");
});
selectPrioridade.addEventListener("change", () => {
  prioridadeErro.textContent = "";
  selectPrioridade.classList.remove("invalido");
});

// Um único listener para os botões de todas as tarefas
listaTarefas.addEventListener("click", (e) => {
  const botao = e.target.closest("button[data-acao]");
  if (!botao) return;

  const codigo = botao.closest(".tarefa").dataset.codigo;

  if (botao.dataset.acao === "alternar") alternarConclusao(codigo);
  if (botao.dataset.acao === "excluir") excluirTarefa(codigo);
});

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtroAtual = botao.dataset.filtro;
    render();
  });
});

btnLimparConcluidas.addEventListener("click", limparConcluidas);

/* Inicialização */
tarefas = carregarTarefas();
render();