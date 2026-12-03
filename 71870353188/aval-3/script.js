
let carrinho = [];

function adicionar(nome, preco) {
    carrinho.push({
        nome: nome,
        preco: preco
    });

    atualizarCarrinho();

    alert(nome + " foi adicionado ao carrinho!");
}

function remover(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById("lista-carrinho");
    const totalElemento = document.getElementById("total");

    lista.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach((produto, index) => {
        total += produto.preco;

        const item = document.createElement("div");
        item.className = "item-carrinho";

        const nome = document.createElement("span");
        nome.textContent =
            produto.nome + " - R$ " +
            produto.preco.toFixed(2).replace(".", ",");

        const botao = document.createElement("button");
        botao.textContent = "Remover";
        botao.onclick = () => remover(index);

        item.appendChild(nome);
        item.appendChild(botao);

        lista.appendChild(item);
    });

    totalElemento.textContent =
        total.toFixed(2).replace(".", ",");
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let total = 0;

    let mensagem = "Olá! Gostaria de fazer um pedido na DVD Mania:\n\n";

    carrinho.forEach(produto => {
        mensagem +=
            produto.nome + " - R$ " +
            produto.preco.toFixed(2).replace(".", ",") +
            "\n";

        total += produto.preco;
    });

    mensagem += "\nTotal: R$ " +
        total.toFixed(2).replace(".", ",");

    mensagem += "\n\nGostaria de finalizar meu pedido!";

    // Substitua pelo número da loja com código do país e DDD.
    const telefone = "5511999999999";

    const url = "https://wa.me/" + telefone +
        "?text=" + encodeURIComponent(mensagem);

    window.open(url, "_blank");
}
