// Gerenciador de Tarefas

let tarefas = [];

function adicionarTarefa(descricao) {
    let tarefa = {
        descricao: descricao,
        concluida: false
    };

    tarefas.push(tarefa);
    console.log("Tarefa adicionada com sucesso!");
}

function listarTarefas() {
    console.log("=== LISTA DE TAREFAS ===");

    tarefas.forEach((tarefa, index) => {
        let status = tarefa.concluida ? "Concluída" : "Pendente";

        console.log(`${index + 1} - ${tarefa.descricao} | ${status}`);
    });
}

function concluirTarefa(numero) {
    let tarefa = tarefas[numero - 1];

    if (tarefa) {
        tarefa.concluida = true;
        console.log("Tarefa concluída!");
    } else {
        console.log("Tarefa não encontrada!");
    }
}

function removerTarefa(numero) {
    if (numero >= 1 && numero <= tarefas.length) {
        tarefas.splice(numero - 1, 1);
        console.log("Tarefa removida com sucesso!");
    } else {
        console.log("Tarefa não encontrada!");
    }
}

function contarTarefas() {
    let pendentes = tarefas.filter(t => !t.concluida).length;
    let concluidas = tarefas.filter(t => t.concluida).length;

    console.log("Total de tarefas: " + tarefas.length);
    console.log("Tarefas pendentes: " + pendentes);
    console.log("Tarefas concluídas: " + concluidas);
}

// Testando o sistema

adicionarTarefa("Fazer atividade de matemática");
adicionarTarefa("Estudar JavaScript");
adicionarTarefa("Organizar o quarto");

listarTarefas();

concluirTarefa(1);

removerTarefa(3);

listarTarefas();

contarTarefas();