// Array para armazenar as tarefas
let tarefas = [];

// Código automático das tarefas
let proximoCodigo = 1;


// FUNÇÃO PARA CADASTRAR UMA TAREFA
function cadastrarTarefa() {

    let titulo = document.getElementById("titulo").value.trim();

    let prioridade = Number(
        document.getElementById("prioridade").value
    );

    // Validar o título
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar a prioridade
    if (
        !Number.isInteger(prioridade) ||
        prioridade < 1 ||
        prioridade > 3
    ) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // Criar uma nova tarefa
    let novaTarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    // Adicionar a tarefa ao array
    tarefas.push(novaTarefa);

    // Incrementar o código
    proximoCodigo++;

    alert("Tarefa cadastrada com sucesso!");

    // Limpar os campos
    document.getElementById("titulo").value = "";
    document.getElementById("prioridade").value = "";

    // Atualizar a lista
    listarTarefas();
}


// FUNÇÃO PARA LISTAR AS TAREFAS
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    // Verificar se existem tarefas
    if (tarefas.length === 0) {
        lista.textContent = "Nenhuma tarefa cadastrada.";
        return;
    }

    // Percorrer todas as tarefas
    tarefas.forEach(function(tarefa) {

        let div = document.createElement("div");

        div.className = "tarefa";

        if (tarefa.concluida) {
            div.classList.add("concluida");
        }

        let codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        let titulo = document.createElement("p");
        titulo.textContent = "Título: " + tarefa.titulo;

        let prioridade = document.createElement("p");
        prioridade.textContent =
            "Prioridade: " + tarefa.prioridade +
            " - " + nomePrioridade(tarefa.prioridade);

        let status = document.createElement("p");
        status.textContent = "Status: " +
            (tarefa.concluida ? "Concluída" : "Pendente");

        div.append(codigo, titulo, prioridade, status);

        // Botão para concluir a tarefa
        if (!tarefa.concluida) {

            let btnConcluir = document.createElement("button");

            btnConcluir.textContent = "Concluir Tarefa";
            btnConcluir.className = "btn-concluir";

            btnConcluir.onclick = function() {
                concluirTarefa(tarefa.codigo);
            };

            div.appendChild(btnConcluir);
        }

        // Campo para alterar a prioridade
        let select = document.createElement("select");

        select.id = "prioridade-" + tarefa.codigo;

        for (let i = 1; i <= 3; i++) {

            let option = document.createElement("option");

            option.value = i;
            option.textContent = i + " - " + nomePrioridade(i);

            if (i === tarefa.prioridade) {
                option.selected = true;
            }

            select.appendChild(option);
        }

        // Botão para alterar a prioridade
        let btnPrioridade = document.createElement("button");

        btnPrioridade.textContent = "Alterar Prioridade";
        btnPrioridade.className = "btn-prioridade";

        btnPrioridade.onclick = function() {
            alterarPrioridade(tarefa.codigo);
        };

        div.append(select, btnPrioridade);

        lista.appendChild(div);

    });

}


// FUNÇÃO PARA MARCAR TAREFA COMO CONCLUÍDA
function concluirTarefa(codigo) {

    let tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {

        tarefa.concluida = true;

        alert("Tarefa concluída com sucesso!");

        listarTarefas();

    } else {

        alert("Tarefa não encontrada!");

    }
}


// FUNÇÃO PARA ALTERAR A PRIORIDADE
function alterarPrioridade(codigo) {

    let tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (!tarefa) {
        alert("Tarefa não encontrada!");
        return;
    }

    let novaPrioridade = Number(
        document.getElementById("prioridade-" + codigo).value
    );

    // Validar a nova prioridade
    if (
        !Number.isInteger(novaPrioridade) ||
        novaPrioridade < 1 ||
        novaPrioridade > 3
    ) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    tarefa.prioridade = novaPrioridade;

    alert("Prioridade alterada com sucesso!");

    listarTarefas();
}


// FUNÇÃO PARA IDENTIFICAR A PRIORIDADE
function nomePrioridade(prioridade) {

    if (prioridade === 1) {
        return "Alta";
    }

    if (prioridade === 2) {
        return "Média";
    }

    return "Baixa";
}


// Exibir a lista inicial
listarTarefas();