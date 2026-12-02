let tarefas = [];
let proximoCodigo = 1;

const form = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('titulo');
const selectPrioridade = document.getElementById('prioridade');
const listaTarefas = document.getElementById('lista-tarefas');
const msgErro = document.getElementById('mensagem-erro');

function exibirErro(mensagem) {
  msgErro.textContent = mensagem;
  msgErro.classList.remove('oculto');
}

function limparErro() {
  msgErro.textContent = '';
  msgErro.classList.add('oculto');
}

// 1. Cadastrar nova tarefa
function cadastrarTarefa(titulo, prioridade) {
  const tituloLimpo = titulo.trim();
  const prioNum = Number(prioridade);

  if (tituloLimpo.length < 5) {
    exibirErro('Erro: O título deve ter no mínimo 5 caracteres.');
    return false;
  }

  if (![1, 2, 3].includes(prioNum)) {
    exibirErro('Erro: A prioridade deve ser entre 1 (alta) e 3 (baixa).');
    return false;
  }

  limparErro();

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: tituloLimpo,
    prioridade: prioNum,
    concluida: false
  };

  tarefas.push(novaTarefa);
  listarTarefas();
  return true;
}

// 2. Listar as tarefas cadastradas
function listarTarefas() {
  listaTarefas.innerHTML = '';

  if (tarefas.length === 0) {
    listaTarefas.innerHTML = '<p style="color: #64748b; text-align: center;">Nenhuma tarefa cadastrada.</p>';
    return;
  }

  tarefas.forEach((tarefa) => {
    const li = document.createElement('li');
    li.className = `tarefa-item badge-${tarefa.prioridade} ${tarefa.concluida ? 'concluida' : ''}`;

    li.innerHTML = `
      <div class="tarefa-info">
        <span class="tarefa-codigo">#${tarefa.codigo} • ${tarefa.concluida ? 'Concluída' : 'Pendente'}</span>
        <span class="tarefa-titulo">${tarefa.titulo}</span>
      </div>

      <div class="tarefa-acoes">
        <select class="select-prioridade" onchange="alterarPrioridade(${tarefa.codigo}, this.value)">
          <option value="1" ${tarefa.prioridade === 1 ? 'selected' : ''}>1 - Alta</option>
          <option value="2" ${tarefa.prioridade === 2 ? 'selected' : ''}>2 - Média</option>
          <option value="3" ${tarefa.prioridade === 3 ? 'selected' : ''}>3 - Baixa</option>
        </select>

        <button 
          class="btn-concluir" 
          onclick="marcarComoConcluida(${tarefa.codigo})"
          ${tarefa.concluida ? 'disabled' : ''}
        >
          ${tarefa.concluida ? 'Concluída' : 'Concluir'}
        </button>
      </div>
    `;

    listaTarefas.appendChild(li);
  });
}

// 3. Marcar uma tarefa como concluída
function marcarComoConcluida(codigo) {
  const tarefa = tarefas.find(t => t.codigo === codigo);
  if (tarefa) {
    tarefa.concluida = true;
    listarTarefas();
  }
}

// 4. Alterar a prioridade de uma tarefa
function alterarPrioridade(codigo, novaPrioridade) {
  const prioNum = Number(novaPrioridade);

  if (![1, 2, 3].includes(prioNum)) {
    exibirErro('Erro: Prioridade inválida. Escolha entre 1 e 3.');
    return;
  }

  const tarefa = tarefas.find(t => t.codigo === codigo);
  if (tarefa) {
    limparErro();
    tarefa.prioridade = prioNum;
    listarTarefas();
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const sucesso = cadastrarTarefa(inputTitulo.value, selectPrioridade.value);
  if (sucesso) {
    inputTitulo.value = '';
    selectPrioridade.value = '2';
  }
});

// Renderização inicial
listarTarefas();
