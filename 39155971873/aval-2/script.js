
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
    background: #eef2f7;
    margin: 0;
    padding: 25px;
}

.container {
    max-width: 750px;
    margin: auto;
    background: white;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0 4px 15px #0001;
}

h1 {
    text-align: center;
    color: #2563eb;
}

.formulario {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

input, textarea, select {
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 7px;
    width: 100%;
}

button {
    padding: 11px;
    border: none;
    border-radius: 7px;
    cursor: pointer;
    color: white;
    background: #2563eb;
}

button:hover {
    opacity: .85;
}

.resumo {
    display: flex;
    justify-content: space-around;
    gap: 10px;
    margin: 20px 0;
    flex-wrap: wrap;
}

.card {
    background: #eff6ff;
    padding: 15px;
    border-radius: 8px;
    text-align: center;
    flex: 1;
    min-width: 120px;
}

.filtros {
    display: flex;
    gap: 8px;
    margin-bottom: 15px;
    flex-wrap: wrap;
}

.filtros button {
    flex: 1;
}

.tarefa {
    background: #f8fafc;
    border-left: 5px solid #2563eb;
    padding: 15px;
    margin-bottom: 12px;
    border-radius: 8px;
}

.tarefa.concluida {
    border-left-color: #16a34a;
    opacity: .7;
}

.tarefa.concluida h3 {
    text-decoration: line-through;
}

.tarefa h3 {
    margin: 0 0 8px;
}

.tarefa p {
    color: #555;
}

.acoes {
    display: flex;
    gap: 7px;
    flex-wrap: wrap;
}

.concluir {
    background: #16a34a;
}

.excluir {
    background: #dc2626;
}

small {
    color: #777;
}

.vazio {
    text-align: center;
    color: #888;
    padding: 20px;
}
</style>
</head>

<body>

<div class="container">

<h1>📋 Gerenciador de Tarefas</h1>

<h3>Adicionar nova tarefa</h3>

<div class="formulario">
    <input type="text" id="titulo" placeholder="Título da tarefa">

    <textarea id="descricao" placeholder="Descrição da tarefa"></textarea>

    <label>Data de vencimento:</label>
    <input type="date" id="data">

    <label>Prioridade:</label>
    <select id="prioridade">
        <option value="Baixa">Baixa</option>
        <option value="Média">Média</option>
        <option value="Alta">Alta</option>
    </select>

    <button onclick="adicionarTarefa()">+ Adicionar Tarefa</button>
</div>

<div class="resumo">
    <div class="card">
        <h2 id="total">0</h2>
        <span>Total</span>
    </div>

    <div class="card">
        <h2 id="pendentes">0</h2>
        <span>Pendentes</span>
    </div>

    <div class="card">
        <h2 id="concluidas">0</h2>
        <span>Concluídas</span>
    </div>
</div>

<h3>Minhas tarefas</h3>

<input type="text" id="pesquisa"
placeholder="🔎 Pesquisar tarefa..." oninput="listarTarefas()">

<div class="filtros">
    <button onclick="filtrar('Todas')">Todas</button>
    <button onclick="filtrar('Pendentes')">Pendentes</button>
    <button onclick="filtrar('Concluídas')">Concluídas</button>
</div>

<div id="lista"></div>

</div>

<script>

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let filtroAtual = "Todas";

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {

    let titulo = document.getElementById("titulo").value.trim();
    let descricao = document.getElementById("descricao").value.trim();
    let data = document.getElementById("data").value;
    let prioridade = document.getElementById("prioridade").value;

    if (!titulo) {
        alert("Digite o título da tarefa!");
        return;
    }

    tarefas.push({
        id: Date.now(),
        titulo,
        descricao,
        data,
        prioridade,
        concluida: false
    });

    salvar();
    listarTarefas();

    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("data").value = "";
}

function concluirTarefa(id) {
    tarefas = tarefas.map(t => {
        if (t.id === id) {
            t.concluida = !t.concluida;
        }
        return t;
    });

    salvar();
    listarTarefas();
}

function excluirTarefa(id) {
    if (confirm("Deseja excluir esta tarefa?")) {
        tarefas = tarefas.filter(t => t.id !== id);
        salvar();
        listarTarefas();
    }
}

function filtrar(tipo) {
    filtroAtual = tipo;
    listarTarefas();
}

function listarTarefas() {

    let lista = document.getElementById("lista");
    let busca = document.getElementById("pesquisa").value.toLowerCase();

    lista.innerHTML = "";

    let filtradas = tarefas.filter(t => {

        let correspondeBusca =
            t.titulo.toLowerCase().includes(busca) ||
            t.descricao.toLowerCase().includes(busca);

        let correspondeFiltro =
            filtroAtual === "Todas" ||
            (filtroAtual === "Pendentes" && !t.concluida) ||
            (filtroAtual === "Concluídas" && t.concluida);

        return correspondeBusca && correspondeFiltro;
    });

    if (filtradas.length === 0) {
        lista.innerHTML = '<p class="vazio">Nenhuma tarefa encontrada.</p>';
    }

    filtradas.forEach(t => {

        let div = document.createElement("div");
        div.className = "tarefa" + (t.concluida ? " concluida" : "");

        let titulo = document.createElement("h3");
        titulo.textContent = t.titulo;

        let descricao = document.createElement("p");
        descricao.textContent = t.descricao || "Sem descrição";

        let info = document.createElement("small");
        info.textContent = "Prioridade: " + t.prioridade +
            (t.data ? " | Vencimento: " + t.data : "");

        let acoes = document.createElement("div");
        acoes.className = "acoes";

        let btnConcluir = document.createElement("button");
        btnConcluir.className = "concluir";
        btnConcluir.textContent = t.concluida ? "Reabrir" : "Concluir";
        btnConcluir.onclick = () => concluirTarefa(t.id);

        let btnExcluir = document.createElement("button");
        btnExcluir.className = "excluir";
        btnExcluir.textContent = "Excluir";
        btnExcluir.onclick = () => excluirTarefa(t.id);

        acoes.append(btnConcluir, btnExcluir);
        div.append(titulo, descricao, info, acoes);
        lista.appendChild(div);
    });

    document.getElementById("total").textContent = tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => !t.concluida).length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.concluida).length;
}

listarTarefas();

</script>

</body>
</html>
