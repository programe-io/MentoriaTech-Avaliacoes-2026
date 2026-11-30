
let tarefas = [];
let geradorCodigo = 0;

function validarDadosTarefa(titulo, prioridade) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    throw new Error("O título deve ter no mínimo 5 caracteres");
  }

  if (![1, 2, 3].includes(Number(prioridade))) {
    throw new Error("Informe uma prioridade entre 1 e 3");
  }
}

function cadastrarTarefa(titulo, prioridade) {
  validarDadosTarefa(titulo, prioridade);

  let tarefa = {
    codigo: ++geradorCodigo,
    titulo: titulo.trim(),
    prioridade: Number(prioridade),
    status: true
  };

  tarefas.push(tarefa);

  console.log("Tarefa cadastrada com sucesso!");
}

// Listar tarefas
function listarTarefas() {
  return tarefas;
}

// Buscar tarefa pelo código
function buscarTarefa(codigo) {
  let tarefa = tarefas.find(t => t.codigo === codigo);

  if (!tarefa) {
    throw new Error("Tarefa não encontrada");
  }

  return tarefa;
}

// Concluir tarefa
function concluirTarefa(codigo) {
  let tarefa = buscarTarefa(codigo);

  if (!tarefa.status) {
    throw new Error("Esta tarefa já está concluída");
  }

  tarefa.status = false;

  console.log("Tarefa concluída com sucesso!");
}

// Alterar prioridade
function alterarPrioridade(codigo, novaPrioridade) {
  let tarefa = buscarTarefa(codigo);

  validarDadosTarefa(tarefa.titulo, novaPrioridade);

  tarefa.prioridade = Number(novaPrioridade);

  console.log("Prioridade alterada com sucesso!");
}

// Exemplos de utilização
cadastrarTarefa("Estudar JavaScript", 1);
cadastrarTarefa("Fazer exercícios", 2);
cadastrarTarefa("Organizar quarto", 3);

// Listar tarefas
console.log("Lista de tarefas:");
console.log(listarTarefas());

// Buscar tarefa
console.log("Tarefa encontrada:");
console.log(buscarTarefa(1));

// Concluir tarefa
concluirTarefa(1);

// Alterar prioridade
alterarPrioridade(2, 1);

// Listar tarefas atualizadas
console.log("Lista atualizada:");
console.log(listarTarefas());
