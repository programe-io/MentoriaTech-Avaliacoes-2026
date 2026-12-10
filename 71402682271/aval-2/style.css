
// ======================================
// TASKTECH - GERENCIADOR DE TAREFAS
// ======================================

// Carregar tarefas salvas
let tarefas = JSON.parse(localStorage.getItem("tasktech_tarefas")) || [];

// Elementos
const form = document.getElementById("taskForm");
const tabela = document.getElementById("taskTable");
const pesquisa = document.getElementById("searchInput");
const filtroStatus = document.getElementById("filterStatus");

// Salvar tarefas no navegador
function salvarTarefas() {
  localStorage.setItem("tasktech_tarefas", JSON.stringify(tarefas));
}

// Proteger textos exibidos na tabela
function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

// Retornar nome da prioridade
function nomePrioridade(prioridade) {
  const nomes = {
    1: "Alta",
    2: "Média",
    3: "Baixa"
  };

  return nomes[prioridade];
}

// Atualizar indicadores
function atualizarPainel() {
  const total = tarefas.length;

  const concluidas = tarefas.filter(
    tarefa => tarefa.concluida
  ).length;

  const pendentes = total - concluidas;

  document.getElementById("totalTasks").textContent = total;
  document.getElementById("pendingTasks").textContent = pendentes;
  document.getElementById("completedTasks").textContent = concluidas;
}

// Listar tarefas
function listarTarefas() {
  tabela.innerHTML = "";

  const termo = pesquisa.value.toLowerCase();
  const status = filtroStatus.value;

  const filtradas = tarefas.filter(tarefa => {
    const combinaPesquisa =
      tarefa.codigo.toLowerCase().includes(termo) ||
      tarefa.titulo.toLowerCase().includes(termo);

    const combinaStatus =
      status === "todas" ||
      (status === "pendente" && !tarefa.concluida) ||
      (status === "concluida" && tarefa.concluida);

    return combinaPesquisa && combinaStatus;
  });

  if (filtradas.length === 0) {
    tabela.innerHTML = `
      <tr>
        <td colspan="5" class="empty">
          ${tarefas.length === 0
            ? "Nenhuma tarefa cadastrada."
            : "Nenhuma tarefa encontrada."}
        </td>
      </tr>
    `;
    return;
  }

  filtradas.forEach(tarefa => {
    const linha = document.createElement("tr");

    if (tarefa.concluida) {
      linha.classList.add("completed-row");
    }

    const classePrioridade = {
      1: "priority-high",
      2: "priority-medium",
      3: "priority-low"
    };

    linha.innerHTML = `
      <td>${escaparHTML(tarefa.codigo)}</td>

      <td>${escaparHTML(tarefa.titulo)}</td>

      <td>
        <span class="priority ${classePrioridade[tarefa.prioridade]}">
          ${nomePrioridade(tarefa.prioridade)}
        </span>
      </td>

      <td>
        <span class="status-badge ${
          tarefa.concluida ? "status-done" : "status-pending"
        }">
          ${tarefa.concluida ? "Concluída" : "Pendente"}
        </span>
      </td>

      <td>
        <div class="action-buttons">

          <button
            class="action-btn complete-btn"
            data-action="concluir"
            data-code="${escaparHTML(tarefa.codigo)}">
            ${tarefa.concluida ? "Reabrir" : "Concluir"}
          </button>

          <button
            class="action-btn priority-btn"
            data-action="prioridade"
            data-code="${escaparHTML(tarefa.codigo)}">
            Prioridade
          </button>

        </div>
      </td>
    `;

    tabela.appendChild(linha);
  });
}

// Atualizar sistema
function atualizarSistema() {
  salvarTarefas();
  atualizarPainel();
  listarTarefas();
}

// ======================================
// CADASTRAR NOVA TAREFA
// ======================================

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const codigo = document.getElementById("taskCode").value.trim();
  const titulo = document.getElementById("taskTitle").value.trim();
  const prioridade = Number(
    document.getElementById("taskPriority").value
  );

  // Validar código
  if (!codigo) {
    alert("Informe o código da tarefa!");
    return;
  }

  // Validar título
  if (titulo.length < 5) {
    alert("O título precisa ter no mínimo 5 caracteres!");
    return;
  }

  // Validar prioridade
  if (![1, 2, 3].includes(prioridade)) {
    alert("A prioridade deve ser 1, 2 ou 3!");
    return;
  }

  // Verificar código duplicado
  const existe = tarefas.some(
    tarefa => tarefa.codigo.toLowerCase() === codigo.toLowerCase()
  );

  if (existe) {
    alert("Já existe uma tarefa com esse código!");
    return;
  }

  // Criar tarefa
  const novaTarefa = {
    codigo: codigo,
    titulo: titulo,
    prioridade: prioridade,
    concluida: false
  };

  tarefas.push(novaTarefa);

  atualizarSistema();

  form.reset();

  alert("Tarefa cadastrada com sucesso!");
});

// ======================================
// CONCLUIR E ALTERAR PRIORIDADE
// ======================================

tabela.addEventListener("click", function(event) {
  const botao = event.target.closest("button[data-action]");

  if (!botao) return;

  const codigo = botao.dataset.code;
  const acao = botao.dataset.action;

  const tarefa = tarefas.find(
    item => item.codigo === codigo
  );

  if (!tarefa) return;

  // Marcar como concluída ou reabrir
  if (acao === "concluir") {
    tarefa.concluida = !tarefa.concluida;

    atualizarSistema();

    alert(
      tarefa.concluida
        ? "Tarefa marcada como concluída!"
        : "Tarefa reaberta!"
    );
  }

  // Alterar prioridade
  if (acao === "prioridade") {
    const novaPrioridade = prompt(
      "ALTERAR PRIORIDADE\n\n" +
      "1 - Alta\n" +
      "2 - Média\n" +
      "3 - Baixa\n\n" +
      "Digite a nova prioridade:",
      tarefa.prioridade
    );

    if (novaPrioridade === null) return;

    const prioridade = Number(novaPrioridade.trim());

    if (!Number.isInteger(prioridade) ||
        ![1, 2, 3].includes(prioridade)) {
      alert("Prioridade inválida! Escolha 1, 2 ou 3.");
      return;
    }

    tarefa.prioridade = prioridade;

    atualizarSistema();

    alert("Prioridade alterada com sucesso!");
  }
});

// ======================================
// PESQUISA E FILTROS
// ======================================

pesquisa.addEventListener("input", listarTarefas);

filtroStatus.addEventListener("change", listarTarefas);

// ======================================
// DATA ATUAL
// ======================================

document.getElementById("currentDate").textContent =
  new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

// ======================================
// INICIAR SISTEMA
// ======================================

atualizarSistema();

console.log("TaskTech iniciado com sucesso!");
