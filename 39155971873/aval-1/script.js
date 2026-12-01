
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sistema de Estoque</title>
<style>
body {
    font-family: Arial, sans-serif;
    background: #f1f3f5;
    margin: 0;
    padding: 20px;
}
.container {
    max-width: 900px;
    margin: auto;
    background: white;
    padding: 25px;
    border-radius: 12px;
}
h1 { text-align: center; color: #1565c0; }
input, button {
    padding: 12px;
    margin: 5px 0;
    border-radius: 6px;
    border: 1px solid #ccc;
}
input { width: 95%; }
button {
    background: #1565c0;
    color: white;
    border: none;
    cursor: pointer;
}
button:hover { background: #0d47a1; }
table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
}
th, td {
    padding: 10px;
    border-bottom: 1px solid #ddd;
    text-align: center;
}
th { background: #1565c0; color: white; }
.excluir { background: #d32f2f; }
.entrada { background: #2e7d32; }
.saida { background: #ef6c00; }
.resumo {
    background: #e3f2fd;
    padding: 15px;
    margin-top: 15px;
    border-radius: 8px;
}
</style>
</head>
<body>

<div class="container">
<h1>📦 Sistema de Estoque</h1>

<h3>Cadastrar Produto</h3>

<input type="text" id="nome" placeholder="Nome do produto">
<input type="number" id="quantidade" placeholder="Quantidade">
<input type="number" id="preco" placeholder="Preço (R$)" step="0.01">

<button onclick="cadastrar()">Cadastrar Produto</button>

<div class="resumo">
    <h3>Resumo do Estoque</h3>
    <p>Produtos cadastrados: <span id="total">0</span></p>
    <p>Quantidade total: <span id="qtdTotal">0</span></p>
    <p>Valor total: R$ <span id="valorTotal">0.00</span></p>
</div>

<h3>Lista de Produtos</h3>

<input type="text" id="pesquisa" placeholder="Pesquisar produto..." oninput="listar()">

<table>
<thead>
<tr>
<th>Produto</th>
<th>Quantidade</th>
<th>Preço</th>
<th>Ações</th>
</tr>
</thead>
<tbody id="lista"></tbody>
</table>
</div>

<script>
let produtos = JSON.parse(localStorage.getItem("estoque")) || [];

function salvar() {
    localStorage.setItem("estoque", JSON.stringify(produtos));
}

function cadastrar() {
    let nome = document.getElementById("nome").value.trim();
    let quantidade = Number(document.getElementById("quantidade").value);
    let preco = Number(document.getElementById("preco").value);

    if (!nome || document.getElementById("quantidade").value === "" ||
        document.getElementById("preco").value === "" ||
        quantidade < 0 || preco < 0) {
        alert("Preencha os dados corretamente!");
        return;
    }

    produtos.push({
        id: Date.now(),
        nome,
        quantidade,
        preco
    });

    salvar();
    listar();

    document.getElementById("nome").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";
}

function entrada(id) {
    let qtd = Number(prompt("Quantidade de entrada:"));

    if (!Number.isInteger(qtd) || qtd <= 0) {
        alert("Informe uma quantidade válida!");
        return;
    }

    let produto = produtos.find(p => p.id === id);
    produto.quantidade += qtd;

    salvar();
    listar();
}

function saida(id) {
    let qtd = Number(prompt("Quantidade de saída:"));

    if (!Number.isInteger(qtd) || qtd <= 0) {
        alert("Informe uma quantidade válida!");
        return;
    }

    let produto = produtos.find(p => p.id === id);

    if (qtd > produto.quantidade) {
        alert("Estoque insuficiente!");
        return;
    }

    produto.quantidade -= qtd;

    salvar();
    listar();
}

function excluir(id) {
    if (confirm("Deseja excluir este produto?")) {
        produtos = produtos.filter(p => p.id !== id);
        salvar();
        listar();
    }
}

function listar() {
    let lista = document.getElementById("lista");
    let busca = document.getElementById("pesquisa").value.toLowerCase();

    lista.innerHTML = "";

    let filtrados = produtos.filter(p =>
        p.nome.toLowerCase().includes(busca)
    );

    filtrados.forEach(p => {
        lista.innerHTML += `
        <tr>
            <td>${p.nome}</td>
            <td>${p.quantidade}</td>
            <td>R$ ${p.preco.toFixed(2)}</td>
            <td>
                <button class="entrada" onclick="entrada(${p.id})">Entrada</button>
                <button class="saida" onclick="saida(${p.id})">Saída</button>
                <button class="excluir" onclick="excluir(${p.id})">Excluir</button>
            </td>
        </tr>`;
    });

    document.getElementById("total").textContent = produtos.length;

    document.getElementById("qtdTotal").textContent =
        produtos.reduce((s, p) => s + p.quantidade, 0);

    let valor = produtos.reduce(
        (s, p) => s + p.quantidade * p.preco, 0
    );

    document.getElementById("valorTotal").textContent = valor.toFixed(2);
}

listar();
</script>

</body>
</html>
