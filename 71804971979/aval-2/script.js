
let tarefas = [];
let opcao;

do {
    console.log("\n===== GERENCIAMENTO DE TAREFAS =====");
    console.log("1 - Cadastrar nova tarefa");
    console.log("2 - Listar tarefas");
    console.log("3 - Marcar tarefa como concluída");
    console.log("4 - Alterar prioridade da tarefa");
    console.log("0 - Sair");

    opcao = Number(prompt("Escolha uma opção:"));

    switch (opcao) {

        case 1:
            // Cadastrar nova tarefa
            let codigo = Number(prompt("Digite o código da tarefa:"));

            let titulo = prompt("Digite o título da tarefa:");

            // Validar título
            while (!titulo || titulo.trim().length < 5) {
                alert("Erro! O título deve ter no mínimo 5 caracteres.");
                titulo = prompt("Digite novamente o título:");
            }

            let prioridade = Number(prompt(
                "Digite a prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
            ));

            // Validar prioridade
            while (![1, 2, 3].includes(prioridade)) {
                alert("Erro! A prioridade deve ser 1, 2 ou 3.");

                prioridade = Number(prompt(
                    "Digite a prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
                ));
            }

            tarefas.push({
                codigo: codigo,
                titulo: titulo,
                prioridade: prioridade,
                concluida: false
            });

            alert("Tarefa cadastrada com sucesso!");
            break;

        case 2:
            // Listar tarefas
            if (tarefas.length === 0) {
                alert("Nenhuma tarefa cadastrada!");
            } else {
                let lista = "===== LISTA DE TAREFAS =====\n";

                tarefas.forEach(function(tarefa) {
                    lista += "\nCódigo: " + tarefa.codigo;
                    lista += "\nTítulo: " + tarefa.titulo;

                    lista += "\nPrioridade: " +
                        (tarefa.prioridade === 1 ? "Alta" :
                        tarefa.prioridade === 2 ? "Média" : "Baixa");

                    lista += "\nStatus: " +
                        (tarefa.concluida ? "Concluída" : "Pendente");

                    lista += "\n-------------------------";
                });

                alert(lista);
            }
            break;

        case 3:
            // Marcar tarefa como concluída
            let codConclusao = Number(prompt(
                "Digite o código da tarefa:"
            ));

            let tarefaConcluir = tarefas.find(
                tarefa => tarefa.codigo === codConclusao
            );

            if (tarefaConcluir) {
                tarefaConcluir.concluida = true;
                alert("Tarefa marcada como concluída!");
            } else {
                alert("Tarefa não encontrada!");
            }
            break;

        case 4:
            // Alterar prioridade
            let codPrioridade = Number(prompt(
                "Digite o código da tarefa:"
            ));

            let tarefaAlterar = tarefas.find(
                tarefa => tarefa.codigo === codPrioridade
            );

            if (tarefaAlterar) {
                let novaPrioridade = Number(prompt(
                    "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
                ));

                // Validar nova prioridade
                while (![1, 2, 3].includes(novaPrioridade)) {
                    alert("Prioridade inválida! Digite 1, 2 ou 3.");

                    novaPrioridade = Number(prompt(
                        "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
                    ));
                }

                tarefaAlterar.prioridade = novaPrioridade;

                alert("Prioridade alterada com sucesso!");
            } else {
                alert("Tarefa não encontrada!");
            }
            break;

        case 0:
            alert("Sistema encerrado!");
            break;

        default:
            alert("Opção inválida! Tente novamente.");
    }

} while (opcao !== 0);
