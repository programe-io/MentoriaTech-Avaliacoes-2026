// CARRINHO DE COMPRAS

let carrinho = [];


// ADICIONAR PRODUTO
function adicionarCarrinho(nome, preco) {

    carrinho.push({
        nome: nome,
        preco: preco
    });

    atualizarCarrinho();

    alert(nome + " foi adicionado ao carrinho!");
}


// ATUALIZAR CARRINHO
function atualizarCarrinho() {

    const lista = document.getElementById("lista-carrinho");

    const total = document.getElementById("valor-total");

    const quantidade = document.getElementById("quantidade");

    lista.innerHTML = "";

    let valorTotal = 0;

    carrinho.forEach((produto, index) => {

        valorTotal += produto.preco;

        lista.innerHTML += `
            <div class="item-carrinho">

                <span>${produto.nome}</span>

                <span>R$ ${produto.preco.toFixed(2)}</span>

                <button onclick="removerProduto(${index})">
                    Remover
                </button>

            </div>
        `;
    });

    total.innerText = "R$ " + valorTotal.toFixed(2);

    quantidade.innerText = carrinho.length;

}


// REMOVER PRODUTO
function removerProduto(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();

}


// FINALIZAR COMPRA
function finalizarCompra() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;
    }

    let total = carrinho.reduce(
        (soma, produto) => soma + produto.preco,
        0
    );

    alert(
        "Obrigada por comprar na LUMA STORE!\n" +
        "Total da compra: R$ " + total.toFixed(2)
    );

    carrinho = [];

    atualizarCarrinho();

}


// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {

    console.log("Bem-vinda à LUMA STORE!");

});