
const formulario = document.getElementById("form-tarefa");
const inputTitulo = document.getElementById("titulo");
const prioridade = document.getElementById("prioridade");
const lista = document.getElementById("lista-tarefas");

const total = document.getElementById("total");
const pendentes = document.getElementById("pendentes");
const concluidas = document.getElementById("concluidas");

let tarefas = [];

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = inputTitulo.value.trim();

    if (titulo.length < 5) {
        alert("Digite uma tarefa com pelo menos 5 caracteres!");
        return;
    }

    const tarefa = {
        id: Date.now(),
        titulo: titulo,
        prioridade: prioridade.value,
        concluida: false
    };

    tarefas.push(tarefa);

    formulario.reset();

    renderizarTarefas();
});

function renderizarTarefas() {

    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = '<li class="vazia">Nenhuma tarefa cadastrada.</li>';
    }

    tarefas.forEach(function(tarefa) {

        const item = document.createElement("li");

        item.classList.add("tarefa");

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        item.innerHTML = `
            <div class="info">
                <strong class="titulo">${escaparHTML(tarefa.titulo)}</strong>
                <p class="prioridade">
                    Prioridade: ${escaparHTML(tarefa.prioridade)}
                </p>
            </div>

            <div class="acoes">
                <button class="btn-concluir" data-acao="concluir" data-id="${tarefa.id}">
                    ${tarefa.concluida ? "Desfazer" : "Concluir"}
                </button>

                <button class="btn-excluir" data-acao="excluir" data-id="${tarefa.id}">
                    Excluir
                </button>
            </div>
        `;

        lista.appendChild(item);
    });

    atualizarContadores();
}

function escaparHTML(texto) {
    return texto.replace(/[&<>"']/g, function(caractere) {
        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entidades[caractere];
    });
}

function atualizarContadores() {

    total.textContent = tarefas.length;

    pendentes.textContent = tarefas.filter(
        tarefa => !tarefa.concluida
    ).length;

    concluidas.textContent = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;
}

lista.addEventListener("click", function(event) {

    const botao = event.target.closest("button[data-acao]");

    if (!botao || !lista.contains(botao)) {
        return;
    }

    const id = Number(botao.dataset.id);
    const acao = botao.dataset.acao;

    if (acao === "concluir") {
        concluirTarefa(id);
    }

    if (acao === "excluir") {
        excluirTarefa(id);
    }
});

function concluirTarefa(id) {

    const tarefa = tarefas.find(
        tarefa => tarefa.id === id
    );

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
    }

    renderizarTarefas();
}

function excluirTarefa(id) {

    tarefas = tarefas.filter(
        tarefa => tarefa.id !== id
    );

    renderizarTarefas();
}

renderizarTarefas();
