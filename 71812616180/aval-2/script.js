
// Lista de tarefas
let tarefas = [];

// Código automático
let proximoCodigo = 1;


// CADASTRAR TAREFA
function cadastrarTarefa() {

    let titulo = document.getElementById("titulo").value.trim();

    let prioridade = Number(
        document.getElementById("prioridade").value
    );

    // Validar título
    if (titulo.length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (prioridade < 1 || prioridade > 3) {
        alert("A prioridade deve ser entre 1 e 3!");
        return;
    }

    // Criar tarefa
    let tarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    proximoCodigo++;

    document.getElementById("titulo").value = "";

    listarTarefas();

    alert("Tarefa cadastrada com sucesso!");
}


// LISTAR TAREFAS
function listarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    tarefas.forEach(function(tarefa) {

        let status = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        let div = document.createElement("div");

        div.className = "tarefa";

        if (tarefa.concluida) {
            div.classList.add("concluida");
        }

        div.innerHTML = `
            <strong>Código:</strong> ${tarefa.codigo}<br>
            <strong>Título:</strong> ${tarefa.titulo}<br>
            <strong>Prioridade:</strong> ${tarefa.prioridade}<br>
            <strong>Status:</strong> ${status}<br><br>

            <button class="concluir"
                onclick="concluirTarefa(${tarefa.codigo})">
                Concluir
            </button>

            <button class="alterar"
                onclick="alterarPrioridade(${tarefa.codigo})">
                Alterar Prioridade
            </button>
        `;

        lista.appendChild(div);

    });
}


// CONCLUIR TAREFA
function concluirTarefa(codigo) {

    let tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {

        tarefa.concluida = true;

        listarTarefas();

        alert("Tarefa concluída com sucesso!");
    }
}


// ALTERAR PRIORIDADE
function alterarPrioridade(codigo) {

    let tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {

        let novaPrioridade = Number(
            prompt("Digite a nova prioridade (1, 2 ou 3):")
        );

        if (
            !Number.isInteger(novaPrioridade) ||
            novaPrioridade < 1 ||
            novaPrioridade > 3
        ) {
            alert("Prioridade inválida! Digite 1, 2 ou 3.");
            return;
        }

        tarefa.prioridade = novaPrioridade;

        listarTarefas();

        alert("Prioridade alterada com sucesso!");
    }
}
