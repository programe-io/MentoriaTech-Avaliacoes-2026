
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

    alert(nome + " foi adicionada ao carrinho!");
}

function mostrarCarrinho() {

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let mensagem = "SUA LISTA DE MOTOS:\n\n";

    carrinho.forEach((produto, index) => {

        mensagem +=
            (index + 1) + ". " +
            produto.nome + " - R$ " +
            produto.preco.toLocaleString("pt-BR", {
                minimumFractionDigits: 2
            }) + "\n";
    });

    mensagem += "\nTOTAL: R$ " +
        total.toLocaleString("pt-BR", {
            minimumFractionDigits: 2
        });

    alert(mensagem);
}
