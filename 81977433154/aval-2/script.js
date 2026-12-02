
let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
) || [];

let filtroAtual = "Todas";

const formulario = document.getElementById("formTarefa");

// Cadastrar tarefa
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const descricao = document.getElementById("descricao").value;
    const prioridade = document.getElementById("prioridade").value;
    const data = document.getElementById("data").value;

    const tarefa = {
        id: Date.now(),
        titulo,
        descricao,
        prioridade,
        data,
        status: "Pendente"
    };

    tarefas.push(tarefa);

    salvarDados();
    atualizarTela();

    formulario.reset();

});

// Salvar dados no navegador
function salvarDados() {

    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );

}

// Atualizar lista de tarefas
function atualizarTela() {

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    const filtradas = tarefas.filter(tarefa => {

        const correspondePesquisa =
            tarefa.titulo.toLowerCase().includes(pesquisa);

        const correspondeFiltro =
            filtroAtual === "Todas" ||
            tarefa.status === filtroAtual;

        return correspondePesquisa && correspondeFiltro;

    });

    if (filtradas.length === 0) {

        lista.innerHTML =
            '<p class="vazio">Nenhuma tarefa encontrada.</p>';

    }

    filtradas.forEach(tarefa => {

        const elemento = document.createElement("div");

        elemento.className = "tarefa";

        if (tarefa.status === "Concluída") {
            elemento.classList.add("concluida");
        }

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = tarefa.descricao || "Sem descrição";

        const prioridade = document.createElement("span");
        prioridade.className = "prioridade";
        prioridade.textContent =
            "Prioridade: " + tarefa.prioridade;

        const data = document.createElement("p");
        data.textContent = tarefa.data
            ? "Data: " + tarefa.data
            : "Sem data definida";

        const status = document.createElement("p");
        status.textContent = "Status: " + tarefa.status;

        const info = document.createElement("div");
        info.className = "info";

        info.append(
            titulo,
            descricao,
            prioridade,
            data,
            status
        );

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const botaoConcluir = document.createElement("button");
        botaoConcluir.className = "concluir";
        botaoConcluir.textContent =
            tarefa.status === "Concluída"
                ? "Reabrir"
                : "Concluir";

        botaoConcluir.addEventListener("click", () => {
            concluirTarefa(tarefa.id);
        });

        const botaoEditar = document.createElement("button");
        botaoEditar.className = "editar";
        botaoEditar.textContent = "Editar";

        botaoEditar.addEventListener("click", () => {
            editarTarefa(tarefa.id);
        });

        const botaoExcluir = document.createElement("button");
        botaoExcluir.className = "excluir";
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.addEventListener("click", () => {
            excluirTarefa(tarefa.id);
        });

        acoes.append(
            botaoConcluir,
            botaoEditar,
            botaoExcluir
        );

        elemento.append(info, acoes);

        lista.appendChild(elemento);

    });

    // Atualizar os contadores
    document.getElementById("total").textContent =
        tarefas.length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.status === "Concluída").length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => t.status === "Pendente").length;

}

// Concluir ou reabrir tarefa
function concluirTarefa(id) {

    const tarefa = tarefas.find(t => t.id === id);

    if (tarefa) {

        tarefa.status =
            tarefa.status === "Pendente"
                ? "Concluída"
                : "Pendente";

        salvarDados();
        atualizarTela();

    }

}

// Excluir tarefa
function excluirTarefa(id) {

    if (confirm("Deseja realmente excluir esta tarefa?")) {

        tarefas = tarefas.filter(t => t.id !== id);

        salvarDados();
        atualizarTela();

    }

}

// Editar tarefa
function editarTarefa(id) {

    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) return;

    const novoTitulo = prompt(
        "Digite o novo título:",
        tarefa.titulo
    );

    if (novoTitulo === null || novoTitulo.trim() === "") {
        return;
    }

    const novaDescricao = prompt(
        "Digite a nova descrição:",
        tarefa.descricao
    );

    if (novaDescricao === null) return;

    tarefa.titulo = novoTitulo.trim();
    tarefa.descricao = novaDescricao;

    salvarDados();
    atualizarTela();

}

// Filtrar tarefas
function filtrar(status) {

    filtroAtual = status;

    atualizarTela();

}

// Pesquisar tarefas
document.getElementById("pesquisa")
    .addEventListener("input", atualizarTela);

// Carregar tarefas ao abrir o sistema
atualizarTela();
