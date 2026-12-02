const form = document.getElementById('form-tarefa');
const inputTarefa = document.getElementById('input-tarefa');
const listaTarefas = document.getElementById('lista-tarefas');
const contador = document.getElementById('contador');
const btnLimpar = document.getElementById('btn-limpar');

function atualizarContador() {
  const totalPendentes = document.querySelectorAll('.item-tarefa:not(.concluida)').length;
  contador.textContent = totalPendentes === 1 
    ? '1 tarefa pendente' 
    : `${totalPendentes} tarefas pendentes`;
}

function criarItemTarefa(texto) {
  const li = document.createElement('li');
  li.className = 'item-tarefa';

  const span = document.createElement('span');
  span.textContent = texto;
  span.title = 'Clique para marcar como concluída';
  span.addEventListener('click', () => {
    li.classList.toggle('concluida');
    atualizarContador();
  });

  const btnRemover = document.createElement('button');
  btnRemover.textContent = 'Excluir';
  btnRemover.className = 'btn-remover';
  btnRemover.addEventListener('click', () => {
    li.remove();
    atualizarContador();
  });

  li.appendChild(span);
  li.appendChild(btnRemover);
  listaTarefas.appendChild(li);
  atualizarContador();
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const texto = inputTarefa.value.trim();

  if (texto !== '') {
    criarItemTarefa(texto);
    inputTarefa.value = '';
    inputTarefa.focus();
  }
});

btnLimpar.addEventListener('click', () => {
  const concluidas = document.querySelectorAll('.item-tarefa.concluida');
  concluidas.forEach((item) => item.remove());
  atualizarContador();
});

// Tarefas iniciais de exemplo
criarItemTarefa('Revisar código HTML, CSS e JavaScript');
criarItemTarefa('Publicar atividade na plataforma de mentorias');