
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function cadastrarTarefa() {
    const codigo = document.getElementById("codigo").value.trim();
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = document.getElementById("prioridade").value;

    if (codigo === "" || titulo === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (tarefas.some(tarefa => tarefa.codigo === codigo)) {
        alert("Este código já está cadastrado!");
        return;
    }

    const novaTarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvarTarefas();
    listarTarefas();

    document.getElementById("codigo").value = "";
    document.getElementById("titulo").value = "";

    alert("Tarefa cadastrada com sucesso!");
}

function listarTarefas() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    tarefas.forEach((tarefa, index) => {
        const div = document.createElement("div");

        div.className = tarefa.concluida
            ? "tarefa concluida"
            : "tarefa";

        div.innerHTML = `
            <h3>${tarefa.titulo}</h3>
            <p><strong>Código:</strong> ${tarefa.codigo}</p>
            <p><strong>Prioridade:</strong> ${tarefa.prioridade}</p>
            <p class="status">
                <strong>Status:</strong>
                ${tarefa.concluida ? "Concluída" : "Pendente"}
            </p>

            <button class="btn-concluir"
                onclick="concluirTarefa(${index})"
                ${tarefa.concluida ? "disabled" : ""}>
                ${tarefa.concluida ? "Concluída" : "Concluir"}
            </button>

            <button class="btn-prioridade"
                onclick="alterarPrioridade(${index})">
                Alterar Prioridade
            </button>
        `;

        lista.appendChild(div);
    });
}

function concluirTarefa(index) {
    tarefas[index].concluida = true;

    salvarTarefas();
    listarTarefas();
}

function alterarPrioridade(index) {
    const novaPrioridade = prompt(
        "Digite a nova prioridade: Baixa, Média ou Alta"
    );

    if (novaPrioridade === null) {
        return;
    }

    const prioridade = novaPrioridade.trim().toLowerCase();

    const prioridades = {
        "baixa": "Baixa",
        "média": "Média",
        "media": "Média",
        "alta": "Alta"
    };

    if (!prioridades[prioridade]) {
        alert("Prioridade inválida!");
        return;
    }

    tarefas[index].prioridade = prioridades[prioridade];

    salvarTarefas();
    listarTarefas();

    alert("Prioridade alterada com sucesso!");
}

// Exibir tarefas ao abrir o sistema
listarTarefas();
