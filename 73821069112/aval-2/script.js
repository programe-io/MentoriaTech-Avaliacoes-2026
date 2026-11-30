
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {
    const nome = document.getElementById("nomeTarefa").value.trim();
    const prioridade = document.getElementById("prioridade").value;

    if (nome === "") {
        alert("Digite o nome da tarefa!");
        return;
    }

    const tarefa = {
        id: Date.now(),
        nome: nome,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    salvarTarefas();
    atualizarTela();

    document.getElementById("nomeTarefa").value = "";
}

function concluirTarefa(id) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            tarefa.concluida = !tarefa.concluida;
        }

        return tarefa;
    });

    salvarTarefas();
    atualizarTela();
}

function excluirTarefa(id) {
    if (confirm("Deseja realmente excluir esta tarefa?")) {
        tarefas = tarefas.filter(tarefa => tarefa.id !== id);

        salvarTarefas();
        atualizarTela();
    }
}

function atualizarTela() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach(tarefa => {
        const elemento = document.createElement("div");

        elemento.className = `tarefa ${tarefa.prioridade}`;

        if (tarefa.concluida) {
            elemento.classList.add("concluida");
        }

        const prioridadeTexto = {
            baixa: "Baixa",
            media: "Média",
            alta: "Alta"
        };

        const info = document.createElement("div");
        info.className = "tarefa-info";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.nome;

        const status = document.createElement("p");
        status.textContent = tarefa.concluida
            ? "Concluída"
            : "Pendente";

        const etiqueta = document.createElement("span");
        etiqueta.className = "prioridade";
        etiqueta.textContent = "Prioridade: " +
            prioridadeTexto[tarefa.prioridade];

        info.append(titulo, status, etiqueta);

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const concluir = document.createElement("button");
        concluir.className = "btn-concluir";
        concluir.textContent = tarefa.concluida
            ? "Desfazer"
            : "Concluir";

        concluir.onclick = () => concluirTarefa(tarefa.id);

        const excluir = document.createElement("button");
        excluir.className = "btn-excluir";
        excluir.textContent = "Excluir";

        excluir.onclick = () => excluirTarefa(tarefa.id);

        acoes.append(concluir, excluir);
        elemento.append(info, acoes);

        lista.appendChild(elemento);
    });

    if (tarefas.length === 0) {
        lista.innerHTML = '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
    }

    document.getElementById("total").textContent = tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => !t.concluida).length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.concluida).length;
}

// Permitir adicionar tarefa apertando Enter
document.getElementById("nomeTarefa").addEventListener("keydown", event => {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});

// Carregar tarefas ao abrir o sistema
atualizarTela();
