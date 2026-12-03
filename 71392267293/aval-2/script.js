
let tarefas = [];

function validarTarefa(descricao, prioridade, status) {
    if (typeof descricao !== "string" || descricao.length < 5) {
        throw new Error("A descrição deve ter, no mínimo, cinco caracteres");
    }

    if (prioridade < 1 || prioridade > 5) {
        throw new Error("A prioridade deve ser entre 1 e 5");
    }

    if (typeof status !== "string" || status.length === 0) {
        throw new Error("O status da tarefa é obrigatório");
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
    if (typeof novoStatus !== "string" || novoStatus.length === 0) {
        throw new Error("O novo status é obrigatório");
    }

    const tarefa = tarefas.find(
        (tar) => tar.codigo === codigoTarefa
    );

    if (tarefa) {
        tarefa.status = novoStatus;
    } else {
        throw new Error("Tarefa não encontrada");
    }
}
