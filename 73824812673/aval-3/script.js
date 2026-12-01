let tarefas = [
  { id: 1, texto: "Estudar variáveis e funções", concluida: true },
  { id: 2, texto: "Testar o projeto na pré-visualização", concluida: false }
];

let filtroAtual = "todas";

const formTarefa = document.getElementById("form-tarefa");
const inputTarefa = document.getElementById("input-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");
const resumoProgresso = document.getElementById("resumo-progresso");
const barraProgresso = document.getElementById("barra-progresso");
const botoesFiltro = document.querySelectorAll(".filtro");

function atualizarProgresso() {
  const total = tarefas.length;
  const concluidas = tarefas.filter(t => t.concluida).length;
  const percentagem = total === 0 ? 0 : Math.round((concluidas / total) * 100);

  resumoProgresso.textContent = `${concluidas} de ${total} concluídas (${percentagem}%)`;
  barraProgresso.style.width = `${percentagem}%`;
}

function alternarTarefa(id) {
  tarefas = tarefas.map(t =>
    t.id === id ? { ...t, concluida: !t.concluida } : t
  );
  renderizarTarefas();
}

function removerTarefa(id) {
  tarefas = tarefas.filter(t => t.id !== id);
  renderizarTarefas();
}

function renderizarTarefas() {
  listaTarefas.innerHTML = "";

  const filtradas = tarefas.filter(t => {
    if (filtroAtual === "pendentes") return !t.concluida;
    if (filtroAtual === "concluidas") return t.concluida;
    return true;
  });

  filtradas.forEach(tarefa => {
    const li = document.createElement("li");
    li.className = `tarefa-item ${tarefa.concluida ? "concluida" : ""}`;

    li.innerHTML = `
      <div class="tarefa-esquerda" onclick="alternarTarefa(${tarefa.id})">
        <input type="checkbox" ${tarefa.concluida ? "checked" : ""}>
        <span>${tarefa.texto}</span>
      </div>
      <button class="btn-excluir" onclick="removerTarefa(${tarefa.id})" title="Remover">✕</button>
    `;

    listaTarefas.appendChild(li);
  });

  atualizarProgresso();
}

formTarefa.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const texto = inputTarefa.value.trim();
  if (!texto) return;

  tarefas.push({
    id: Date.now(),
    texto,
    concluida: false
  });

  inputTarefa.value = "";
  renderizarTarefas();
});

botoesFiltro.forEach(botao => {
  botao.addEventListener("click", function () {
    botoesFiltro.forEach(b => b.classList.remove("ativo"));
    this.classList.add("ativo");
    filtroAtual = this.dataset.filtro;
    renderizarTarefas();
  });
});

renderizarTarefas();
