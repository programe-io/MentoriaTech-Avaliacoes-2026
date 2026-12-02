const tarefas = [];
let proximoCodigo = 0;

function validarDadosDaTarefa(titulo, prioridade) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    throw new Error("O título da tarefa deve ter no mínimo 5 caracteres.");
  }

  if (typeof prioridade !== "number" || Number.isNaN(prioridade) || prioridade < 1 || prioridade > 3) {
    throw new Error("A prioridade deve estar entre 1 e 3 (1 = alta, 3 = baixa).");
  }
}

function buscarTarefa(codigo) {
  const tarefaEncontrada = tarefas.find((tarefa) => tarefa.codigo === codigo);

  if (!tarefaEncontrada) {
    throw new Error(`Tarefa com código ${codigo} não encontrada.`);
  }

  return tarefaEncontrada;
}

function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  proximoCodigo += 1;

  const novaTarefa = {
    codigo: proximoCodigo,
    titulo: titulo.trim(),
    prioridade,
    status: true
  };

  tarefas.push(novaTarefa);
  return novaTarefa;
}

function listarTarefas() {
  return tarefas;
}

function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);

  if (!tarefa.status) {
    throw new Error(`A tarefa #${codigo} já foi concluída.`);
  }

  tarefa.status = false;
  return tarefa;
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

  tarefa.prioridade = novaPrioridade;
  return tarefa;
}

// --- Integração com o DOM ---
const formTarefa = document.getElementById("form-tarefa");
const inputTitulo = document.getElementById("titulo");
const selectPrioridade = document.getElementById("prioridade");
const listaTarefasEl = document.getElementById("lista-tarefas");
const contadorTarefasEl = document.getElementById("contador-tarefas");
const feedbackEl = document.getElementById("mensagem-feedback");

function mostrarFeedback(texto, tipo) {
  feedbackEl.textContent = texto;
  feedbackEl.className = `feedback ${tipo}`;
}

function renderizarTarefas() {
  const todas = listarTarefas();
  listaTarefasEl.innerHTML = "";
  contadorTarefasEl.textContent = `${todas.length} ${todas.length === 1 ? "tarefa" : "tarefas"}`;

  for (const tarefa of todas) {
    const li = document.createElement("li");
    li.className = `tarefa-item ${!tarefa.status ? "concluida" : ""}`;

    const infoDiv = document.createElement("div");
    infoDiv.className = "tarefa-info";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = `#${tarefa.codigo} • Prioridade ${tarefa.prioridade} • ${
      tarefa.status ? "Em andamento" : "Concluída"
    }`;

    const tituloSpan = document.createElement("span");
    tituloSpan.className = "tarefa-titulo";
    tituloSpan.textContent = tarefa.titulo;

    infoDiv.append(badge, tituloSpan);

    const acoesDiv = document.createElement("div");
    acoesDiv.className = "tarefa-acoes";

    const selectNovaPrio = document.createElement("select");
    selectNovaPrio.setAttribute("aria-label", `Alterar prioridade da tarefa ${tarefa.titulo}`);
    [1, 2, 3].forEach((valor) => {
      const option = document.createElement("option");
      option.value = String(valor);
      option.textContent = `P${valor}`;
      if (tarefa.prioridade === valor) option.selected = true;
      selectNovaPrio.appendChild(option);
    });

    selectNovaPrio.addEventListener("change", () => {
      try {
        alterarPrioridade(tarefa.codigo, Number(selectNovaPrio.value));
        mostrarFeedback(`Prioridade da tarefa #${tarefa.codigo} atualizada.`, "sucesso");
        renderizarTarefas();
      } catch (erro) {
        mostrarFeedback(erro.message, "erro");
      }
    });

    const btnConcluir = document.createElement("button");
    btnConcluir.type = "button";
    btnConcluir.className = "btn-concluir";
    btnConcluir.textContent = tarefa.status ? "Concluir" : "Concluída";
    btnConcluir.disabled = !tarefa.status;

    btnConcluir.addEventListener("click", () => {
      try {
        concluirTarefa(tarefa.codigo);
        mostrarFeedback(`Tarefa #${tarefa.codigo} marcada como concluída.`, "sucesso");
        renderizarTarefas();
      } catch (erro) {
        mostrarFeedback(erro.message, "erro");
      }
    });

    acoesDiv.append(selectNovaPrio, btnConcluir);
    li.append(infoDiv, acoesDiv);
    listaTarefasEl.appendChild(li);
  }
}

formTarefa.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    const titulo = inputTitulo.value;
    const prioridade = Number(selectPrioridade.value);
    cadastrarTarefa(titulo, prioridade);

    inputTitulo.value = "";
    selectPrioridade.value = "2";
    mostrarFeedback("Tarefa cadastrada com sucesso!", "sucesso");
    renderizarTarefas();
  } catch (erro) {
    mostrarFeedback(erro.message, "erro");
  }
});

renderizarTarefas();