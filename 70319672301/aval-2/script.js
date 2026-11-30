const tarefas = [];
let proximoCodigo = 1;

const form = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('titulo');
const selectPrioridade = document.getElementById('prioridade');
const listaTarefas = document.getElementById('lista-tarefas');
const mensagemErro = document.getElementById('mensagem-erro');

// Evento de envio do formulário (Cadastrar Tarefa)
form.addEventListener('submit', function(event) {
  event.preventDefault();
  mensagemErro.textContent = '';

  const titulo = inputTitulo.value.trim();
  const prioridade = Number(selectPrioridade.value);

  // Regra 1: Título com no mínimo 5 caracteres
  if (titulo.length < 5) {
    mensagemErro.textContent = 'Erro: O título deve ter no mínimo 5 caracteres.';
    return;
  }

  // Regra 2: Prioridade entre 1 e 3
  if (![1, 2, 3].includes(prioridade)) {
    mensagemErro.textContent = 'Erro: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).';
    return;
  }

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: titulo,
    prioridade: prioridade,
    concluida: false
  };

  tarefas.push(novaTarefa);
  inputTitulo.value = '';
  renderizarTarefas();
});

// Listar as tarefas na tela
function renderizarTarefas() {
  listaTarefas.innerHTML = '';

  tarefas.forEach(tarefa => {
    const li = document.createElement('li');
    li.className = `tarefa-item ${tarefa.concluida ? 'concluida' : ''}`;

    li.innerHTML = `
      <div class="info">
        <strong>#${tarefa.codigo}</strong> - ${tarefa.titulo}
      </div>
      <div class="acoes">
        <select onchange="alterarPrioridade(${tarefa.codigo}, this.value)">
          <option value="1" ${tarefa.prioridade === 1 ? 'selected' : ''}>1 - Alta</option>
          <option value="2" ${tarefa.prioridade === 2 ? 'selected' : ''}>2 - Média</option>
          <option value="3" ${tarefa.prioridade === 3 ? 'selected' : ''}>3 - Baixa</option>
        </select>
        ${!tarefa.concluida 
          ? `<button class="btn-concluir" onclick="concluirTarefa(${tarefa.codigo})">Concluir</button>` 
          : '<span>Concluída</span>'}
      </div>
    `;

    listaTarefas.appendChild(li);
  });
}

// Marcar tarefa como concluída
function concluirTarefa(codigo) {
  const tarefa = tarefas.find(t => t.codigo === codigo);
  if (tarefa) {
    tarefa.concluida = true;
    renderizarTarefas();
  }
}

// Alterar prioridade de uma tarefa
function alterarPrioridade(codigo, novaPrioridade) {
  const prioridadeNum = Number(novaPrioridade);
  
  if (![1, 2, 3].includes(prioridadeNum)) {
    mensagemErro.textContent = 'Erro: Prioridade inválida.';
    return;
  }

  const tarefa = tarefas.find(t => t.codigo === codigo);
  if (tarefa) {
    tarefa.prioridade = prioridadeNum;
    renderizarTarefas();
  }
}
