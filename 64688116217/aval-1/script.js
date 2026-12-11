
// Array para armazenar os produtos
let produtos = [];

// Cadastrar produto
document.getElementById("formProduto")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let codigo = document.getElementById("codigo").value;
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    // Verificar se o código já existe
    let existe = produtos.find(p => p.codigo === codigo);

    if (existe) {
        alert("Este código já está cadastrado!");
        return;
    }

    if (!Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isFinite(valor) || valor < 0) {
        alert("Informe quantidade e valor válidos!");
        return;
    }

    // Criar objeto produto
    let produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    // Adicionar produto ao array
    produtos.push(produto);

    alert("Produto cadastrado com sucesso!");

    document.getElementById("formProduto").reset();

    listarProdutos();
});


// Listar produtos cadastrados
function listarProdutos() {

    let tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach((produto) => {

        let linha = document.createElement("tr");

        let codigo = document.createElement("td");
        codigo.textContent = produto.codigo;

        let descricao = document.createElement("td");
        descricao.textContent = produto.descricao;

        let quantidade = document.createElement("td");
        quantidade.textContent = produto.quantidade;

        let valor = document.createElement("td");
        valor.textContent = formatarMoeda(produto.valor);

        let acoes = document.createElement("td");

        // Botão alterar valor
        let btnValor = document.createElement("button");
        btnValor.textContent = "Alterar Valor";
        btnValor.className = "btn-valor";

        btnValor.onclick = function() {
            alterarValor(produto.codigo);
        };

        // Botão alterar quantidade
        let btnQuantidade = document.createElement("button");
        btnQuantidade.textContent = "Alterar Quantidade";
        btnQuantidade.className = "btn-quantidade";

        btnQuantidade.onclick = function() {
            alterarQuantidade(produto.codigo);
        };

        acoes.appendChild(btnValor);
        acoes.appendChild(btnQuantidade);

        linha.appendChild(codigo);
        linha.appendChild(descricao);
        linha.appendChild(quantidade);
        linha.appendChild(valor);
        linha.appendChild(acoes);

        tabela.appendChild(linha);

    });

    calcularEstoque();
}


// Alterar valor do produto
function alterarValor(codigo) {

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    let novoValor = prompt("Digite o novo valor:");

    if (novoValor === null || novoValor.trim() === "") {
        return;
    }

    novoValor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Valor inválido!");
        return;
    }

    produto.valor = novoValor;

    alert("Valor alterado com sucesso!");

    listarProdutos();
}


// Alterar quantidade do produto
function alterarQuantidade(codigo) {

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    let novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") {
        return;
    }

    novaQuantidade = Number(novaQuantidade);

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Quantidade inválida!");
        return;
    }

    produto.quantidade = novaQuantidade;

    alert("Quantidade alterada com sucesso!");

    listarProdutos();
}


// Calcular valor total do estoque
function calcularEstoque() {

    let total = 0;

    produtos.forEach(produto => {
        total += produto.quantidade * produto.valor;
    });

    document.getElementById("totalEstoque").textContent =
        "Valor total do estoque: " + formatarMoeda(total);
}


// Formatar valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
