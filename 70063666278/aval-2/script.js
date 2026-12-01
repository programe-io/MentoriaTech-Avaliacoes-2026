
let tarefas = [];
let proximoCodigo = 1;

// Cadastrar uma nova tarefa
function cadastrarTarefa() {
    let titulo = prompt("Digite o título da tarefa:");

    if (!titulo || titulo.trim().length < 5) {
        alert("Erro: O título deve possuir no mínimo 5 caracteres!");
        return;
    }

    let prioridade = Number(prompt(
        "Digite a prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    ));

    if (![1, 2, 3].includes(prioridade)) {
        alert("Erro: A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    let tarefa = {
        codigo: proximoCodigo++,
        titulo: titulo.trim(),
        prioridade: prioridade,
        status: false
    };

    tarefas.push(tarefa);

    alert("Tarefa cadastrada com sucesso!");
}

// Listar tarefas cadastradas
function listarTarefas() {
    if (tarefas.length === 0) {
        alert("Nenhuma tarefa cadastrada!");
        return;
    }

    let lista = "===== LISTA DE TAREFAS =====\n\n";

    tarefas.forEach(function(tarefa) {
        let prioridadeTexto = "";

        if (tarefa.prioridade === 1) {
            prioridadeTexto = "Alta";
        } else if (tarefa.prioridade === 2) {
            prioridadeTexto = "Média";
        } else {
            prioridadeTexto = "Baixa";
        }

        lista +=
            "Código: " + tarefa.codigo + "\n" +
            "Título: " + tarefa.titulo + "\n" +
            "Prioridade: " + prioridadeTexto + "\n" +
            "Status: " + (tarefa.status ? "Concluída" : "Pendente") +
            "\n--------------------------\n";
    });

    alert(lista);
}

// Marcar tarefa como concluída
function concluirTarefa() {
    let codigo = Number(prompt("Digite o código da tarefa:"));

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    tarefa.status = true;

    alert("Tarefa marcada como concluída!");
}

// Alterar prioridade da tarefa
function alterarPrioridade() {
    let codigo = Number(prompt("Digite o código da tarefa:"));

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    let novaPrioridade = Number(prompt(
        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    ));

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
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
            "===== GERENCIAMENTO DE TAREFAS =====\n\n" +
            "1 - Cadastrar tarefa\n" +
            "2 - Listar tarefas\n" +
            "3 - Concluir tarefa\n" +
            "4 - Alterar prioridade\n" +
            "0 - Sair\n\n" +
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

            case "0":
                alert("Sistema encerrado!");
                break;

            case null:
                opcao = "0";
                break;

            default:
                alert("Opção inválida!");
        }

    } while (opcao !== "0");
}

// Iniciar o sistema
menu();
