
let tarefas = [];

function adicionarTarefa() {
    let nome = prompt("Digite o nome da tarefa:");

    if (nome === null || nome.trim() === "") {
        alert("Digite uma tarefa válida!");
        return;
    }

    tarefas.push({
        id: Date.now(),
        nome: nome,
        concluida: false
    });

    alert("Tarefa adicionada com sucesso!");
}

function listarTarefas() {
    if (tarefas.length === 0) {
        alert("Nenhuma tarefa cadastrada!");
        return;
    }

    let lista = "=== MINHAS TAREFAS ===\n";

    tarefas.forEach((tarefa, index) => {
        lista += `${index + 1} - ${tarefa.nome} | `;
        lista += tarefa.concluida ? "Concluída\n" : "Pendente\n";
    });

    alert(lista);
}

function concluirTarefa() {
    let numero = Number(prompt("Digite o número da tarefa:"));
    let tarefa = tarefas[numero - 1];

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        alert("Status da tarefa atualizado!");
    } else {
        alert("Tarefa não encontrada!");
    }
}

function editarTarefa() {
    let numero = Number(prompt("Digite o número da tarefa:"));
    let tarefa = tarefas[numero - 1];

    if (tarefa) {
        let novoNome = prompt("Digite o novo nome:");

        if (novoNome && novoNome.trim() !== "") {
            tarefa.nome = novoNome;
            alert("Tarefa editada com sucesso!");
        }
    } else {
        alert("Tarefa não encontrada!");
    }
}

function excluirTarefa() {
    let numero = Number(prompt("Digite o número da tarefa:"));

    if (numero >= 1 && numero <= tarefas.length) {
        tarefas.splice(numero - 1, 1);
        alert("Tarefa excluída!");
    } else {
        alert("Tarefa não encontrada!");
    }
}

function menu() {
    let opcao;

    do {
        opcao = prompt(
            "=== GERENCIADOR DE TAREFAS ===\n\n" +
            "1 - Adicionar tarefa\n" +
            "2 - Listar tarefas\n" +
            "3 - Concluir/Retomar tarefa\n" +
            "4 - Editar tarefa\n" +
            "5 - Excluir tarefa\n" +
            "0 - Sair"
        );

        switch (opcao) {
            case "1":
                adicionarTarefa();
                break;

            case "2":
                listarTarefas();
                break;

            case "3":
                concluirTarefa();
                break;

            case "4":
                editarTarefa();
                break;

            case "5":
                excluirTarefa();
                break;

            case "0":
                alert("Sistema encerrado!");
                break;

            default:
                alert("Opção inválida!");
        }

    } while (opcao !== "0");
}

menu();
