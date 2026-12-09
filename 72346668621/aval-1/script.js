
// ====================================
// GERENCIADOR DE TAREFAS
// ====================================

let tarefas = JSON.parse(
    localStorage.getItem("minhasTarefas") || "[]"
);

let editandoId = null;

const form = document.getElementById("formTarefa");

// Segurança básica para textos exibidos no HTML
function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[c]);
}

// Salvar tarefas
function salvar() {
    localStorage.setItem(
        "minhasTarefas",
        JSON.stringify(tarefas)
    );
}

// ====================================
// CADASTRAR E EDITAR
// ====================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const data = document.getElementById("data").value;
    const prioridade = document.getElementById("prioridade").value;
    const categoria = document.getElementById("categoria").value;

    if (!titulo || !data) {
        alert("Preencha o título e a data da tarefa.");
        return;
    }

    if (editandoId !== null) {

        const tarefa = tarefas.find(t => t.id === editandoId);

        if (tarefa) {
            tarefa.titulo = titulo;
            tarefa.descricao = descricao;
            tarefa.data = data;
            tarefa.prioridade = prioridade;
            tarefa.categoria = categoria;
        }

        editandoId = null;

        document.querySelector(".btn").textContent =
            "Adicionar tarefa";

    } else {

        tarefas.push({
            id: Date.now() + Math.random(),
            titulo,
            descricao,
            data,
            prioridade,
            categoria,
            status: "Pendente"
        });
    }

    salvar();
    atualizarSistema();
    form.reset();

});

// ====================================
// MOSTRAR TAREFAS
// ====================================

function mostrarTarefas() {

    const lista = document.getElementById("listaTarefas");

    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    const filtroStatus = document.getElementById("filtroStatus").value;

    const filtroPrioridade =
        document.getElementById("filtroPrioridade").value;

    const filtradas = tarefas.filter(tarefa => {

        const correspondePesquisa =
            tarefa.titulo.toLowerCase().includes(pesquisa) ||
            tarefa.descricao.toLowerCase().includes(pesquisa) ||
            tarefa.categoria.toLowerCase().includes(pesquisa);

        const correspondeStatus =
            filtroStatus === "Todas" ||
            tarefa.status === filtroStatus;

        const correspondePrioridade =
            filtroPrioridade === "Todas" ||
            tarefa.prioridade === filtroPrioridade;

        return correspondePesquisa &&
            correspondeStatus &&
            correspondePrioridade;
    });

    lista.innerHTML = "";

    if (filtradas.length === 0) {
        lista.innerHTML = `
            <div class="vazio">
                <h3>Nenhuma tarefa encontrada!</h3>
                <p>Cadastre uma tarefa ou altere os filtros.</p>
            </div>
        `;
        return;
    }

    filtradas.sort((a, b) =>
        a.data.localeCompare(b.data)
    );

    filtradas.forEach(tarefa => {

        const classePrioridade = {
            "Baixa": "baixa",
            "Média": "media",
            "Alta": "alta"
        }[tarefa.prioridade];

        const classeStatus = {
            "Pendente": "pendente",
            "Em andamento": "em-andamento",
            "Concluída": "concluida-status"
        }[tarefa.status];

        const dataFormatada = tarefa.data.split("-").reverse().join("/");

        lista.innerHTML += `
            <div class="tarefa">

                <h3>${escapar(tarefa.titulo)}</h3>

                <p>${escapar(tarefa.descricao || "Sem descrição.")}</p>

                <div class="info">

                    <span class="etiqueta ${classePrioridade}">
                        Prioridade: ${escapar(tarefa.prioridade)}
                    </span>

                    <span class="etiqueta ${classeStatus}">
                        ${escapar(tarefa.status)}
                    </span>

                    <span class="etiqueta pendente">
                        ${escapar(tarefa.categoria)}
                    </span>

                </div>

                <p><strong>Prazo:</strong> ${dataFormatada}</p>

                <div class="acoes">

                    <button class="status-btn"
                        data-acao="status"
                        data-id="${tarefa.id}">
                        Alterar status
                    </button>

                    <button class="editar"
                        data-acao="editar"
                        data-id="${tarefa.id}">
                        Editar
                    </button>

                    <button class="excluir"
                        data-acao="excluir"
                        data-id="${tarefa.id}">
                        Excluir
                    </button>

                </div>

            </div>
        `;
    });
}

// ====================================
// AÇÕES DAS TAREFAS
// ====================================

document.getElementById("listaTarefas")
.addEventListener("click", function(event) {

    const botao = event.target.closest("[data-acao]");

    if (!botao) return;

    const id = Number(botao.dataset.id);
    const acao = botao.dataset.acao;

    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) return;

    // Alterar status
    if (acao === "status") {

        const estados = [
            "Pendente",
            "Em andamento",
            "Concluída"
        ];

        const atual = estados.indexOf(tarefa.status);

        tarefa.status = estados[(atual + 1) % estados.length];

        salvar();
        atualizarSistema();
    }

    // Editar tarefa
    if (acao === "editar") {

        document.getElementById("titulo").value = tarefa.titulo;
        document.getElementById("descricao").value = tarefa.descricao;
        document.getElementById("data").value = tarefa.data;
        document.getElementById("prioridade").value = tarefa.prioridade;
        document.getElementById("categoria").value = tarefa.categoria;

        editandoId = tarefa.id;

        document.querySelector(".btn").textContent =
            "Salvar alterações";

        document.getElementById("novaTarefa").scrollIntoView({
            behavior: "smooth"
        });
    }

    // Excluir tarefa
    if (acao === "excluir") {

        if (!confirm("Deseja excluir esta tarefa?")) return;

        tarefas = tarefas.filter(t => t.id !== id);

        if (editandoId === id) {
            editandoId = null;
            form.reset();

            document.querySelector(".btn").textContent =
                "Adicionar tarefa";
        }

        salvar();
        atualizarSistema();
    }

});

// ====================================
// DASHBOARD
// ====================================

function atualizarDashboard() {

    document.getElementById("total").textContent =
        tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => t.status === "Pendente").length;

    document.getElementById("andamento").textContent =
        tarefas.filter(t => t.status === "Em andamento").length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.status === "Concluída").length;
}

// ====================================
// PESQUISA E FILTROS
// ====================================

document.getElementById("pesquisa")
.addEventListener("input", mostrarTarefas);

document.getElementById("filtroStatus")
.addEventListener("change", mostrarTarefas);

document.getElementById("filtroPrioridade")
.addEventListener("change", mostrarTarefas);

// ====================================
// ATUALIZAR SISTEMA
// ====================================

function atualizarSistema() {
    atualizarDashboard();
    mostrarTarefas();
}

// INICIALIZAR
atualizarSistema();
