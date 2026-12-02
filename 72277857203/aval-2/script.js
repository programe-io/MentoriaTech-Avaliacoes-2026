// Gerenciador de Tarefas - Projeto de Revisão em JavaScript

// 3. Armazenamento das tarefas com arrays
const tarefas = [];

// 7. Geração automática de códigos (iniciado em zero e incrementado antes de atribuir)
let geradorCodigo = 0;

// 5. Validação dos dados da tarefa
function validarDadosDaTarefa(titulo, prioridade) {
  if (!titulo || titulo.trim().length < 5) {
    throw new Error("O título deve ter no mínimo cinco caracteres.");
  }

  if (typeof prioridade !== "number" || prioridade < 1 || prioridade > 3) {
    throw new Error("A prioridade deve ser um número entre 1 e 3.");
  }
}

// 9. Busca de tarefas com find
function buscarTarefa(codigo) {
  const tarefa = tarefas.find((item) => item.codigo === codigo);

  if (!tarefa) {
    throw new Error(`Tarefa com o código ${codigo} não foi encontrada.`);
  }

  return tarefa;
}

// 6. Cadastro e modelagem de uma tarefa
function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  geradorCodigo += 1;

  const novaTarefa = {
    codigo: geradorCodigo,
    titulo: titulo.trim(),
    prioridade: prioridade,
    status: true, // true = em execução (não concluída)
  };

  tarefas.push(novaTarefa);
  return novaTarefa;
}

// 8. Listagem das tarefas cadastradas
function listarTarefas() {
  return tarefas;
}

// 10. Conclusão de uma tarefa
function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);

  if (!tarefa.status) {
    throw new Error(`A tarefa de código ${codigo} já estava concluída.`);
  }

  tarefa.status = false; // false = concluída
  return tarefa;
}

// 11. Alteração da prioridade
function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);

  // Reaproveitamento da validação passando o título já cadastrado e a nova prioridade
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

  tarefa.prioridade = novaPrioridade;
  return tarefa;
}

module.exports = {
  validarDadosDaTarefa,
  buscarTarefa,
  cadastrarTarefa,
  listarTarefas,
  concluirTarefa,
  alterarPrioridade,
};
