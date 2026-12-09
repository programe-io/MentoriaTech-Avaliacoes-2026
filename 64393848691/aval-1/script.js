
let produtos = [];

// CADASTRAR PRODUTO
document.getElementById("formProduto").addEventListener("submit", function(event) {

    event.preventDefault();

    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    // Verificar se o código já existe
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

    listarProdutos();

    document.getElementById("formProduto").reset();

    alert("Produto cadastrado com sucesso!");
});


// LISTAR PRODUTOS
function listarProdutos() {

    let tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach((produto, index) => {

        let linha = tabela.insertRow();

        linha.innerHTML = `
            <td>${produto.codigo}</td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.valor.toFixed(2)}</td>

            <td>
                <button class="btn-alterar"
                    onclick="alterarValor(${index})">
                    Alterar Valor
                </button>

                <button class="btn-alterar"
                    onclick="alterarQuantidade(${index})">
                    Alterar Quantidade
                </button>

                <button class="btn-excluir"
                    onclick="excluirProduto(${index})">
                    Excluir
                </button>
            </td>
        `;

    });

}


// ALTERAR VALOR DO PRODUTO
function alterarValor(index) {

    let novoValor = prompt("Digite o novo valor do produto:");

    if (novoValor === null || novoValor.trim() === "") {
        return;
    }

    novoValor = Number(novoValor);

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produtos[index].valor = novoValor;

    listarProdutos();

    alert("Valor alterado com sucesso!");
}


// ALTERAR QUANTIDADE DO PRODUTO
function alterarQuantidade(index) {

    let novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") {
        return;
    }

    novaQuantidade = Number(novaQuantidade);

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Digite uma quantidade válida!");
        return;
    }

    produtos[index].quantidade = novaQuantidade;

    listarProdutos();

    alert("Quantidade alterada com sucesso!");
}


// EXCLUIR PRODUTO
function excluirProduto(index) {

    let confirmar = confirm("Deseja realmente excluir este produto?");

    if (confirmar) {

        produtos.splice(index, 1);

        listarProdutos();

        alert("Produto excluído com sucesso!");
    }

}
