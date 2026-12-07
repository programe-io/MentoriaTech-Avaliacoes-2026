
let estoque = JSON.parse(localStorage.getItem("estoque")) || [];

// Salvar estoque
function salvarEstoque() {
    localStorage.setItem("estoque", JSON.stringify(estoque));
}

// Cadastrar produto
function cadastrarProduto() {

    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (!codigo || !descricao.trim() || quantidade < 0 ||
        document.getElementById("quantidade").value === "" ||
        valor < 0 || document.getElementById("valor").value === "") {

        alert("Preencha todos os campos corretamente!");
        return;
    }

    let existe = estoque.find(p => p.codigo === codigo);

    if (existe) {
        alert("Esse código já está cadastrado!");
        return;
    }

    let produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    estoque.push(produto);

    salvarEstoque();

    alert("Produto cadastrado com sucesso!");

    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";

    listarProdutos();
}

// Listar produtos
function listarProdutos() {

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    if (estoque.length === 0) {
        lista.textContent = "Nenhum produto cadastrado.";
        return;
    }

    estoque.forEach(produto => {

        let div = document.createElement("div");
        div.className = "produto";

        div.innerHTML = `
            <strong>Código:</strong> ${produto.codigo}<br>
            <strong>Descrição:</strong> ${produto.descricao}<br>
            <strong>Quantidade:</strong> ${produto.quantidade}<br>
            <strong>Valor:</strong> R$ ${produto.valor.toFixed(2)}
        `;

        lista.appendChild(div);
    });
}

// Alterar valor do produto
function alterarValor() {

    let codigo = Number(document.getElementById("codigoValor").value);
    let novoValor = Number(document.getElementById("novoValor").value);

    if (document.getElementById("codigoValor").value === "" ||
        document.getElementById("novoValor").value === "" ||
        novoValor < 0) {

        alert("Informe o código e um valor válido!");
        return;
    }

    let produto = estoque.find(p => p.codigo === codigo);

    if (produto) {

        produto.valor = novoValor;

        salvarEstoque();

        alert("Valor alterado com sucesso!");

        listarProdutos();

    } else {
        alert("Produto não encontrado!");
    }
}

// Alterar quantidade do produto
function alterarQuantidade() {

    let codigo = Number(document.getElementById("codigoQuantidade").value);
    let novaQuantidade = Number(document.getElementById("novaQuantidade").value);

    if (document.getElementById("codigoQuantidade").value === "" ||
        document.getElementById("novaQuantidade").value === "" ||
        novaQuantidade < 0) {

        alert("Informe o código e uma quantidade válida!");
        return;
    }

    let produto = estoque.find(p => p.codigo === codigo);

    if (produto) {

        produto.quantidade = novaQuantidade;

        salvarEstoque();

        alert("Quantidade alterada com sucesso!");

        listarProdutos();

    } else {
        alert("Produto não encontrado!");
    }
}

// Mostrar estoque ao abrir a página
listarProdutos();
