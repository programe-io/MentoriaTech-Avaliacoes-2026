
// Array que armazena as tarefas
let tarefas = [];

// Gerador automático de códigos
let proximoCodigo = 0;

// Função para validar os dados
function validarDadosDaTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        throw new Error("O título precisa ter no mínimo 5 caracteres!");
    }

    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve ser entre 1 e 3!");
    }
}

// Função para cadastrar tarefas
function cadastrarTarefa(titulo, prioridade) {

    validarDadosDaTarefa(titulo, prioridade);

    proximoCodigo++;

    const tarefa = {
        codigo: proximoCodigo,
        titulo: titulo.trim(),
        prioridade: prioridade,
        status: true
    };

    tarefas.push(tarefa);

    listarTarefas();

    return tarefa;
}

// Função para listar tarefas
function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    tarefas.forEach(function(tarefa) {

        const div = document.createElement("div");

        div.className = tarefa.status
            ? "tarefa"
            : "tarefa concluida";

        div.innerHTML = `
            <h3>${tarefa.titulo}</h3>

            <p>Código: ${tarefa.codigo}</p>

            <p>Prioridade: ${tarefa.prioridade}</p>

            <p>Status: ${tarefa.status
                ? "Em andamento"
                : "Concluída"}</p>

            <button onclick="concluirTarefa(${tarefa.codigo})">
                Concluir
            </button>

            <button onclick="alterarPrioridade(${tarefa.codigo})">
                Alterar Prioridade
            </button>
        `;

        lista.appendChild(div);
    });
}

// Função para buscar uma tarefa
function buscarTarefa(codigo) {

    if (codigo === undefined) {
        codigo = Number(document.getElementById("codigoBusca").value);
    }

    const tarefa = tarefas.find(function(item) {
        return item.codigo === Number(codigo);
    });

    if (!tarefa) {
        throw new Error("Tarefa não encontrada!");
    }

    return tarefa;
}

// Função para concluir uma tarefa
function concluirTarefa(codigo) {

    try {
        const tarefa = buscarTarefa(codigo);

        if (!tarefa.status) {
            throw new Error("Essa tarefa já foi concluída!");
        }

        tarefa.status = false;

        alert("Tarefa concluída com sucesso!");

        listarTarefas();

    } catch (erro) {
        alert(erro.message);
    }
}

// Função para alterar a prioridade
function alterarPrioridade(codigo) {

    try {
        const tarefa = buscarTarefa(codigo);

        const novaPrioridade = Number(
            prompt("Digite a nova prioridade (1, 2 ou 3):")
        );

        if (!Number.isInteger(novaPrioridade)) {
            throw new Error("Digite uma prioridade válida!");
        }

        validarDadosDaTarefa(
            tarefa.titulo,
            novaPrioridade
        );

        tarefa.prioridade = novaPrioridade;

        alert("Prioridade alterada com sucesso!");

        listarTarefas();

    } catch (erro) {
        alert(erro.message);
    }
}

// Evento de cadastro
document.getElementById("formTarefa")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.getElementById("titulo").value;

    const prioridade = Number(
        document.getElementById("prioridade").value
    );

    try {
        cadastrarTarefa(titulo, prioridade);

        alert("Tarefa cadastrada com sucesso!");

        document.getElementById("formTarefa").reset();

    } catch (erro) {
        alert(erro.message);
    }
});

// Evento de busca
document.getElementById("codigoBusca")
.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();

        try {
            const tarefa = buscarTarefa();

            document.getElementById("resultadoBusca").innerHTML =
                `<p>Tarefa encontrada: ${tarefa.titulo}
                | Código: ${tarefa.codigo}
                | Prioridade: ${tarefa.prioridade}</p>`;

        } catch (erro) {
            document.getElementById("resultadoBusca").textContent =
                erro.message;
        }
    }
});

// Exibir lista inicial
listarTarefas();
