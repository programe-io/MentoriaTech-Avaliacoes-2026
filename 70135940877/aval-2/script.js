
// Lista de tarefas
let tarefas = [];
let codigo = 1;

// Cadastrar uma nova tarefa
function cadastrarTarefa() {

    let titulo = prompt("Digite o título da tarefa:");

    // Validar título
    if (!titulo || titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    let prioridade = Number(
        prompt("Digite a prioridade: 1 - Alta, 2 - Média, 3 - Baixa")
    );

    // Validar prioridade
    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    let tarefa = {
        codigo: codigo,
        titulo: titulo.trim(),
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);
    codigo++;

    alert("Tarefa cadastrada com sucesso!");
}

// Listar tarefas cadastradas
function listarTarefas() {

    if (tarefas.length === 0) {
        alert("Nenhuma tarefa cadastrada!");
        return;
    }

    let mensagem = "LISTA DE TAREFAS\n\n";

    tarefas.forEach(function(tarefa) {

        mensagem += "Código: " + tarefa.codigo + "\n";
        mensagem += "Título: " + tarefa.titulo + "\n";
        mensagem += "Prioridade: " + tarefa.prioridade + "\n";
        mensagem += "Status: " +
            (tarefa.concluida ? "Concluída" : "Pendente") + "\n";

        mensagem += "----------------------\n";
    });

    alert(mensagem);
}

// Marcar tarefa como concluída
function concluirTarefa() {

    let codigoTarefa = Number(
        prompt("Digite o código da tarefa:")
    );

    let tarefa = tarefas.find(t => t.codigo === codigoTarefa);

    if (tarefa) {
        tarefa.concluida = true;
        alert("Tarefa concluída com sucesso!");
    } else {
        alert("Tarefa não encontrada!");
    }
}

// Alterar prioridade da tarefa
function alterarPrioridade() {

    let codigoTarefa = Number(
        prompt("Digite o código da tarefa:")
    );

    let tarefa = tarefas.find(t => t.codigo === codigoTarefa);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    let novaPrioridade = Number(
        prompt("Digite a nova prioridade: 1 - Alta, 2 - Média, 3 - Baixa")
    );

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida!");
        return;
    }

    tarefa.prioridade = novaPrioridade;

    alert("Prioridade alterada com sucesso!");
}

// Menu principal
function menu() {

    let opcao;

    do {

        opcao = prompt(
            "GERENCIAMENTO DE TAREFAS\n\n" +
            "1 - Cadastrar tarefa\n" +
            "2 - Listar tarefas\n" +
            "3 - Concluir tarefa\n" +
            "4 - Alterar prioridade\n" +
            "5 - Sair\n\n" +
            "Escolha uma opção:"
        );

        switch (opcao) {

            case "1":
                cadastrarTarefa();
                break;

            case "2":
                listarTarefas();
                break;

            case "3":
                concluirTarefa();
                break;

            case "4":
                alterarPrioridade();
                break;

            case "5":
                alert("Sistema encerrado!");
                break;

            default:
                alert("Opção inválida!");
        }

    } while (opcao !== "5");
}

// Iniciar sistema
menu();
