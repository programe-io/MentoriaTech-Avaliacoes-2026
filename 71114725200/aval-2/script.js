
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let filtroAtual = "Todas";

const form = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");
const pesquisa = document.getElementById("pesquisa");

// Salvar informações no navegador
function salvarDados() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Proteger os textos exibidos na página
function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

// Atualizar os indicadores do Dashboard
function atualizarDashboard() {
    document.getElementById("totalTarefas").textContent =
        tarefas.length;

    document.getElementById("tarefasPendentes").textContent =
        tarefas.filter(t => !t.concluida).length;

    document.getElementById("tarefasConcluidas").textContent =
        tarefas.filter(t => t.concluida).length;
}

// Formatar data
function formatarData(data) {
    if (!data) return "Sem data";

    const partes = data.split("-");

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// Mostrar tarefas na tela
function renderizarTarefas() {
    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtradas = tarefas
        .map((tarefa, indice) => ({ tarefa, indice }))
        .filter(({ tarefa }) => {
            const correspondePesquisa =
                tarefa.titulo.toLowerCase().includes(termo);

            const correspondeFiltro =
                filtroAtual === "Todas" ||
                (filtroAtual === "Pendente" && !tarefa.concluida) ||
                (filtroAtual === "Concluída" && tarefa.concluida);

            return correspondePesquisa && correspondeFiltro;
        });

    if (filtradas.length === 0) {
        lista.innerHTML = `
            <p class="vazio">
                Nenhuma tarefa encontrada!
            </p>
        `;
    }

    filtradas.forEach(({ tarefa, indice }) => {

        let classePrioridade = "baixa";

        if (tarefa.prioridade === "Média") {
            classePrioridade = "media";
        }

        if (tarefa.prioridade === "Alta") {
            classePrioridade = "alta";
        }

        const status = tarefa.concluida
            ? "finalizada"
            : "";

        const botaoConcluir = tarefa.concluida
            ? "Reabrir"
            : "Concluir";

        const linha = document.createElement("div");

        linha.className = `tarefa ${status}`;

        linha.innerHTML = `
            <div class="tarefa-info">

                <h3>${escaparHTML(tarefa.titulo)}</h3>

                <p>
                    ${escaparHTML(tarefa.descricao || "Sem descrição")}
                </p>

                <p>
                    📅 Entrega: ${formatarData(tarefa.data)}
                </p>

                <span class="badge ${classePrioridade}">
                    Prioridade: ${escaparHTML(tarefa.prioridade)}
                </span>

                <span class="badge ${tarefa.concluida ? "baixa" : "media"}">
                    ${tarefa.concluida ? "Concluída" : "Pendente"}
                </span>

            </div>

            <div class="acoes">

                <button class="concluir"
                    data-acao="concluir" data-indice="${indice}">
                    ${botaoConcluir}
                </button>

                <button class="editar"
                    data-acao="editar" data-indice="${indice}">
                    Editar
                </button>

                <button class="excluir"
                    data-acao="excluir" data-indice="${indice}">
                    Excluir
                </button>

            </div>
        `;

        lista.appendChild(linha);
    });

    atualizarDashboard();
}

// Cadastrar ou atualizar tarefa
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const prioridade = document.getElementById("prioridade").value;
    const data = document.getElementById("data").value;

    const indice = document.getElementById("indice").value;

    if (!titulo || !prioridade || !data) {
        alert("Preencha todos os campos obrigatórios!");
        return;
    }

    const tarefa = {
        titulo,
        descricao,
        prioridade,
        data,
        concluida: false
    };

    if (indice === "") {
        tarefas.push(tarefa);
        alert("Tarefa cadastrada com sucesso!");
    } else {
        // Preservar o status ao editar
        tarefa.concluida = tarefas[Number(indice)].concluida;

        tarefas[Number(indice)] = tarefa;

        alert("Tarefa atualizada com sucesso!");
    }

    salvarDados();
    limparFormulario();
    renderizarTarefas();
});

// Limpar formulário
function limparFormulario() {
    form.reset();

    document.getElementById("indice").value = "";

    document.getElementById("tituloFormulario").textContent =
        "Adicionar Nova Tarefa";

    document.getElementById("btnSalvar").textContent =
        "+ Adicionar Tarefa";

    document.getElementById("btnCancelar").hidden = true;
}

// Editar tarefa
function editarTarefa(indice) {
    const tarefa = tarefas[indice];

    document.getElementById("titulo").value = tarefa.titulo;
    document.getElementById("descricao").value = tarefa.descricao;
    document.getElementById("prioridade").value = tarefa.prioridade;
    document.getElementById("data").value = tarefa.data;

    document.getElementById("indice").value = indice;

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

// Concluir ou reabrir tarefa
function concluirTarefa(indice) {
    tarefas[indice].concluida = !tarefas[indice].concluida;

    salvarDados();
    renderizarTarefas();
}

// Excluir tarefa
function excluirTarefa(indice) {
    const confirmar = confirm(
        "Deseja realmente excluir esta tarefa?"
    );

    if (confirmar) {
        tarefas.splice(indice, 1);

        salvarDados();
        renderizarTarefas();

        alert("Tarefa excluída com sucesso!");
    }
}

// Eventos dos botões das tarefas
lista.addEventListener("click", function(event) {
    const botao = event.target.closest("button[data-acao]");

    if (!botao) return;

    const indice = Number(botao.dataset.indice);
    const acao = botao.dataset.acao;

    if (!Number.isInteger(indice) || !tarefas[indice]) return;

    if (acao === "editar") {
        editarTarefa(indice);
    }

    if (acao === "concluir") {
        concluirTarefa(indice);
    }

    if (acao === "excluir") {
        excluirTarefa(indice);
    }
});

// Botão cancelar edição
document.getElementById("btnCancelar").addEventListener("click", function() {
    limparFormulario();
});

// Pesquisar tarefas
pesquisa.addEventListener("input", function() {
    renderizarTarefas();
});

// Filtros
document.querySelectorAll(".filtro").forEach(botao => {

    botao.addEventListener("click", function() {

        document.querySelectorAll(".filtro").forEach(item => {
            item.classList.remove("ativo");
        });

        this.classList.add("ativo");

        filtroAtual = this.dataset.filtro;

        renderizarTarefas();
    });

});

// Inicializar sistema
renderizarTarefas();
