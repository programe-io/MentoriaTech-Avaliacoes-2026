
// Lista para armazenar as tarefas
let tarefas = [];
let proximoCodigo = 1;

// Aguarda o carregamento do HTML
document.addEventListener("DOMContentLoaded", function() {

    const formulario = document.getElementById("formTarefa");

    // Verifica se o formulário existe
    if (!formulario) {
        console.error("Formulário não encontrado!");
        return;
    }

    // CADASTRAR TAREFA
    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const titulo = document.getElementById("titulo").value.trim();
        const prioridade = Number(document.getElementById("prioridade").value);

        // Validar título
        if (titulo.length < 5) {
            mostrarMensagem("O título precisa ter pelo menos 5 caracteres!", "red");
            return;
        }

        // Validar prioridade
        if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
            mostrarMensagem("Escolha uma prioridade entre 1 e 3!", "red");
            return;
        }

        // Criar nova tarefa
        const novaTarefa = {
            codigo: proximoCodigo,
            titulo: titulo,
            prioridade: prioridade,
            concluida: false
        };

        // Adicionar à lista
        tarefas.push(novaTarefa);

        proximoCodigo++;

        // Atualizar a tabela
        listarTarefas();

        // Limpar formulário
        formulario.reset();

        mostrarMensagem("Tarefa cadastrada com sucesso!", "green");
    });

    // LISTAR TAREFAS
    function listarTarefas() {

        const lista = document.getElementById("listaTarefas");

        lista.innerHTML = "";

        if (tarefas.length === 0) {
            const linha = document.createElement("tr");
            const celula = document.createElement("td");

            celula.colSpan = 5;
            celula.textContent = "Nenhuma tarefa cadastrada.";

            linha.appendChild(celula);
            lista.appendChild(linha);

            return;
        }

        tarefas.forEach(function(tarefa) {

            const linha = document.createElement("tr");

            // Código
            const colunaCodigo = document.createElement("td");
            colunaCodigo.textContent = tarefa.codigo;
            linha.appendChild(colunaCodigo);

            // Título
            const colunaTitulo = document.createElement("td");
            colunaTitulo.textContent = tarefa.titulo;
            linha.appendChild(colunaTitulo);

            // Prioridade
            const colunaPrioridade = document.createElement("td");

            const prioridades = {
                1: "Alta",
                2: "Média",
                3: "Baixa"
            };

            colunaPrioridade.textContent =
                tarefa.prioridade + " - " + prioridades[tarefa.prioridade];

            linha.appendChild(colunaPrioridade);

            // Status
            const colunaStatus = document.createElement("td");

            colunaStatus.textContent = tarefa.concluida
                ? "Concluída"
                : "Pendente";

            colunaStatus.className = tarefa.concluida
                ? "concluida"
                : "pendente";

            linha.appendChild(colunaStatus);

            // Ações
            const colunaAcoes = document.createElement("td");

            // Botão concluir
            if (!tarefa.concluida) {

                const botaoConcluir = document.createElement("button");

                botaoConcluir.textContent = "Concluir";
                botaoConcluir.className = "btn-concluir";

                botaoConcluir.addEventListener("click", function() {
                    concluirTarefa(tarefa.codigo);
                });

                colunaAcoes.appendChild(botaoConcluir);
            }

            // Botão alterar prioridade
            const botaoPrioridade = document.createElement("button");

            botaoPrioridade.textContent = "Alterar prioridade";
            botaoPrioridade.className = "btn-prioridade";

            botaoPrioridade.addEventListener("click", function() {
                alterarPrioridade(tarefa.codigo);
            });

            colunaAcoes.appendChild(botaoPrioridade);

            linha.appendChild(colunaAcoes);

            lista.appendChild(linha);
        });
    }

    // CONCLUIR TAREFA
    function concluirTarefa(codigo) {

        const tarefa = tarefas.find(function(item) {
            return item.codigo === codigo;
        });

        if (tarefa) {

            tarefa.concluida = true;

            listarTarefas();

            mostrarMensagem("Tarefa concluída com sucesso!", "green");
        }
    }

    // ALTERAR PRIORIDADE
    function alterarPrioridade(codigo) {

        const tarefa = tarefas.find(function(item) {
            return item.codigo === codigo;
        });

        if (!tarefa) return;

        const novaPrioridade = prompt(
            "Digite a nova prioridade:\n\n1 - Alta\n2 - Média\n3 - Baixa"
        );

        if (novaPrioridade === null) return;

        const prioridade = Number(novaPrioridade.trim());

        if (
            novaPrioridade.trim() === "" ||
            !Number.isInteger(prioridade) ||
            prioridade < 1 ||
            prioridade > 3
        ) {
            mostrarMensagem("Prioridade inválida! Digite 1, 2 ou 3.", "red");
            return;
        }

        tarefa.prioridade = prioridade;

        listarTarefas();

        mostrarMensagem("Prioridade alterada com sucesso!", "green");
    }

    // MOSTRAR MENSAGEM
    function mostrarMensagem(texto, cor) {

        const mensagem = document.getElementById("mensagem");

        mensagem.textContent = texto;
        mensagem.style.color = cor;
    }

    // Exibir lista inicial
    listarTarefas();

});
