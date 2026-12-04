
let tarefas = [];
let codigo = 1;

function cadastrarTarefa() {
    let titulo = prompt("Digite o título da tarefa:");

    if (titulo === null) return;

    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    let prioridade = Number(prompt(
        "Digite a prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    ));

    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida! Escolha entre 1 e 3.");
        return;
    }

    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);
    codigo++;

    alert("Tarefa cadastrada com sucesso!");
}

function listarTarefas() {
    if (tarefas.length === 0) {
        alert("Nenhuma tarefa cadastrada.");
        return;
    }

    let lista = "LISTA DE TAREFAS:\n\n";

    for (let tarefa of tarefas) {
        lista += "Código: " + tarefa.codigo + "\n";
        lista += "Título: " + tarefa.titulo + "\n";
        lista += "Prioridade: " + tarefa.prioridade + "\n";
        lista += "Status: " +
            (tarefa.concluida ? "Concluída" : "Pendente") + "\n\n";
    }

    alert(lista);
}

function concluirTarefa() {
    let cod = Number(prompt("Digite o código da tarefa:"));

    let tarefa = tarefas.find(t => t.codigo === cod);

    if (tarefa) {
        tarefa.concluida = true;
        alert("Tarefa concluída com sucesso!");
    } else {
        alert("Tarefa não encontrada!");
    }
}

function alterarPrioridade() {
    let cod = Number(prompt("Digite o código da tarefa:"));

    let tarefa = tarefas.find(t => t.codigo === cod);

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    let prioridade = Number(prompt(
        "Nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
    ));

    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida!");
        return;
    }

    tarefa.prioridade = prioridade;

    alert("Prioridade alterada com sucesso!");
}

// MENU PRINCIPAL

let opcao;

do {
    opcao = prompt(
        "GERENCIADOR DE TAREFAS\n\n" +
        "1 - Cadastrar tarefa\n" +
        "2 - Listar tarefas\n" +
        "3 - Marcar tarefa como concluída\n" +
        "4 - Alterar prioridade\n" +
        "0 - Sair"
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

        default:
            alert("Opção inválida!");
    }

} while (opcao !== "0" && opcao !== null);
