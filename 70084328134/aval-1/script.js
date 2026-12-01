
let tarefas = [];
let opcao;

do {
    opcao = Number(prompt(
        "===== GERENCIAMENTO DE TAREFAS =====\n\n" +
        "1 - Cadastrar nova tarefa\n" +
        "2 - Listar tarefas\n" +
        "3 - Marcar tarefa como concluída\n" +
        "4 - Alterar prioridade\n" +
        "0 - Sair\n\n" +
        "Escolha uma opção:"
    ));

    switch (opcao) {

        // Cadastrar tarefa
        case 1: {
            let codigo = Number(prompt("Digite o código da tarefa:"));

            let existe = tarefas.find(t => t.codigo === codigo);

            if (!codigo || existe) {
                alert("Código inválido ou já cadastrado!");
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
        }

        // Listar tarefas
        case 2: {
            if (tarefas.length === 0) {
                alert("Nenhuma tarefa cadastrada!");
                break;
            }

            let lista = "===== LISTA DE TAREFAS =====\n\n";

            tarefas.forEach(tarefa => {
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
                    "Status: " +
                    (tarefa.concluida ? "Concluída" : "Pendente") +
                    "\n\n";
            });

            alert(lista);
            break;
        }

        // Marcar tarefa como concluída
        case 3: {
            let codigo = Number(prompt(
                "Digite o código da tarefa que deseja concluir:"
            ));

            let tarefa = tarefas.find(t => t.codigo === codigo);

            if (tarefa) {
                tarefa.concluida = true;
                alert("Tarefa marcada como concluída!");
            } else {
                alert("Tarefa não encontrada!");
            }

            break;
        }

        // Alterar prioridade
        case 4: {
            let codigo = Number(prompt(
                "Digite o código da tarefa:"
            ));

            let tarefa = tarefas.find(t => t.codigo === codigo);

            if (!tarefa) {
                alert("Tarefa não encontrada!");
                break;
            }

            let novaPrioridade = Number(prompt(
                "Digite a nova prioridade:\n" +
                "1 - Alta\n" +
                "2 - Média\n" +
                "3 - Baixa"
            ));

            if (![1, 2, 3].includes(novaPrioridade)) {
                alert("Prioridade inválida! Digite 1, 2 ou 3.");
                break;
            }

            tarefa.prioridade = novaPrioridade;

            alert("Prioridade alterada com sucesso!");
            break;
        }

        case 0:
            alert("Sistema encerrado!");
            break;

        default:
            alert("Opção inválida! Tente novamente.");
    }

} while (opcao !== 0);
