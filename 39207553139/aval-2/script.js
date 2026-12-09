
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const form = document.getElementById("formTarefa");

function gerarId() {
    return crypto.randomUUID();
}

function salvarDados() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function escapar(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

// DATA ATUAL
document.getElementById("dataAtual").textContent =
    new Date().toLocaleDateString("pt-BR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

// CADASTRAR E EDITAR
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("tarefaId").value;

    const dados = {
        id: id || gerarId(),
        titulo: document.getElementById("titulo").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        prioridade: document.getElementById("prioridade").value,
        prazo: document.getElementById("prazo").value,
        status: document.getElementById("status").value,
        descricao: document.getElementById("descricao").value.trim(),
        criadaEm: id
            ? tarefas.find(t => t.id === id)?.criadaEm
            : new Date().toISOString()
    };

    if (!dados.titulo) {
        alert("Informe o título da tarefa.");
        return;
    }

    if (id) {
        const index = tarefas.findIndex(t => t.id === id);

        if (index !== -1) {
            tarefas[index] = dados;
        }
    } else {
        tarefas.unshift(dados);
    }

    salvarDados();
    cancelarEdicao();
    atualizarSistema();

    alert(id ? "Tarefa atualizada!" : "Tarefa cadastrada!");
});

// LISTAR TAREFAS
function listarTarefas() {
    const lista = document.getElementById("listaTarefas");

    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    const filtroStatus = document.getElementById("filtroStatus").value;
    const filtroPrioridade =
        document.getElementById("filtroPrioridade").value;

    const filtradas = tarefas.filter(t => {
        const correspondePesquisa =
            `${t.titulo} ${t.descricao} ${t.categoria}`
            .toLowerCase().includes(pesquisa);

        const correspondeStatus =
            filtroStatus === "todos" || t.status === filtroStatus;

        const correspondePrioridade =
            filtroPrioridade === "todos" ||
            t.prioridade === filtroPrioridade;

        return correspondePesquisa &&
            correspondeStatus &&
            correspondePrioridade;
    });

    document.getElementById("contador").textContent =
        `${filtradas.length} tarefa(s)`;

    lista.innerHTML = "";

    if (filtradas.length === 0) {
        lista.innerHTML = `
            <div class="vazio">
                Nenhuma tarefa encontrada.
            </div>
        `;
        return;
    }

    filtradas.forEach(t => {
        const vencida = t.prazo &&
            t.prazo < dataHoje() &&
            t.status !== "concluida";

        const prioridadeTexto = {
            alta: "Alta",
            media: "Média",
            baixa: "Baixa"
        };

        const statusTexto = {
            pendente: "Pendente",
            andamento: "Em andamento",
            concluida: "Concluída"
        };

        const elemento = document.createElement("article");

        elemento.className = `tarefa ${vencida ? "vencida" : ""} ${
            t.status === "concluida" ? "concluida" : ""
        }`;

        elemento.innerHTML = `
            <h3>${escapar(t.titulo)}</h3>

            <p>${escapar(t.descricao || "Sem descrição.")}</p>

            <div class="info">
                <span class="badge prioridade-${t.prioridade}">
                    Prioridade: ${prioridadeTexto[t.prioridade]}
                </span>

                <span class="badge status-${t.status}">
                    ${statusTexto[t.status]}
                </span>

                ${t.categoria
                    ? `<span class="badge status-pendente">
                        ${escapar(t.categoria)}
                       </span>`
                    : ""}
            </div>

            <small>
                Prazo: ${t.prazo
                    ? new Date(t.prazo + "T12:00:00").toLocaleDateString("pt-BR")
                    : "Não definido"}
                ${vencida ? " - ATRASADA" : ""}
            </small>

            <div class="acoes">
                <button class="btn-editar"
                    onclick="editarTarefa('${t.id}')">
                    Editar
                </button>

                <button class="btn-status"
                    onclick="alternarStatus('${t.id}')">
                    ${t.status === "concluida"
                        ? "Reabrir"
                        : "Concluir"}
                </button>

                <button class="btn-excluir"
                    onclick="excluirTarefa('${t.id}')">
                    Excluir
                </button>
            </div>
        `;

        lista.appendChild(elemento);
    });
}

function dataHoje() {
    const agora = new Date();
    const ano = agora.getFullYear();
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const dia = String(agora.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

// EDITAR
function editarTarefa(id) {
    const t = tarefas.find(item => item.id === id);

    if (!t) return;

    document.getElementById("tarefaId").value = t.id;
    document.getElementById("titulo").value = t.titulo;
    document.getElementById("categoria").value = t.categoria;
    document.getElementById("prioridade").value = t.prioridade;
    document.getElementById("prazo").value = t.prazo;
    document.getElementById("status").value = t.status;
    document.getElementById("descricao").value = t.descricao;

    document.getElementById("tituloFormulario").textContent =
        "Editar tarefa";

    document.getElementById("btnSalvar").textContent =
        "Atualizar tarefa";

    document.getElementById("btnCancelar").hidden = false;

    document.getElementById("formularioSection").scrollIntoView({
        behavior: "smooth"
    });
}

// CANCELAR EDIÇÃO
function cancelarEdicao() {
    form.reset();

    document.getElementById("tarefaId").value = "";

    document.getElementById("tituloFormulario").textContent =
        "Adicionar nova tarefa";

    document.getElementById("btnSalvar").textContent =
        "Adicionar tarefa";

    document.getElementById("btnCancelar").hidden = true;
}

// EXCLUIR
function excluirTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) return;

    if (confirm(`Deseja excluir a tarefa "${tarefa.titulo}"?`)) {
        tarefas = tarefas.filter(t => t.id !== id);

        salvarDados();
        atualizarSistema();
    }
}

// ALTERAR STATUS
function alternarStatus(id) {
    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) return;

    tarefa.status = tarefa.status === "concluida"
        ? "pendente"
        : "concluida";

    salvarDados();
    atualizarSistema();
}

// DASHBOARD
function atualizarDashboard() {
    document.getElementById("total").textContent =
        tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => t.status === "pendente").length;

    document.getElementById("andamento").textContent =
        tarefas.filter(t => t.status === "andamento").length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.status === "concluida").length;
}

// FILTROS
document.getElementById("pesquisa")
    .addEventListener("input", listarTarefas);

document.getElementById("filtroStatus")
    .addEventListener("change", listarTarefas);

document.getElementById("filtroPrioridade")
    .addEventListener("change", listarTarefas);

// ATUALIZAÇÃO GERAL
function atualizarSistema() {
    listarTarefas();
    atualizarDashboard();
}

// INICIALIZAR
atualizarSistema();
