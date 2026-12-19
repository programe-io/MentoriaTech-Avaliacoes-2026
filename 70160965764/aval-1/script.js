// Array para armazenar os produtos
let produtos = [];

// Código automático dos produtos
let proximoCodigo = 1;


// FUNÇÃO PARA CADASTRAR UM PRODUTO
function cadastrarProduto() {

    let descricao = document.getElementById("descricao").value.trim();

    let quantidadeTexto = document.getElementById("quantidade").value;

    let valorTexto = document.getElementById("valor").value;

    let quantidade = Number(quantidadeTexto);
    let valor = Number(valorTexto);

    // Validar a descrição
    if (descricao === "") {
        alert("Informe a descrição do produto!");
        return;
    }

    // Validar a quantidade
    if (
        quantidadeTexto === "" ||
        !Number.isInteger(quantidade) ||
        quantidade < 0
    ) {
        alert("Informe uma quantidade válida!");
        return;
    }

    // Validar o valor
    if (
        valorTexto === "" ||
        !Number.isFinite(valor) ||
        valor < 0
    ) {
        alert("Informe um valor válido!");
        return;
    }

    // Criar novo produto
    let novoProduto = {
        codigo: proximoCodigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    // Adicionar produto ao array
    produtos.push(novoProduto);

    // Incrementar código
    proximoCodigo++;

    alert("Produto cadastrado com sucesso!");

    // Limpar campos
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";

    // Atualizar lista
    listarProdutos();
}


// FUNÇÃO PARA LISTAR OS PRODUTOS
function listarProdutos() {

    let lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    // Verificar se existem produtos
    if (produtos.length === 0) {
        lista.textContent = "Nenhum produto cadastrado.";
        return;
    }

    // Percorrer todos os produtos
    produtos.forEach(function(produto) {

        let div = document.createElement("div");
        div.className = "produto";

        let codigo = document.createElement("p");
        codigo.textContent = "Código: " + produto.codigo;

        let descricao = document.createElement("p");
        descricao.textContent = "Descrição: " + produto.descricao;

        let quantidade = document.createElement("p");
        quantidade.textContent = "Quantidade: " + produto.quantidade;

        let valor = document.createElement("p");
        valor.textContent = "Valor: R$ " + produto.valor.toFixed(2);

        div.append(codigo, descricao, quantidade, valor);

        // Campo para alterar valor
        let inputValor = document.createElement("input");
        inputValor.type = "number";
        inputValor.min = "0";
        inputValor.step = "0.01";
        inputValor.placeholder = "Novo valor";

        // Botão para alterar valor
        let btnValor = document.createElement("button");
        btnValor.textContent = "Alterar Valor";
        btnValor.className = "btn-valor";

        btnValor.onclick = function() {
            alterarValor(produto.codigo, inputValor.value);
        };

        // Campo para alterar quantidade
        let inputQuantidade = document.createElement("input");
        inputQuantidade.type = "number";
        inputQuantidade.min = "0";
        inputQuantidade.step = "1";
        inputQuantidade.placeholder = "Nova quantidade";

        // Botão para alterar quantidade
        let btnQuantidade = document.createElement("button");
        btnQuantidade.textContent = "Alterar Quantidade";
        btnQuantidade.className = "btn-quantidade";

        btnQuantidade.onclick = function() {
            alterarQuantidade(produto.codigo, inputQuantidade.value);
        };

        div.append(
            inputValor,
            btnValor,
            inputQuantidade,
            btnQuantidade
        );

        lista.appendChild(div);
    });
}


// FUNÇÃO PARA ALTERAR O VALOR
function alterarValor(codigo, novoValorTexto) {

    let produto = produtos.find(function(item) {
        return item.codigo === codigo;
    });

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    let novoValor = Number(novoValorTexto);

    // Validar o novo valor
    if (
        novoValorTexto.trim() === "" ||
        !Number.isFinite(novoValor) ||
        novoValor < 0
    ) {
        alert("Informe um valor válido!");
        return;
    }

    produto.valor = novoValor;

    alert("Valor alterado com sucesso!");

    listarProdutos();
}


// FUNÇÃO PARA ALTERAR A QUANTIDADE
function alterarQuantidade(codigo, novaQuantidadeTexto) {

    let produto = produtos.find(function(item) {
        return item.codigo === codigo;
    });

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    let novaQuantidade = Number(novaQuantidadeTexto);

    // Validar a nova quantidade
    if (
        novaQuantidadeTexto.trim() === "" ||
        !Number.isInteger(novaQuantidade) ||
        novaQuantidade < 0
    ) {
        alert("Informe uma quantidade válida!");
        return;
    }

    produto.quantidade = novaQuantidade;

    alert("Quantidade alterada com sucesso!");

    listarProdutos();
}


// Exibir a lista inicial
listarProdutos();