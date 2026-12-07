
const tarefas = [];
let proximoCodigo = 0;

// 1. Validar dados da tarefa
function validarDadosDaTarefa(titulo, prioridade) {
    if (titulo.length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres.");
    }

    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve estar entre 1 e 3.");
    }
}

// 2. Cadastrar tarefa
function cadastrarTarefa(titulo, prioridade) {
    validarDadosDaTarefa(titulo, prioridade);

    proximoCodigo++;

    const tarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        status: true
    };

    tarefas.push(tarefa);

    return tarefa;
}

// 3. Listar tarefas
function listarTarefas() {
    return tarefas;
}

// 4. Buscar tarefa pelo código
function buscarTarefa(codigo) {
    const tarefa = tarefas.find(
        tarefa => tarefa.codigo === codigo
    );

    if (!tarefa) {
        throw new Error("Tarefa não encontrada.");
    }

    return tarefa;
}

// 5. Concluir tarefa
function concluirTarefa(codigo) {
    const tarefa = buscarTarefa(codigo);

    if (tarefa.status === false) {
        throw new Error("Essa tarefa já está concluída.");
    }

    tarefa.status = false;

    return tarefa;
}

// 6. Alterar prioridade
function alterarPrioridade(codigo, novaPrioridade) {
    const tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(
        tarefa.titulo,
        novaPrioridade
    );

    tarefa.prioridade = novaPrioridade;

    return tarefa;
}

// TESTANDO O SISTEMA

try {
    cadastrarTarefa("Estudar JavaScript", 1);
    cadastrarTarefa("Fazer atividade", 2);
    cadastrarTarefa("Organizar caderno", 3);

    console.log("Todas as tarefas:");
    console.log(listarTarefas());

    concluirTarefa(1);

    alterarPrioridade(2, 1);

    console.log("Tarefas atualizadas:");
    console.log(listarTarefas());

} catch (erro) {
    console.log("Erro:", erro.message);
}
