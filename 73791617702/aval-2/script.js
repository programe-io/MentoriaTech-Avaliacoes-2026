
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const form = document.getElementById("tarefaForm");

// SALVAR DADOS
function salvarDados() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// CADASTRAR E EDITAR
form.addEventListener("submit", function(e) {

    e.preventDefault();

    const editando = document.getElementById("editando").value;

    const titulo = document.getElementById("titulo").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const prioridade = document.getElementById("prioridade").value;
    const data = document.getElementById("data").value;
    const status = document.getElementById("status").value;
    const descricao = document.getElementById("descricao").value.trim();

    if (!titulo || !categoria || !data) {
        alert("Preencha os campos obrigatórios!");
        return;
    }

    const tarefa = {
        id: editando ? Number(editando) : Date.now(),
        titulo,
        categoria,
        prioridade,
        data,
        status,
        descricao
    };

    if (editando) {

        const indice = tarefas.findIndex(
            t => t.id === Number(editando)
        );

        if (indice === -1) return;

        tarefas[indice] = tarefa;

    } else {

        tarefas.push(tarefa);

    }

    salvarDados();
    atualizarSistema();
    cancelarEdicao();

    alert("Tarefa salva com sucesso!");

});

// LISTAR TAREFAS
function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    const filtroStatus = document.getElementById("filtroStatus").value;

    const filtroPrioridade =
        document.getElementById("filtroPrioridade").value;

    lista.innerHTML = "";

    const filtradas = tarefas.filter(t => {

        const correspondePesquisa =
            t.titulo.toLowerCase().includes(pesquisa) ||
            t.categoria.toLowerCase().includes(pesquisa) ||
            t.descricao.toLowerCase().includes(pesquisa);

        const correspondeStatus =
            !filtroStatus || t.status === filtroStatus;

        const correspondePrioridade =
            !filtroPrioridade || t.prioridade === filtroPrioridade;

        return correspondePesquisa &&
            correspondeStatus &&
            correspondePrioridade;

    });

    if (filtradas.length === 0) {

        lista.innerHTML = `
            <tr>
                <td colspan="6">Nenhuma tarefa encontrada.</td>
            </tr>
        `;

        return;
    }

    filtradas.forEach(t => {

        let classePrioridade = "";

        if (t.prioridade === "Alta") {
            classePrioridade = "prioridade-alta";
        } else if (t.prioridade === "Média") {
            classePrioridade = "prioridade-media";
        } else {
            classePrioridade = "prioridade-baixa";
        }

        let classeStatus = "";

        if (t.status === "Pendente") {
            classeStatus = "status-pendente";
        } else if (t.status === "Em andamento") {
            classeStatus = "status-andamento";
        } else {
            classeStatus = "status-concluida";
        }

        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        const prazo = new Date(t.data + "T00:00:00");

        const estaAtrasada =
            prazo < hoje && t.status !== "Concluída";

        const dataFormatada =
            prazo.toLocaleDateString("pt-BR");

        lista.innerHTML += `

            <tr>

                <td>
                    <strong>${escaparHTML(t.titulo)}</strong>
                    <br>
                    <small>${escaparHTML(t.descricao)}</small>
                    ${estaAtrasada
                        ? '<br><span class="atrasada">Atrasada</span>'
                        : ''}
                </td>

                <td>${escaparHTML(t.categoria)}</td>

                <td>
                    <span class="${classePrioridade}">
                        ${t.prioridade}
                    </span>
                </td>

                <td>${dataFormatada}</td>

                <td>
                    <span class="${classeStatus}">
                        ${t.status}
                    </span>
                </td>

                <td>

                    <button class="btn-editar"
                        onclick="editarTarefa(${t.id})">
                        Editar
                    </button>

                    <button class="btn-concluir"
                        onclick="concluirTarefa(${t.id})">
                        ${t.status === "Concluída"
                            ? "Reabrir"
                            : "Concluir"}
                    </button>

                    <button class="btn-excluir"
                        onclick="excluirTarefa(${t.id})">
                        Excluir
                    </button>

                </td>

            </tr>

        `;

    });

}

// EVITAR INSERÇÃO DE HTML PELO USUÁRIO
function escaparHTML(valor) {

    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);

}

// EDITAR TAREFA
function editarTarefa(id) {

    const t = tarefas.find(t => t.id === id);

    if (!t) return;

    document.getElementById("editando").value = t.id;
    document.getElementById("titulo").value = t.titulo;
    document.getElementById("categoria").value = t.categoria;
    document.getElementById("prioridade").value = t.prioridade;
    document.getElementById("data").value = t.data;
    document.getElementById("status").value = t.status;
    document.getElementById("descricao").value = t.descricao;

    document.getElementById("tituloFormulario").textContent =
        "Editar Tarefa";

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    document.getElementById("btnCancelar").hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// CANCELAR EDIÇÃO
function cancelarEdicao() {

    form.reset();

    document.getElementById("editando").value = "";

    document.getElementById("tituloFormulario").textContent =
        "Nova Tarefa";

    document.getElementById("btnSalvar").textContent =
        "+ Adicionar Tarefa";

    document.getElementById("btnCancelar").hidden = true;

}

// EXCLUIR TAREFA
function excluirTarefa(id) {

    if (!confirm("Deseja realmente excluir esta tarefa?")) {
        return;
    }

    tarefas = tarefas.filter(t => t.id !== id);

    salvarDados();
    atualizarSistema();

}

// CONCLUIR OU REABRIR TAREFA
function concluirTarefa(id) {

    const t = tarefas.find(t => t.id === id);

    if (!t) return;

    t.status = t.status === "Concluída"
        ? "Pendente"
        : "Concluída";

    salvarDados();
    atualizarSistema();

}

// ATUALIZAR ESTATÍSTICAS
function atualizarDashboard() {

    const total = tarefas.length;

    const pendentes = tarefas.filter(
        t => t.status === "Pendente"
    ).length;

    const andamento = tarefas.filter(
        t => t.status === "Em andamento"
    ).length;

    const concluidas = tarefas.filter(
        t => t.status === "Concluída"
    ).length;

    document.getElementById("totalTarefas").textContent =
        total;

    document.getElementById("tarefasPendentes").textContent =
        pendentes;

    document.getElementById("tarefasAndamento").textContent =
        andamento;

    document.getElementById("tarefasConcluidas").textContent =
        concluidas;

}

// FILTROS
document.getElementById("pesquisa").addEventListener(
    "input", listarTarefas
);

document.getElementById("filtroStatus").addEventListener(
    "change", listarTarefas
);

document.getElementById("filtroPrioridade").addEventListener(
    "change", listarTarefas
);

// ATUALIZAR SISTEMA
function atualizarSistema() {

    atualizarDashboard();
    listarTarefas();

}

// INICIAR SISTEMA
atualizarSistema();
