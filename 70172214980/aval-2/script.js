
let tarefas = [];
let codigoAtual = 1;

const formulario = document.getElementById("formTarefa");
const tituloInput = document.getElementById("titulo");
const prioridadeInput = document.getElementById("prioridade");
const listaTarefas = document.getElementById("listaTarefas");

// Cadastrar tarefa
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = tituloInput.value.trim();
    const prioridade = Number(prioridadeInput.value);

    if (titulo.length < 5) {
        alert("O título precisa ter pelo menos 5 caracteres.");
        return;
    }

    if (![1, 2, 3].includes(prioridade)) {
        alert("Prioridade inválida!");
        return;
    }

    const tarefa = {
        codigo: codigoAtual,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);
    codigoAtual++;

    formulario.reset();

    atualizarDashboard();
});

// Mostrar tarefas
function listarTarefas() {
    listaTarefas.innerHTML = "";

    if (tarefas.length === 0) {
        listaTarefas.innerHTML = `
            <p class="empty">Nenhuma tarefa cadastrada ainda.</p>
        `;
        return;
    }

    tarefas.forEach(function(tarefa) {
        const card = document.createElement("div");
        card.classList.add("task");

        if (tarefa.concluida) {
            card.classList.add("done");
        }

        let nomePrioridade = "";
        let classePrioridade = "";

        if (tarefa.prioridade === 1) {
            nomePrioridade = "Alta";
            classePrioridade = "high";
        } else if (tarefa.prioridade === 2) {
            nomePrioridade = "Média";
            classePrioridade = "medium";
        } else {
            nomePrioridade = "Baixa";
            classePrioridade = "low";
        }

        const topo = document.createElement("div");
        topo.classList.add("task-top");

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const prioridade = document.createElement("span");
        prioridade.classList.add("priority", classePrioridade);
        prioridade.textContent = nomePrioridade;

        topo.appendChild(titulo);
        topo.appendChild(prioridade);

        const info = document.createElement("p");
        info.classList.add("task-info");
        info.textContent = `Código: ${tarefa.codigo} • ${tarefa.concluida ? "Concluída" : "Pendente"}`;

        const actions = document.createElement("div");
        actions.classList.add("task-actions");

        const concluir = document.createElement("button");
        concluir.classList.add("complete-btn");
        concluir.textContent = tarefa.concluida ? "Reabrir" : "Concluir";

        concluir.addEventListener("click", function() {
            concluirTarefa(tarefa.codigo);
        });

        const excluir = document.createElement("button");
        excluir.classList.add("delete-btn");
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", function() {
            excluirTarefa(tarefa.codigo);
        });

        actions.appendChild(concluir);
        actions.appendChild(excluir);

        card.appendChild(topo);
        card.appendChild(info);
        card.appendChild(actions);

        listaTarefas.appendChild(card);
    });
}

// Concluir ou reabrir
function concluirTarefa(codigo) {
    const tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    });

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
    }

    atualizarDashboard();
}

// Excluir tarefa
function excluirTarefa(codigo) {
    tarefas = tarefas.filter(function(item) {
        return item.codigo !== codigo;
    });

    atualizarDashboard();
}

// Atualizar números do painel
function atualizarDashboard() {
    const total = tarefas.length;

    const concluidas = tarefas.filter(function(tarefa) {
        return tarefa.concluida;
    }).length;

    const pendentes = total - concluidas;

    document.getElementById("total").textContent = total;
    document.getElementById("pendentes").textContent = pendentes;
    document.getElementById("concluidas").textContent = concluidas;

    listarTarefas();
}

// Inicializar
atualizarDashboard();
