 // Sistema de Estoque

let produtos = [];

function cadastrarProduto(nome, preco, quantidade) {
    let produto = {
        nome: nome,
        preco: preco,
        quantidade: quantidade
    };

    produtos.push(produto);
    console.log("Produto cadastrado com sucesso!");
}

function listarProdutos() {
    console.log("=== LISTA DE PRODUTOS ===");

    produtos.forEach((produto, index) => {
        console.log(
            `${index + 1} - ${produto.nome} | Preço: R$ ${produto.preco} | Estoque: ${produto.quantidade}`
        );
    });
}

function adicionarEstoque(nome, quantidade) {
    let produto = produtos.find(p => p.nome === nome);

    if (produto) {
        produto.quantidade += quantidade;
        console.log("Estoque atualizado com sucesso!");
    } else {
        console.log("Produto não encontrado!");
    }
}

function removerEstoque(nome, quantidade) {
    let produto = produtos.find(p => p.nome === nome);

    if (produto) {
        if (produto.quantidade >= quantidade) {
            produto.quantidade -= quantidade;
            console.log("Produto retirado do estoque!");
        } else {
            console.log("Quantidade insuficiente no estoque!");
        }
    } else {
        console.log("Produto não encontrado!");
    }
}

function calcularValorEstoque() {
    let total = 0;

    produtos.forEach(produto => {
        total += produto.preco * produto.quantidade;
    });

    console.log("Valor total do estoque: R$ " + total.toFixed(2));
}

// Testando o sistema

cadastrarProduto("Camisa", 50, 10);
cadastrarProduto("Calça", 100, 5);
cadastrarProduto("Tênis", 150, 3);

listarProdutos();

adicionarEstoque("Camisa", 5);
removerEstoque("Calça", 2);

listarProdutos();

calcularValorEstoque();