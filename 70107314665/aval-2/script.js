
// CHAVE DO LOCAL STORAGE
const chaveTarefas = "minhas_tarefas";

// ESTADO DA APLICAÇÃO
let tarefas = carregarTarefas();
let filtroAtual = "todas";

// ELEMENTOS HTML
const formTarefa = document.getElementById("formTarefa");
const titulo = document.getElementById("titulo");
const descricao = document.getElementById("descricao");
const listaTarefas = document.getElementById("listaTarefas");
const busca = document.getElementById("busca");

// CARREGAR TAREFAS
function carregarTarefas() {
    try {
        const dados = JSON.parse(
            localStorage.getItem(chaveTarefas)
        );

        return Array.isArray(dados) ? dados : [];
    } catch {
        return [];
    }
}

// SALVAR TAREFAS
function salvarTarefas() {
    localStorage.setItem(
        chaveTarefas,
        JSON.stringify(tarefas)
    );
}

// ADICIONAR TAREFA
formTarefa.addEventListener("submit", function(event) {
    event.preventDefault();

    const novaTarefa = {
        id: Date.now(),
        titulo: titulo.value.trim(),
        descricao: descricao.value.trim(),
        concluida: false
    };

    if (!novaTarefa.titulo) {
        alert("Digite o título da tarefa!");
        return;
    }

    tarefas.push(novaTarefa);

    salvarTarefas();

    formTarefa.reset();

    render();

    alert("Tarefa adicionada com sucesso!");
});

// ALTERAR STATUS DA TAREFA
function alternarTarefa(id) {
    const tarefa = tarefas.find(item => item.id === id);

    if (!tarefa) return;

    tarefa.concluida = !tarefa.concluida;

    salvarTarefas();

    render();
}

// EDITAR TAREFA
function editarTarefa(id) {
    const tarefa = tarefas.find(item => item.id === id);

    if (!tarefa) return;

    const novoTitulo = prompt(
        "Digite o novo título:",
        tarefa.titulo
    );

    if (novoTitulo === null) return;

    const tituloEditado = novoTitulo.trim();

    if (!tituloEditado) {
        alert("O título não pode ficar vazio!");
        return;
    }

    const novaDescricao = prompt(
        "Digite a nova descrição:",
        tarefa.descricao
    );

    if (novaDescricao === null) return;

    tarefa.titulo = tituloEditado;
    tarefa.descricao = novaDescricao.trim();

    salvarTarefas();

    render();

    alert("Tarefa editada com sucesso!");
}

// EXCLUIR TAREFA
function excluirTarefa(id) {
    const confirmar = confirm(
        "Deseja realmente excluir esta tarefa?"
    );

    if (!confirmar) return;

    tarefas = tarefas.filter(
        tarefa => tarefa.id !== id
    );

    salvarTarefas();

    render();
}

// FILTRAR POR STATUS
function filtrarPorStatus() {
    if (filtroAtual === "pendentes") {
        return tarefas.filter(
            tarefa => !tarefa.concluida
        );
    }

    if (filtroAtual === "concluidas") {
        return tarefas.filter(
            tarefa => tarefa.concluida
        );
    }

    return tarefas;
}

// FILTRAR POR BUSCA
function filtrarPorBusca(lista) {
    const termo = busca.value.trim().toLowerCase();

    return lista.filter(tarefa =>
        tarefa.titulo.toLowerCase().includes(termo) ||
        tarefa.descricao.toLowerCase().includes(termo)
    );
}

// CRIAR ELEMENTO DA TAREFA
function criarTarefa(tarefa) {
    const item = document.createElement("div");

    item.className = "tarefa";

    if (tarefa.concluida) {
        item.classList.add("concluida");
    }

    item.dataset.id = tarefa.id;

    // INFORMAÇÕES
    const info = document.createElement("div");
    info.className = "info-tarefa";

    const tituloTarefa = document.createElement("p");
    tituloTarefa.className = "titulo-tarefa";
    tituloTarefa.textContent = tarefa.titulo;

    const descricaoTarefa = document.createElement("p");
    descricaoTarefa.className = "descricao-tarefa";
    descricaoTarefa.textContent = tarefa.descricao;

    info.appendChild(tituloTarefa);
    info.appendChild(descricaoTarefa);

    // BOTÕES
    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const btnStatus = document.createElement("button");
    btnStatus.className = "acao concluir";
    btnStatus.dataset.acao = "alternar";
    btnStatus.textContent = tarefa.concluida
        ? "Retomar"
        : "Concluir";

    const btnEditar = document.createElement("button");
    btnEditar.className = "acao editar";
    btnEditar.dataset.acao = "editar";
    btnEditar.textContent = "Editar";

    const btnExcluir = document.createElement("button");
    btnExcluir.className = "acao excluir";
    btnExcluir.dataset.acao = "excluir";
    btnExcluir.textContent = "Excluir";

    acoes.appendChild(btnStatus);
    acoes.appendChild(btnEditar);
    acoes.appendChild(btnExcluir);

    item.appendChild(info);
    item.appendChild(acoes);

    return item;
}

// ATUALIZAR CONTADORES
function atualizarResumo() {
    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    ).length;

    const pendentes = total - concluidas;

    const percentual = total > 0
        ? Math.round((concluidas / total) * 100)
        : 0;

    document.getElementById("totalTarefas")
        .textContent = total;

    document.getElementById("totalPendentes")
        .textContent = pendentes;

    document.getElementById("totalConcluidas")
        .textContent = concluidas;

    document.getElementById("percentual")
        .textContent = percentual + "%";

    document.getElementById("barraPreenchida")
        .style.width = percentual + "%";
}

// RENDERIZAR TAREFAS
function render() {
    let lista = filtrarPorStatus();

    lista = filtrarPorBusca(lista);

    listaTarefas.replaceChildren();

    if (lista.length === 0) {
        const mensagem = document.createElement("p");

        mensagem.className = "vazio";
        mensagem.textContent = tarefas.length === 0
            ? "Nenhuma tarefa cadastrada."
            : "Nenhuma tarefa encontrada.";

        listaTarefas.appendChild(mensagem);

    } else {
        lista.forEach(tarefa => {
            listaTarefas.appendChild(
                criarTarefa(tarefa)
            );
        });
    }

    atualizarResumo();
}

// EVENTOS DOS BOTÕES
listaTarefas.addEventListener("click", function(event) {
    const botao = event.target.closest("button");

    if (!botao) return;

    const item = botao.closest(".tarefa");

    if (!item) return;

    const id = Number(item.dataset.id);
    const acao = botao.dataset.acao;

    if (acao === "alternar") {
        alternarTarefa(id);
    }

    if (acao === "editar") {
        editarTarefa(id);
    }

    if (acao === "excluir") {
        excluirTarefa(id);
    }
});

// EVENTOS DOS FILTROS
document.querySelectorAll(".filtro").forEach(botao => {
    botao.addEventListener("click", function() {
        filtroAtual = this.dataset.filtro;

        document.querySelectorAll(".filtro").forEach(item => {
            item.classList.remove("ativo");
        });

        this.classList.add("ativo");

        render();
    });
});

// BUSCAR TAREFAS
busca.addEventListener("input", render);

// INICIAR A APLICAÇÃO
render();
