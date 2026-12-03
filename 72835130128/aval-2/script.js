
let tarefas = [];

// Validar tarefa
function validarTarefa(descricao, prioridade, status) {
    if (typeof descricao !== "string" || descricao.trim().length < 5) {
        throw new Error("A descrição deve ter, no mínimo, cinco caracteres.");
    }

    if (!["Baixa", "Média", "Alta"].includes(prioridade)) {
        throw new Error("Prioridade inválida.");
    }

    if (!["Pendente", "Em andamento", "Concluída"].includes(status)) {
        throw new Error("Status inválido.");
    }
}

// Cadastrar tarefa
function cadastrarTarefa(descricao, prioridade, status) {
    validarTarefa(descricao, prioridade, status);

    let novaTarefa = {
        codigo: tarefas.length + 1,
        descricao: descricao.trim(),
        prioridade: prioridade,
        status: status
    };

    tarefas.push(novaTarefa);

    console.log("Tarefa cadastrada com sucesso!");
    return novaTarefa;
}

// Listar tarefas
function listarTarefas() {
    console.log("Lista de tarefas:");

    tarefas.forEach((tarefa) => {
        console.log(
            `Código: ${tarefa.codigo} | 
            Descrição: ${tarefa.descricao} | 
            Prioridade: ${tarefa.prioridade} | 
            Status: ${tarefa.status}`
        );
    });

    return tarefas;
}

// Atualizar status da tarefa
function atualizarStatus(codigoTarefa, novoStatus) {
    if (!["Pendente", "Em andamento", "Concluída"].includes(novoStatus)) {
        throw new Error("Status inválido.");
    }

    const tarefa = tarefas.find(
        (item) => item.codigo === codigoTarefa
    );

    if (tarefa) {
        tarefa.status = novoStatus;
        console.log("Status atualizado com sucesso!");
        return tarefa;
    } else {
        throw new Error("Tarefa não encontrada.");
    }
}

// Excluir tarefa
function excluirTarefa(codigoTarefa) {
    const indice = tarefas.findIndex(
        (item) => item.codigo === codigoTarefa
    );

    if (indice !== -1) {
        tarefas.splice(indice, 1);
        console.log("Tarefa excluída com sucesso!");
    } else {
        throw new Error("Tarefa não encontrada.");
    }
}
