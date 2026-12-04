
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let filtroAtual = "Todas";

const form = document.getElementById("formTarefa");
const lista = document.getElementById("listaTarefas");
const pesquisa = document.getElementById("pesquisa");

// Salvar tarefas
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Adicionar tarefa
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const data = document.getElementById("data").value;
    const prioridade = document.getElementById("prioridade").value;

    if (titulo === "") {
        alert("Digite o nome da tarefa!");
        return;
    }

    const tarefa = {
        id: Date.now(),
        titulo: titulo,
        descricao: descricao,
        data: data,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(tarefa);

    salvarTarefas();
    atualizarTela();

    form.reset();

    alert("Tarefa adicionada com sucesso!");
});

// Exibir tarefas
function atualizarTela() {
    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const tarefasFiltradas = tarefas.filter(tarefa => {
        const correspondeTexto =
            tarefa.titulo.toLowerCase().includes(termo);

        const correspondeFiltro =
            filtroAtual === "Todas" ||
            (filtroAtual === "Pendente" && !tarefa.concluida) ||
            (filtroAtual === "Concluída" && tarefa.concluida);

        return correspondeTexto && correspondeFiltro;
    });

    if (tarefasFiltradas.length === 0) {
        lista.textContent = "Nenhuma tarefa encontrada.";
    }

    tarefasFiltradas.forEach(tarefa => {
        const item = document.createElement("div");

        item.className = "item-tarefa";

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const descricao = document.createElement("p");
        descricao.textContent =
            "Descrição: " + (tarefa.descricao || "Sem descrição");

        const data = document.createElement("p");
        data.textContent =
            "Data de entrega: " || "";
        data.textContent += tarefa.data
            ? new Date(tarefa.data + "T00:00:00").toLocaleDateString("pt-BR")
            : "Não informada";

        const prioridade = document.createElement("p");
        prioridade.textContent = "Prioridade: " + tarefa.prioridade;

        prioridade.className = tarefa.prioridade === "Alta"
            ? "alta"
            : tarefa.prioridade === "Média"
                ? "media"
                : "baixa";

        const status = document.createElement("p");
        status.textContent = tarefa.concluida
            ? "Status: Concluída"
            : "Status: Pendente";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const btnConcluir = document.createElement("button");
        btnConcluir.textContent = tarefa.concluida
            ? "Reabrir"
            : "Concluir";
        btnConcluir.className = "concluir";
        btnConcluir.onclick = () => concluirTarefa(tarefa.id);

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "excluir";
        btnExcluir.onclick = () => excluirTarefa(tarefa.id);

        acoes.append(btnConcluir, btnExcluir);

        item.append(
            titulo,
            descricao,
            data,
            prioridade,
            status,
            acoes
        );

        lista.appendChild(item);
    });

    atualizarResumo();
}

// Concluir ou reabrir tarefa
function concluirTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);

    tarefa.concluida = !tarefa.concluida;

    salvarTarefas();
    atualizarTela();
}

// Excluir tarefa
function excluirTarefa(id) {
    if (confirm("Deseja excluir esta tarefa?")) {
        tarefas = tarefas.filter(t => t.id !== id);

        salvarTarefas();
        atualizarTela();
    }
}

// Filtrar tarefas
function filtrar(filtro) {
    filtroAtual = filtro;
    atualizarTela();
}

// Pesquisar tarefas
pesquisa.addEventListener("input", atualizarTela);

// Atualizar números do resumo
function atualizarResumo() {
    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    const pendentes = total - concluidas;

    document.getElementById("total").textContent = total;
    document.getElementById("concluidas").textContent = concluidas;
    document.getElementById("pendentes").textContent = pendentes;
}

// Iniciar sistema
atualizarTela();
