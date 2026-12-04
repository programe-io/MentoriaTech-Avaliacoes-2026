
// GERENCIADOR DE TAREFAS - MENTORIAS TECH

const STORAGE_KEY = "mentoriasTechTarefas";

let tarefas = carregarTarefas();

// ELEMENTOS DO HTML

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const search = document.getElementById("search");
const statusFilter = document.getElementById("statusFilter");

// CARREGAR TAREFAS SALVAS

function carregarTarefas() {
    try {
        const dados = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        return Array.isArray(dados) ? dados : [];

    } catch {
        return [];
    }
}

// SALVAR TAREFAS NO NAVEGADOR

function salvarTarefas() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tarefas)
    );
}

// PROTEGER TEXTOS EXIBIDOS NA PÁGINA

function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

// FORMATAR DATA

function formatarData(data) {
    if (!data) return "Sem prazo definido";

    const [ano, mes, dia] = data.split("-");

    const dataFormatada = new Date(
        Number(ano),
        Number(mes) - 1,
        Number(dia)
    );

    return dataFormatada.toLocaleDateString("pt-BR");
}

// DATA ATUAL NO FORMATO LOCAL

function dataAtual() {
    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

// NOTIFICAÇÕES

function mostrarMensagem(mensagem) {
    let notificacao = document.getElementById("notificacao");

    if (!notificacao) {
        notificacao = document.createElement("div");
        notificacao.id = "notificacao";
        notificacao.className = "notificacao";
        document.body.appendChild(notificacao);
    }

    notificacao.textContent = mensagem;
    notificacao.classList.add("visivel");

    setTimeout(() => {
        notificacao.classList.remove("visivel");
    }, 2500);
}

// ATUALIZAR O PAINEL

function atualizarDashboard() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    const pendentes = total - concluidas;

    document.getElementById("totalTarefas").textContent =
        total;

    document.getElementById("tarefasPendentes").textContent =
        pendentes;

    document.getElementById("tarefasConcluidas").textContent =
        concluidas;
}

// RENDERIZAR TAREFAS NA TELA

function renderizarTarefas() {

    const pesquisa = search.value.toLowerCase().trim();

    const filtro = statusFilter.value;

    const filtradas = tarefas.filter(tarefa => {

        const correspondePesquisa =
            tarefa.titulo.toLowerCase().includes(pesquisa) ||
            tarefa.descricao.toLowerCase().includes(pesquisa);

        const correspondeStatus =
            filtro === "todas" ||
            (filtro === "pendentes" && !tarefa.concluida) ||
            (filtro === "concluidas" && tarefa.concluida);

        return correspondePesquisa && correspondeStatus;

    });

    // TAREFAS RECENTES PRIMEIRO

    filtradas.sort((a, b) => b.criadaEm - a.criadaEm);

    taskList.innerHTML = filtradas.map(tarefa => {

        const atrasada =
            !tarefa.concluida &&
            tarefa.data &&
            tarefa.data < dataAtual();

        return `

            <article class="task-card ${tarefa.concluida ? "completed" : ""}">

                <div class="task-info">

                    <h3>${escapar(tarefa.titulo)}</h3>

                    <p>${escapar(tarefa.descricao || "Sem descrição")}</p>

                    <div class="task-meta">

                        <span class="priority ${tarefa.prioridade}">
                            Prioridade: ${
                                tarefa.prioridade.charAt(0).toUpperCase() +
                                tarefa.prioridade.slice(1)
                            }
                        </span>

                        <span class="task-date ${atrasada ? "overdue" : ""}">
                            ${atrasada ? "Prazo vencido: " : "Entrega: "}
                            ${formatarData(tarefa.data)}
                        </span>

                    </div>

                </div>

                <div class="task-actions">

                    <label class="check-label">

                        <input
                            type="checkbox"
                            data-action="concluir"
                            data-id="${escapar(tarefa.id)}"
                            ${tarefa.concluida ? "checked" : ""}
                        >

                        Concluída

                    </label>

                    <button
                        type="button"
                        class="edit-button"
                        data-action="editar"
                        data-id="${escapar(tarefa.id)}"
                    >
                        Editar
                    </button>

                    <button
                        type="button"
                        class="delete-button"
                        data-action="excluir"
                        data-id="${escapar(tarefa.id)}"
                    >
                        Excluir
                    </button>

                </div>

            </article>

        `;

    }).join("");

    document.getElementById("emptyMessage").hidden =
        filtradas.length > 0;

    atualizarDashboard();

}

