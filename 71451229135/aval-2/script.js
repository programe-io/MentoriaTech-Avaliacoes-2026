JavaScript



let tarefas = [];
let codigo = 0;

function validarDadosDaTarefa(titulo, prioridade) {
    if (titulo.length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres!");
    \}

    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve ser entre 1 e 3!");
    \}
\}

function cadastrarTarefa() {
    try {
        let titulo = document.getElementById("titulo").value;
        let prioridade = Number(document.getElementById("prioridade").value);

        validarDadosDaTarefa(titulo, prioridade);

        codigo++;

        let tarefa = {
            codigo: codigo,
            titulo: titulo,
            prioridade: prioridade,
            status: true
        \};

        tarefas.push(tarefa);

        document.getElementById("titulo").value = "";
        document.getElementById("prioridade").value = "";

        listarTarefas();

    \} catch (erro) {
        alert(erro.message);
    \}
\}

function listarTarefas() {
    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    tarefas.forEach(function(tarefa) {
        let div = document.createElement("div");

        div.className = "tarefa";

        div.innerHTML = `
            <p class="\${tarefa.status ? '' : 'concluida'\}">
                Código: \${tarefa.codigo\}<br>
                Tarefa: \${tarefa.titulo\}<br>
                Prioridade: \${tarefa.prioridade\}<br>
                Status: \${tarefa.status ? "Em andamento" : "Concluída"\}
            </p>

            <button onclick="concluirTarefa(\${tarefa.codigo\})">
                Concluir
            </button>

            <button onclick="alterarPrioridade(\${tarefa.codigo\})">
                Alterar prioridade
            </button>
        `;

        lista.appendChild(div);
    \});
\}

function buscarTarefa(codigo) {
    let tarefa = tarefas.find(function(item) {
        return item.codigo === codigo;
    \});

    if (!tarefa) {
        throw new Error("Tarefa não encontrada!");
    \}

    return tarefa;
\}

function concluirTarefa(codigo) {
    try {
        let tarefa = buscarTarefa(codigo);

        if (!tarefa.status) {
            throw new Error("Essa tarefa já foi concluída!");
        \}

        tarefa.status = false;

        listarTarefas();

    \} catch (erro) {
        alert(erro.message);
    \}
\}

function alterarPrioridade(codigo) {
    try {
        let tarefa = buscarTarefa(codigo);

        let novaPrioridade = Number(
            prompt("Digite a nova prioridade (1, 2 ou 3):")
        );

        validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

        tarefa.prioridade = novaPrioridade;

        listarTarefas();

    \} catch (erro) {
        alert(erro.message);
    \}
\}$0