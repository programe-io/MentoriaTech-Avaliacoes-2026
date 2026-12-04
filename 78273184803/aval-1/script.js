
// CARRINHO DE COMPRAS
let carrinho = [];

// ADICIONAR PRODUTO
function adicionar(nome, preco) {

    carrinho.push({
        nome: nome,
        preco: preco
    });

    atualizarCarrinho();

    alert(nome + " adicionado ao carrinho!");

}

// REMOVER PRODUTO
function remover(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();

}

// FORMATAR PREÇO
function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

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
            item.nome + " - " + formatarPreco(item.preco);

        const botao = document.createElement("button");

        botao.textContent = "Remover";

        botao.addEventListener("click", function() {
            remover(index);
        });

        produto.appendChild(nome);
        produto.appendChild(botao);

        lista.appendChild(produto);

    });

    totalElemento.textContent =
        "Total: " + formatarPreco(total);

}

// FINALIZAR PEDIDO
function finalizar() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;

    }

    let mensagem = "Olá! Gostaria de fazer um pedido na Urban Style:\n\n";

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

    // COLOQUE SEU WHATSAPP AQUI
    const telefone = "5500000000000";

    const link =
        "https://wa.me/" +
        telefone +
        "?text=" +
        encodeURIComponent(mensagem);

    window.open(link, "_blank");

}

// INICIALIZAR
document.addEventListener("DOMContentLoaded", function() {

    atualizarCarrinho();

});
