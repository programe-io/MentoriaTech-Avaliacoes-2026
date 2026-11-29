
let quantidade = 0;
let total = 0;

// Adicionar produtos ao carrinho

function adicionar(produto, preco) {
    quantidade = quantidade + 1;
    total = total + preco;

    document.getElementById("quantidade").textContent =
        quantidade;

    document.getElementById("total").textContent =
        total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    document.getElementById("mensagem").textContent =
        produto + " adicionado ao carrinho!";
}

// Filtrar produtos por categoria

function filtrar(categoria) {
    let produtos = document.querySelectorAll(".produto");

    for (let i = 0; i < produtos.length; i++) {

        if (
            categoria === "todos" ||
            produtos[i].classList.contains(categoria)
        ) {
            produtos[i].style.display = "block";
        } else {
            produtos[i].style.display = "none";
        }
    }
}

// Limpar o carrinho

function limparCarrinho() {
    quantidade = 0;
    total = 0;

    document.getElementById("quantidade").textContent =
        "0";

    document.getElementById("total").textContent =
        "R$ 0,00";

    document.getElementById("mensagem").textContent =
        "Seu carrinho está vazio.";
}
