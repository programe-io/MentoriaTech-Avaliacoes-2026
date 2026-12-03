
let produtos = [];
let opcao;

// Menu principal
do {
    opcao = prompt(
        "===== SISTEMA DE ESTOQUE =====\n\n" +
        "1 - Cadastrar produto\n" +
        "2 - Listar produtos\n" +
        "3 - Alterar valor do produto\n" +
        "4 - Alterar quantidade do produto\n" +
        "5 - Sair\n\n" +
        "Escolha uma opção:"
    );

    switch (opcao) {

        case "1":
            cadastrarProduto();
            break;

        case "2":
            listarProdutos();
            break;

        case "3":
            alterarValor();
            break;

        case "4":
            alterarQuantidade();
            break;

        case "5":
            alert("Sistema encerrado!");
            break;

        default:
            alert("Opção inválida!");
    }

} while (opcao !== "5");


// Função para cadastrar produto
function cadastrarProduto() {

    let codigo = Number(prompt("Digite o código do produto:"));

    if (!Number.isInteger(codigo) || codigo <= 0) {
        alert("Código inválido!");
        return;
    }

    if (produtos.find(p => p.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    let descricao = prompt("Digite a descrição do produto:");

    if (!descricao || !descricao.trim()) {
        alert("Descrição inválida!");
        return;
    }

    let quantidade = Number(prompt("Digite a quantidade:"));

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Quantidade inválida!");
        return;
    }

    let valor = Number(prompt("Digite o valor do produto:"));

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Valor inválido!");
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
}


// Função para listar produtos
function listarProdutos() {

    if (produtos.length === 0) {
        alert("Nenhum produto cadastrado!");
        return;
    }

    let lista = "===== PRODUTOS CADASTRADOS =====\n\n";

    produtos.forEach(function(p) {

        lista +=
            "Código: " + p.codigo + "\n" +
            "Descrição: " + p.descricao + "\n" +
            "Quantidade: " + p.quantidade + "\n" +
            "Valor: R$ " + p.valor.toFixed(2) + "\n" +
            "--------------------------\n";

    });

    alert(lista);
}


// Função para alterar valor
function alterarValor() {

    let codigo = Number(prompt("Digite o código do produto:"));

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    let novoValor = Number(prompt("Digite o novo valor:"));

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Valor inválido!");
        return;
    }

    produto.valor = novoValor;

    alert("Valor alterado com sucesso!");
}


// Função para alterar quantidade
function alterarQuantidade() {

    let codigo = Number(prompt("Digite o código do produto:"));

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    let novaQuantidade = Number(prompt("Digite a nova quantidade:"));

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Quantidade inválida!");
        return;
    }

    produto.quantidade = novaQuantidade;

    alert("Quantidade alterada com sucesso!");
}
