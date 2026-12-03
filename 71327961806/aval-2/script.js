
let tarefas = [];

function validarTarefa(descricao, prioridade){
    if(descricao.length < 5){
        throw new Error("A descrição deve ter no mínimo cinco caracteres");
    }

    if(!["Baixa", "Média", "Alta"].includes(prioridade)){
        throw new Error("Prioridade inválida");
    }
}

function cadastrarTarefa(descricao, prioridade){
    validarTarefa(descricao, prioridade);

    let novaTarefa = {
        "codigo": tarefas.length + 1,
        "descricao": descricao,
        "prioridade": prioridade,
        "status": "Pendente"
    };

    tarefas.push(novaTarefa);
}

function listarTarefas(){
    console.log(tarefas);
}

function atualizarDescricao(codigoTarefa, novaDescricao){
    if(novaDescricao.length < 5){
        throw new Error("A descrição deve ter no mínimo cinco caracteres");
    }

    const tarefa = tarefas.find(tar => tar.codigo === codigoTarefa);

    if(tarefa){
        tarefa.descricao = novaDescricao;
    }
    else{
        throw new Error("Tarefa não encontrada");
    }
}

function atualizarPrioridade(codigoTarefa, novaPrioridade){
    if(!["Baixa", "Média", "Alta"].includes(novaPrioridade)){
        throw new Error("Prioridade inválida");
    }

    const tarefa = tarefas.find(tar => tar.codigo === codigoTarefa);

    if(tarefa){
        tarefa.prioridade = novaPrioridade;
    }
    else{
        throw new Error("Tarefa não encontrada");
    }
}

function concluirTarefa(codigoTarefa){
    const tarefa = tarefas.find(tar => tar.codigo === codigoTarefa);

    if(tarefa){
        tarefa.status = "Concluída";
    }
    else{
        throw new Error("Tarefa não encontrada");
    }
}

function excluirTarefa(codigoTarefa){
    const indice = tarefas.findIndex(tar => tar.codigo === codigoTarefa);

    if(indice !== -1){
        tarefas.splice(indice, 1);
    }
    else{
        throw new Error("Tarefa não encontrada");
    }
}

// Testando o sistema

listarTarefas();

cadastrarTarefa("Estudar JavaScript", "Alta");
cadastrarTarefa("Organizar os materiais", "Média");
cadastrarTarefa("Fazer atividade escolar", "Baixa");

listarTarefas();

atualizarDescricao(2, "Organizar os materiais escolares");
listarTarefas();

atualizarPrioridade(3, "Alta");
listarTarefas();

concluirTarefa(1);
listarTarefas();

excluirTarefa(2);
listarTarefas();
