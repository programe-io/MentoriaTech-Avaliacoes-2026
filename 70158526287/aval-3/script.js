
// Array de tarefas
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Gerador de IDs
let proximoId = tarefas.length > 0
    ? Math.max(...tarefas.map(tarefa => tarefa.id)) + 1
    : 1;

// Elemento da lista
const listaTarefas = document.getElementById("listaTarefas");

// Salvar tarefas no Local Storage
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Função para criar botões
function criarBotao(texto, acao) {

    const botao = document.createElement("button");

    botao.type = "button";
    botao.classList.add("btn-acao");

    botao.dataset.acao = acao;

    botao.textContent = texto;

    return botao;
}

// Função para cadastrar tarefas
function cadastrarTarefa(titulo) {

    if (titulo.trim() === "") {
        alert("O título não pode ficar vazio!");
        return;
    }

    if (titulo.trim().length < 5) {
        alert("O título precisa ter no mínimo 5 caracteres!");
        return;
    }

    const tarefa = {
        id: proximoId++,
        titulo: titulo.trim(),
        concluida: false
    };

    tarefas.push(tarefa);

    salvarTarefas();

    render();
}

// Função para mostrar as tarefas
function render() {

    listaTarefas.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        const li = document.createElement("li");

        li.dataset.id = tarefa.id;

        if (tarefa.concluida) {
            li.classList.add("concluida");
        }

        // Criar título
        const span = document.createElement("span");

        span.textContent = tarefa.titulo;

        // Criar grupo de botões
        const grupoBotoes = document.createElement("div");

        grupoBotoes.classList.add("acoes-item");

        // Definir texto do botão
        const textoAlternar = tarefa.concluida
            ? "Reativar tarefa"
            : "Marcar como concluída";

        // Criar botões
        const botaoAlternar = criarBotao(
            textoAlternar,
            "alternar"
        );

        const botaoRenomear = criarBotao(
            "Renomear",
            "renomear"
        );

        // Adicionar botões ao grupo
        grupoBotoes.appendChild(botaoAlternar);
        grupoBotoes.appendChild(botaoRenomear);

        // Adicionar elementos ao li
        li.appendChild(span);
        li.appendChild(grupoBotoes);

        // Adicionar tarefa à lista
        listaTarefas.appendChild(li);
    });
}

// Função para alternar o status
function alternarTarefa(id) {

    const tarefa = tarefas.find(
        tarefa => tarefa.id === id
    );

    if (!tarefa) {
        return;
    }

    tarefa.concluida = !tarefa.concluida;

    salvarTarefas();

    render();
}

// Função para renomear tarefa
function renomearTarefa(id) {

    const tarefa = tarefas.find(
        tarefa => tarefa.id === id
    );

    if (!tarefa) {
        return;
    }

    const novoTitulo = prompt(
        "Digite o novo título da tarefa:",
        tarefa.titulo
    );

    if (novoTitulo === null) {
        return;
    }

    if (novoTitulo.trim() === "") {
        alert("O nome da tarefa não pode ficar vazio!");
        return;
    }

    if (novoTitulo.trim().length < 5) {
        alert("O título precisa ter no mínimo 5 caracteres!");
        return;
    }

    tarefa.titulo = novoTitulo.trim();

    salvarTarefas();

    render();
}

// Identificar o clique nos botões
listaTarefas.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao || !listaTarefas.contains(botao)) {
        return;
    }

    const acao = botao.dataset.acao;

    const li = botao.closest("li");

    const id = Number(li.dataset.id);

    if (acao === "alternar") {
        alternarTarefa(id);
    }

    if (acao === "renomear") {
        renomearTarefa(id);
    }
});

// Cadastro pelo formulário
const formTarefa = document.getElementById("formTarefa");

formTarefa.addEventListener("submit", function(event) {

    event.preventDefault();

    const campoTitulo = document.getElementById("titulo");

    cadastrarTarefa(campoTitulo.value);

    campoTitulo.value = "";
});

// Mostrar tarefas ao abrir a página
render();
