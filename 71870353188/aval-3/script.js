
// CARRINHO DE COMPRAS
let carrinho = [];

// ADICIONAR PRODUTO
function adicionar(nome, preco) {

    carrinho.push({
        nome: nome,
        preco: preco
    });

    atualizarCarrinho();

    alert(nome + " foi adicionado ao carrinho!");
}

// REMOVER PRODUTO
function remover(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {

    const lista = document.getElementById("lista");
    const totalElemento = document.getElementById("total");

    lista.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach((item, index) => {

        total += item.preco;

        const produto = document.createElement("p");

        produto.innerHTML = `
            <span>${item.nome} - R$ ${item.preco.toFixed(2).replace(".", ",")}</span>
            <button onclick="remover(${index})">
                Remover
            </button>
        `;

        lista.appendChild(produto);
    });

    totalElemento.innerText =
        "Total: R$ " + total.toFixed(2).replace(".", ",");
}

// FINALIZAR PEDIDO
function finalizar() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");
        return;
    }

    let mensagem = "Olá! Gostaria de fazer um pedido:\n\n";

    let total = 0;

    carrinho.forEach(item => {

        mensagem +=
            "• " + item.nome +
            " - R$ " +
            item.preco.toFixed(2).replace(".", ",") +
            "\n";

        total += item.preco;
    });

    mensagem +=
        "\nTotal do pedido: R$ " +
        total.toFixed(2).replace(".", ",");

    // COLOQUE SEU NÚMERO AQUI
    const telefone = "5500000000000";

    const link =
        "https://wa.me/" +
        telefone +
        "?text=" +
        encodeURIComponent(mensagem);

    window.open(link, "_blank");
}

// INICIAR CARRINHO
atualizarCarrinho();
