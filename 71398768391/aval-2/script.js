
let tarefas = [];

function validarTarefa(descricao, prioridade) {
    if (typeof descricao !== "string" || descricao.length < 5) {
        throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
    }

    if (prioridade < 1 || prioridade > 5) {
        throw new Error("Prioridade deve ser entre 1 e 5");
    }
}

function cadastrarTarefa(descricao, prioridade) {
    validarTarefa(descricao, prioridade);

    let novaTarefa = {
        codigo: tarefas.length + 1,
        descricao: descricao,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);
}

function listarTarefas() {
    console.log(tarefas);
}

function atualizarTarefa(codigoTarefa, novaDescricao, novaPrioridade) {
    validarTarefa(novaDescricao, novaPrioridade);

    const tarefa = tarefas.find(
        (tar) => tar.codigo === codigoTarefa
    );

    if (tarefa) {
        tarefa.descricao = novaDescricao;
        tarefa.prioridade = novaPrioridade;
    } else {
        throw new Error("Tarefa não encontrada");
    }
}

function concluirTarefa(codigoTarefa) {
    const tarefa = tarefas.find(
        (tar) => tar.codigo === codigoTarefa
    );

    if (tarefa) {
        tarefa.concluida = true;
    } else {
        throw new Error("Tarefa não encontrada");
    }
}

function excluirTarefa(codigoTarefa) {
    const indice = tarefas.findIndex(
        (tar) => tar.codigo === codigoTarefa
    );

    if (indice !== -1) {
        tarefas.splice(indice, 1);
    } else {
        throw new Error("Tarefa não encontrada");
    }
}
