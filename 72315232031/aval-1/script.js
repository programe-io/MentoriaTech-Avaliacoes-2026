
// LISTA DE TAREFAS
let tarefas = [];
let proximoCodigo = 1;

// ELEMENTOS DO HTML
const formulario = document.getElementById("formulario");
const tituloInput = document.getElementById("titulo");
const prioridadeInput = document.getElementById("prioridade");
const listaTarefas = document.getElementById("listaTarefas");

// 1. CADASTRAR NOVA TAREFA
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = tituloInput.value.trim();
    const prioridade = Number(prioridadeInput.value);

    // VALIDAR TÍTULO
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // VALIDAR PRIORIDADE
    if (![1, 2, 3].includes(prioridade)) {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    // CRIAR OBJETO DA TAREFA
    const tarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    // ADICIONAR NA LISTA
    tarefas.push(tarefa);

    proximoCodigo++;

    alert("Tarefa cadastrada com sucesso!");

    formulario.reset();

    listarTarefas();

});


// 2. LISTAR TAREFAS
function listarTarefas() {

    listaTarefas.innerHTML = "";

    if (tarefas.length === 0) {

        listaTarefas.innerHTML =
            "<p>Nenhuma tarefa cadastrada.</p>";

        atualizarResumo();
        return;
    }

    tarefas.forEach(function(tarefa) {

        // IDENTIFICAR PRIORIDADE
        let nomePrioridade = "";
        let classePrioridade = "";

        if (tarefa.prioridade === 1) {

            nomePrioridade = "Alta";
            classePrioridade = "prioridade-alta";

        } else if (tarefa.prioridade === 2) {

            nomePrioridade = "Média";
            classePrioridade = "prioridade-media";

        } else {

            nomePrioridade = "Baixa";
            classePrioridade = "prioridade-baixa";
        }

        // IDENTIFICAR STATUS
        const status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        const classeStatus = tarefa.concluida
            ? "concluida"
            : "pendente";

        // CRIAR ELEMENTO
        const elemento = document.createElement("div");

        elemento.className = "tarefa";

        // CONTEÚDO DA TAREFA
        const tituloElemento = document.createElement("h3");
        tituloElemento.textContent = tarefa.titulo;

        const codigoElemento = document.createElement("p");
        codigoElemento.textContent = "Código: " + tarefa.codigo;

        const prioridadeElemento = document.createElement("p");
        prioridadeElemento.textContent =
            "Prioridade: " + nomePrioridade;
        prioridadeElemento.className = classePrioridade;

        const statusElemento = document.createElement("p");
        statusElemento.textContent = "Status: " + status;
        statusElemento.className = classeStatus;

        elemento.append(
            tituloElemento,
            codigoElemento,
            prioridadeElemento,
            statusElemento
        );

        // BOTÃO CONCLUIR
        if (!tarefa.concluida) {

            const botaoConcluir = document.createElement("button");

            botaoConcluir.textContent = "Concluir";
            botaoConcluir.className = "btn-concluir";

            botaoConcluir.addEventListener("click", function() {
                concluirTarefa(tarefa.codigo);
            });

            elemento.appendChild(botaoConcluir);
        }

        // BOTÃO ALTERAR PRIORIDADE
        const botaoAlterar = document.createElement("button");

        botaoAlterar.textContent = "Alterar Prioridade";
        botaoAlterar.className = "btn-alterar";

        botaoAlterar.addEventListener("click", function() {

            const novaPrioridade = Number(
                prompt(
                    "Digite a nova prioridade:\n" +
                    "1 - Alta\n" +
                    "2 - Média\n" +
                    "3 - Baixa"
                )
            );

            if (![1, 2, 3].includes(novaPrioridade)) {
                alert("Prioridade inválida! Digite 1, 2 ou 3.");
                return;
            }

            alterarPrioridade(tarefa.codigo, novaPrioridade);

        });

        elemento.appendChild(botaoAlterar);

        listaTarefas.appendChild(elemento);

    });

    atualizarResumo();

}


// 3. MARCAR TAREFA COMO CONCLUÍDA
function concluirTarefa(codigo) {

    const tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    tarefa.concluida = true;

    alert("Tarefa concluída com sucesso!");

    listarTarefas();

}


// 4. ALTERAR PRIORIDADE
function alterarPrioridade(codigo, novaPrioridade) {

    const tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida!");
        return;
    }

    tarefa.prioridade = novaPrioridade;

    alert("Prioridade alterada com sucesso!");

    listarTarefas();

}


// 5. ATUALIZAR RESUMO
function atualizarResumo() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(function(tarefa) {
        return tarefa.concluida;
    }).length;

    const pendentes = total - concluidas;

    document.getElementById("totalTarefas").textContent = total;

    document.getElementById("tarefasConcluidas").textContent =
        concluidas;

    document.getElementById("tarefasPendentes").textContent =
        pendentes;

}


// INICIALIZAR SISTEMA
listarTarefas();
