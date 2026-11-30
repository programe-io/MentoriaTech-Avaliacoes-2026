
let carrinho = [];

function adicionar(nome, preco, tamanhoId) {

    const tamanho = document.getElementById(tamanhoId).value;

    carrinho.push({
        nome: nome,
        preco: preco,
        tamanho: tamanho
    });

    atualizarCarrinho();

    alert("Produto adicionado ao carrinho! 💗");
}

function atualizarCarrinho() {

    const lista = document.getElementById("listaCarrinho");

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach((produto, index) => {

        total += produto.preco;

        const item = document.createElement("li");

        const descricao = document.createElement("span");

        descricao.textContent =
            `${produto.nome} - Tamanho ${produto.tamanho} - ` +
            produto.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });

        const remover = document.createElement("button");

        remover.textContent = "Remover";

        remover.onclick = function() {
            removerProduto(index);
        };

        item.appendChild(descricao);
        item.appendChild(remover);

        lista.appendChild(item);
    });

    document.getElementById("total").textContent =
        total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

function removerProduto(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();
}

function limparCarrinho() {

    carrinho = [];

    atualizarCarrinho();
}

function finalizarCompra() {

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let total = carrinho.reduce(
        (soma, produto) => soma + produto.preco, 0
    );

    alert(
        "Pedido realizado como demonstração! 💗\n" +
        "Total: " +
        total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })
    );

    carrinho = [];

    atualizarCarrinho();
}
