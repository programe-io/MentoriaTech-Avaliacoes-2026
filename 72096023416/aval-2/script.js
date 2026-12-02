
let tarefas = [];

// Validar tarefa
function validarTarefa(descricao, prioridade) {

  if (typeof descricao !== "string" || descricao.length < 5) {
    throw new Error("A descrição deve ter, no mínimo, cinco caracteres");
  }

  if (!["Baixa", "Média", "Alta"].includes(prioridade)) {
    throw new Error("Prioridade deve ser Baixa, Média ou Alta");
  }
}

// Cadastrar tarefa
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

// Listar tarefas
function listarTarefas() {
  console.log(tarefas);
}

// Atualizar status da tarefa
function atualizarStatus(codigoTarefa, novoStatus) {

  if (!["Pendente", "Em andamento", "Concluída"].includes(novoStatus)) {
    throw new Error("Status inválido");
  }

  const tarefa = tarefas.find(
    (item) => item.codigo === codigoTarefa
  );

  if (tarefa) {
    tarefa.status = novoStatus;
  } else {
    throw new Error("Tarefa não encontrada");
  }
}

// Excluir tarefa
function excluirTarefa(codigoTarefa) {

  const indice = tarefas.findIndex(
    (item) => item.codigo === codigoTarefa
  );

  if (indice !== -1) {
    tarefas.splice(indice, 1);
  } else {
    throw new Error("Tarefa não encontrada");
  }
}

// Exemplos de utilização
cadastrarTarefa("Estudar JavaScript", "Alta");
cadastrarTarefa("Fazer atividade escolar", "Média");
cadastrarTarefa("Organizar o quarto", "Baixa");

atualizarStatus(1, "Em andamento");

listarTarefas();

excluirTarefa(3);

listarTarefas();
