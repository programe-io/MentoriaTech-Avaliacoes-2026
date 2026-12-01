const CHAVE_TAREFAS = "gerenciador_tarefas_v1";

let tarefas = JSON.parse(localStorage.getItem(CHAVE_TAREFAS)) || [];
let filtroAtual = "todas";

const formTarefa = document.getElementById("form-tarefa");
const inputTarefa = document.getElementById("input-tarefa");
const selectPrioridade = document.getElementById("select-prioridade");
const listaTarefas = document.getElementById("lista-tarefas");
const contadorEl = document.getElementById("contador");
const limparConcluidasBtn = document.getElementById("limpar-concluidas");
const botoesFiltro = document.querySelectorAll(".filtro");

function salvarTarefas() {
  localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
  renderizar();
}

function atualizarContador() {
  const concluidas = tarefas.filter((t) => t.concluida).length;
  const pendentes = tarefas.length - concluidas;
  contadorEl.textContent = `${pendentes} pendentes · ${concluidas} concluídas`;
}

function alternarConclusao(id) {
  tarefas = tarefas.map((tarefa) =>
    tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
  );
  salvarTarefas();
}

function excluirTarefa(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
  salvarTarefas();
}

function classePrioridade(prioridade) {
  if (prioridade === "Alta") return "prioridade-alta";
  if (prioridade === "Baixa") return "prioridade-baixa";
  return "prioridade-media";
}

function renderizar() {
  atualizarContador();
  listaTarefas.innerHTML = "";

  const filtradas = tarefas.filter((tarefa) => {
    if (filtroAtual === "pendentes") return !tarefa.concluida;
    if (filtroAtual === "concluidas") return tarefa.concluida;
    return true;
  });

  if (filtradas.length === 0) {
    listaTarefas.innerHTML = `<li class="tarefa-item">Nenhuma tarefa por aqui.</li>`;
    return;
  }

  filtradas.forEach((tarefa) => {
    const li = document.createElement("li");
    li.className = `tarefa-item ${tarefa.concluida ? "concluida" : ""}`;

    li.innerHTML = `
      <div class="tarefa-esq">
        <input
          type="checkbox"
          ${tarefa.concluida ? "checked" : ""}
          onchange="alternarConclusao(${tarefa.id})"
        />
        <span class="tarefa-titulo">${tarefa.titulo}</span>
        <span class="badge ${classePrioridade(tarefa.prioridade)}">${tarefa.prioridade}</span>
      </div>
      <button type="button" class="btn-excluir" onclick="excluirTarefa(${tarefa.id})">
        Excluir
      </button>
    `;

    listaTarefas.appendChild(li);
  });
}

formTarefa.addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = inputTarefa.value.trim();
  const prioridade = selectPrioridade.value;

  if (!titulo) return;

  tarefas.unshift({
    id: Date.now(),
    titulo,
    prioridade,
    concluida: false,
  });

  inputTarefa.value = "";
  salvarTarefas();
});

botoesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    filtroAtual = btn.dataset.filtro;
    renderizar();
  });
});

limparConcluidasBtn.addEventListener("click", () => {
  tarefas = tarefas.filter((tarefa) => !tarefa.concluida);
  salvarTarefas();
});

renderizar();