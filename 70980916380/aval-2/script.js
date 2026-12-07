

// Recuperar tarefas salvas no navegador
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Elementos do HTML
const formulario = document.getElementById("formTarefa");
const listaPendentes = document.getElementById("listaPendentes");
const listaConcluidas = document.getElementById("listaConcluidas");

// Salvar tarefas no navegador
function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Identificar prioridade
function nomePrioridade(prioridade) {
    const nomes = {
        1: "Alta",
        2: "Média",
        3: "Baixa"
    };

    return nomes[prioridade];
}

// Cadastrar nova tarefa
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const titulo = document.getElementById("titulo").value.trim();
    const prioridade = Number(
        document.getElementById("prioridade").value
    );

    // Validar código
    if (!codigo) {
        alert("Informe o código da tarefa!");
        return;
    }

    // Validar título
    if (titulo.length < 5) {
        alert("O título deve possuir no mínimo 5 caracteres!");
        return;
    }

    // Validar prioridade
    if (![1, 2, 3].includes(prioridade)) {
        alert("Escolha uma prioridade entre 1 e 3!");
        return;
    }

    // Verificar código duplicado
    const duplicado = tarefas.some(
        tarefa => tarefa.codigo.toLowerCase() === codigo.toLowerCase()
    );

    if (duplicado) {
        alert("Este código já está cadastrado!");
        return;
    }

    // Criar objeto da tarefa
    const novaTarefa = {
        codigo: codigo,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvarTarefas();
    atualizarTela();

    formulario.reset();

    alert("Tarefa cadastrada com sucesso!");
});

// Criar cartão de tarefa
function criarCartao(tarefa, indice) {

    const cartao = document.createElement("article");

    const classePrioridade = {
        1: "alta",
        2: "media",
        3: "baixa"
    };

    cartao.className = "tarefa-card prioridade-" +
        classePrioridade[tarefa.prioridade];

    if (tarefa.concluida) {
        cartao.classList.add("concluida-card");
    }

    // Cabeçalho do cartão
    const topo = document.createElement("div");
    topo.className = "tarefa-topo";

    const codigo = document.createElement("span");
    codigo.className = "codigo";
    codigo.textContent = tarefa.codigo;

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta " +
        classePrioridade[tarefa.prioridade];

    etiqueta.textContent = "Prioridade " +
        nomePrioridade(tarefa.prioridade);

    topo.append(codigo, etiqueta);

    // Título
    const titulo = document.createElement("h4");
    titulo.textContent = tarefa.titulo;

    // Área de ações
    const acoes = document.createElement("div");
    acoes.className = "acoes-tarefa";

    // Botão concluir ou reabrir
    const botaoStatus = document.createElement("button");
    botaoStatus.className = "btn-status";
    botaoStatus.dataset.acao = "status";
    botaoStatus.dataset.indice = indice;

    botaoStatus.textContent = tarefa.concluida
        ? "↩ Reabrir tarefa"
        : "✓ Concluir tarefa";

    // Seletor de prioridade
    const seletor = document.createElement("select");
    seletor.className = "btn-prioridade";
    seletor.dataset.acao = "prioridade";
    seletor.dataset.indice = indice;
    seletor.setAttribute("aria-label", "Alterar prioridade");

    const opcoes = [
        { valor: 1, texto: "Alta" },
        { valor: 2, texto: "Média" },
        { valor: 3, texto: "Baixa" }
    ];

    opcoes.forEach(function(opcao) {
        const item = document.createElement("option");

        item.value = opcao.valor;
        item.textContent = "Prioridade: " + opcao.texto;

        if (tarefa.prioridade === opcao.valor) {
            item.selected = true;
        }

        seletor.appendChild(item);
    });

    acoes.append(botaoStatus, seletor);

    cartao.append(topo, titulo, acoes);

    return cartao;
}

// Atualizar o painel
function atualizarTela() {

    listaPendentes.replaceChildren();
    listaConcluidas.replaceChildren();

    const pendentes = tarefas.filter(
        tarefa => !tarefa.concluida
    );

    const concluidas = tarefas.filter(
        tarefa => tarefa.concluida
    );

    // Mostrar tarefas pendentes
    tarefas.forEach(function(tarefa, indice) {

        const cartao = criarCartao(tarefa, indice);

        if (tarefa.concluida) {
            listaConcluidas.appendChild(cartao);
        } else {
            listaPendentes.appendChild(cartao);
        }
    });

    // Mensagens quando não houver tarefas
    if (pendentes.length === 0) {
        const mensagem = document.createElement("p");
        mensagem.className = "vazio";
        mensagem.textContent = "Nenhuma tarefa pendente.";
        listaPendentes.appendChild(mensagem);
    }

    if (concluidas.length === 0) {
        const mensagem = document.createElement("p");
        mensagem.className = "vazio";
        mensagem.textContent = "Nenhuma tarefa concluída.";
        listaConcluidas.appendChild(mensagem);
    }

    // Atualizar indicadores
    document.getElementById("totalTarefas").textContent =
        tarefas.length;

    document.getElementById("totalPendentes").textContent =
        pendentes.length;

    document.getElementById("totalConcluidas").textContent =
        concluidas.length;

    document.getElementById("contadorPendentes").textContent =
        pendentes.length;

    document.getElementById("contadorConcluidas").textContent =
        concluidas.length;
}

// Concluir e alterar prioridade
document.addEventListener("click", function(event) {

    const botao = event.target.closest(
        'button[data-acao="status"]'
    );

    if (!botao) return;

    const indice = Number(botao.dataset.indice);
    const tarefa = tarefas[indice];

    if (!tarefa) return;

    tarefa.concluida = !tarefa.concluida;

    salvarTarefas();
    atualizarTela();
});

// Alterar prioridade pelo seletor
document.addEventListener("change", function(event) {

    const seletor = event.target.closest(
        'select[data-acao="prioridade"]'
    );

    if (!seletor) return;

    const indice = Number(seletor.dataset.indice);
    const novaPrioridade = Number(seletor.value);

    if (!tarefas[indice]) return;

    if (![1, 2, 3].includes(novaPrioridade)) {
        alert("Prioridade inválida!");
        atualizarTela();
        return;
    }

    tarefas[indice].prioridade = novaPrioridade;

    salvarTarefas();
    atualizarTela();
});

// Carregar tarefas ao abrir o sistema
atualizarTela();
