
// ================================
// MOTOSPORT - JAVASCRIPT
// ================================

// Carrinho de compras
let carrinho = [];

// Formatar valores em reais
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Adicionar moto ao carrinho
function comprar(nome, preco) {

    const motoExistente = carrinho.find(
        moto => moto.nome === nome
    );

    if (motoExistente) {
        motoExistente.quantidade++;
    } else {
        carrinho.push({
            nome: nome,
            preco: preco,
            quantidade: 1
        });
    }

    atualizarCarrinho();

    alert(nome + " foi adicionada ao carrinho!");
}

// Atualizar carrinho
function atualizarCarrinho() {

    const quantidade = carrinho.reduce(
        (total, moto) => total + moto.quantidade, 0
    );

    const total = carrinho.reduce(
        (soma, moto) => soma + moto.preco * moto.quantidade, 0
    );

    document.getElementById("carrinho").innerText =
        "🛒 Carrinho: " + quantidade;

    const elementoTotal = document.getElementById("total");

    if (elementoTotal) {
        elementoTotal.innerText = formatarPreco(total);
    }

    mostrarProdutos();
}

// Mostrar produtos do carrinho
function mostrarProdutos() {

    const lista = document.getElementById("lista-carrinho");

    if (!lista) return;

    lista.innerHTML = "";

    if (carrinho.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
        return;
    }

    carrinho.forEach((moto, index) => {

        const item = document.createElement("div");

        item.className = "item-carrinho";

        item.innerHTML = `
            <h3>${moto.nome}</h3>
            <p>Quantidade: ${moto.quantidade}</p>
            <p>Preço: ${formatarPreco(moto.preco)}</p>
            <p>Subtotal: ${formatarPreco(
                moto.preco * moto.quantidade
            )}</p>
            <button onclick="removerMoto(${index})">
                Remover
            </button>
        `;

        lista.appendChild(item);
    });
}

// Remover moto do carrinho
function removerMoto(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();
}

// Limpar carrinho
function limparCarrinho() {

    if (carrinho.length === 0) {
        alert("O carrinho já está vazio!");
        return;
    }

    if (confirm("Deseja limpar o carrinho?")) {
        carrinho = [];
        atualizarCarrinho();
    }
}

// Finalizar compra pelo WhatsApp
function finalizarCompra() {

    if (carrinho.length === 0) {
        alert("Adicione uma moto ao carrinho primeiro!");
        return;
    }

    let mensagem = "Olá! Quero fazer um pedido na MotoSport:\n\n";

    let total = 0;

    carrinho.forEach(moto => {

        const subtotal = moto.preco * moto.quantidade;

        mensagem +=
            moto.nome +
            " - Quantidade: " + moto.quantidade +
            " - " + formatarPreco(subtotal) + "\n";

        total += subtotal;
    });

    mensagem += "\nTOTAL: " + formatarPreco(total);

    mensagem += "\n\nGostaria de mais informações sobre o pedido!";

    // SUBSTITUA PELO SEU NÚMERO
    const telefone = "5511999999999";

    const link =
        "https://wa.me/" + telefone +
        "?text=" + encodeURIComponent(mensagem);

    window.open(link, "_blank");
}

// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("MotoSport carregada com sucesso!");
});
