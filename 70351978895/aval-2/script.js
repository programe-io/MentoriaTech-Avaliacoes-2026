
let tarefas = [];
let proximoCodigo = 1;

// Elementos HTML
const formulario = document.getElementById("formTarefa");
const campoTitulo = document.getElementById("titulo");
const campoPrioridade = document.getElementById("prioridade");
const listaTarefas = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

// Cadastrar tarefa
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = campoTitulo.value.trim();
    const prioridade = Number(campoPrioridade.value);

    // Validar título
    if (titulo.length < 5) {
        mensagem.textContent =
            "O título deve ter no mínimo 5 caracteres!";
        return;
    }

    // Validar prioridade
    if (!Number.isInteger(prioridade) ||
        prioridade < 1 || prioridade > 3) {
        mensagem.textContent =
            "A prioridade deve ser entre 1 e 3!";
        return;
    }

    const tarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);
    proximoCodigo++;

    mensagem.textContent = "";

    formulario.reset();

    listarTarefas();
});

// Listar tarefas
function listarTarefas() {

    listaTarefas.innerHTML = "";

    if (tarefas.length === 0) {
        listaTarefas.innerHTML =
            '<p class="vazio">Nenhuma tarefa cadastrada.</p>';
        return;
    }

    tarefas.forEach(function(tarefa) {

        const div = document.createElement("div");

        div.className = tarefa.concluida
            ? "tarefa concluida"
            : "tarefa";

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const codigo = document.createElement("p");
        codigo.textContent = "Código: " + tarefa.codigo;

        const prioridade = document.createElement("p");

        const nomesPrioridade = {
            1: "Alta",
            2: "Média",
            3: "Baixa"
        };

        prioridade.textContent =
            "Prioridade: " + tarefa.prioridade +
            " - " + nomesPrioridade[tarefa.prioridade];

        const status = document.createElement("p");

        status.textContent = tarefa.concluida
            ? "Status: Concluída"
            : "Status: Pendente";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        // Botão concluir
        const btnConcluir = document.createElement("button");
        btnConcluir.textContent = tarefa.concluida
            ? "Concluída"
            : "Concluir";

        btnConcluir.className = "btn-concluir";
        btnConcluir.disabled = tarefa.concluida;

        btnConcluir.addEventListener("click", function() {
            concluirTarefa(tarefa.codigo);
        });

        // Botão alterar prioridade
        const btnAlterar = document.createElement("button");
        btnAlterar.textContent = "Alterar prioridade";
        btnAlterar.className = "btn-alterar";

        btnAlterar.addEventListener("click", function() {
            alterarPrioridade(tarefa.codigo);
        });

        // Botão excluir
        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "btn-excluir";

        btnExcluir.addEventListener("click", function() {
            excluirTarefa(tarefa.codigo);
        });

        acoes.appendChild(btnConcluir);
        acoes.appendChild(btnAlterar);
        acoes.appendChild(btnExcluir);

        div.appendChild(titulo);
        div.appendChild(codigo);
        div.appendChild(prioridade);
        div.appendChild(status);
        div.appendChild(acoes);

        listaTarefas.appendChild(div);
    });
}

// Marcar tarefa como concluída
function concluirTarefa(codigo) {

    const tarefa = tarefas.find(function(t) {
        return t.codigo === codigo;
    });

    if (tarefa) {
        tarefa.concluida = true;
        listarTarefas();
    }
}

// Alterar prioridade
function alterarPrioridade(codigo) {

    const tarefa = tarefas.find(function(t) {
        return t.codigo === codigo;
    });

    if (!tarefa) {
        return;
    }

    const novaPrioridade = Number(
        prompt("Digite a nova prioridade:\n1 - Alta\n2 - Média\n3 - Baixa")
    );

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida! Digite 1, 2 ou 3.");
        return;
    }

    tarefa.prioridade = novaPrioridade;

    listarTarefas();
}

// Excluir tarefa
function excluirTarefa(codigo) {

    tarefas = tarefas.filter(function(t) {
        return t.codigo !== codigo;
    });

    listarTarefas();
}

// Exibir lista inicial
listarTarefas();
