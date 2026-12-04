
// CARRINHO DE COMPRAS
let carrinho = [];

// ADICIONAR PRODUTO
function adicionar(nome, preco) {

    carrinho.push({
        nome: nome,
        preco: preco
    });

    atualizarCarrinho();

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

    if (!lista || !totalElemento) return;

    lista.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach((item, index) => {

        total += item.preco;

        const produto = document.createElement("div");

        produto.className = "item-carrinho";

        const nome = document.createElement("span");

        nome.textContent =
            `${item.nome} - ${formatarPreco(item.preco)}`;

        const botao = document.createElement("button");

        botao.textContent = "Remover";

        botao.addEventListener("click", () => {
            remover(index);
        });

        produto.appendChild(nome);
        produto.appendChild(botao);

        lista.appendChild(produto);

    });

    totalElemento.textContent =
        "Total: " + formatarPreco(total);

}

// FORMATAR PREÇO
function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}

// FINALIZAR PEDIDO
function finalizar() {

    if (carrinho.length === 0) {

        alert("Adicione algum produto ao carrinho!");

        return;

    }

    let mensagem = "Olá! Gostaria de fazer um pedido:\n\n";

    let total = 0;

    carrinho.forEach(item => {

        mensagem +=
            item.nome + " - " +
            formatarPreco(item.preco) + "\n";

        total += item.preco;

    });

    mensagem +=
        "\nTotal do pedido: " +
        formatarPreco(total);

    // COLOQUE SEU NÚMERO DE WHATSAPP
    const telefone = "5500000000000";

    const link =
        "https://wa.me/" +
        telefone +
        "?text=" +
        encodeURIComponent(mensagem);

    window.open(link, "_blank");

}

// INICIAR
document.addEventListener("DOMContentLoaded", () => {

    atualizarCarrinho();

});
