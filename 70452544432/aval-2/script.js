
let tarefas = [];
let opcao;

do {
    console.log("\n===== GERENCIADOR DE TAREFAS =====");
    console.log("1 - Cadastrar nova tarefa");
    console.log("2 - Listar tarefas");
    console.log("3 - Marcar tarefa como concluída");
    console.log("4 - Alterar prioridade");
    console.log("0 - Sair");

    opcao = Number(prompt("Escolha uma opção:"));

    switch (opcao) {

        case 1:
            // Cadastrar tarefa
            let codigo = Number(prompt("Digite o código da tarefa:"));
            let titulo = prompt("Digite o título da tarefa:");
            let prioridade = Number(prompt("Digite a prioridade (1-Alta, 2-Média, 3-Baixa):"));

            // Validação do título
            if (!titulo || titulo.trim().length < 5) {
                alert("O título deve possuir no mínimo 5 caracteres!");
                break;
            }

            // Validação da prioridade
            if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
                alert("A prioridade deve ser 1, 2 ou 3!");
                break;
            }

            // Verificar código repetido
            if (tarefas.some(t => t.codigo === codigo)) {
                alert("Já existe uma tarefa com esse código!");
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
            // Listar tarefas
            if (tarefas.length === 0) {
                alert("Nenhuma tarefa cadastrada!");
            } else {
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
            break;

        case 3:
            // Marcar tarefa como concluída
            let codConcluir = Number(prompt("Digite o código da tarefa:"));

            let tarefaConcluir = tarefas.find(t => t.codigo === codConcluir);

            if (tarefaConcluir) {
                tarefaConcluir.concluida = true;
                alert("Tarefa marcada como concluída!");
            } else {
                alert("Tarefa não encontrada!");
            }
            break;

        case 4:
            // Alterar prioridade
            let codAlterar = Number(prompt("Digite o código da tarefa:"));

            let tarefaAlterar = tarefas.find(t => t.codigo === codAlterar);

            if (tarefaAlterar) {
                let novaPrioridade = Number(prompt("Digite a nova prioridade (1-Alta, 2-Média, 3-Baixa):"));

                if (!Number.isInteger(novaPrioridade) || novaPrioridade < 1 || novaPrioridade > 3) {
                    alert("Prioridade inválida! Digite 1, 2 ou 3.");
                } else {
                    tarefaAlterar.prioridade = novaPrioridade;
                    alert("Prioridade alterada com sucesso!");
                }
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
