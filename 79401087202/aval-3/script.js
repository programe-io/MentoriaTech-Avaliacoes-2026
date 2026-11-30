
// LISTA DE PRODUTOS
const produtos = [
    { id: 1, nome: "Buquê de Rosas", preco: 65.00 },
    { id: 2, nome: "Girassol", preco: 15.00 },
    { id: 3, nome: "Café Expresso", preco: 8.00 },
    { id: 4, nome: "Bolo de Chocolate", preco: 12.00 },
    { id: 5, nome: "Orquídea", preco: 85.00 },
    { id: 6, nome: "Croissant", preco: 10.00 }
];

// RECUPERAR CARRINHO
let carrinho = JSON.parse(
    localStorage.getItem("carrinho")
) || [];

// FORMATAR MOEDA
function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// SALVAR CARRINHO
function salvarCarrinho() {
    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );
}

// ADICIONAR PRODUTO
function adicionarCarrinho(id) {

    const produto = produtos.find(p => p.id === id);

    if (!produto) return;

    const existente = carrinho.find(p => p.id === id);

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    salvarCarrinho();
    atualizarCarrinho();

    alert("Produto adicionado ao carrinho!");
}

// AUMENTAR QUANTIDADE
function aumentarQuantidade(id) {

    const produto = carrinho.find(p => p.id === id);

    if (produto) {
        produto.quantidade++;
    }

    salvarCarrinho();
    atualizarCarrinho();
}

// DIMINUIR QUANTIDADE
function diminuirQuantidade(id) {

    const produto = carrinho.find(p => p.id === id);

    if (!produto) return;

    produto.quantidade--;

    if (produto.quantidade <= 0) {
        carrinho = carrinho.filter(p => p.id !== id);
    }

    salvarCarrinho();
    atualizarCarrinho();
}

// REMOVER PRODUTO
function removerProduto(id) {

    carrinho = carrinho.filter(p => p.id !== id);

    salvarCarrinho();
    atualizarCarrinho();
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {

    const lista = document.getElementById("listaCarrinho");

    lista.innerHTML = "";

    if (carrinho.length === 0) {

        lista.innerHTML =
            '<p class="vazio">Seu carrinho está vazio.</p>';

    }

    carrinho.forEach(produto => {

        const item = document.createElement("div");

        item.className = "item-carrinho";

        const info = document.createElement("div");
        info.className = "item-info";

        const nome = document.createElement("strong");
        nome.textContent = produto.nome;

        const preco = document.createElement("p");
        preco.textContent = moeda(produto.preco * produto.quantidade);

        info.append(nome, preco);

        const controles = document.createElement("div");
        controles.className = "quantidade";

        const diminuir = document.createElement("button");
        diminuir.textContent = "-";
        diminuir.onclick = () => diminuirQuantidade(produto.id);

        const quantidade = document.createElement("span");
        quantidade.textContent = produto.quantidade;

        const aumentar = document.createElement("button");
        aumentar.textContent = "+";
        aumentar.onclick = () => aumentarQuantidade(produto.id);

        const remover = document.createElement("button");
        remover.textContent = "X";
        remover.className = "remover";
        remover.onclick = () => removerProduto(produto.id);

        controles.append(
            diminuir,
            quantidade,
            aumentar,
            remover
        );

        item.append(info, controles);

        lista.appendChild(item);

    });

    calcularTotal();

}

// CALCULAR TOTAL
function calcularTotal() {

    const total = carrinho.reduce(
        (soma, produto) =>
            soma + produto.preco * produto.quantidade,
        0
    );

    document.getElementById("subtotal").textContent =
        moeda(total);

    document.getElementById("total").textContent =
        moeda(total);

}

// FINALIZAR COMPRA
function finalizarCompra() {

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const total = carrinho.reduce(
        (soma, produto) =>
            soma + produto.preco * produto.quantidade,
        0
    );

    const confirmar = confirm(
        "Deseja finalizar seu pedido no valor de " +
        moeda(total) + "?"
    );

    if (confirmar) {

        alert(
            "Pedido realizado com sucesso!\n" +
            "Total: " + moeda(total)
        );

        carrinho = [];

        salvarCarrinho();
        atualizarCarrinho();

    }

}

// INICIAR SISTEMA
atualizarCarrinho();
