
let carrinho = [];

function adicionarCarrinho(nome, preco) {

    carrinho.push({
        nome: nome,
        preco: preco
    });

    atualizarCarrinho();

    alert(nome + " foi adicionado ao carrinho!");
}

function atualizarCarrinho() {

    document.getElementById("quantidade").textContent =
        carrinho.length;
}

function mostrarCarrinho() {

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let mensagem = "SEU CARRINHO:\n\n";
    let total = 0;

    carrinho.forEach((produto, indice) => {

        mensagem += (indice + 1) + " - " +
        produto.nome + " - R$ " +
        produto.preco.toFixed(2).replace(".", ",") + "\n";

        total += produto.preco;
    });

    mensagem += "\nTOTAL: R$ " +
        total.toFixed(2).replace(".", ",");

    mensagem += "\n\nDeseja finalizar a compra?";

    if (confirm(mensagem)) {
        alert("Obrigado pela sua compra!");
        carrinho = [];
        atualizarCarrinho();
    }
}
