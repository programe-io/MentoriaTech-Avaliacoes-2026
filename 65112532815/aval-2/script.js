
const form = document.getElementById("formTarefa");
const campoTarefa = document.getElementById("tarefa");
const lista = document.getElementById("listaTarefas");
const pesquisa = document.getElementById("pesquisa");

const total = document.getElementById("total");
const concluidas = document.getElementById("concluidas");

let tarefas = [];

try {
    tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    if (!Array.isArray(tarefas)) tarefas = [];
} catch {
    tarefas = [];
}

let filtroAtual = "todas";

// Salvar tarefas
function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Adicionar tarefa
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = campoTarefa.value.trim();

    if (nome === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const novaTarefa = {
        id: Date.now() + Math.random(),
        nome: nome,
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvar();
    mostrarTarefas();

    campoTarefa.value = "";
});

// Criar botão
function criarBotao(texto, classe, acao, id) {
    const botao = document.createElement("button");

    botao.textContent = texto;
    botao.className = classe;
    botao.dataset.acao = acao;
    botao.dataset.id = id;
    botao.type = "button";

    return botao;
}

// Mostrar tarefas
function mostrarTarefas() {
    lista.replaceChildren();

    const termo = pesquisa.value.toLowerCase();

    let filtradas = tarefas.filter(tarefa =>
        tarefa.nome.toLowerCase().includes(termo)
    );

    if (filtroAtual === "pendentes") {
        filtradas = filtradas.filter(t => !t.concluida);
    }

    if (filtroAtual === "concluidas") {
        filtradas = filtradas.filter(t => t.concluida);
    }

    filtradas.forEach(tarefa => {
        const item = document.createElement("li");

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        const nome = document.createElement("span");
        nome.textContent = tarefa.nome;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const botaoConcluir = criarBotao(
            tarefa.concluida ? "Desfazer" : "Concluir",
            "concluir",
            "concluir",
            tarefa.id
        );

        const botaoExcluir = criarBotao(
            "Excluir",
            "excluir",
            "excluir",
            tarefa.id
        );

        acoes.append(botaoConcluir, botaoExcluir);
        item.append(nome, acoes);

        lista.appendChild(item);
    });

    if (filtradas.length === 0) {
        const mensagem = document.createElement("li");
        mensagem.textContent = "Nenhuma tarefa encontrada.";
        mensagem.className = "vazio";
        lista.appendChild(mensagem);
    }

    total.textContent = tarefas.length;

    concluidas.textContent = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;
}

// Concluir ou excluir tarefa
lista.addEventListener("click", function(event) {
    const botao = event.target.closest("button[data-acao]");

    if (!botao) return;

    const id = Number(botao.dataset.id);
    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) return;

    if (botao.dataset.acao === "concluir") {
        tarefa.concluida = !tarefa.concluida;
    }

    if (botao.dataset.acao === "excluir") {
        tarefas = tarefas.filter(t => t.id !== id);
    }

    salvar();
    mostrarTarefas();
});

// Pesquisar
pesquisa.addEventListener("input", mostrarTarefas);

// Filtrar tarefas
document.querySelector(".filtros").addEventListener("click", function(event) {
    const botao = event.target.closest("button[data-filtro]");

    if (!botao) return;

    filtroAtual = botao.dataset.filtro;

    document.querySelectorAll(".filtros button").forEach(b => {
        b.classList.toggle("ativo", b === botao);
    });

    mostrarTarefas();
});

// Iniciar sistema
document.querySelector('[data-filtro="todas"]').classList.add("ativo");
mostrarTarefas();