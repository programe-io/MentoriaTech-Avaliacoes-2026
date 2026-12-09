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


function listarTarefas(){
   return tarefas;
}
function concluirTarefa(codigo){
   let tarefa = buscarTarefa(codigo);
   if(tarefa.status === "concluida"){
     throw new Error("tarefa já estva como concluída");
   }
   tarefa.status = false;
}


function alterarPrioridade(codigo, novaPrioridade){
  let tarefa = buscarTarefa(codigo);
validarDadosTarefas(tarefa.titulo, novaPrioridade);

 tarefa.prioridade = novaPrioridade; 
}








/* Testes do Algoritmo */
cadastrarTarefa('Cadastrar',3);
cadastrarTarefa("Limpar banco de dados", 3);
console.log(tarefas);

concluirTarefa(2);

console.log(listarTarefas());

concluirTarefa(2);
