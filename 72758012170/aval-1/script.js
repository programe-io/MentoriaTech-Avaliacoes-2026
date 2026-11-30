
let produtos = [];

function cadastrarProduto() {
    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value.trim();
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (!codigo || !descricao ||
        document.getElementById("quantidade").value === "" ||
        document.getElementById("valor").value === "" ||
        quantidade < 0 || valor < 0 ||
        !Number.isFinite(valor)) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    if (produtos.some(p => p.codigo === codigo)) {
        alert("Já existe um produto com esse código!");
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

    listarProdutos();

    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";
}

function listarProdutos() {
    let tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach(function(produto) {
        let linha = tabela.insertRow();

        linha.insertCell(0).textContent = produto.codigo;
        linha.insertCell(1).textContent = produto.descricao;
        linha.insertCell(2).textContent = produto.quantidade;
        linha.insertCell(3).textContent =
            produto.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });
    });
}

function alterarValor() {
    let codigo = Number(document.getElementById("codigoAlterar").value);
    let novoValor = document.getElementById("novoValor").value;

    if (novoValor === "" || Number(novoValor) < 0 ||
        !Number.isFinite(Number(novoValor))) {
        alert("Informe um valor válido!");
        return;
    }

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        produto.valor = Number(novoValor);

        alert("Valor alterado com sucesso!");

        listarProdutos();
    } else {
        alert("Produto não encontrado!");
    }
}

function alterarQuantidade() {
    let codigo = Number(document.getElementById("codigoAlterar").value);
    let novaQuantidade = document.getElementById("novaQuantidade").value;

    if (novaQuantidade === "" ||
        !Number.isInteger(Number(novaQuantidade)) ||
        Number(novaQuantidade) < 0) {
        alert("Informe uma quantidade válida!");
        return;
    }

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        produto.quantidade = Number(novaQuantidade);

        alert("Quantidade alterada com sucesso!");

        listarProdutos();
    } else {
        alert("Produto não encontrado!");
    }
}
