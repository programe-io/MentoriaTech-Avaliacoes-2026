
let tarefas = [];
let geradorCodigo = 0;

// 1. VALIDAR DADOS DA TAREFA
function validarDadosDaTarefa(titulo, prioridade) {
    if (titulo.trim().length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres.");
    }

    if (prioridade < 1 || prioridade > 3 || !Number.isInteger(prioridade)) {
        throw new Error("A prioridade deve estar entre 1 e 3.");
    }
}

// 2. BUSCAR TAREFA PELO CÓDIGO
function buscarTarefa(codigo) {
    let tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (!tarefa) {
        throw new Error("Tarefa não encontrada.");
    }

    return tarefa;
}

// 3. CADASTRAR UMA NOVA TAREFA
function cadastrarTarefa(titulo, prioridade) {
    validarDadosDaTarefa(titulo, prioridade);

    geradorCodigo++;

    let novaTarefa = {
        codigo: geradorCodigo,
        titulo: titulo,
        prioridade: prioridade,
        status: true
    };

    tarefas.push(novaTarefa);

    console.log("Tarefa cadastrada com sucesso!");
    return novaTarefa;
}

// 4. LISTAR TODAS AS TAREFAS
function listarTarefas() {
    return tarefas;
}

// 5. CONCLUIR UMA TAREFA
function concluirTarefa(codigo) {
    let tarefa = buscarTarefa(codigo);

    if (tarefa.status === false) {
        throw new Error("Esta tarefa já foi concluída.");
    }

    tarefa.status = false;

    console.log("Tarefa concluída com sucesso!");
    return tarefa;
}

// 6. ALTERAR A PRIORIDADE
function alterarPrioridade(codigo, novaPrioridade) {
    let tarefa = buscarTarefa(codigo);

    validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

    tarefa.prioridade = novaPrioridade;

    console.log("Prioridade alterada com sucesso!");
    return tarefa;
}

// 7. EXIBIR UMA TAREFA
function exibirTarefa(tarefa) {
    console.log("----------------------------");
    console.log("Código: " + tarefa.codigo);
    console.log("Título: " + tarefa.titulo);

    let nomePrioridade = "";

    if (tarefa.prioridade === 1) {
        nomePrioridade = "Alta";
    } else if (tarefa.prioridade === 2) {
        nomePrioridade = "Média";
    } else {
        nomePrioridade = "Baixa";
    }

    console.log("Prioridade: " + nomePrioridade);
    console.log("Status: " +
        (tarefa.status ? "Em andamento" : "Concluída"));
    console.log("----------------------------");
}

// 8. EXIBIR TODAS AS TAREFAS
function exibirTodasAsTarefas() {
    let lista = listarTarefas();

    if (lista.length === 0) {
        console.log("Nenhuma tarefa cadastrada.");
        return;
    }

    console.log("LISTA DE TAREFAS:");

    lista.forEach(function(tarefa) {
        exibirTarefa(tarefa);
    });
}

// 9. MENU PRINCIPAL
function exibirMenu() {
    return prompt(
        "GERENCIADOR DE TAREFAS\n\n" +
        "1 - Cadastrar tarefa\n" +
        "2 - Listar tarefas\n" +
        "3 - Concluir tarefa\n" +
        "4 - Alterar prioridade\n" +
        "5 - Buscar tarefa\n" +
        "0 - Sair\n\n" +
        "Escolha uma opção:"
    );
}

// 10. EXECUTAR AS OPÇÕES DO MENU
function executarOpcao(opcao) {
    try {
        switch (opcao) {
            case "1":
                let titulo = prompt("Digite o título da tarefa:");
                if (titulo === null) return;

                let prioridade = Number(prompt(
                    "Digite a prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
                ));

                cadastrarTarefa(titulo, prioridade);
                break;

            case "2":
                exibirTodasAsTarefas();
                break;

            case "3":
                let codigoConclusao = Number(
                    prompt("Digite o código da tarefa:")
                );

                concluirTarefa(codigoConclusao);
                break;

            case "4":
                let codigoAlteracao = Number(
                    prompt("Digite o código da tarefa:")
                );

                let novaPrioridade = Number(prompt(
                    "Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa"
                ));

                alterarPrioridade(codigoAlteracao, novaPrioridade);
                break;

            case "5":
                let codigoBusca = Number(
                    prompt("Digite o código da tarefa:")
                );

                let tarefaEncontrada = buscarTarefa(codigoBusca);
                exibirTarefa(tarefaEncontrada);
                break;

            case "0":
                console.log("Sistema encerrado!");
                break;

            default:
                console.log("Opção inválida!");
        }

    } catch (erro) {
        console.log("Erro: " + erro.message);
        alert(erro.message);
    }
}

// 11. INICIAR O SISTEMA
function iniciarSistema() {
    let opcao = "";

    while (opcao !== "0") {
        opcao = exibirMenu();

        if (opcao === null) {
            break;
        }

        executarOpcao(opcao);
    }

    console.log("Obrigado por utilizar o sistema!");
}

iniciarSistema();
