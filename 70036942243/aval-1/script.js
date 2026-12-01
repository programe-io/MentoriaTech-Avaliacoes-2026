
// FUNÇÃO DE COMPRA
function comprar(produto) {

    alert(
        "Você escolheu: " + produto +
        "! Obrigado por escolher nossa loja FINTA."
    );

}

// CONTADOR DE PRODUTOS
let carrinho = 0;

function adicionarCarrinho(produto) {

    carrinho++;

    alert(
        produto + " foi adicionado ao carrinho!"
    );

    console.log("Quantidade no carrinho: " + carrinho);

}

// MENSAGEM DE BOAS-VINDAS
window.onload = function() {

    console.log("Bem-vindo à loja FINTA!");

};
