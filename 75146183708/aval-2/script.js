let tarefas = [];
let proximoCodigo = 1;

function validarDados(titulo, prioridade) {
  if (!titulo || titulo.trim().length < 5) {
    console.log("Erro: O título deve ter no mínimo 5 caracteres.");
    return false;
  }

  if (prioridade < 1 || prioridade > 3 || !Number.isInteger(prioridade)) {
    console.log("Erro: A prioridade deve estar entre 1 e 3.");
    return false;
  }

  return true;
}

function cadastrarTarefa(titulo, prioridade) {
  if (!validarDados(titulo, prioridade)) {
    return;
  }

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade: prioridade,
    status: false
  };

  tarefas.push(novaTarefa);
}

function listarTarefas() {
  console.log(tarefas);
}

function concluirTarefa(codigo) {
  const tarefa = tarefas.find((item) => item.codigo === codigo);

  if (!tarefa) {
    console.log("Erro: Tarefa não encontrada.");
    return;
  }

  tarefa.status = true;
}

function alterarPrioridade(codigo, novaPrioridade) {
  if (novaPrioridade < 1 || novaPrioridade > 3 || !Number.isInteger(novaPrioridade)) {
    console.log("Erro: A prioridade deve estar entre 1 e 3.");
    return;
  }

  const tarefa = tarefas.find((item) => item.codigo === codigo);

  if (!tarefa) {
    console.log("Erro: Tarefa não encontrada.");
    return;
  }

  tarefa.prioridade = novaPrioridade;
}

// Simulação baseada na saída da imagem
cadastrarTarefa("Cadastrar Clientes", 1);
concluirTarefa(1);
listarTarefas();

alterarPrioridade(1, 2);
listarTarefas();