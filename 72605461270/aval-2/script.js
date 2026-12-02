const STORAGE_KEY = "tarefas_app_v1";

const pesoPrioridade = {
  alta: 1,
  media: 2,
  baixa: 3
};

const seedTarefas = [
  {
    id: "t1",
    titulo: "Definir prioridades da sprint",
    categoria: "Trabalho",
    prioridade: "alta",
    prazo: "2026-12-03",
    concluida: false,
    criadaEm: Date.now() - 86400000
  },
  {
    id: "t2",
    titulo: "Ler capítulo sobre índices em bancos relacionais",
    categoria: "Estudos",
    prioridade: "media",
    prazo: "2026-12-01",
    concluida: false,
    criadaEm: Date.now() - 43200000
  },
  {
    id: "t3",
    titulo: "Comprar café e filtros",
    categoria: "Pessoal",
    prioridade: "baixa",
    prazo: "",
    concluida: true,
    criadaEm: Date.now() - 20000000
  }
];

function hojeISO() {
  return new Date().toISOString().slice(0, 10);
}

function loadTarefas() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(seedTarefas);
  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(seedTarefas);
  }
}

let tarefas = loadTarefas();
let filtroStatus = "todas";

function saveTarefas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
}

function isAtrasada(tarefa) {
  return !tarefa.concluida && Boolean(tarefa.prazo) && tarefa.prazo < hojeISO();
}

function getTarefasFiltradas() {
  const termo = document.getElementById("busca").value.trim().toLowerCase();
  const ordem = document.getElementById("ordenacao").value;

  const filtradas = tarefas.filter((t) => {
    if (filtroStatus === "pendentes" && t.concluida) return false;
    if (filtroStatus === "concluidas" && !t.concluida) return false;
    if (!termo) return true;
    return (
      t.titulo.toLowerCase().includes(termo) ||
      t.categoria.toLowerCase().includes(termo)
    );
  });

  return filtradas.sort((a, b) => {
    if (ordem === "prioridade") {
      return pesoPrioridade[a.prioridade] - pesoPrioridade[b.prioridade];
    }
    if (ordem === "recentes") {
      return b.criadaEm - a.criadaEm;
    }
    if (!a.prazo && !b.prazo) return b.criadaEm - a.criadaEm;
    if (!a.prazo) return 1;
    if (!b.prazo) return -1;
    return a.prazo.localeCompare(b.prazo);
  });
}

function renderStats() {
  const pendentes = tarefas.filter((t) => !t.concluida).length;
  const atrasadas = tarefas.filter(isAtrasada).length;
  const concluidas = tarefas.filter((t) => t.concluida).length;

  document.getElementById("stat-pendentes").textContent = pendentes;
  document.getElementById("stat-atrasadas").textContent = atrasadas;
  document.getElementById("stat-concluidas").textContent = concluidas;
}

function renderLista() {
  const lista = document.getElementById("lista-tarefas");
  const itens = getTarefasFiltradas();

  if (!itens.length) {
    lista.innerHTML = `<li class="task-item">Nenhuma tarefa encontrada para o filtro atual.</li>`;
    return;
  }

  lista.innerHTML = itens
    .map((t) => {
      const atrasada = isAtrasada(t);
      return `
        <li class="task-item ${t.concluida ? "concluida" : ""}">
          <div class="task-main">
            <input
              type="checkbox"
              ${t.concluida ? "checked" : ""}
              data-action="toggle"
              data-id="${t.id}"
              aria-label="Marcar tarefa ${t.titulo}"
            />
            <div>
              <div class="task-title">${t.titulo}</div>
              <div class="task-meta">
                <span>${t.categoria}</span>
                <span class="badge prio-${t.prioridade}">${t.prioridade.toUpperCase()}</span>
                <span class="${atrasada ? "atrasada" : ""}">
                  ${t.prazo ? `Prazo: ${t.prazo}${atrasada ? " (Atrasada)" : ""}` : "Sem prazo"}
                </span>
              </div>
            </div>
          </div>
          <button type="button" class="btn-delete" data-action="delete" data-id="${t.id}">
            Excluir
          </button>
        </li>
      `;
    })
    .join("");
}

function render() {
  renderStats();
  renderLista();
}

document.getElementById("form-tarefa").addEventListener("submit", (e) => {
  e.preventDefault();
  const inputTitulo = document.getElementById("titulo");
  const titulo = inputTitulo.value.trim();
  if (!titulo) return;

  tarefas.unshift({
    id: crypto.randomUUID(),
    titulo,
    categoria: document.getElementById("categoria").value,
    prioridade: document.getElementById("prioridade").value,
    prazo: document.getElementById("prazo").value,
    concluida: false,
    criadaEm: Date.now()
  });

  saveTarefas();
  render();
  e.target.reset();
  inputTitulo.focus();
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filtroStatus = btn.dataset.status;
    renderLista();
  });
});

document.getElementById("busca").addEventListener("input", renderLista);
document.getElementById("ordenacao").addEventListener("change", renderLista);

document.getElementById("lista-tarefas").addEventListener("click", (e) => {
  const target = e.target;
  const id = target.dataset.id;
  const action = target.dataset.action;
  if (!id || !action) return;

  if (action === "toggle") {
    tarefas = tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t));
  } else if (action === "delete") {
    tarefas = tarefas.filter((t) => t.id !== id);
  }

  saveTarefas();
  render();
});

document.getElementById("btn-limpar-concluidas").addEventListener("click", () => {
  tarefas = tarefas.filter((t) => !t.concluida);
  saveTarefas();
  render();
});

render();