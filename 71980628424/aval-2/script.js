
// Lista para armazenar os produtos
let produtos = [];

// Código automático dos produtos
let proximoCodigo = 1;

// 1. Cadastrar um novo produto
function cadastrarProduto(descricao, quantidade, valor) {

    if (descricao.trim().length < 3) {
        console.log("Erro: A descrição deve ter pelo menos 3 caracteres.");
        return;
    }

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        console.log("Erro: Quantidade inválida.");
        return;
    }

    if (!Number.isFinite(valor) || valor <= 0) {
        console.log("Erro: O valor deve ser maior que zero.");
        return;
    }

    let produto = {
        codigo: proximoCodigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);
    proximoCodigo++;

    console.log("Produto cadastrado com sucesso!");
}

// 2. Listar os produtos cadastrados
function listarProdutos() {

    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }

    console.log("\n--- LISTA DE PRODUTOS ---");

    produtos.forEach(produto => {
        console.log(
            "Código: " + produto.codigo +
            " | Descrição: " + produto.descricao +
            " | Quantidade: " + produto.quantidade +
            " | Valor: R$ " + produto.valor.toFixed(2)
        );
    });
}

// 3. Alterar o valor de um produto
function alterarValor(codigo, novoValor) {

    if (!Number.isFinite(novoValor) || novoValor <= 0) {
        console.log("Erro: Informe um valor válido.");
        return;
    }

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        console.log("Produto não encontrado.");
        return;
    }

    produto.valor = novoValor;

    console.log("Valor alterado com sucesso!");
}

// 4. Alterar a quantidade de um produto
function alterarQuantidade(codigo, novaQuantidade) {

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        console.log("Erro: Informe uma quantidade válida.");
        return;
    }

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        console.log("Produto não encontrado.");
        return;
    }

    produto.quantidade = novaQuantidade;

    console.log("Quantidade alterada com sucesso!");
}

// EXEMPLOS DE UTILIZAÇÃO

// Cadastrar produtos
cadastrarProduto("Teclado", 10, 120.00);
cadastrarProduto("Mouse", 15, 65.50);
cadastrarProduto("Monitor", 5, 850.00);

// Listar produtos
listarProdutos();

// Alterar o valor do produto de código 1
alterarValor(1, 135.00);

// Alterar a quantidade do produto de código 2
alterarQuantidade(2, 20);

// Listar produtos atualizados
console.log("\n--- ESTOQUE ATUALIZADO ---");
listarProdutos();
