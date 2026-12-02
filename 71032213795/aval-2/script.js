
let tarefas = [];
let proximoCodigo = 0;

// 1. Validar os dados da tarefa
function validarDadosDaTarefa(titulo, prioridade) {
    if (typeof titulo !== "string" || titulo.length < 5) {
        throw new Error("O título deve ter no mínimo cinco caracteres");
    }

    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve estar entre 1 e 3");
    }
}

// 2. Buscar tarefa pelo código
function buscarTarefa(codigo) {
    const tarefa = tarefas.find(
        (item) => item.codigo === codigo
    );

    if (!tarefa) {
        throw new Error("Tarefa não encontrada");
    }

    return tarefa;
}

// 3. Cadastrar tarefa
function cadastrarTarefa(titulo, prioridade) {
    validarDadosDaTarefa(titulo, prioridade);

    proximoCodigo++;

    const novaTarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        status: true
    };

    tarefas.push(novaTarefa);
}

// 4. Listar tarefas
function listarTarefas() {
    return tarefas;
}

// 5. Concluir tarefa
function concluirTarefa(codigo) {
    const tarefa = buscarTarefa(codigo);

    if (tarefa.status === false) {
        throw new Error("A tarefa já está concluída");
    }

    tarefa.status = false;
}

// 6. Alterar prioridade
function alterarPrioridade(codigo, novaPrioridade) {
    const tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

    tarefa.prioridade = novaPrioridade;
}

// TESTES DO PROJETO

cadastrarTarefa("Estudar JavaScript", 1);
cadastrarTarefa("Fazer atividade", 2);
cadastrarTarefa("Organizar caderno", 3);

console.log("Tarefas cadastradas:");
console.log(listarTarefas());

concluirTarefa(1);

console.log("Após concluir a tarefa:");
console.log(listarTarefas());

alterarPrioridade(2, 1);

console.log("Após alterar a prioridade:");
console.log(listarTarefas());
