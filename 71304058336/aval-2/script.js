const formTarefa = document.getElementById('form-tarefa');
const inputTarefa = document.getElementById('input-tarefa');
const listaTarefas = document.getElementById('lista-tarefas');
const contadorTarefas = document.getElementById('contador-tarefas');
const btnLimparConcluidas = document.getElementById('limpar-concluidas');
const botoesFiltro = document.querySelectorAll('.filtro-btn');

let tarefas = JSON.parse(localStorage.getItem('minhas_tarefas')) || [];
let filtroAtual = 'todas';

function salvarTarefas() {
  localStorage.setItem('minhas_tarefas', JSON.stringify(tarefas));
}

function renderizarTarefas() {
  listaTarefas.innerHTML = '';

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtroAtual === 'pendentes') return !tarefa.concluida;
    if (filtroAtual === 'concluidas') return tarefa.concluida;
    return true;
  });

  tarefasFiltradas.forEach((tarefa) => {
    const li = document.createElement('li');
    li.className = `tarefa-item ${tarefa.concluida ? 'concluida' : ''}`;

    const span = document.createElement('span');
    span.className = 'tarefa-texto';
    span.textContent = tarefa.texto;
    span.addEventListener('click', () => alternarStatus(tarefa.id));

    const btnExcluir = document.createElement('button');
    btnExcluir.className = 'btn-excluir';
    btnExcluir.textContent = 'Excluir';
    btnExcluir.addEventListener('click', () => excluirTarefa(tarefa.id));

    li.appendChild(span);
    li.appendChild(btnExcluir);
    listaTarefas.appendChild(li);
  });

  atualizarContador();
}

function adicionarTarefa(texto) {
  const novaTarefa = {
    id: Date.now(),
    texto: texto.trim(),
    concluida: false
  };
  tarefas.push(novaTarefa);
  salvarTarefas();
  renderizarTarefas();
}

function alternarStatus(id) {
  tarefas = tarefas.map((tarefa) =>
    tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
  );
  salvarTarefas();
  renderizarTarefas();
}

function excluirTarefa(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
  salvarTarefas();
  renderizarTarefas();
}

function atualizarContador() {
  const pendentes = tarefas.filter((t) => !t.concluida).length;
  contadorTarefas.textContent = `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`;
}

formTarefa.addEventListener('submit', (evento) => {
  evento.preventDefault();
  if (inputTarefa.value.trim() !== '') {
    adicionarTarefa(inputTarefa.value);
    inputTarefa.value = '';
  }
});

botoesFiltro.forEach((botao) => {
  botao.addEventListener('click', () => {
    botoesFiltro.forEach((b) => b.classList.remove('ativo'));
    botao.classList.add('ativo');
    filtroAtual = botao.dataset.filtro;
    renderizarTarefas();
  });
});

btnLimparConcluidas.addEventListener('click', () => {
  tarefas = tarefas.filter((tarefa) => !tarefa.concluida);
  salvarTarefas();
  renderizarTarefas();
});

renderizarTarefas();
