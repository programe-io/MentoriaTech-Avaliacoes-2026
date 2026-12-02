
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Gerenciador de Tarefas</title>

<style>
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #eef1f8;
    margin: 0;
    padding: 25px;
}

.container {
    max-width: 800px;
    margin: auto;
    background: white;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0 4px 15px #ccc;
}

h1 {
    text-align: center;
    color: #303c70;
}

.descricao {
    text-align: center;
    color: #777;
}

input, select {
    width: 100%;
    padding: 12px;
    margin: 8px 0;
    border: 1px solid #ccc;
    border-radius: 7px;
}

button {
    padding: 11px 15px;
    border: none;
    border-radius: 7px;
    cursor: pointer;
    color: white;
    background: #4656a5;
    margin: 4px;
}

button:hover {
    opacity: 0.85;
}

.adicionar {
    width: 100%;
    margin-top: 10px;
    background: #303c70;
}

.resumo {
    display: flex;
    gap: 10px;
    margin: 20px 0;
}

.card {
    flex: 1;
    background: #edf0ff;
    padding: 15px;
    border-radius: 10px;
    text-align: center;
}

.card h3 {
    color: #303c70;
    font-size: 15px;
}

.card p {
    font-size: 22px;
    font-weight: bold;
}

.filtros {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 15px;
}

.filtros button {
    background: #6876b9;
}

.tarefa {
    background: #f7f8fc;
    border-left: 5px solid #4656a5;
    padding: 15px;
    margin: 12px 0;
    border-radius: 8px;
}

.tarefa.concluida {
    border-left-color: #198754;
    opacity: 0.7;
}

.tarefa.concluida h3 {
    text-decoration: line-through;
}

.tarefa h3 {
    margin-top: 0;
    color: #303c70;
}

.info {
    color: #777;
    font-size: 13px;
}

.prioridade {
    font-weight: bold;
}

.alta {
    color: red;
}

.media {
    color: #d68b00;
}

.baixa {
    color: green;
}

.concluir {
    background: #198754;
}

.excluir {
    background: #dc3545;
}

#mensagem {
    text-align: center;
    color: #777;
    padding: 20px;
}

@media(max-width: 500px) {
    body {
        padding: 10px;
    }

    .container {
        padding: 15px;
    }

    .resumo {
        flex-direction: column;
    }
}
</style>
</head>

<body>

<div class="container">

<h1>📋 Gerenciador de Tarefas</h1>

<p class="descricao">
Organize suas atividades e acompanhe suas tarefas!
</p>

<h2>Nova tarefa</h2>

<input type="text" id="titulo"
placeholder="Digite o nome da tarefa">

<input type="date" id="prazo">

<select id="prioridade">
    <option value="Baixa">Prioridade baixa</option>
    <option value="Média">Prioridade média</option>
    <option value="Alta">Prioridade alta</option>
</select>

<button class="adicionar" onclick="adicionarTarefa()">
+ Adicionar tarefa
</button>

<div class="resumo">

<div class="card">
<h3>Total</h3>
<p id="total">0</p>
</div>

<div class="card">
<h3>Pendentes</h3>
<p id="pendentes">0</p>
</div>

<div class="card">
<h3>Concluídas</h3>
<p id="concluidas">0</p>
</div>

</div>

<h2>Minhas tarefas</h2>

<div class="filtros">
<button onclick="filtrar('Todas')">Todas</button>
<button onclick="filtrar('Pendente')">Pendentes</button>
<button onclick="filtrar('Concluída')">Concluídas</button>
</div>

<div id="lista"></div>

</div>

<script>

let tarefas = JSON.parse(
    localStorage.getItem("minhasTarefas") || "[]"
);

let filtroAtual = "Todas";

function salvar() {
    localStorage.setItem("minhasTarefas",
        JSON.stringify(tarefas));
}

function adicionarTarefa() {

    let titulo = document.getElementById("titulo").value.trim();
    let prazo = document.getElementById("prazo").value;
    let prioridade = document.getElementById("prioridade").value;

    if (titulo === "") {
        alert("Digite o nome da tarefa!");
        return;
    }

    tarefas.push({
        id: Date.now(),
        titulo: titulo,
        prazo: prazo,
        prioridade: prioridade,
        concluida: false
    });

    document.getElementById("titulo").value = "";
    document.getElementById("prazo").value = "";

    salvar();
    mostrarTarefas();
}

function mostrarTarefas() {

    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    let filtradas = tarefas.filter(tarefa => {
        if (filtroAtual === "Pendente")
            return !tarefa.concluida;

        if (filtroAtual === "Concluída")
            return tarefa.concluida;

        return true;
    });

    if (filtradas.length === 0) {
        lista.innerHTML = "<p id='mensagem'>Nenhuma tarefa encontrada.</p>";
    }

    filtradas.forEach(tarefa => {

        let classe = tarefa.concluida ? "concluida" : "";
        let prioridade = tarefa.prioridade.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        let data = tarefa.prazo
            ? new Date(tarefa.prazo + "T12:00:00").toLocaleDateString("pt-BR")
            : "Não definido";

        lista.innerHTML += `
        <div class="tarefa ${classe}">

            <h3>${escapar(tarefa.titulo)}</h3>

            <p class="info">📅 Prazo: ${data}</p>

            <p class="prioridade ${prioridade}">
                Prioridade: ${tarefa.prioridade}
            </p>

            <p class="info">
                Status: ${tarefa.concluida ? "Concluída" : "Pendente"}
            </p>

            <button class="concluir"
                onclick="concluirTarefa(${tarefa.id})">
                ${tarefa.concluida ? "Desmarcar" : "Concluir"}
            </button>

            <button class="excluir"
                onclick="excluirTarefa(${tarefa.id})">
                Excluir
            </button>

        </div>
        `;
    });

    atualizarResumo();
}

function escapar(texto) {
    return texto.replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

function concluirTarefa(id) {

    let tarefa = tarefas.find(t => t.id === id);

    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
    }

    salvar();
    mostrarTarefas();
}

function excluirTarefa(id) {

    if (confirm("Deseja excluir esta tarefa?")) {
        tarefas = tarefas.filter(t => t.id !== id);

        salvar();
        mostrarTarefas();
    }
}

function filtrar(tipo) {
    filtroAtual = tipo;
    mostrarTarefas();
}

function atualizarResumo() {

    document.getElementById("total").textContent =
        tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => !t.concluida).length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.concluida).length;
}

mostrarTarefas();

</script>

</body>
</html>
