// Array que armazenará os produtos
let produtos = [];

// Cadastrar produto
document.getElementById("formProduto")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    // Verificar se o código já existe
    let existe = produtos.find(p => p.codigo === codigo);

    if (existe) {
        alert("Este código já está cadastrado!");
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

    let totalEstoque = 0;

    produtos.forEach(function(produto) {

        let total = produto.quantidade * produto.valor;

        totalEstoque += total;

        tabela.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>${produto.valor.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                })}</td>
                <td>${total.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                })}</td>
            </tr>
        `;
    });

    document.getElementById("totalEstoque").innerText =
        "Valor total do estoque: " +
        totalEstoque.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

// Alterar valor do produto
function alterarValor() {

    let codigo = Number(document.getElementById("codigoAlterar").value);
    let novoValor = document.getElementById("novoValor").value;

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    if (novoValor === "" || Number(novoValor) < 0) {
        alert("Informe um valor válido!");
        return;
    }

    produto.valor = Number(novoValor);

    alert("Valor alterado com sucesso!");

    document.getElementById("novoValor").value = "";

    listarProdutos();
}

// Alterar quantidade do produto
function alterarQuantidade() {

    let codigo = Number(document.getElementById("codigoAlterar").value);
    let novaQuantidade = document.getElementById("novaQuantidade").value;

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    if (novaQuantidade === "" || Number(novaQuantidade) < 0) {
        alert("Informe uma quantidade válida!");
        return;
    }

    produto.quantidade = Number(novaQuantidade);

    alert("Quantidade alterada com sucesso!");

    document.getElementById("novaQuantidade").value = "";

    listarProdutos();
}