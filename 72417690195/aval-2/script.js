
let tarefas = [];

function cadastrarTarefa() {
    let codigo = Number(prompt("Digite o código da tarefa:"));
    let titulo = prompt("Digite o título da tarefa:");

    if (!titulo || titulo.trim().length < 5) {
        alert("Erro: o título deve ter no mínimo 5 caracteres!");
        return;
    }

    let prioridade = Number(prompt("Digite a prioridade (1-Alta, 2-Média, 3-Baixa):"));

    if (![1, 2, 3].includes(prioridade)) {
        alert("Erro: prioridade deve ser 1, 2 ou 3!");
        return;
    }

    tarefas.push({
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    });

    alert("Tarefa cadastrada com sucesso!");
}

function listarTarefas() {
    let lista = "";

    tarefas.forEach(tarefa => {
        lista += `Código: ${tarefa.codigo}
Título: ${tarefa.titulo}
Prioridade: ${tarefa.prioridade}
Status: ${tarefa.concluida ? "Concluída" : "Pendente"}

`;
    });

    alert(lista || "Nenhuma tarefa cadastrada.");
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
        let novaPrioridade = Number(
            prompt("Digite a nova prioridade (1-Alta, 2-Média, 3-Baixa):")
        );

        if ([1, 2, 3].includes(novaPrioridade)) {
            tarefa.prioridade = novaPrioridade;
            alert("Prioridade alterada com sucesso!");
        } else {
            alert("Prioridade inválida! Digite 1, 2 ou 3.");
        }
    } else {
        alert("Tarefa não encontrada!");
    }
}

// Menu principal
let opcao;

do {
    opcao = prompt(
        "SISTEMA DE TAREFAS\n\n" +
        "1 - Cadastrar tarefa\n" +
        "2 - Listar tarefas\n" +
        "3 - Concluir tarefa\n" +
        "4 - Alterar prioridade\n" +
        "5 - Sair"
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
