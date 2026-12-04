
let tarefas = [];
let opcao;

do {
    opcao = Number(prompt(
        "=== GERENCIADOR DE TAREFAS ===\n" +
        "1 - Adicionar tarefa\n" +
        "2 - Listar tarefas\n" +
        "3 - Remover tarefa\n" +
        "4 - Sair"
    ));

    switch (opcao) {
        case 1:
            let tarefa = prompt("Digite a tarefa:");
            tarefas.push(tarefa);
            console.log("Tarefa adicionada!");
            break;

        case 2:
            console.log("=== MINHAS TAREFAS ===");

            if (tarefas.length === 0) {
                console.log("Nenhuma tarefa cadastrada.");
            } else {
                tarefas.forEach(function(item, index) {
                    console.log((index + 1) + " - " + item);
                });
            }
            break;

        case 3:
            let numero = Number(prompt("Digite o número da tarefa para remover:"));

            if (numero >= 1 && numero <= tarefas.length) {
                tarefas.splice(numero - 1, 1);
                console.log("Tarefa removida!");
            } else {
                console.log("Tarefa inválida!");
            }
            break;

        case 4:
            console.log("Sistema encerrado!");
            break;

        default:
            console.log("Opção inválida!");
    }

} while (opcao !== 4);
