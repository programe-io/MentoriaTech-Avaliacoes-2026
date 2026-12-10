let tarefas = [];
let proximoCodigo = 1;

const formTarefa = document.getElementById("formTarefa");
const tituloInput = document.getElementById("tituloInput");
const prioridadeInput = document.getElementById("prioridadeInput");
const mensagemEl = document.getElementById("mensagem");
const listaTarefasEl = document.getElementById("listaTarefas");

function mostrarMensagem(texto, tipo = "sucesso") {
  mensagemEl.textContent = texto;
  mensagemEl.className = `mensagem ${tipo}`;
}

function validarTitulo(titulo) {
  return typeof titulo === "string" && titulo.trim().length >= 5;
}

function validarPrioridade(prioridade) {
  const num = Number(prioridade);
  return Number.isInteger(num) && num >= 1 && num <= 3;
}

function cadastrarTarefa(titulo, prioridade) {
  const tituloLimpo = titulo.trim();
  const prioNum = Number(prioridade);

  if (!validarTitulo(tituloLimpo)) {
    mostrarMensagem("Erro: o título deve ter no mínimo 5 caracteres.", "erro");
    return;
  }

  if (!validarPrioridade(prioNum)) {
    mostrarMensagem("Erro: a prioridade deve ser um valor entre 1 (alta) e 3 (baixa).", "erro");
    return;
  }

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: tituloLimpo,
    prioridade: prioNum,
    concluida: false
  };

  tarefas.push(novaTarefa);
  mostrarMensagem("Tarefa cadastrada com sucesso!", "sucesso");
  listarTarefas();
}

function marcarComoConcluida(codigo) {
  const tarefa = tarefas.find((t) => t.codigo === codigo);
  if (!tarefa) {
    mostrarMensagem("Erro: tarefa não encontrada.", "erro");
    return;
  }

  tarefa.concluida = true;
  mostrarMensagem(`Tarefa #${codigo} marcada como concluída!`, "sucesso");
  listarTarefas();
}

function alterarPrioridade(codigo, novaPrioridade) {
  const prioNum = Number(novaPrioridade);
  if (!validarPrioridade(prioNum)) {
    mostrarMensagem("Erro: a prioridade deve ser um valor entre 1 (alta) e 3 (baixa).", "erro");
    listarTarefas();
    return;
  }

  const tarefa = tarefas.find((t) => t.codigo === codigo);
  if (!tarefa) {
    mostrarMensagem("Erro: tarefa não encontrada.", "erro");
    return;
  }

  tarefa.prioridade = prioNum;
  mostrarMensagem(`Prioridade da tarefa #${codigo} alterada para ${prioNum}.`, "sucesso");
  listarTarefas();
}

function textoPrioridade(prioridade) {
  if (prioridade === 1) return "1 (Alta)";
  if (prioridade === 2) return "2 (Média)";
  return "3 (Baixa)";
}

function listarTarefas() {
  listaTarefasEl.innerHTML = "";

  if (tarefas.length === 0) {
    listaTarefasEl.innerHTML = "<p>Nenhuma tarefa cadastrada ainda.</p>";
    return;
  }

  tarefas.forEach((tarefa) => {
    const divTarefa = document.createElement("div");
    divTarefa.className = `tarefa ${tarefa.concluida ? "concluida" : ""}`;

    divTarefa.innerHTML = `
      <div class="info-tarefa">
        <span class="codigo">Código: #${tarefa.codigo}</span>
        <span class="titulo-tarefa">${escaparHTML(tarefa.titulo)}</span>
        <span class="status">
          Status: ${tarefa.concluida ? "Concluída" : "Pendente"} | Prioridade: ${textoPrioridade(tarefa.prioridade)}
        </span>
      </div>
      <div class="acoes">
        <select
          class="select-prioridade"
          aria-label="Alterar prioridade"
          onchange="alterarPrioridade(${tarefa.codigo}, this.value)"
        >
          <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>Prioridade 1 (Alta)</option>
          <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>Prioridade 2 (Média)</option>
          <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>Prioridade 3 (Baixa)</option>
        </select>
        <button
          class="btn-concluir"
          ${tarefa.concluida ? "disabled" : ""}
          onclick="marcarComoConcluida(${tarefa.codigo})"
        >
          ${tarefa.concluida ? "Concluída" : "Concluir"}
        </button>
      </div>
    `;

    listaTarefasEl.appendChild(divTarefa);
  });
}

function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

formTarefa.addEventListener("submit", (e) => {
  e.preventDefault();
  cadastrarTarefa(tituloInput.value, prioridadeInput.value);
  tituloInput.value = "";
  prioridadeInput.value = "2";
  tituloInput.focus();
});

listarTarefas();