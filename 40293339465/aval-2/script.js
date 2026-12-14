
/*  Array que vai guardar o comjunto de todas as tarefas */
let tarefas = [];
// Gerador de código da tarefa:
let geradorCodigo = 0;

// Validação dos dados da tarefa:
function validarDadosTarefa(titulo, prioridade) {
  if (titulo.length < 5) {
    throw new Error('O tiutlo deve ter no minimo cinco caracteres');
  }

  if (prioridade < 1 || prioridade > 3) {
    throw new Error('Informe uma prioridade entre 1 e 3');
  }
}

// Buscar a tarefa:
function buscarTarefa(codigoTarefa){ 
  const tarefaBuscada = tarefas.find(t => t.codigo === codigoTarefa);
  
  if (!tarefaBuscada) {
    throw new Error('Código de tarefa não encontrado');
  }
  return tarefaBuscada;
}

// Cadastro das tarefas:
function cadastrarTarefa(titulo, prioridade) {
  validarDadosTarefa(titulo, prioridade);

  let tarefa = {
    'codigo': ++geradorCodigo ,
    'titulo': titulo,
    'prioridade': prioridade,
    'status': true
  }
  tarefas.push(tarefa);
}

// Listagem das tarefas:
function listarTareas() {
  return tarefas;
}

// Marcar tarefa como concluída:
function concluirTarefa(codigo) {
  let tarefa = buscarTarefa(codigo);
  
  if (tarefa.status === false) {
    throw new Error('A tarefa ja estava como concluída');
  }
  tarefa.status = false;
}

// Alterar a prioridade da tarefa:
function alterarPrioridade(codigo, novaPrioridade) {
  let tarefa = buscarTarefa(codigo);

  validarDadosTarefa(tarefa.titulo, novaPrioridade);

  tarefa.prioredade = novaPrioridade;
}





/*Testes do Algoritmo*/
cadastrarTarefa('Tirar o lixo', 3);
console.log(listarTareas());

alterarPrioridade(1,2);

console.log(listarTareas());

