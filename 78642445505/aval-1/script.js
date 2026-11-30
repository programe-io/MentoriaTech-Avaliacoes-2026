
let carrinho = [];
let total = 0;

function adicionarCarrinho(nome, preco) {

    carrinho.push({
        nome: nome,
        preco: preco
    });

    total += preco;

    document.getElementById("quantidade").textContent =
        carrinho.length;

    alert(nome + " foi adicionado ao carrinho!");
}

function mostrarCarrinho() {

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let mensagem = "SEU CARRINHO:\n\n";

    carrinho.forEach((produto, index) => {
        mensagem +=
            (index + 1) + ". " +
            produto.nome + " - R$ " +
            produto.preco.toFixed(2).replace(".", ",") +
            "\n";
    });

    mensagem += "\nTotal: R$ " +
        total.toFixed(2).replace(".", ",");

    alert(mensagem);
}
