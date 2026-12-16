
// Vetor para armazenar os produtos
let produtos = [];


// FUNÇÃO PARA CADASTRAR PRODUTO
function cadastrarProduto() {

    let codigo = document.getElementById("codigo").value;
    let descricao = document.getElementById("descricao").value;
    let quantidade = document.getElementById("quantidade").value;
    let valor = document.getElementById("valor").value;

    // Verificar campos vazios
    if (
        codigo === "" ||
        descricao.trim() === "" ||
        quantidade === "" ||
        valor === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    codigo = Number(codigo);
    quantidade = Number(quantidade);
    valor = Number(valor);

    // Verificar valores válidos
    if (
        !Number.isInteger(codigo) ||
        codigo <= 0 ||
        !Number.isInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isFinite(valor) ||
        valor < 0
    ) {
        alert("Informe valores válidos!");
        return;
    }

    // Verificar se o código já existe
    let existe = produtos.find(p => p.codigo === codigo);

    if (existe) {
        alert("Esse código já está cadastrado!");
        return;
    }

    // Criar objeto do produto
    let produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    // Adicionar produto ao vetor
    produtos.push(produto);

    alert("Produto cadastrado com sucesso!");

    limparCampos();

    listarProdutos();
}


// FUNÇÃO PARA LISTAR PRODUTOS
function listarProdutos() {

    let tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach(produto => {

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


// FUNÇÃO PARA ALTERAR O VALOR
function alterarValor() {

    let codigo = document.getElementById("codigoAlterar").value;

    let novoValor = document.getElementById("novoValor").value;

    if (codigo === "" || novoValor === "") {
        alert("Informe o código e o novo valor!");
        return;
    }

    codigo = Number(codigo);
    novoValor = Number(novoValor);

    if (
        !Number.isInteger(codigo) ||
        codigo <= 0 ||
        !Number.isFinite(novoValor) ||
        novoValor < 0
    ) {
        alert("Informe valores válidos!");
        return;
    }

    // Procurar produto pelo código
    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {

        produto.valor = novoValor;

        alert("Valor alterado com sucesso!");

        listarProdutos();

    } else {

        alert("Produto não encontrado!");

    }

}


// FUNÇÃO PARA ALTERAR A QUANTIDADE
function alterarQuantidade() {

    let codigo = document.getElementById("codigoAlterar").value;

    let novaQuantidade = document.getElementById("novaQuantidade").value;

    if (codigo === "" || novaQuantidade === "") {
        alert("Informe o código e a nova quantidade!");
        return;
    }

    codigo = Number(codigo);
    novaQuantidade = Number(novaQuantidade);

    if (
        !Number.isInteger(codigo) ||
        codigo <= 0 ||
        !Number.isInteger(novaQuantidade) ||
        novaQuantidade < 0
    ) {
        alert("Informe valores válidos!");
        return;
    }

    // Procurar produto pelo código
    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {

        produto.quantidade = novaQuantidade;

        alert("Quantidade alterada com sucesso!");

        listarProdutos();

    } else {

        alert("Produto não encontrado!");

    }

}


// FUNÇÃO PARA LIMPAR OS CAMPOS
function limparCampos() {

    document.getElementById("codigo").value = "";

    document.getElementById("descricao").value = "";

    document.getElementById("quantidade").value = "";

    document.getElementById("valor").value = "";

}
