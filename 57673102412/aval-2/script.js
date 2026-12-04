
let tarefas = [];

// Cadastrar uma nova tarefa
function cadastrarTarefa() {
    let codigo = Number(prompt("Digite o código da tarefa:"));
    let titulo = prompt("Digite o título da tarefa:");
    let prioridade = Number(prompt("Digite a prioridade (1 - Alta, 2 - Média, 3 - Baixa):"));

    // Validar título
    if (!titulo || titulo.trim().length < 5) {
        alert("Erro: O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (![1, 2, 3].includes(prioridade)) {
        alert("Erro: A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    // Verificar código repetido
    if (tarefas.some(t => t.codigo === codigo)) {
        alert("Já existe uma tarefa com esse código!");
        return;
    }

    // Adicionar tarefa
    tarefas.push({
        codigo: codigo,
        titulo: titulo.trim(),
        prioridade: prioridade,
        concluida: false
    });

    alert("Tarefa cadastrada com sucesso!");
}

// Listar tarefas
function listarTarefas() {
    if (tarefas.length === 0) {
        alert("Nenhuma tarefa cadastrada!");
        return;
    }

    let lista = "===== LISTA DE TAREFAS =====\n";

    tarefas.forEach(tarefa => {
        lista +=
            "\nCódigo: " + tarefa.codigo +
            "\nTítulo: " + tarefa.titulo +
            "\nPrioridade: " + tarefa.prioridade +
            "\nStatus: " + (tarefa.concluida ? "Concluída" : "Pendente") +
            "\n--------------------------";
    });

    alert(lista);
}

// Marcar tarefa como concluída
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

// Alterar prioridade
function alterarPrioridade() {
    let codigo = Number(prompt("Digite o código da tarefa:"));

    let tarefa = tarefas.find(t => t.codigo === codigo);

    if (tarefa) {
        let novaPrioridade = Number(
            prompt("Digite a nova prioridade (1 - Alta, 2 - Média, 3 - Baixa):")
        );

        if (![1, 2, 3].includes(novaPrioridade)) {
            alert("Prioridade inválida! Digite 1, 2 ou 3.");
            return;
        }

        tarefa.prioridade = novaPrioridade;

        alert("Prioridade alterada com sucesso!");
    } else {
        alert("Tarefa não encontrada!");
    }
}

// Menu principal
let opcao;

do {
    opcao = Number(prompt(
        "===== GERENCIAMENTO DE TAREFAS =====\n\n" +
        "1 - Cadastrar tarefa\n" +
        "2 - Listar tarefas\n" +
        "3 - Marcar tarefa como concluída\n" +
        "4 - Alterar prioridade\n" +
        "0 - Sair\n\n" +
        "Escolha uma opção:"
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
