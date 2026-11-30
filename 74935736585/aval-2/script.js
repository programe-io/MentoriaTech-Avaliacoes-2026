const STORAGE_KEY = "task_manager_v1";

const PRIORITY_LABELS = {
  1: "1 - Alta",
  2: "2 - Média",
  3: "3 - Baixa",
};

const state = {
  tasks: loadTasks(),
};

const elements = {
  form: document.getElementById("task-form"),
  code: document.getElementById("code"),
  title: document.getElementById("title"),
  priority: document.getElementById("priority"),
  feedback: document.getElementById("feedback"),
  tbody: document.getElementById("tasks-body"),
  summary: document.getElementById("summary"),
  clearTasks: document.getElementById("clear-tasks"),
};

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
}

function setFeedback(message, type = "success") {
  elements.feedback.textContent = message;
  elements.feedback.className = `feedback ${type}`;
}

function validateTitle(title) {
  const cleanTitle = String(title ?? "").trim();
  if (cleanTitle.length < 5) {
    return { valid: false, error: "O título deve ter no mínimo 5 caracteres." };
  }
  return { valid: true, value: cleanTitle };
}

function validatePriority(priority) {
  const parsed = Number(String(priority ?? "").trim());
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 3) {
    return { valid: false, error: "A prioridade deve ser um número inteiro entre 1 (alta) e 3 (baixa)." };
  }
  return { valid: true, value: parsed };
}

function findTaskIndexByCode(code) {
  const normalized = String(code ?? "").trim().toUpperCase();
  return state.tasks.findIndex((task) => task.code.toUpperCase() === normalized);
}

// 1. Cadastrar uma nova tarefa
function addTask({ code, title, priority }) {
  const cleanCode = String(code ?? "").trim().toUpperCase();
  if (!cleanCode) {
    return { ok: false, error: "Informe o código da tarefa." };
  }

  if (findTaskIndexByCode(cleanCode) !== -1) {
    return { ok: false, error: `Já existe uma tarefa com o código "${cleanCode}".` };
  }

  const titleCheck = validateTitle(title);
  if (!titleCheck.valid) {
    return { ok: false, error: titleCheck.error };
  }

  const priorityCheck = validatePriority(priority);
  if (!priorityCheck.valid) {
    return { ok: false, error: priorityCheck.error };
  }

  const newTask = {
    code: cleanCode,
    title: titleCheck.value,
    priority: priorityCheck.value,
    completed: false,
  };

  state.tasks.push(newTask);
  saveTasks();
  render();
  return { ok: true, message: `Tarefa "${cleanCode}" cadastrada com sucesso.` };
}

// 2. Marcar uma tarefa como concluída
function completeTask(code) {
  const index = findTaskIndexByCode(code);
  if (index === -1) {
    return { ok: false, error: "Tarefa não encontrada." };
  }

  if (state.tasks[index].completed) {
    return { ok: false, error: `A tarefa "${state.tasks[index].code}" já está concluída.` };
  }

  state.tasks[index].completed = true;
  saveTasks();
  render();
  return { ok: true, message: `Tarefa "${state.tasks[index].code}" marcada como concluída.` };
}

// 3. Alterar a prioridade de uma tarefa
function updateTaskPriority(code, newPriority) {
  const index = findTaskIndexByCode(code);
  if (index === -1) {
    return { ok: false, error: "Tarefa não encontrada." };
  }

  const priorityCheck = validatePriority(newPriority);
  if (!priorityCheck.valid) {
    return { ok: false, error: priorityCheck.error };
  }

  state.tasks[index].priority = priorityCheck.value;
  saveTasks();
  render();
  return {
    ok: true,
    message: `Prioridade de "${state.tasks[index].code}" alterada para ${PRIORITY_LABELS[priorityCheck.value]}.`,
  };
}

// 4. Listar as tarefas cadastradas
function render() {
  elements.tbody.innerHTML = "";

  if (state.tasks.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.className = "empty-state";
    td.textContent = "Nenhuma tarefa cadastrada no momento.";
    tr.appendChild(td);
    elements.tbody.appendChild(tr);
    elements.summary.textContent = "0 tarefas · 0 concluídas";
    return;
  }

  let completedCount = 0;

  for (const task of state.tasks) {
    if (task.completed) completedCount += 1;

    const tr = document.createElement("tr");
    if (task.completed) tr.classList.add("task-completed");

    const codeTd = document.createElement("td");
    codeTd.textContent = task.code;

    const titleTd = document.createElement("td");
    titleTd.className = "task-title";
    titleTd.textContent = task.title;

    const priorityTd = document.createElement("td");
    const priorityBadge = document.createElement("span");
    priorityBadge.className = `badge priority-${task.priority}`;
    priorityBadge.textContent = PRIORITY_LABELS[task.priority];
    priorityTd.appendChild(priorityBadge);

    const statusTd = document.createElement("td");
    const statusBadge = document.createElement("span");
    statusBadge.className = `badge ${task.completed ? "status-done" : "status-pending"}`;
    statusBadge.textContent = task.completed ? "Concluída" : "Pendente";
    statusTd.appendChild(statusBadge);

    const actionsTd = document.createElement("td");
    const actionsDiv = document.createElement("div");
    actionsDiv.className = "row-actions";

    const completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.className = "btn btn-sm btn-complete";
    completeBtn.textContent = task.completed ? "Concluída" : "Concluir";
    completeBtn.disabled = task.completed;
    completeBtn.dataset.action = "complete";
    completeBtn.dataset.code = task.code;

    const priorityBtn = document.createElement("button");
    priorityBtn.type = "button";
    priorityBtn.className = "btn btn-sm";
    priorityBtn.textContent = "Prioridade";
    priorityBtn.dataset.action = "priority";
    priorityBtn.dataset.code = task.code;

    actionsDiv.append(completeBtn, priorityBtn);
    actionsTd.appendChild(actionsDiv);

    tr.append(codeTd, titleTd, priorityTd, statusTd, actionsTd);
    elements.tbody.appendChild(tr);
  }

  elements.summary.textContent = `${state.tasks.length} tarefa(s) · ${completedCount} concluída(s)`;
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();

  const result = addTask({
    code: elements.code.value,
    title: elements.title.value,
    priority: elements.priority.value,
  });

  if (!result.ok) {
    setFeedback(result.error, "error");
    return;
  }

  setFeedback(result.message, "success");
  elements.form.reset();
  elements.priority.value = "2";
  elements.code.focus();
});

elements.tbody.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const { action, code } = button.dataset;
  const task = state.tasks.find((item) => item.code === code);
  if (!task) return;

  if (action === "complete") {
    const result = completeTask(code);
    setFeedback(result.ok ? result.message : result.error, result.ok ? "success" : "error");
  }

  if (action === "priority") {
    const input = window.prompt(
      `Nova prioridade para ${task.code} (1 = Alta, 2 = Média, 3 = Baixa):`,
      String(task.priority)
    );
    if (input === null) return;
    const result = updateTaskPriority(code, input);
    setFeedback(result.ok ? result.message : result.error, result.ok ? "success" : "error");
  }
});

elements.clearTasks.addEventListener("click", () => {
  state.tasks = [];
  saveTasks();
  render();
  setFeedback("Tarefas removidas.", "success");
});

render();