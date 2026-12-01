
// FUNÇÃO DE COMPRA
function comprar(produto) {

    alert(
        "Você escolheu: " + produto +
        "! Obrigado por comprar na TORCIDA STORE."
    );

}

// CARRINHO DE COMPRAS
let carrinho = 0;

function adicionarCarrinho(produto) {

    carrinho++;

    alert(
        produto + " foi adicionado ao carrinho!"
    );

    console.log(
        "Quantidade de produtos: " + carrinho
    );

}

// MENSAGEM DE BOAS-VINDAS
window.onload = function() {

    console.log(
        "Bem-vindo à TORCIDA STORE!"
    );

};
