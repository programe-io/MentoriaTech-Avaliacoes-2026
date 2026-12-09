
let carrinho = [];

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function adicionar(nome, preco) {
    carrinho.push({ nome, preco });

    atualizarCarrinho();

    alert(nome + " adicionado ao carrinho!");
}

function atualizarCarrinho() {
    const lista = document.getElementById("lista");

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach((produto, index) => {
        total += produto.preco;

        lista.innerHTML += `
            <li>
                ${produto.nome} - ${formatarPreco(produto.preco)}

                <button onclick="remover(${index})">
                    Remover
                </button>
            </li>
        `;
    });

    document.getElementById("total").textContent =
        formatarPreco(total);
}

function remover(index) {
    carrinho.splice(index, 1);

    atualizarCarrinho();
}

function finalizar() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Pedido simulado com sucesso!");

    carrinho = [];

    atualizarCarrinho();
}
