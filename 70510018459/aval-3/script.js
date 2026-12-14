// PROJETO: GERENCIADOR DE TAREFAS

let tarefas = [];
let proximoCodigo = 0;

// 1. VALIDAR OS DADOS DA TAREFA
function validarDadosDaTarefa(titulo, prioridade) {
    if (titulo.length < 5) {
        throw new Error("O título deve ter no mínimo 5 caracteres.");
    \}

    if (prioridade < 1 || prioridade > 3) {
        throw new Error("A prioridade deve estar entre 1 e 3.");
    \}
\}

// 2. CADASTRAR UMA TAREFA
function cadastrarTarefa(titulo, prioridade) {
    validarDadosDaTarefa(titulo, prioridade);

    proximoCodigo++;

    const novaTarefa = {
        codigo: proximoCodigo,
        titulo: titulo,
        prioridade: prioridade,
        status: true
    \};

    tarefas.push(novaTarefa);

    console.log("Tarefa cadastrada com sucesso!");
\}

// 3. LISTAR… Ler mais
$0