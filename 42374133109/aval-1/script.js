const produtos = [
    { nome: "Tênis Esportivo", preco: 159.90 },
    { nome: "Sapato Social", preco: 199.90 },
    { nome: "Sandália Feminina", preco: 89.90 }
];

// CARRINHO DE COMPRAS
let carrinho = [];

// ADICIONAR PRODUTO AO CARRINHO
function adicionarCarrinho(indice) {
    const produto = produtos[indice];

    if (!produto) return;

    carrinho.push(produto);

    alert(produto.nome + " foi adicionado ao carrinho!");

    atualizarCarrinho();
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    const lista = document.getElementById("lista-carrinho");
    const totalElemento = document.getElementById("total");

    if (!lista || !totalElemento) return;

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach((produto, indice) => {
        total += produto.preco;

        const item = document.createElement("li");

        item.textContent =
            produto.nome + " - R$ " +
            produto.preco.toFixed(2).replace(".", ",");

        const remover = document.createElement("button");

        remover.textContent = "Remover";

        remover.onclick = function() {
            removerProduto(indice);
        };

        item.appendChild(remover);
        lista.appendChild(item);
    });

    totalElemento.textContent =
        "Total: R$ " + total.toFixed(2).replace(".", ",");
}

// REMOVER PRODUTO
function removerProduto(indice) {
    carrinho.splice(indice, 1);

    atualizarCarrinho();
}

// FINALIZAR COMPRA
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let total = carrinho.reduce(
        (soma, produto) => soma + produto.preco, 0
    );

    alert(
        "Compra realizada com sucesso!\n" +
        "Total: R$ " + total.toFixed(2).replace(".", ",")
    );

    carrinho = [];

    atualizarCarrinho();
}

// MENSAGEM DE BOAS-VINDAS
window.onload = function() {
    console.log("Bem-vindo à Fashion Shoes!");
};