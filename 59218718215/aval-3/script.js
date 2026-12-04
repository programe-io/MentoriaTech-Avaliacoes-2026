// Lista de tarefas
let tarefas = [];

// Função para cadastrar tarefas
function cadastrarTarefa(titulo, prioridade) {

    if (titulo.trim().length < 5) {
        alert("O título deve ter no mínimo 5 caracteres!");
        return;
    \}

    if (prioridade === "") {
        alert("Escolha uma prioridade!");
        return;
    \}

    let tarefa = {
        codigo: tarefas.length + 1,
        titulo: titulo,
        prioridade: prioridade,
        status: "Pendente"
    \};

    tarefas.push(tarefa);

    listarTarefas();
\}

// Função para listar tarefas
function listarTarefas() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        let item = document.createElement("li");

        item.innerHTML = `
            <strong>\${tarefa.titulo\}</strong><br>
            Código: \${tarefa.codigo\}<br>
            Prioridade: \${tarefa.prioridade\}<br>
            Status: \${tarefa.status\}<br>

            <button onclick="concluirTarefa(\${tarefa.codigo\})">
                Concluir
            </button>

            <button onclick="excluirTarefa(\${tarefa.codigo\})">
                Excluir
            </button>
        `;

        lista.appendChild(item);
    \});
\}

// Função para concluir tarefa
function concluirTarefa(codigo) {

    let tarefa = tarefas.find(
        t => t.codigo === codigo
    );

    if (tarefa) {
        tarefa.status = "Concluída";
        listarTarefas();
    \}
\}

// Função para excluir tarefa
function excluirTarefa(codigo) {

    tarefas = tarefas.filter(
        t => t.codigo !== codigo
    );

    listarTarefas();
\}

// Cadastro pelo formulário
function adicionarTarefa() {

    let titulo = document.getElementById("titulo").value;
    let prioridade = document.getElementById("prioridade").value;

    cadastrarTarefa(titulo, prioridade);

    if (titulo.trim().length >= 5 && prioridade !== "") {
        document.getElementById("titulo").value = "";
        document.getElementById("prioridade").value = "";
    \}
\}$0