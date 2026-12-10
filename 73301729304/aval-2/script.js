
let tarefas = [];
let codigo = 1;

// Cadastrar nova tarefa
function cadastrarTarefa() {
    let titulo = document.getElementById("titulo").value.trim();
    let prioridade = Number(document.getElementById("prioridade").value);

    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        alert("A prioridade deve ser 1, 2 ou 3!");
        return;
    }

    let tarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);
    codigo++;

    document.getElementById("titulo").value = "";

    listarTarefas();
}

// Listar tarefas cadastradas
function listarTarefas() {
    let lista = document.getElementById("listaTarefas");
    lista.innerHTML = "";

    tarefas.forEach(function(tarefa) {
        let prioridadeTexto = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        let div = document.createElement("div");
        div.className = "tarefa";

        let cod = document.createElement("p");
        cod.textContent = "Código: " + tarefa.codigo;

        let titulo = document.createElement("p");
        titulo.textContent = "Título: " + tarefa.titulo;

        let prioridade = document.createElement("p");
        prioridade.textContent = "Prioridade: " + prioridadeTexto[tarefa.prioridade];

        let status = document.createElement("p");
        status.textContent = "Status: " + (tarefa.concluida ? "Concluída" : "Pendente");
        status.className = tarefa.concluida ? "concluida" : "pendente";

        let btnConcluir = document.createElement("button");
        btnConcluir.textContent = "Concluir Tarefa";
        btnConcluir.disabled = tarefa.concluida;

        btnConcluir.onclick = function() {
            concluirTarefa(tarefa.codigo);
        };

        let btnPrioridade = document.createElement("button");
        btnPrioridade.textContent = "Alterar Prioridade";

        btnPrioridade.onclick = function() {
            alterarPrioridade(tarefa.codigo);
        };

        div.appendChild(cod);
        div.appendChild(titulo);
        div.appendChild(prioridade);
        div.appendChild(status);
        div.appendChild(btnConcluir);
        div.appendChild(btnPrioridade);

        lista.appendChild(div);
    });
}

// Marcar tarefa como concluída
function concluirTarefa(codigo) {
    let tarefa = tarefas.find(function(t) {
        return t.codigo === codigo;
    });

    if (tarefa) {
        tarefa.concluida = true;
        listarTarefas();
    }
}

// Alterar prioridade da tarefa
function alterarPrioridade(codigo) {
    let entrada = prompt("Digite a prioridade: 1 (Alta), 2 (Média), 3 (Baixa)");

    if (entrada === null || entrada.trim() === "") {
        return;
    }

    let novaPrioridade = Number(entrada);

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    let tarefa = tarefas.find(function(t) {
        return t.codigo === codigo;
    });

    if (tarefa) {
        tarefa.prioridade = novaPrioridade;
        listarTarefas();
    } else {
        alert("Tarefa não encontrada!");
    }
}
