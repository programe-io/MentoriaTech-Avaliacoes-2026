
let produtos = [];

// Cadastrar produto
function cadastrar() {

    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (!codigo || !descricao || quantidade < 0 ||
        !Number.isInteger(quantidade) ||
        document.getElementById("quantidade").value === "" ||
        document.getElementById("valor").value === "" ||
        valor < 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    if (produtos.find(p => p.codigo === codigo)) {
        alert("Código já cadastrado!");
        return;
    }

    produtos.push({
        codigo,
        descricao,
        quantidade,
        valor
    });

    alert("Produto cadastrado com sucesso!");

    listar();
}

// Listar produtos
function listar() {

    let tabela = document.getElementById("tabela");

    tabela.innerHTML = "";

    produtos.forEach(p => {
        tabela.innerHTML += `
            <tr>
                <td>${p.codigo}</td>
                <td>${p.descricao}</td>
                <td>${p.quantidade}</td>
                <td>R$ ${p.valor.toFixed(2)}</td>
            </tr>
        `;
    });
}

// Alterar valor
function alterarValor() {

    let codigo = Number(document.getElementById("codValor").value);
    let valor = document.getElementById("novoValor").value;

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    if (valor === "" || Number(valor) < 0) {
        alert("Informe um valor válido!");
        return;
    }

    produto.valor = Number(valor);

    alert("Valor alterado com sucesso!");

    listar();
}

// Alterar quantidade
function alterarQuantidade() {

    let codigo = Number(document.getElementById("codQuantidade").value);
    let quantidade = document.getElementById("novaQuantidade").value;

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    if (quantidade === "" ||
        !Number.isInteger(Number(quantidade)) ||
        Number(quantidade) < 0) {
        alert("Informe uma quantidade válida!");
        return;
    }

    produto.quantidade = Number(quantidade);

    alert("Quantidade alterada com sucesso!");

    listar();
}
