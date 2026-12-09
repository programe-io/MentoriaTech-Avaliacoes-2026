let tarefas = [];

function cadastrar(título, prioridade) {
    if (titulo.length < 5 || prioridade < 1 || prioridade > 3) {
        console.log("Dados inválidos");
        return;
}
 
 tarefas.push({
    codigo: tarefas.lenght + 1,
    titulo,
    prioridade,
    concluída: false
 });
}

function listar() {
    console.log(tarefas);
}

function concluir(codigo) {
    let tarefa = tarefas.find(t => t.codigo === codigo);
    if (tarefa) tarefa.concluida = true;
} 

function alterarPrioridade(codigo, prioridade) {
    let tarefa = tarefas.find(t => t.codigo === codigo);
    if (tarefa && prioridade >= 1 && prioridade <=3) {

    }
}