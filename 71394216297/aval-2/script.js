
let tarefas = [];

function validarTarefa(descricao, prioridade) {

  if (typeof descricao !== "string" || descricao.trim().length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }

  if (
    prioridade !== "Alta" &&
    prioridade !== "Media" &&
    prioridade !== "Baixa"
  ) {
    throw new Error("Prioridade deve ser Alta, Media ou Baixa");
  }
}

function cadastrarTarefa(descricao, prioridade) {

  validarTarefa(descricao, prioridade);

  let novaTarefa = {
    codigo: tarefas.length + 1,
    descricao: descricao,
    prioridade: prioridade,
    status: "Pendente"
  };

  tarefas.push(novaTarefa);
}

function listarTarefas() {
  console.log(tarefas);
}

function atualizarStatus(codigoTarefa, novoStatus) {

  if (
    novoStatus !== "Pendente" &&
    novoStatus !== "Em andamento" &&
    novoStatus !== "Concluida"
  ) {
    throw new Error("Status inválido");
  }

  const tarefa = tarefas.find(
    (tar) => tar.codigo === codigoTarefa
  );

  if (tarefa) {
    tarefa.status = novoStatus;
  } else {
    throw new Error("Tarefa não encontrada");
  }
}

function excluirTarefa(codigoTarefa) {

  const indice = tarefas.findIndex(
    (tar) => tar.codigo === codigoTarefa
  );

  if (indice !== -1) {
    tarefas.splice(indice, 1);
  } else {
    throw new Error("Tarefa não encontrada");
  }
}
