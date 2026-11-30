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

function cadastrarTarefa(titulo, prioridade) {
  validarDadosTarefa(titulo, prioridade);

  let tarefa = {
    codigo: ++geradorCodigo,
    titulo: titulo,
    prioridade: prioridade,
    status: true
  };

  tarefas.push(tarefa);

  return tarefa;
}

// Cadastrar tarefas
cadastrarTarefa('Estudar matemática', 1);
cadastrarTarefa('Fazer atividade', 2);
cadastrarTarefa('Revisar biologia', 3);

// Mostrar todas as tarefas
console.log(tarefas);

// Buscar pelo código
console.log(buscarTarefa(1));

// Buscar pelo título
console.log(buscarTarefa('biologia'));