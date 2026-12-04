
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

// ATUALIZAR CARRINHO
function atualizarCarrinho() {

    const lista = document.getElementById("lista");
    const totalElemento = document.getElementById("total");

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach((produto, index) => {

        total += produto.preco;

        let item = document.createElement("li");

        item.innerHTML = `
            ${produto.nome} -
            R$ ${produto.preco.toFixed(2).replace(".", ",")}
            <button onclick="remover(${index})">
                Remover
            </button>
        `;

        lista.appendChild(item);

    });

    totalElemento.textContent =
        total.toFixed(2).replace(".", ",");
}

// REMOVER PRODUTO
function remover(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();

}

// FINALIZAR PEDIDO
function finalizar() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;
    }

    let total = carrinho.reduce(
        (soma, produto) => soma + produto.preco, 0
    );

    let mensagem = "PEDIDO REALIZADO!\n\n";

    carrinho.forEach(produto => {

        mensagem += produto.nome + " - R$ " +
        produto.preco.toFixed(2).replace(".", ",") + "\n";

    });

    mensagem += "\nTOTAL: R$ " +
    total.toFixed(2).replace(".", ",");

    alert(mensagem);

    carrinho = [];

    atualizarCarrinho();

}

// PESQUISAR PRODUTOS
function pesquisar() {

    let campo = document.getElementById("pesquisa");

    let pesquisa = campo.value.toLowerCase();

    let produtos = document.querySelectorAll(".produto");

    produtos.forEach(produto => {

        let nome = produto.querySelector("h3")
            .textContent.toLowerCase();

        if (nome.includes(pesquisa)) {

            produto.style.display = "block";

        } else {

            produto.style.display = "none";

        }

    });

}
