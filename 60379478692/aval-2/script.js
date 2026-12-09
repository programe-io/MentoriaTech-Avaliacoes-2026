// Coleção central de tarefas
let tarefas = [];

// Gerador incremental independente para evitar códigos duplicados
let proximoCodigo = 0;

function gerarCodigo() {
  proximoCodigo += 1;
  return proximoCodigo;
}

// Valida título (mínimo 5 caracteres) e prioridade (entre 1 e 3)
function validarDadosDaTarefa(titulo, prioridade) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    throw new Error("O título da tarefa deve ter pelo menos 5 caracteres.");
  }

  if (prioridade < 1 || prioridade > 3) {
    throw new Error("A prioridade deve estar entre 1 (mais alta) e 3 (mais baixa).");
  }
}

// Localiza uma tarefa pelo código ou lança erro se não existir
function buscarTarefa(codigo) {
  const tarefaEncontrada = tarefas.find((tarefa) => tarefa.codigo === codigo);

  if (!tarefaEncontrada) {
    throw new Error(`Tarefa com código ${codigo} não encontrada.`);
  }

  return tarefaEncontrada;
}

// Cadastra uma nova tarefa (status inicial true = em execução)
function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  const novaTarefa = {
    codigo: gerarCodigo(),
    titulo: titulo.trim(),
    prioridade: prioridade,
    status: true
  };

  tarefas.push(novaTarefa);
  return novaTarefa;
}

// Retorna o array de tarefas cadastradas
function listarTarefas() {
  return tarefas;
}

// Marca uma tarefa como concluída (status = false) e bloqueia nova conclusão
function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);

  if (!tarefa.status) {
    throw new Error(`A tarefa de código ${codigo} já estava concluída.`);
  }

  tarefa.status = false;
  return tarefa;
}

// Altera a prioridade reaproveitando a validação de dados
function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);
  tarefa.prioridade = novaPrioridade;
  return tarefa;
}

// ==========================================
// TESTES DE EXECUÇÃO
// ==========================================
try {
  cadastrarTarefa("Estudar arrays e objetos", 1);
  cadastrarTarefa("Revisar funções em JavaScript", 2);
  console.log("Após cadastro:", listarTarefas());

  concluirTarefa(1);
  alterarPrioridade(2, 1);
  console.log("Após concluir tarefa 1 e alterar prioridade da 2:", listarTarefas());

  // Exemplos de erros esperados (descomente um por vez para testar):
  // concluirTarefa(1); // Já concluída
  // cadastrarTarefa("Curto", 1); // Título com menos de 5 caracteres
  // alterarPrioridade(2, 5); // Prioridade fora de 1 a 3
  // buscarTarefa(99); // Código inexistente
} catch (erro) {
  console.error("Erro:", erro.message);
}