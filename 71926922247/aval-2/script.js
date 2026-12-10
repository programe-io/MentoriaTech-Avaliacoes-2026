
let tarefas = [];

function cadastrarTarefa() {
    let codigo = Number(prompt("Digite o código da tarefa:"));
    let titulo = prompt("Digite o título da tarefa:");
    let prioridade = Number(prompt("Digite a prioridade (1 - Alta, 2 - Média, 3 - Baixa):"));

    if (!titulo || titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    tarefas.push({
        codigo: codigo,
        titulo: titulo.trim(),
        prioridade: prioridade,
        concluida: false
    });

    alert("Tarefa cadastrada com sucesso!");
}

function listarTarefas() {
    if (tarefas.length === 0) {
        alert("Nenhuma tarefa cadastrada!");
        return;
    }

    let lista = "";

    tarefas.forEach(function(tarefa) {
        lista +=
            "\nCódigo: " + tarefa.codigo +
            "\nTítulo: " + tarefa.titulo +
            "\nPrioridade: " + tarefa.prioridade +
            "\nStatus: " + (tarefa.concluida ? "Concluída" : "Pendente") +
            "\n-------------------------";
    });

    alert(lista);
}

function concluirTarefa() {
    let codigo = Number(prompt("Digite o código da tarefa:"));

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        tarefa.concluida = true;
        alert("Tarefa marcada como concluída!");
    } else {
        alert("Tarefa não encontrada!");
    }
}

function alterarPrioridade() {
    let codigo = Number(prompt("Digite o código da tarefa:"));

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        let prioridade = Number(prompt(
            "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
        ));

        if (![1, 2, 3].includes(prioridade)) {
            alert("Prioridade inválida!");
            return;
        }

        tarefa.prioridade = prioridade;
        alert("Prioridade alterada com sucesso!");
    } else {
        alert("Tarefa não encontrada!");
    }
}

// Menu principal
let opcao;

do {
    opcao = Number(prompt(
        "GERENCIADOR DE TAREFAS\n\n" +
        "1 - Cadastrar tarefa\n" +
        "2 - Listar tarefas\n" +
        "3 - Marcar como concluída\n" +
        "4 - Alterar prioridade\n" +
        "0 - Sair"
    ));

    switch (opcao) {
        case 1:
            cadastrarTarefa();
            break;

        case 2:
            listarTarefas();
            break;

        case 3:
            concluirTarefa();
            break;

        case 4:
            alterarPrioridade();
            break;

        case 0:
            alert("Sistema encerrado!");
            break;

        default:
            alert("Opção inválida!");
    }

} while (opcao !== 0);
