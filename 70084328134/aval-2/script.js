
let tarefas = [];
let proximoCodigo = 1;

// 1. Cadastrar uma nova tarefa
function cadastrarTarefa(titulo, prioridade) {

    // Validar título
    if (titulo.trim().length < 5) {
        console.log("Erro: O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
        console.log("Erro: A prioridade deve ser entre 1 e 3!");
        return;
    }

    let tarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);
    proximoCodigo++;

    console.log("Tarefa cadastrada com sucesso!");
}

// 2. Listar as tarefas cadastradas
function listarTarefas() {

    if (tarefas.length === 0) {
        console.log("Nenhuma tarefa cadastrada.");
        return;
    }

    console.log("===== LISTA DE TAREFAS =====");

    tarefas.forEach(function(tarefa) {

        console.log("--------------------------");
        console.log("Código: " + tarefa.codigo);
        console.log("Título: " + tarefa.titulo);
        console.log("Prioridade: " + tarefa.prioridade);
        console.log("Status: " +
            (tarefa.concluida ? "Concluída" : "Pendente"));
    });
}

// 3. Marcar uma tarefa como concluída
function concluirTarefa(codigo) {

    let tarefa = tarefas.find(function(t) {
        return t.codigo === codigo;
    });

    if (tarefa) {
        tarefa.concluida = true;
        console.log("Tarefa concluída com sucesso!");
    } else {
        console.log("Tarefa não encontrada!");
    }
}

// 4. Alterar a prioridade de uma tarefa
function alterarPrioridade(codigo, novaPrioridade) {

    let tarefa = tarefas.find(function(t) {
        return t.codigo === codigo;
    });

    if (!tarefa) {
        console.log("Tarefa não encontrada!");
        return;
    }

    if (!Number.isInteger(novaPrioridade) ||
        novaPrioridade < 1 || novaPrioridade > 3) {

        console.log("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefa.prioridade = novaPrioridade;

    console.log("Prioridade alterada com sucesso!");
}

// ===== TESTANDO O SISTEMA =====

// Cadastrar tarefas
cadastrarTarefa("Estudar JavaScript", 1);
cadastrarTarefa("Fazer atividade", 2);
cadastrarTarefa("Organizar quarto", 3);

// Listar tarefas
listarTarefas();

// Concluir uma tarefa
concluirTarefa(1);

// Alterar prioridade da tarefa 2
alterarPrioridade(2, 1);

// Listar novamente
listarTarefas();
