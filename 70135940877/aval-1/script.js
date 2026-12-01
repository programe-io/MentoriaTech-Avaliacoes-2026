
let tarefas = [];
let opcao;

do {
    opcao = Number(prompt(
        "=== GERENCIAMENTO DE TAREFAS ===\n\n" +
        "1 - Cadastrar nova tarefa\n" +
        "2 - Listar tarefas\n" +
        "3 - Marcar tarefa como concluída\n" +
        "4 - Alterar prioridade\n" +
        "5 - Sair\n\n" +
        "Escolha uma opção:"
    ));

    switch (opcao) {

        // CADASTRAR TAREFA
        case 1:
            let codigo = Number(prompt("Digite o código da tarefa:"));

            if (!Number.isInteger(codigo) || codigo <= 0) {
                alert("Código inválido!");
                break;
            }

            let existe = tarefas.find(t => t.codigo === codigo);

            if (existe) {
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

        // LISTAR TAREFAS
        case 2:
            if (tarefas.length === 0) {
                alert("Nenhuma tarefa cadastrada!");
            } else {
                let lista = "=== LISTA DE TAREFAS ===\n\n";

                tarefas.forEach(tarefa => {
                    lista +=
                        "Código: " + tarefa.codigo + "\n" +
                        "Título: " + tarefa.titulo + "\n" +
                        "Prioridade: " + tarefa.prioridade + "\n" +
                        "Status: " +
                        (tarefa.concluida ? "Concluída" : "Pendente") +
                        "\n\n";
                });

                alert(lista);
            }
            break;

        // MARCAR COMO CONCLUÍDA
        case 3:
            let codConcluir = Number(
                prompt("Digite o código da tarefa:")
            );

            let tarefaConcluir = tarefas.find(
                t => t.codigo === codConcluir
            );

            if (tarefaConcluir) {
                tarefaConcluir.concluida = true;
                alert("Tarefa marcada como concluída!");
            } else {
                alert("Tarefa não encontrada!");
            }
            break;

        // ALTERAR PRIORIDADE
        case 4:
            let codAlterar = Number(
                prompt("Digite o código da tarefa:")
            );

            let tarefaAlterar = tarefas.find(
                t => t.codigo === codAlterar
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
                    alert("Prioridade inválida! Digite 1, 2 ou 3.");
                }

            } else {
                alert("Tarefa não encontrada!");
            }
            break;

        // SAIR
        case 5:
            alert("Sistema encerrado!");
            break;

        default:
            alert("Opção inválida! Tente novamente.");
    }

} while (opcao !== 5);
