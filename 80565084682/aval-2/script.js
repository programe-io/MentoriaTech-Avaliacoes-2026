
let total = 0;

function adicionar(produto, preco) {
    total = total + preco;

    document.getElementById("mensagem").textContent =
        produto + " adicionado ao pedido!";

    document.getElementById("total").textContent =
        total.toFixed(2).replace(".", ",");
}

function limparPedido() {
    total = 0;

    document.getElementById("mensagem").textContent =
        "Nenhum produto adicionado.";

    document.getElementById("total").textContent =
        "0,00";
}
