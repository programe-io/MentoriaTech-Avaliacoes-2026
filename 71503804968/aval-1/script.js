
let produtos = [];

// CADASTRAR PRODUTO
function cadastrarProduto() {

    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (
        document.getElementById("codigo").value === "" ||
        descricao.trim() === "" ||
        document.getElementById("quantidade").value === "" ||
        document.getElementById("valor").value === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    if (codigo <= 0 || quantidade < 0 || valor < 0) {
        alert("Informe valores válidos!");
        return;
    }

    let existe = produtos.find(p => p.codigo === codigo);

    if (existe) {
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

    limparCampos();
    listarProdutos();
}


// LISTAR PRODUTOS
function listarProdutos() {

    let tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach(produto => {

        tabela.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
            </tr>
        `;

    });

}


// ALTERAR VALOR
function alterarValor() {

    let codigo = Number(document.getElementById("codigoAlterar").value);
    let novoValor = document.getElementById("novoValor").value;

    if (
        document.getElementById("codigoAlterar").value === "" ||
        novoValor === ""
    ) {
        alert("Informe o código e o novo valor!");
        return;
    }

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {

        if (Number(novoValor) < 0) {
            alert("O valor não pode ser negativo!");
            return;
        }

        produto.valor = Number(novoValor);

        alert("Valor alterado com sucesso!");

        listarProdutos();

        document.getElementById("codigoAlterar").value = "";
        document.getElementById("novoValor").value = "";

    } else {

        alert("Produto não encontrado!");

    }

}


// ALTERAR QUANTIDADE
function alterarQuantidade() {

    let codigo = Number(document.getElementById("codigoAlterar").value);
    let novaQuantidade = document.getElementById("novaQuantidade").value;

    if (
        document.getElementById("codigoAlterar").value === "" ||
        novaQuantidade === ""
    ) {
        alert("Informe o código e a nova quantidade!");
        return;
    }

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {

        if (Number(novaQuantidade) < 0) {
            alert("A quantidade não pode ser negativa!");
            return;
        }

        produto.quantidade = Number(novaQuantidade);

        alert("Quantidade alterada com sucesso!");

        listarProdutos();

        document.getElementById("codigoAlterar").value = "";
        document.getElementById("novaQuantidade").value = "";

    } else {

        alert("Produto não encontrado!");

    }

}


// LIMPAR CAMPOS
function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";

}
