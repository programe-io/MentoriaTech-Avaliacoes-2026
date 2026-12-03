let tarefas = [];

function validarDadosTarefa(titulo, prioridade) {
  if (titulo.length < 5) {
    throw new Error("O título deve ter no mínimo 5 caracteres");
  }
  if (prioridade < 1 || prioridade > 3) {
    throw new Error("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa)");
  }
}

function buscarTarefa(codigoTarefa) {
  const tarefaBuscada = tarefas.find(t => t.codigo === codigoTarefa);
  if (!tarefaBuscada) {
    throw new Error("Código de tarefa não encontrado");
  }
  return tarefaBuscada;
}

// 1. Cadastrar uma nova tarefa
function cadastrarTarefa(titulo, prioridade) {
  validarDadosTarefa(titulo, prioridade);
  let tarefa = {
    codigo: tarefas.length + 1,
    titulo: titulo,
    prioridade: prioridade,
    concluida: false // Status de conclusão (falso por padrão)
  };
  tarefas.push(tarefa);
}

// 2. Listar as tarefas cadastradas
function listarTarefas() {
  return tarefas;
}

// 3. Marcar uma tarefa como concluída
function concluirTarefa(codigoTarefa) {
  const tarefa = buscarTarefa(codigoTarefa);
  tarefa.concluida = true;
}

// 4. Alterar a prioridade de uma tarefa
function alterarPrioridade(codigoTarefa, novaPrioridade) {
  if (novaPrioridade < 1 || novaPrioridade > 3) {
    throw new Error("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa)");
  }
  const tarefa = buscarTarefa(codigoTarefa);
  tarefa.prioridade = novaPrioridade;
}

// --- Execução e Testes ---
cadastrarTarefa('Cadastrar clientes', 1);
cadastrarTarefa('Limpar banco de dados', 3);

// Marcando a tarefa 1 como concluída
concluirTarefa(1);

// Alterando a prioridade da tarefa 2 para 2 (média)
alterarPrioridade(2, 2);

console.log(listarTarefas());
console.log(listarTarefas());
console.log(buscarTarefa(1));