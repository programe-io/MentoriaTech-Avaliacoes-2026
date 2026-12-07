/* Array que vai guarda o conjunto de todas as tarefas */
let tarefas = [];
let geradorCodigo = 0;

function validarDadosTarefas(titulo, prioridade){
  if(titulo.length < 5){
     throw new Error("O titulo deve ter no mínimo 5 caracteres");
  }
  if(prioridade < 1 || prioridade > 3){
    throw new Error("Informe uma prioridade entre 1 e 3");
    }
}


function buscarTarefa(codigoTarefa){
  const tarefaBuscada = tarefas.find(t => t.codigo === codigoTarefa);

  if(!tarefaBuscada){
    throw new Error("codigo de tarefa não encontrado");
  }
  return tarefaBuscada;
}


function cadastrarTarefa(titulo, prioridade){
  validarDadosTarefas(titulo,prioridade);

  let tarefa = {
    "codigo": tarefas.length + 1,
    "titulo": titulo,
    "prioridade": prioridade,
    "status": "pendente" // Exemplo de valor padrão
  }
  
  tarefas.push(tarefa);
}
