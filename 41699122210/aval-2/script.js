
let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
) || [];

// Salvar tarefas
function salvarTarefas() {
    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );
}

// Adicionar tarefa
function adicionarTarefa() {

    const titulo = document
        .getElementById("titulo").value.trim();

    const descricao = document
        .getElementById("descricao").value.trim();

    const data = document
        .getElementById("data").value;

    const prioridade = document
        .getElementById("prioridade").value;

    if (titulo === "") {
        alert("Digite o título da tarefa!");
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
    listarTarefas();

    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("data").value = "";

    alert("Tarefa adicionada com sucesso!");
}

// Listar tarefas
function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    const busca = document
        .getElementById("busca")
        .value.toLowerCase();

    const filtro = document
        .getElementById("filtro").value;

    lista.innerHTML = "";

    const tarefasFiltradas = tarefas.filter(tarefa => {

        const correspondeBusca =
            tarefa.titulo.toLowerCase().includes(busca);

        const correspondeFiltro =
            filtro === "Todas" ||
            (filtro === "Concluída" && tarefa.concluida) ||
            (filtro === "Pendente" && !tarefa.concluida);

        return correspondeBusca && correspondeFiltro;
    });

    tarefasFiltradas.forEach(tarefa => {

        const elemento = document.createElement("div");

        elemento.className = "tarefa";

        if (tarefa.concluida) {
            elemento.classList.add("concluida");
        }

        let classePrioridade = "";

        if (tarefa.prioridade === "Alta") {
            classePrioridade = "prioridade-alta";
        } else if (tarefa.prioridade === "Média") {
            classePrioridade = "prioridade-media";
        } else {
            classePrioridade = "prioridade-baixa";
        }

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = tarefa.descricao || "Sem descrição";

        const data = document.createElement("p");
        data.textContent = tarefa.data
            ? "Vencimento: " + tarefa.data
            : "Sem data definida";

        const prioridade = document.createElement("p");
        prioridade.className = classePrioridade;
        prioridade.textContent =
            "Prioridade: " + tarefa.prioridade;

        const status = document.createElement("p");
        status.textContent = tarefa.concluida
            ? "Status: Concluída"
            : "Status: Pendente";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const botaoStatus = document.createElement("button");
        botaoStatus.className = "concluir";
        botaoStatus.textContent = tarefa.concluida
            ? "Retomar"
            : "Concluir";

        botaoStatus.onclick = function() {
            alternarTarefa(tarefa.id);
        };

        const botaoEditar = document.createElement("button");
        botaoEditar.className = "editar";
        botaoEditar.textContent = "Editar";

        botaoEditar.onclick = function() {
            editarTarefa(tarefa.id);
        };

        const botaoExcluir = document.createElement("button");
        botaoExcluir.className = "excluir";
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.onclick = function() {
            excluirTarefa(tarefa.id);
        };

        acoes.append(
            botaoStatus,
            botaoEditar,
            botaoExcluir
        );

        elemento.append(
            titulo,
            descricao,
            data,
            prioridade,
            status,
            acoes
        );

        lista.appendChild(elemento);
    });

    atualizarResumo();
}

// Alternar status da tarefa
function alternarTarefa(id) {

    const tarefa = tarefas.find(
        tarefa => tarefa.id === id
    );

    if (!tarefa) return;

    tarefa.concluida = !tarefa.concluida;

    salvarTarefas();
    listarTarefas();
}

// Editar tarefa
function editarTarefa(id) {

    const tarefa = tarefas.find(
        tarefa => tarefa.id === id
    );

    if (!tarefa) return;

    const novoTitulo = prompt(
        "Novo título:",
        tarefa.titulo
    );

    if (novoTitulo === null) return;

    if (novoTitulo.trim() === "") {
        alert("O título não pode ficar vazio!");
        return;
    }

    const novaDescricao = prompt(
        "Nova descrição:",
        tarefa.descricao
    );

    if (novaDescricao === null) return;

    tarefa.titulo = novoTitulo.trim();
    tarefa.descricao = novaDescricao.trim();

    salvarTarefas();
    listarTarefas();

    alert("Tarefa atualizada!");
}

// Excluir tarefa
function excluirTarefa(id) {

    const confirmar = confirm(
        "Deseja excluir esta tarefa?"
    );

    if (!confirmar) return;

    tarefas = tarefas.filter(
        tarefa => tarefa.id !== id
    );

    salvarTarefas();
    listarTarefas();
}

// Atualizar indicadores
function atualizarResumo() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    const pendentes = total - concluidas;

    document.getElementById("total").textContent = total;

    document.getElementById("concluidas")
        .textContent = concluidas;

    document.getElementById("pendentes")
        .textContent = pendentes;
}

// Iniciar sistema
listarTarefas();
