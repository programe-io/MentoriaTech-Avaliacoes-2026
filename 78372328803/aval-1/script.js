
const produtos = [
    {
        nome: "Tênis Urban",
        preco: 199.90,
        imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        nome: "Relógio Premium",
        preco: 249.90,
        imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        nome: "Mochila Style",
        preco: 129.90,
        imagem: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        nome: "Óculos Fashion",
        preco: 89.90,
        imagem: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        nome: "Fone Bluetooth",
        preco: 159.90,
        imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        nome: "Camiseta Casual",
        preco: 79.90,
        imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    }
];

let carrinho = [];

// FORMATAR PREÇO
function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS
function mostrarProdutos(lista = produtos) {
    const area = document.getElementById("products");

    area.innerHTML = "";

    lista.forEach((produto) => {
        const index = produtos.indexOf(produto);

        area.innerHTML += `
            <div class="product">
                <img src="${produto.imagem}" alt="${produto.nome}">

                <div class="info">
                    <h3>${produto.nome}</h3>

                    <div class="price">
                        ${moeda(produto.preco)}
                    </div>

                    <button onclick="adicionar(${index})">
                        Adicionar ao carrinho
                    </button>
                </div>
            </div>
        `;
    });

    if (lista.length === 0) {
        area.innerHTML = "<p>Nenhum produto encontrado.</p>";
    }
}

// ADICIONAR AO CARRINHO
function adicionar(index) {
    carrinho.push(produtos[index]);

    atualizarCarrinho();

    alert(produtos[index].nome + " adicionado ao carrinho!");
}

// REMOVER DO CARRINHO
function remover(index) {
    carrinho.splice(index, 1);

    atualizarCarrinho();
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    const area = document.getElementById("cartItems");
    const total = document.getElementById("total");

    document.getElementById("count").innerText = carrinho.length;

    if (carrinho.length === 0) {
        area.innerHTML = "Seu carrinho está vazio.";
    } else {
        area.innerHTML = carrinho.map((item, index) => `
            <div class="cart-item">
                <span>
                    ${item.nome} - ${moeda(item.preco)}
                </span>

                <button class="remove" onclick="remover(${index})">
                    Remover
                </button>
            </div>
        `).join("");
    }

    const soma = carrinho.reduce(
        (acc, item) => acc + item.preco,
        0
    );

    total.innerText = "Total: " + moeda(soma);
}

// PESQUISAR PRODUTOS
function pesquisar() {
    const termo = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo)
    );

    mostrarProdutos(filtrados);
}

// IR PARA O CARRINHO
function irCarrinho() {
    document.getElementById("carrinho").scrollIntoView({
        behavior: "smooth"
    });
}

// FINALIZAR COMPRA
function finalizar() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const soma = carrinho.reduce(
        (acc, item) => acc + item.preco,
        0
    );

    alert(
        "Pedido realizado com sucesso!\n\n" +
        "Total: " + moeda(soma) +
        "\n\nEsta é uma demonstração. Nenhum pagamento foi realizado."
    );

    carrinho = [];

    atualizarCarrinho();
}

// INICIAR LOJA
mostrarProdutos();
atualizarCarrinho();
