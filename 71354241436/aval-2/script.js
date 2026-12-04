/* Configurações e Referências do DOM */
const CHAVE_TAREFAS = "gerenciador_tarefas";
let tarefas = [];

const taskForm = document.getElementById("taskForm");
const inputCodigo = document.getElementById("codigo");
const inputTitulo = document.getElementById("titulo");
const selectPrioridade = document.getElementById("prioridade");
const codigoErro = document.getElementById("codigoErro");
const tituloErro = document.getElementById("tituloErro");
const prioridadeErro = document.getElementById("prioridadeErro");
const contador = document.getElementById("contador");
const listaTarefas = document.getElementById("listaTarefas");

const NOMES_PRIORIDADE = {
  1: "Alta",
  2: "Média",
  3: "Baixa"
};

/* Leitura do formulário */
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

function tarefaValida(item) {
  return (
    item !== null &&
    typeof item === "object" &&
    typeof item.id === "number" &&
    typeof item.codigo === "string" &&
    typeof item.titulo === "string" &&
    [1, 2, 3].includes(item.prioridade) &&
    typeof item.concluida === "boolean"
  );
}

function carregarTarefas() {
  const texto = localStorage.getItem(CHAVE_TAREFAS);
  if (texto === null) {
    return [];
  }
  try {
    const dados = JSON.parse(texto);
    if (Array.isArray(dados)) {
      return dados.filter(tarefaValida);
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
  const erros = {};

  if (dados.codigo === "") {
    erros.codigo = "Informe um código.";
  } else if (codigoJaExiste(dados.codigo)) {
    erros.codigo = "Esse código já está em uso.";
  }

  if (dados.titulo.length < 3) {
    erros.titulo = "O título precisa ter pelo menos 3 letras.";
  }

  if (![1, 2, 3].includes(dados.prioridade)) {
    erros.prioridade = "Escolha uma prioridade.";
  }

  return erros;
}

function mostrarErros(erros) {
  codigoErro.textContent = erros.codigo || "";
  tituloErro.textContent = erros.titulo || "";
  prioridadeErro.textContent = erros.prioridade || "";
}

function limparErros() {
  mostrarErros({});
}

/* Manipulação de dados */
function adicionarTarefa(dados) {
  tarefas.push({
    id: Date.now(),
    codigo: dados.codigo,
    titulo: dados.titulo,
    prioridade: dados.prioridade,
    concluida: false
  });
  salvarTarefas();
}

function alternarConclusao(id) {
  const tarefa = tarefas.find((item) => item.id === id);
  if (tarefa) {
    tarefa.concluida = !tarefa.concluida;
    salvarTarefas();
  }
}

function removerTarefa(id) {
  tarefas = tarefas.filter((item) => item.id !== id);
  salvarTarefas();
}

/* Pendentes primeiro, depois por prioridade (1 = alta) e por ordem de cadastro */
function ordenarTarefas(lista) {
  return lista.slice().sort((a, b) => {
    if (a.concluida !== b.concluida) {
      return a.concluida ? 1 : -1;
    }
    if (a.prioridade !== b.prioridade) {
      return a.prioridade - b.prioridade;
    }
    return a.id - b.id;
  });
}

/* Renderização */
function criarElemento(tag, classes, texto) {
  const elemento = document.createElement(tag);
  if (classes) {
    elemento.className = classes;
  }
  if (texto !== undefined) {
    elemento.textContent = texto;
  }
  return elemento;
}

function criarBotao(texto, classes, acao) {
  const botao = criarElemento("button", classes, texto);
  botao.type = "button";
  botao.dataset.acao = acao;
  return botao;
}

function criarCartao(tarefa) {
  const cartao = criarElemento(
    "article",
    "tarefa prioridade-borda-" + tarefa.prioridade + (tarefa.concluida ? " concluida" : "")
  );
  cartao.dataset.id = tarefa.id;

  cartao.appendChild(criarElemento("span", "codigo", tarefa.codigo));

  const corpo = criarElemento("div", "corpo");
  corpo.appendChild(criarElemento("p", "titulo", tarefa.titulo));

  const info = criarElemento("div", "info");
  info.appendChild(
    criarElemento(
      "span",
      "badge prioridade-" + tarefa.prioridade,
      "Prioridade " + NOMES_PRIORIDADE[tarefa.prioridade]
    )
  );
  info.appendChild(
    criarElemento(
      "span",
      "badge status" + (tarefa.concluida ? " concluida" : ""),
      tarefa.concluida ? "Concluída" : "Pendente"
    )
  );
  corpo.appendChild(info);
  cartao.appendChild(corpo);

  const acoes = criarElemento("div", "acoes");
  if (tarefa.concluida) {
    acoes.appendChild(criarBotao("Reabrir", "btn-secondary", "alternar"));
  } else {
    acoes.appendChild(criarBotao("Concluir", "btn-success", "alternar"));
  }
  acoes.appendChild(criarBotao("Excluir", "btn-danger", "remover"));
  cartao.appendChild(acoes);

  return cartao;
}

function atualizarContador() {
  const total = tarefas.length;
  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length;

  if (total === 0) {
    contador.textContent = "0 tarefas";
    return;
  }

  const palavra = total === 1 ? "tarefa" : "tarefas";
  const textoPendentes = pendentes === 1 ? "1 pendente" : pendentes + " pendentes";
  contador.textContent = total + " " + palavra + " · " + textoPendentes;
}

function render() {
  listaTarefas.innerHTML = "";

  if (tarefas.length === 0) {
    listaTarefas.appendChild(criarElemento("div", "vazio", "Nenhuma tarefa cadastrada."));
  } else {
    ordenarTarefas(tarefas).forEach((tarefa) => {
      listaTarefas.appendChild(criarCartao(tarefa));
    });
  }

  atualizarContador();
}

/* Eventos */
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const dados = lerFormulario();
  const erros = validarDados(dados);

  if (Object.keys(erros).length > 0) {
    mostrarErros(erros);
    return;
  }

  limparErros();
  adicionarTarefa(dados);
  taskForm.reset();
  inputCodigo.focus();
  render();
});

inputCodigo.addEventListener("input", () => {
  codigoErro.textContent = "";
});

inputTitulo.addEventListener("input", () => {
  tituloErro.textContent = "";
});

selectPrioridade.addEventListener("change", () => {
  prioridadeErro.textContent = "";
});

listaTarefas.addEventListener("click", (e) => {
  const botao = e.target.closest("button[data-acao]");
  if (!botao) {
    return;
  }

  const cartao = botao.closest(".tarefa");
  const id = Number(cartao.dataset.id);

  if (botao.dataset.acao === "alternar") {
    alternarConclusao(id);
    render();
  }

  if (botao.dataset.acao === "remover") {
    const tarefa = tarefas.find((item) => item.id === id);
    const nome = tarefa ? tarefa.codigo + " - " + tarefa.titulo : "esta tarefa";
    if (confirm('Excluir "' + nome + '"?')) {
      removerTarefa(id);
      render();
    }
  }
});

/* Inicialização */
tarefas = carregarTarefas();
render();