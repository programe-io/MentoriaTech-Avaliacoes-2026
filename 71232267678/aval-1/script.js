
// Vetor para armazenar os produtos
let produtos = [];

// Função para cadastrar produto
function cadastrarProduto() {

    let codigo = document.getElementById("codigo").value;
    let descricao = document.getElementById("descricao").value;
    let quantidade = document.getElementById("quantidade").value;
    let valor = document.getElementById("valor").value;

    // Verificar campos vazios
    if (codigo === "" || descricao.trim() === "" ||
        quantidade === "" || valor === "") {

        alert("Preencha todos os campos!");
        return;
    }

    codigo = Number(codigo);
    quantidade = Number(quantidade);
    valor = Number(valor);

    // Verificar valores inválidos
    if (!Number.isInteger(codigo) || codigo <= 0 ||
        !Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isFinite(valor) || valor < 0) {

        alert("Digite valores válidos!");
        return;
    }

    // Verificar se o código já existe
    let existe = produtos.find(p => p.codigo === codigo);

    if (existe) {
        alert("Já existe um produto com esse código!");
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

    // Limpar campos
    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";

    listarProdutos();
}

// Função para listar produtos
function listarProdutos() {

    let tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach(function(produto) {

        let linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.codigo}</td>
            <td></td>
            <td>${produto.quantidade}</td>
            <td>${produto.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}</td>
        `;

        linha.children[1].textContent = produto.descricao;

        tabela.appendChild(linha);
    });
}

// Função para alterar o valor do produto
function alterarValor() {

    let codigo = Number(
        document.getElementById("codigoAlterar").value
    );

    let novoValor = document.getElementById("novoValor").value;

    if (codigo <= 0 || !Number.isInteger(codigo) ||
        document.getElementById("codigoAlterar").value === "" ||
        novoValor === "") {

        alert("Informe o código e o novo valor!");
        return;
    }

    novoValor = Number(novoValor);

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {

        produto.valor = novoValor;

        alert("Valor alterado com sucesso!");

        document.getElementById("novoValor").value = "";

        listarProdutos();

    } else {

        alert("Produto não encontrado!");
    }
}

// Função para alterar a quantidade
function alterarQuantidade() {

    let codigo = Number(
        document.getElementById("codigoAlterar").value
    );

    let novaQuantidade =
        document.getElementById("novaQuantidade").value;

    if (document.getElementById("codigoAlterar").value === "" ||
        novaQuantidade === "") {

        alert("Informe o código e a nova quantidade!");
        return;
    }

    novaQuantidade = Number(novaQuantidade);

    if (!Number.isInteger(codigo) || codigo <= 0 ||
        !Number.isInteger(novaQuantidade) || novaQuantidade < 0) {

        alert("Digite valores válidos!");
        return;
    }

    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {

        produto.quantidade = novaQuantidade;

        alert("Quantidade alterada com sucesso!");

        document.getElementById("novaQuantidade").value = "";

        listarProdutos();

    } else {

        alert("Produto não encontrado!");
    }
}
