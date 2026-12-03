
// LOJA VIRTUAL TECHSTORE

// Lista de produtos
const produtos = [
    { id: 1, nome: "Samsung Galaxy", preco: 1499.90 },
    { id: 2, nome: "iPhone", preco: 3999.90 },
    { id: 3, nome: "Notebook", preco: 2599.90 },
    { id: 4, nome: "Fone Bluetooth", preco: 129.90 },
    { id: 5, nome: "Smartwatch", preco: 299.90 }
];

// Carrinho de compras
let carrinho = [];

// Mostrar produtos
function mostrarProdutos() {
    console.log("===== TECHSTORE =====");

    produtos.forEach(produto => {
        console.log(
            produto.id + " - " +
            produto.nome + " - R$ " +
            produto.preco.toFixed(2)
        );
    });
}

// Adicionar produto ao carrinho
function adicionarCarrinho(id) {
    const produto = produtos.find(p => p.id === id);

    if (produto) {
        carrinho.push(produto);
        console.log(produto.nome + " foi adicionado!");
    } else {
        console.log("Produto não encontrado!");
    }
}

// Mostrar carrinho
function mostrarCarrinho() {
    console.log("===== SEU CARRINHO =====");

    if (carrinho.length === 0) {
        console.log("Seu carrinho está vazio!");
        return;
    }

    carrinho.forEach(produto => {
        console.log(
            produto.nome + " - R$ " +
            produto.preco.toFixed(2)
        );
    });

    console.log("Total: R$ " + calcularTotal().toFixed(2));
}

// Calcular total
function calcularTotal() {
    return carrinho.reduce(
        (total, produto) => total + produto.preco,
        0
    );
}

// Finalizar compra
function finalizarCompra() {
    if (carrinho.length === 0) {
        console.log("Adicione produtos antes de comprar!");
        return;
    }

    console.log("Compra finalizada!");
    console.log("Total pago: R$ " + calcularTotal().toFixed(2));

    carrinho = [];
}

// Executar loja
mostrarProdutos();

adicionarCarrinho(1);
adicionarCarrinho(4);

mostrarCarrinho();

finalizarCompra();