// CADASTRAR E EDITAR TAREFAS

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("taskId").value;

    const titulo = document.getElementById("titulo")
        .value.trim();

    const descricao = document.getElementById("descricao")
        .value.trim();

    const prioridade = document.getElementById("prioridade")
        .value;

    const data = document.getElementById("data").value;

    if (!titulo) {
        mostrarMensagem("Informe o título da tarefa.");
        return;
    }

    if (!["baixa", "media", "alta"].includes(prioridade)) {
        mostrarMensagem("Selecione uma prioridade válida.");
        return;
    }

    if (data && !/^\d{4}-\d{2}-\d{2}$/.test(data)) {
        mostrarMensagem("Informe uma data válida.");
        return;
    }

    if (id) {

        tarefas = tarefas.map(tarefa => {

            if (tarefa.id === id) {

                return {
                    ...tarefa,
                    titulo,
                    descricao,
                    prioridade,
                    data
                };

            }

            return tarefa;

        });

        mostrarMensagem("Tarefa atualizada com sucesso!");

    } else {

        const novaTarefa = {

            id: (
                window.crypto?.randomUUID?.() ||
                `${Date.now()}-${Math.random()}`
            ),

            titulo,
            descricao,
            prioridade,
            data,

            concluida: false,

            criadaEm: Date.now()

        };

        tarefas.push(novaTarefa);

        mostrarMensagem("Tarefa cadastrada com sucesso!");

    }

    salvarTarefas();

    limparFormulario();

    renderizarTarefas();

});

// LIMPAR FORMULÁRIO

function limparFormulario() {

    taskForm.reset();

    document.getElementById("taskId").value = "";

    document.getElementById("formTitle").textContent =
        "Adicionar Nova Tarefa";

    document.getElementById("saveButton").textContent =
        "Adicionar Tarefa";

    document.getElementById("cancelEdit").hidden = true;

}

// CANCELAR EDIÇÃO

document.getElementById("cancelEdit").addEventListener(
    "click",
    limparFormulario
);

// EDITAR E EXCLUIR TAREFAS

taskList.addEventListener("click", function(event) {

    const botao = event.target.closest("button[data-action]");

    if (!botao) return;

    const id = botao.dataset.id;

    const tarefa = tarefas.find(item => item.id === id);

    if (!tarefa) return;

    const acao = botao.dataset.action;

    // EDITAR

    if (acao === "editar") {

        document.getElementById("taskId").value =
            tarefa.id;

        document.getElementById("titulo").value =
            tarefa.titulo;

        document.getElementById("descricao").value =
            tarefa.descricao;

        document.getElementById("prioridade").value =
            tarefa.prioridade;

        document.getElementById("data").value =
            tarefa.data;

        document.getElementById("formTitle").textContent =
            "Editar Tarefa";

        document.getElementById("saveButton").textContent =
            "Salvar Alterações";

        document.getElementById("cancelEdit").hidden = false;

        document.getElementById("nova-tarefa").scrollIntoView({
            behavior: "smooth"
        });

    }

    // EXCLUIR

    if (acao === "excluir") {

        const confirmar = confirm(
            `Deseja excluir a tarefa "${tarefa.titulo}"?`
        );

        if (confirmar) {

            tarefas = tarefas.filter(
                item => item.id !== id
            );

            salvarTarefas();

            renderizarTarefas();

            mostrarMensagem("Tarefa excluída!");

        }

    }

});

// MARCAR TAREFA COMO CONCLUÍDA

taskList.addEventListener("change", function(event) {

    const caixa = event.target.closest(
        'input[data-action="concluir"]'
    );

    if (!caixa) return;

    const tarefa = tarefas.find(
        item => item.id === caixa.dataset.id
    );

    if (!tarefa) return;

    tarefa.concluida = caixa.checked;

    salvarTarefas();

    renderizarTarefas();

    mostrarMensagem(
        tarefa.concluida
            ? "Tarefa concluída!"
            : "Tarefa voltou para pendente."
    );

});

// PESQUISAR TAREFAS

search.addEventListener("input", renderizarTarefas);

// FILTRAR TAREFAS

statusFilter.addEventListener("change", renderizarTarefas);

// LIMPAR TODAS AS TAREFAS CONCLUÍDAS

document.getElementById("clearCompleted").addEventListener(
    "click",
    function() {

        const concluidas = tarefas.filter(
            tarefa => tarefa.concluida
        );

        if (concluidas.length === 0) {
            mostrarMensagem("Não há tarefas concluídas.");
            return;
        }

        const confirmar = confirm(
            "Deseja excluir todas as tarefas concluídas?"
        );

        if (!confirmar) return;

        tarefas = tarefas.filter(
            tarefa => !tarefa.concluida
        );

        salvarTarefas();

        renderizarTarefas();

        mostrarMensagem("Tarefas concluídas removidas!");

    }
);

// INICIALIZAR SISTEMA

renderizarTarefas();
