function cadastrarTarefa(titulo, prioridade) {
    let tarefa = {
        'titulo': titulo,
        'prioridade': prioridade,
        'status': true
    };

    tarefas.push(tarefa);
}

function listarTarefas() {
    return tarefas;
}

function concluirTarefa(codigo) {
    let tarefa = buscarTarefa(codigo);

    tarefa.status = false;
}

cadastrarTarefa('Cadastrar Clientes', 1);
cadastrarTarefa('Limpar banco de dados', 3);

console.log(listarTarefas());

concluirTarefa(2);

console.log(listarTarefas());
