let tarefas = [];
let geradorCodigo = 0;

function validarDadosTarefa(titulo, prioridade) {
  if (titulo.length < 5) {
    throw new Error('O título deve ter no mínimo 5 caracteres');
  }

  if (prioridade < 1 || prioridade > 3) {
    throw new Error('Informe uma prioridade entre 1 e 3');
  }
}

function cadastrarTarefa(titulo, prioridade) {
  validarDadosTarefa(titulo, prioridade);

  let tarefa = {
    'codigo': ++geradorCodigo,
    'titulo': titulo,
    'prioridade': prioridade,
    'status': true
  };

  tarefas.push(tarefa);

  return tarefa;
}

function buscarTarefa(filtro) {
  if (typeof filtro === 'number') {
    return tarefas.find((tarefa) => tarefa.codigo === filtro) || null;
  }

  if (typeof filtro === 'string') {
    const termo = filtro.toLowerCase();

    return tarefas.filter((tarefa) =>
      tarefa.titulo.toLowerCase().includes(termo)
    );
  }

  return tarefas;
}

function concluirTarefa(codigo) {
  let tarefa = buscarTarefa(codigo);

  if (tarefa) {
    tarefa.status = false;
    return tarefa;
  }

  return null;
}

function excluirTarefa(codigo) {
  tarefas = tarefas.filter((tarefa) => tarefa.codigo !== codigo);
}

// Exemplos de uso
cadastrarTarefa('Estudar matemática', 1);
cadastrarTarefa('Fazer atividade', 2);
cadastrarTarefa('Revisar biologia', 3);

console.log('Todas as tarefas:', buscarTarefa());

console.log('Buscar tarefa:', buscarTarefa(1));

console.log('Concluir tarefa:', concluirTarefa(1));

console.log('Excluir tarefa:', excluirTarefa(2));

console.log('Lista atualizada:', tarefas);