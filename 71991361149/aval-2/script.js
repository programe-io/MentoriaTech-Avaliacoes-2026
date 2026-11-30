let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
let filtroAtual = 'todas';

const form = document.getElementById('form-tarefa');
const lista = document.getElementById('lista-tarefas');

function salvarERenderizar() {
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
  renderizarTarefas();
}

function renderizarTarefas() {
  lista.innerHTML = '';

  const tarefasFiltradas = tarefas.filter(t => {
    if (filtroAtual === 'pendentes') return !t.concluida;
    if (filtroAtual === 'concluidas') return t.concluida;
    return true;
  });

  tarefasFiltradas.forEach((tarefa) => {
    const li = document.createElement('li');
    if (tarefa.concluida) li.classList.add('concluida');

    li.innerHTML = `
      <div>
        <input type="checkbox" ${tarefa.concluida ? 'checked' : ''} onchange="alternarStatus(${tarefa.id})">
        <span>${tarefa.titulo}</span>
        <span class="badge ${tarefa.prioridade}">${tarefa.prioridade}</span>
      </div>
      <button class="btn-excluir" onclick="removerTarefa(${tarefa.id})">Excluir</button>
    `;
    lista.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const titulo = document.getElementById('titulo').value;
  const prioridade = document.getElementById('prioridade').value;

  tarefas.push({
    id: Date.now(),
    titulo,
    prioridade,
    concluida: false
  });

  form.reset();
  salvarERenderizar();
});

function alternarStatus(id) {
  tarefas = tarefas.map(t => t.id === id ? { ...t, concluida: !t.concluida } : t);
  salvarERenderizar();
}

function removerTarefa(id) {
  tarefas = tarefas.filter(t => t.id !== id);
  salvarERenderizar();
}

function filtrar(tipo) {
  filtroAtual = tipo;
  document.querySelectorAll('.filtros button').forEach(btn => btn.classList.remove('ativo'));
  document.getElementById(`btn-${tipo}`).classList.add('ativo');
  renderizarTarefas();
}

renderizarTarefas();
