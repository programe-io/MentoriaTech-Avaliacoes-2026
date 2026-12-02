
let produtos = [];

// Cadastrar produto
document.getElementById("formProduto").addEventListener("submit", function(event) {

    event.preventDefault();

    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value.trim();
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (codigo <= 0 || !descricao || quantidade < 0 || valor < 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    // Verificar código duplicado
    if (produtos.some(p => p.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    let produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);

    alert("Produto cadastrado com sucesso!");

    document.getElementById("formProduto").reset();

    listarProdutos();
});


// Listar produtos
function listarProdutos() {

    let tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach(function(produto) {

        let linha = document.createElement("tr");

        let codigo = document.createElement("td");
        codigo.textContent = produto.codigo;

        let descricao = document.createElement("td");
        descricao.textContent = produto.descricao;

        let quantidade = document.createElement("td");
        quantidade.textContent = produto.quantidade;

        let valor = document.createElement("td");
        valor.textContent = produto.valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        let acoes = document.createElement("td");
        acoes.className = "acoes";

        let botaoValor = document.createElement("button");
        botaoValor.textContent = "Alterar Valor";
        botaoValor.className = "alterar";
        botaoValor.onclick = function() {
            alterarValor(produto.codigo);
        };

        let botaoQuantidade = document.createElement("button");
        botaoQuantidade.textContent = "Alterar Quantidade";
        botaoQuantidade.className = "alterar";
        botaoQuantidade.onclick = function() {
            alterarQuantidade(produto.codigo);
        };

        acoes.appendChild(botaoValor);
        acoes.appendChild(botaoQuantidade);

        linha.appendChild(codigo);
        linha.appendChild(descricao);
        linha.appendChild(quantidade);
        linha.appendChild(valor);
        linha.appendChild(acoes);

        tabela.appendChild(linha);
    });
}


// Alterar valor do produto
function alterarValor(codigo) {

    let produto = produtos.find(p => p.codigo === codigo);

    let novoValor = prompt("Digite o novo valor do produto:");

    if (novoValor === null || novoValor.trim() === "") {
        return;
    }

    novoValor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produto.valor = novoValor;

    alert("Valor alterado com sucesso!");

    listarProdutos();
}


// Alterar quantidade do produto
function alterarQuantidade(codigo) {

    let produto = produtos.find(p => p.codigo === codigo);

    let novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") {
        return;
    }

    novaQuantidade = Number(novaQuantidade);

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Digite uma quantidade válida!");
        return;
    }

    produto.quantidade = novaQuantidade;

    alert("Quantidade alterada com sucesso!");

    listarProdutos();
}
