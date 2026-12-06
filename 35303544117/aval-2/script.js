// Lista que armazena as tarefas
let tarefas = [];

let proximoCodigo = 1;

// Elementos do HTML
const formulario = document.getElementById("formTarefa");
const titulo = document.getElementById("titulo");
const prioridade = document.getElementById("prioridade");
const listaTarefas = document.getElementById("listaTarefas");


// CADASTRAR UMA NOVA TAREFA
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    let nome = titulo.value.trim();
    let nivel = Number(prioridade.value);

    // Validar título
    if (nome.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (nivel < 1 || nivel > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // Criar tarefa
    let tarefa = {
        codigo: proximoCodigo,
        titulo: nome,
        prioridade: nivel,
        status: "Pendente"
    };

    tarefas.push(tarefa);

    proximoCodigo++;

    formulario.reset();

    listarTarefas();

});


// LISTAR AS TAREFAS CADASTRADAS
function listarTarefas() {

    listaTarefas.innerHTML = "";

    if (tarefas.length === 0) {
        listaTarefas.innerHTML =
            '<p class="vazia">Nenhuma tarefa cadastrada.</p>';
        return;
    }

    tarefas.forEach(function(tarefa) {

        let div = document.createElement("div");

        div.className = "tarefa";

        let tituloTarefa = document.createElement("h3");
        tituloTarefa.textContent = tarefa.titulo;

        if (tarefa.status === "Concluída") {
            tituloTarefa.classList.add("concluida");
        }

        let codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        let nivel = document.createElement("p");

        let nomesPrioridade = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        nivel.textContent =
            "Prioridade: " + tarefa.prioridade +
            " - " + nomesPrioridade[tarefa.prioridade];

        let status = document.createElement("p");
        status.textContent = "Status: " + tarefa.status;

        let botoes = document.createElement("div");
        botoes.className = "acoes";

        // Botão concluir
        let concluir = document.createElement("button");

        concluir.textContent = "Concluir";

        concluir.addEventListener("click", function() {
            concluirTarefa(tarefa.codigo);
        });

        // Botão alterar prioridade
        let alterar = document.createElement("button");

        alterar.textContent = "Alterar prioridade";

        alterar.addEventListener("click", function() {
            alterarPrioridade(tarefa.codigo);
        });

        botoes.appendChild(concluir);
        botoes.appendChild(alterar);

        div.appendChild(tituloTarefa);
        div.appendChild(codigo);
        div.appendChild(nivel);
        div.appendChild(status);
        div.appendChild(botoes);

        listaTarefas.appendChild(div);

    });

}


// MARCAR UMA TAREFA COMO CONCLUÍDA
function concluirTarefa(codigo) {

    let tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {

        tarefa.status = "Concluída";

        listarTarefas();

    }

}


// ALTERAR A PRIORIDADE DE UMA TAREFA
function alterarPrioridade(codigo) {

    let tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {

        let novaPrioridade = prompt(
            "Digite a nova prioridade (1 - Alta, 2 - Média, 3 - Baixa):"
        );

        if (novaPrioridade === null || novaPrioridade.trim() === "") {
            return;
        }

        novaPrioridade = Number(novaPrioridade);

        if (
            Number.isInteger(novaPrioridade) &&
            novaPrioridade >= 1 &&
            novaPrioridade <= 3
        ) {

            tarefa.prioridade = novaPrioridade;

            listarTarefas();

        } else {

            alert("Prioridade inválida! Digite um valor entre 1 e 3.");

        }

    }

}


// Exibir a lista inicialmente
listarTarefas();