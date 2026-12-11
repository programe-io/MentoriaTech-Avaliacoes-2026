let tarefas = [];
let codigoAtual = 1;

const form = document.getElementById('formTarefa');
const lista = document.getElementById('listaTarefas');
const mensagem = document.getElementById('mensagem');

// Cadastrar
form.addEventListener('submit', function(event) {
  event.preventDefault();

  const titulo = document.getElementById('titulo').value.trim();
  const prioridade = Number(document.getElementById('prioridade').value);

  if (titulo.length < 5) {
    mensagem.textContent = 'O título deve ter no mínimo 5 caracteres!';
    return;
  }
  if (prioridade < 1 || prioridade > 3) {
    mensagem.textContent = 'A prioridade deve ser entre 1 (alta) e 3 (baixa)!';
    return;
  }

  tarefas.push({
    codigo: codigoAtual++,
    titulo: titulo,
    prioridade: prioridade,
    concluida: false
  });

  mensagem.textContent = '';
  form.reset();
  listarTarefas();
});

// Listar
function listarTarefas() {
  lista.innerHTML = '';

  if (tarefas.length === 0) {
    lista.innerHTML = '<p style="text-align:center">Nenhuma tarefa cadastrada.</p>';
    return;
  }

  tarefas.forEach(function(tarefa) {
    const div = document.createElement('div');
    div.className = 'tarefa' + (tarefa.concluida ? ' concluida' : '');

    div.innerHTML = `
      <span>
        <strong>#${tarefa.codigo}</strong> - ${tarefa.titulo}<br>
        Prioridade: ${tarefa.prioridade} | Status: ${tarefa.concluida ? 'Concluída' : 'Pendente'}
      </span>
      <span class="acoes">
        <button class="btn-concluir" onclick="marcarConcluida(${tarefa.codigo})">Concluir</button>
        <button class="btn-prioridade" onclick="alterarPrioridade(${tarefa.codigo})">Prioridade</button>
        <button class="btn-excluir" onclick="excluirTarefa(${tarefa.codigo})">Excluir</button>
      </span>
    `;
    lista.appendChild(div);
  });
}

// Marcar como concluída
function marcarConcluida(codigo) {
  const tarefa = tarefas.find(t => t.codigo === codigo);
  if (tarefa) {
    tarefa.concluida = true;
    listarTarefas();
  }
}

// Alterar prioridade
function alterarPrioridade(codigo) {
  const tarefa = tarefas.find(t => t.codigo === codigo);
  if (!tarefa) return;

  const nova = Number(prompt(`Nova prioridade para "${tarefa.titulo}" (1 a 3):`, tarefa.prioridade));
  if (nova >= 1 && nova <= 3) {
    tarefa.prioridade = nova;
    listarTarefas();
  } else {
    alert('Prioridade inválida! Use 1, 2 ou 3.');
  }
}

// Excluir
function excluirTarefa(codigo) {
  tarefas = tarefas.filter(t => t.codigo !== codigo);
  listarTarefas();
}

listarTarefas();