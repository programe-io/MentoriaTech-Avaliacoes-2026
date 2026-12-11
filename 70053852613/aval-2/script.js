
let tarefas = [];
let opcao;

do {
    opcao = Number(prompt(
        "===== GERENCIADOR DE TAREFAS =====\n\n" +
        "1 - Cadastrar tarefa\n" +
        "2 - Listar tarefas\n" +
        "3 - Marcar tarefa como concluída\n" +
        "4 - Alterar prioridade\n" +
        "0 - Sair\n\n" +
        "Escolha uma opção:"
    ));

    switch (opcao) {

        case 1:
            let codigo = Number(prompt("Digite o código da tarefa:"));

            if (!Number.isInteger(codigo) || codigo <= 0) {
                alert("Código inválido!");
                break;
            }

            if (tarefas.some(t => t.codigo === codigo)) {
                alert("Esse código já está cadastrado!");
                break;
            }

            let titulo = prompt("Digite o título da tarefa:");

            if (!titulo || titulo.trim().length < 5) {
                alert("O título deve ter no mínimo 5 caracteres!");
                break;
            }

            let prioridade = Number(prompt(
                "Digite a prioridade:\n" +
                "1 - Alta\n" +
                "2 - Média\n" +
                "3 - Baixa"
            ));

            if (![1, 2, 3].includes(prioridade)) {
                alert("Prioridade inválida! Digite 1, 2 ou 3.");
                break;
            }

            tarefas.push({
                codigo: codigo,
                titulo: titulo.trim(),
                prioridade: prioridade,
                concluida: false
            });

            alert("Tarefa cadastrada com sucesso!");
            break;

        case 2:
            if (tarefas.length === 0) {
                alert("Nenhuma tarefa cadastrada!");
            } else {
                let lista = "===== LISTA DE TAREFAS =====\n";

                tarefas.forEach(tarefa => {
                    lista +=
                        "\nCódigo: " + tarefa.codigo +
                        "\nTítulo: " + tarefa.titulo +
                        "\nPrioridade: " + tarefa.prioridade +
                        "\nStatus: " +
                        (tarefa.concluida ? "Concluída" : "Pendente") +
                        "\n--------------------------";
                });

                alert(lista);
            }
            break;

        case 3:
            let codigoConcluir = Number(prompt(
                "Digite o código da tarefa que deseja concluir:"
            ));

            let tarefaConcluir = tarefas.find(
                t => t.codigo === codigoConcluir
            );

            if (tarefaConcluir) {
                tarefaConcluir.concluida = true;
                alert("Tarefa marcada como concluída!");
            } else {
                alert("Tarefa não encontrada!");
            }
            break;

        case 4:
            let codigoAlterar = Number(prompt(
                "Digite o código da tarefa:"
            ));

            let tarefaAlterar = tarefas.find(
                t => t.codigo === codigoAlterar
            );

            if (tarefaAlterar) {
                let novaPrioridade = Number(prompt(
                    "Digite a nova prioridade:\n" +
                    "1 - Alta\n" +
                    "2 - Média\n" +
                    "3 - Baixa"
                ));

                if ([1, 2, 3].includes(novaPrioridade)) {
                    tarefaAlterar.prioridade = novaPrioridade;
                    alert("Prioridade alterada com sucesso!");
                } else {
                    alert("Prioridade inválida!");
                }
            } else {
                alert("Tarefa não encontrada!");
            }
            break;

        case 0:
            alert("Sistema encerrado!");
            break;

        default:
            alert("Opção inválida!");
    }

} while (opcao !== 0);
