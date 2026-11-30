
// CARRINHO DE COMPRAS
let quantidade = 0;
let total = 0;

// ADICIONAR PRODUTO AO CARRINHO
function comprar(preco) {
    quantidade++;
    total += preco;

    atualizarCarrinho();

    alert(
        "🛒 Produto adicionado!\n\n" +
        "Quantidade: " + quantidade +
        "\nTotal: R$ " + total.toFixed(2).replace(".", ",")
    );
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    document.getElementById("quantidade").innerText = quantidade;
}

// FINALIZAR COMPRA
function finalizarCompra() {
    if (quantidade === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert(
        "🎉 Compra realizada com sucesso!\n\n" +
        "Produtos: " + quantidade +
        "\nTotal: R$ " + total.toFixed(2).replace(".", ",")
    );

    quantidade = 0;
    total = 0;

    atualizarCarrinho();
}

// LIMPAR CARRINHO
function limparCarrinho() {
    quantidade = 0;
    total = 0;

    atualizarCarrinho();

    alert("Carrinho esvaziado!");
}
