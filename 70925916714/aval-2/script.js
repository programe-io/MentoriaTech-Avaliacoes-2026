
/* Array que vai guardar o conjunto de todas as tarefas */
let tarefa = [];
let geradorCodigo = 0;

function validarDadosTarefa(titulo, prioridade){
    if(titulo.length < 5){
        throw new Error('O titulo deve ter no minimo 5 caracteres');
    }
    if(prioriade < 1 || prioridade > 3 ){
        throw new Error('Informe uma prioridade entre 1 e 3 ');
    }
}


function buscarTarefa(codigoTarefa){
    const tarefaBuscada = tarefas.find(t => t.codigo === codigoTarefa);

    if(!tarefaBuscada){
       throw new Error('Código de tarefa não encontrado')
    }
    return tarefaBuacada;
}


function cadastrarTarefa(titulo, prioridade){
    validarDadosTarefa(titulo, prioridade);

    let tarefa = {
        'codigo' : ++geradorCodigo,
        'descricao' : titulo,
        'prioridade' : prioridade,
        'status' : true 
   }

   tarefas.push(tarefa);
}  


function listarTarefas(){
  return tarefas;
}

function concluirTarefa(codigo){
    buscarTarefa(codigo);
    tarefa.status = false;
}


cadastrarTarefa('Cadastrar Clientes' , 1);
console.log('Limpar banco de dados' , 3);
console.log(listartarefas());

concluirTarefa(5);

console.log(ListarTarefas());


