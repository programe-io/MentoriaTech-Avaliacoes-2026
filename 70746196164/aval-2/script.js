
// Sistema de tarefas
// Cria, conclui, filtra e remove tarefas.

const KEY = 'organizaTarefas';

let tasks = JSON.parse(
  localStorage.getItem(KEY) || '[]'
);

const form = document.getElementById('taskForm');
const list = document.getElementById('taskList');

// Salvar os dados no navegador
function persist() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
  render();
}

// Evitar interpretar texto digitado como HTML
function safe(text) {
  return String(text).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

// Atualizar a tela
function render() {
  const filter = document.getElementById('filter').value;

  const visible = tasks.filter(task =>
    filter === 'all' ||
    (filter === 'done' ? task.done : !task.done)
  );

  list.innerHTML = '';

  visible.forEach(task => {
    const li = document.createElement('li');

    li.className = 'task' +
      (task.done ? ' completed' : '');

    const priorityText = {
      high: 'Alta',
      normal: 'Normal',
      low: 'Baixa'
    }[task.priority];

    const due = task.due
      ? ` • Prazo: ${new Date(task.due + 'T00:00:00').toLocaleDateString('pt-BR')}`
      : '';

    li.innerHTML = `
      <input
        type="checkbox"
        aria-label="Concluir tarefa"
        data-toggle="${task.id}"
        ${task.done ? 'checked' : ''}
      >

      <div class="task-main">
        <div class="task-title">
          ${safe(task.title)}
        </div>

        <div class="meta">
          <span class="priority ${task.priority}">
            ${priorityText}
          </span>

          <span>
            ${due || 'Sem prazo definido'}
          </span>
        </div>
      </div>

      <button
        class="remove"
        data-remove="${task.id}"
        aria-label="Remover tarefa"
      >
        Excluir
      </button>
    `;

    list.appendChild(li);
  });

  document.getElementById('empty').hidden =
    visible.length > 0;

  document.getElementById('total').textContent =
    tasks.length;

  document.getElementById('pending').textContent =
    tasks.filter(task => !task.done).length;

  document.getElementById('done').textContent =
    tasks.filter(task => task.done).length;
}

// Adicionar uma tarefa
form.addEventListener('submit', event => {
  event.preventDefault();

  const title = document.getElementById('taskTitle')
    .value.trim();

  if (!title) return;

  tasks.unshift({
    id: crypto.randomUUID(),
    title: title,
    priority: document.getElementById('priority').value,
    due: document.getElementById('dueDate').value,
    done: false
  });

  form.reset();

  persist();
});

// Concluir ou excluir tarefas
list.addEventListener('click', event => {

  if (event.target.dataset.toggle) {
    const task = tasks.find(
      t => t.id === event.target.dataset.toggle
    );

    task.done = event.target.checked;

    persist();
  }

  if (
    event.target.dataset.remove &&
    confirm('Remover esta tarefa?')
  ) {
    tasks = tasks.filter(
      t => t.id !== event.target.dataset.remove
    );

    persist();
  }
});

// Filtrar tarefas
document.getElementById('filter')
  .addEventListener('change', render);

// Inicializar sistema
render();
