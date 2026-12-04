
let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
) || [];

let filtroAtual = "todas";

// Adicionar tarefa
function adicionarTarefa() {
    const campo = document.getElementById("tarefa");
    const prioridade = document.getElementById("prioridade");

    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const novaTarefa = {
        id: Date.now(),
        nome: texto,
        prioridade: prioridade.value,
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvar();
    campo.value = "";
    atualizarTela();
}

// Salvar no navegador
function salvar() {
    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );
}

// Concluir tarefa
function concluirTarefa(id) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            tarefa.concluida = !tarefa.concluida;
        }

        return tarefa;
    });

    salvar();
    atualizarTela();
}

// Excluir tarefa
function excluirTarefa(id) {
    tarefas = tarefas.filter(
        tarefa => tarefa.id !== id
    );

    salvar();
    atualizarTela();
}

// Filtrar tarefas
function filtrar(filtro) {
    filtroAtual = filtro;
    atualizarTela();
}

// Atualizar interface
function atualizarTela() {
    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    let tarefasExibidas = tarefas;

    if (filtroAtual === "pendentes") {
        tarefasExibidas = tarefas.filter(
            tarefa => !tarefa.concluida
        );
    }

    if (filtroAtual === "concluidas") {
        tarefasExibidas = tarefas.filter(
            tarefa => tarefa.concluida
        );
    }

    tarefasExibidas.forEach(tarefa => {
        const item = document.createElement("li");
        item.className = "tarefa-item";

        const nome = document.createElement("span");
        nome.textContent = tarefa.nome;

        if (tarefa.concluida) {
            nome.classList.add("concluida");
        }

        const prioridade = document.createElement("small");
        prioridade.textContent =
            tarefa.prioridade.toUpperCase();

        prioridade.className =
            "prioridade " + tarefa.prioridade;

        const concluir = document.createElement("button");
        concluir.textContent =
            tarefa.concluida ? "Desfazer" : "Concluir";

        concluir.onclick = () =>
            concluirTarefa(tarefa.id);

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "excluir";

        excluir.onclick = () =>
            excluirTarefa(tarefa.id);

        item.append(
            nome,
            prioridade,
            concluir,
            excluir
        );

        lista.appendChild(item);
    });

    // Atualizar estatísticas
    document.getElementById("total").textContent =
        tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => !t.concluida).length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.concluida).length;
}

// Carregar tarefas ao abrir o sistema
atualizarTela();
