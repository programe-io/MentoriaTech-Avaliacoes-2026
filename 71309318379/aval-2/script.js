let tarefas = [];

function validarTarefa(descricao) {
    if (descricao.length < 5) {
        throw new Error("Descrição deve ter no mínimo cinco caracteres");
    }
}

function cadastrarTarefa(descricao) {
    validarTarefa(descricao);

    let novaTarefa = {
        codigo: tarefas.length + 1,
        descricao: descricao,
        concluida: false
    };

    tarefas.push(novaTarefa);
}

function listarTarefas() {
    console.log(tarefas);
}

function concluirTarefa(codigoTarefa) {
    const tarefa = tarefas.find(t => t.codigo === codigoTarefa);

    if (tarefa) {
        tarefa.concluida = true;
    } else {
        throw new Error("Tarefa não encontrada");
    }
}

function atualizarTarefa(codigoTarefa, novaDescricao) {
    validarTarefa(novaDescricao);

    const tarefa = tarefas.find(t => t.codigo === codigoTarefa);

    if (tarefa) {
        tarefa.descricao = novaDescricao;
    } else {
        throw new Error("Tarefa não encontrada");
    }
}

function excluirTarefa(codigoTarefa) {
    tarefas = tarefas.filter(t => t.codigo !== codigoTarefa);
}

// Testando

cadastrarTarefa("Estudar JavaScript");
cadastrarTarefa("Fazer atividade");

listarTarefas();

concluirTarefa(1);

atualizarTarefa(2, "Fazer atividade de programação");

excluirTarefa(1);

listarTarefas();