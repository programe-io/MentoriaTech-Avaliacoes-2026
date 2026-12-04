
// CARRINHO DE COMPRAS

let carrinho = [];
let total = 0;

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

    let lista = document.getElementById("lista-carrinho");
    let valorTotal = document.getElementById("valor-total");
    let quantidade = document.getElementById("quantidade");

    lista.innerHTML = "";
    total = 0;

    carrinho.forEach((produto, index) => {

        total += produto.preco;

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

    valorTotal.innerText = "R$ " + total.toFixed(2);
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

    alert(
        "Compra realizada!\nTotal: R$ " +
        total.toFixed(2)
    );

    carrinho = [];

    atualizarCarrinho();
