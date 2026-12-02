let tarefas = [];
let proximoCodigo = 1;

function validarTarefa(titulo, prioridade) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    throw new Error("Título deve ter, no mínimo, cinco caracteres");
  }

  if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
    throw new Error("Prioridade deve ser 1 (baixa), 2 (média) ou 3 (alta)");
  }
}

function cadastrarTarefa(titulo, prioridade) {
  validarTarefa(titulo, prioridade);

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade: prioridade,
    concluida: false,
    criadaEm: new Date().toISOString()
  };

  tarefas.push(novaTarefa);
  return novaTarefa;
}

function listarTarefas() {
  return [...tarefas];
}

function concluirTarefa(codigoTarefa) {
  const tarefa = tarefas.find((t) => t.codigo === codigoTarefa);

  if (!tarefa) {
    throw new Error("Tarefa não encontrada");
  }

  if (tarefa.concluida) {
    throw new Error("Tarefa já está concluída");
  }

  tarefa.concluida = true;
}

function atualizarPrioridade(codigoTarefa, novaPrioridade) {
  if (!Number.isInteger(novaPrioridade) || novaPrioridade < 1 || novaPrioridade > 3) {
    throw new Error("Prioridade deve ser 1 (baixa), 2 (média) ou 3 (alta)");
  }

  const tarefa = tarefas.find((t) => t.codigo === codigoTarefa);

  if (!tarefa) {
    throw new Error("Tarefa não encontrada");
  }

  tarefa.prioridade = novaPrioridade;
}

function removerTarefa(codigoTarefa) {
  const indice = tarefas.findIndex((t) => t.codigo === codigoTarefa);

  if (indice === -1) {
    throw new Error("Tarefa não encontrada");
  }

  tarefas.splice(indice, 1);
}
