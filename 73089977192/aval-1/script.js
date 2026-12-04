let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
) || [];

const form = document.getElementById("tarefaForm");

// Salvar informações no navegador
function salvarDados() {
    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );
\}

// Atualizar indicadores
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

    document.getElementById("totalTarefas").textContent = total;

    document.getElementById("pendentes").textContent =
        pendentes;

    document.getElementById("andamento").textContent =
        andamento;

    document.getElementById("concluidas").textContent =
        concluidas;
\}

// Listar tarefas
function listarTarefas() {

    const lista = document.getElementById("listaTarefas");

    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    const filtro = document.getElementById("filtroStatus").value;

    lista.innerHTML = "";

    const filtradas = tarefas.filter(tarefa => {

        const correspondePesquisa =
            tarefa.titulo.toLowerCase().includes(pesquisa) ||
            tarefa.descricao.toLowerCase().includes(pesquisa);

        const correspondeStatus =
            filtro === "Todas" || tarefa.status === filtro;

        return correspondePesquisa && correspondeStatus;

    \});

    if (filtradas.length === 0) {

        const mensagem = document.createElement("p");
        mensagem.className = "vazia";
        mensagem.textContent = "Nenhuma tarefa encontrada.";

        lista.appendChild(mensagem);

    \}

    filtradas.forEach(tarefa => {

        const card = document.createElement("div");

        card.className = "task";

        if (tarefa.status === "Concluída") {
            card.classList.add("concluida");
        \}

        const titulo = document.createElement("h3");
        titulo.textContent = tarefa.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = tarefa.descricao;

        const informacoes = document.createElement("div");
        informacoes.className = "task-info";

        const data = document.createElement("span");
        data.textContent = "📅 Vencimento: " +
            tarefa.data.split("-").reverse().join("/");

        const prioridade = document.createElement("span");

        prioridade.textContent = "Prioridade: " +
            tarefa.prioridade;

        prioridade.className =
            "prioridade-" + tarefa.prioridade
                .normalize("NFD")
                .replace(/[\\u0300-\\u036f]/g, "")
                .toLowerCase();

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = "Status: " + tarefa.status;

        informacoes.appendChild(data);
        informacoes.appendChild(prioridade);
        informacoes.appendChild(status);

        const acoes = document.createElement("div");
        acoes.className = "task-actions";

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn-editar";

        btnEditar.addEventListener("click", () => {
            editarTarefa(tarefa.id);
        \});

        const btnConcluir = document.createElement("button");

        btnConcluir.textContent =
            tarefa.status === "Concluída"
                ? "Reabrir"
                : "Concluir";

        btnConcluir.className = "btn-concluir";

        btnConcluir.addEventListener("click", () => {
            concluirTarefa(tarefa.id);
        \});

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "btn-excluir";

        btnExcluir.addEventListener("click", () => {
            excluirTarefa(tarefa.id);
        \});

        acoes.appendChild(btnEditar);
        acoes.appendChild(btnConcluir);
        acoes.appendChild(btnExcluir);

        card.appendChild(titulo);
        card.appendChild(descricao);
        card.appendChild(informacoes);
        card.appendChild(acoes);

        lista.appendChild(card);

    \});

    atualizarDashboard();
\}

// Cadastrar ou editar tarefa
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("tarefaId").value;

    const titulo = document.getElementById("titulo")
        .value.trim();

    const descricao = document.getElementById("descricao")
        .value.trim();

    const data = document.getElementById("data").value;

    const prioridade = document.getElementById("prioridade")
        .value;

    const status = document.getElementById("status").value;

    if (!titulo || !descricao || !data) {
        alert("Preencha todos os campos!");
        return;
    \}

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const dataSelecionada = new Date(data + "T00:00:00");

    if (Number.isNaN(dataSelecionada.getTime())) {
        alert("Informe uma data válida!");
        return;
    \}

    const novaTarefa = {
        id: id ? Number(id) : Date.now(),
        titulo,
        descricao,
        data,
        prioridade,
        status
    \};

    if (id) {

        const indice = tarefas.findIndex(
            tarefa => tarefa.id === Number(id)
        );

        if (indice !== -1) {
            tarefas[indice] = novaTarefa;
        \}

    \} else {

        tarefas.push(novaTarefa);

    \}

    salvarDados();

    form.reset();

    document.getElementById("tarefaId").value = "";

    document.getElementById("btnSalvar").textContent =
        "Adicionar Tarefa";

    listarTarefas();

\});

// Editar tarefa
function editarTarefa(id) {

    const tarefa = tarefas.find(
        item => item.id === id
    );

    if (!tarefa) return;

    document.getElementById("tarefaId").value = tarefa.id;

    document.getElementById("titulo").value =
        tarefa.titulo;

    document.getElementById("descricao").value =
        tarefa.descricao;

    document.getElementById("data").value =
        tarefa.data;

    document.getElementById("prioridade").value =
        tarefa.prioridade;

    document.getElementById("status").value =
        tarefa.status;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    \});

\}

// Concluir ou reabrir tarefa
function concluirTarefa(id) {

    const tarefa = tarefas.find(
        item => item.id === id
    );

    if (!tarefa) return;

    tarefa.status =
        tarefa.status === "Concluída"
            ? "Pendente"
            : "Concluída";

    salvarDados();

    listarTarefas();

\}

// Excluir tarefa
function excluirTarefa(id) {

    const confirmar = confirm(
        "Deseja realmente excluir esta tarefa?"
    );

    if (!confirmar) return;

    tarefas = tarefas.filter(
        tarefa => tarefa.id !== id
    );

    salvarDados();

    listarTarefas();

\}

// Pesquisa de tarefas
document.getElementById("pesquisa")
    .addEventListener("input", listarTarefas);

// Filtro por status
document.getElementById("filtroStatus")
    .addEventListener("change", listarTarefas);

// Inicializar sistema
listarTarefas();$0