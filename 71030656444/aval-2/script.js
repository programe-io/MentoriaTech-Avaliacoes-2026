
let tarefas = [];

function validarTarefa(descricao, prioridade, status) {
    if (typeof descricao !== "string" || descricao.length < 5) {
        throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
    }

    if (prioridade < 1 || prioridade > 5) {
        throw new Error("Prioridade deve estar entre 1 e 5");
    }

    if (typeof status !== "string" || status.length < 3) {
        throw new Error("Status deve ser informado corretamente");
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
    if (typeof novoStatus !== "string" || novoStatus.length < 3) {
        throw new Error("Status deve ser informado corretamente");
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
