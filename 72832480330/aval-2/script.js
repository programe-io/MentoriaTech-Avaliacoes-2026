let tarefas = [];

function validarTarefa(descricao, prioridade, status) {

    if (descricao.length < 7) {
        throw new Error("A descrição deve ter, no mínimo, sete caracteres");
    }

    if (prioridade < 1 || prioridade > 5) {
        throw new Error("A prioridade deve ser entre 1 e 5");
    }

    if (status !== "Pendente" && status !== "Concluída") {
        throw new Error("Status inválido");
    }
}

function cadastrarTarefa(descricao, prioridade, status) {

    validarTarefa(descricao, prioridade, status);

    let novaTarefa = {
        codigo: tarefas.length + 1,
        descricao: descricao,
        prioridade: prioridade,
        status: status
    };

    tarefas.push(novaTarefa);
}

function listarTarefas() {
    console.log(tarefas);
}

function atualizarStatus(codigoTarefa, novoStatus) {

    if (novoStatus !== "Pendente" && novoStatus !== "Concluída") {
        throw new Error("Status inválido");
    }

    const tarefa = tarefas.find((tar) => tar.codigo === codigoTarefa);

    if (tarefa) {
        tarefa.status = novoStatus;
    } else {
        throw new Error("Tarefa não encontrada");
    }
}

function atualizarPrioridade(codigoTarefa, novaPrioridade) {

    if (novaPrioridade < 1 || novaPrioridade > 5) {
        throw new Error("A prioridade deve ser entre 1 e 5");
    }

    const tarefa = tarefas.find((tar) => tar.codigo === codigoTarefa);

    if (tarefa) {
        tarefa.prioridade = novaPrioridade;
    } else {
        throw new Error("Tarefa não encontrada");
    }
}

function excluirTarefa(codigoTarefa) {

    const indice = tarefas.findIndex((tar) => tar.codigo === codigoTarefa);

    if (indice !== -1) {
        tarefas.splice(indice, 1);
    } else {
        throw new Error("Tarefa não encontrada");
    }
}