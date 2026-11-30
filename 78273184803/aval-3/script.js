
const produtos = [
    {
        nome: "Camiseta Oversized",
        preco: 89.90,
        imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        nome: "Jaqueta Streetwear",
        preco: 199.90,
        imagem: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },
    {
        nome: "Tênis Casual",
        preco: 249.90,
        imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        nome: "Moletom Premium",
        preco: 159.90,
        imagem: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
    },
    {
        nome: "Boné Urban",
        preco: 69.90,
        imagem: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500"
    },
    {
        nome: "Mochila Street",
        preco: 129.90,
        imagem: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
];

let carrinho = [];

const lista = document.getElementById("listaProdutos");

function dinheiro(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS
function mostrarProdutos() {
    lista.innerHTML = produtos.map((produto, index) => `
        <div class="card">
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <div class="preco">${dinheiro(produto.preco)}</div>
            <button class="btn" onclick="adicionar(${index})">
                Adicionar ao carrinho
            </button>
        </div>
    `).join("");
}

// ADICIONAR
function adicionar(index) {
    carrinho.push(produtos[index]);
    atualizarCarrinho();
}

// REMOVER
function remover(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    const itens = document.getElementById("itensCarrinho");
    const total = document.getElementById("total");

    if (carrinho.length === 0) {
        itens.innerHTML = "Seu carrinho está vazio.";
    } else {
        itens.innerHTML = carrinho.map((produto, index) => `
            <div class="item">
                <span>
                    ${produto.nome} - ${dinheiro(produto.preco)}
                </span>

                <button onclick="remover(${index})">
                    Remover
                </button>
            </div>
        `).join("");
    }

    const soma = carrinho.reduce(
        (total, produto) => total + produto.preco, 0
    );

    total.innerText = "Total: " + dinheiro(soma);
}

// FINALIZAR
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Pedido demonstrativo realizado!\nTotal: " +
        dinheiro(carrinho.reduce((s, p) => s + p.preco, 0))
    );

    carrinho = [];
    atualizarCarrinho();
}

// INICIAR
mostrarProdutos();
atualizarCarrinho();
