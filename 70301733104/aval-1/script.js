
const produtos = [
    {
        id: 1,
        nome: "Tênis Casual",
        categoria: "Moda",
        preco: 159.90,
        imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 2,
        nome: "Relógio Moderno",
        categoria: "Acessórios",
        preco: 129.90,
        imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        nome: "Fone Bluetooth",
        categoria: "Eletrônicos",
        preco: 89.90,
        imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 4,
        nome: "Bolsa Elegante",
        categoria: "Moda",
        preco: 119.90,
        imagem: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    },
    {
        id: 5,
        nome: "Óculos de Sol",
        categoria: "Acessórios",
        preco: 79.90,
        imagem: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 6,
        nome: "Smartwatch",
        categoria: "Eletrônicos",
        preco: 199.90,
        imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 7,
        nome: "Luminária Decorativa",
        categoria: "Casa",
        preco: 69.90,
        imagem: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
    },
    {
        id: 8,
        nome: "Mochila Casual",
        categoria: "Moda",
        preco: 99.90,
        imagem: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
];

let carrinho = [];

const formatarPreco = valor => {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
};

// Mostrar produtos na tela
function mostrarProdutos(lista) {
    const container = document.getElementById("lista-produtos");

    container.innerHTML = "";

    if (lista.length === 0) {
        container.innerHTML =
            '<p class="empty">Nenhum produto encontrado.</p>';
        return;
    }

    lista.forEach(produto => {
        container.innerHTML += `
            <div class="product">
                <img src="${produto.imagem}"
                     alt="${produto.nome}"
                     loading="lazy">

                <div class="product-info">
                    <small>${produto.categoria}</small>

                    <h3>${produto.nome}</h3>

                    <p class="price">
                        ${formatarPreco(produto.preco)}
                    </p>

                    <button class="add-button"
                        onclick="adicionarCarrinho(${produto.id})">
                        Adicionar ao carrinho
                    </button>
                </div>
            </div>
        `;
    });
}

// Pesquisa e filtro
function filtrarProdutos() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    const categoria = document
        .getElementById("categoria")
        .value;

    const resultado = produtos.filter(produto => {
        const nomeCombina = produto.nome
            .toLowerCase()
            .includes(pesquisa);

        const categoriaCombina =
            categoria === "Todos" ||
            produto.categoria === categoria;

        return nomeCombina && categoriaCombina;
    });

    mostrarProdutos(resultado);
}

// Adicionar ao carrinho
function adicionarCarrinho(id) {
    const produto = produtos.find(item => item.id === id);

    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarCarrinho();

    alert(produto.nome + " foi adicionado ao carrinho!");
}

// Remover produto
function removerCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);

    atualizarCarrinho();
}

// Atualizar carrinho
function atualizarCarrinho() {
    const container = document.getElementById("itens-carrinho");

    let total = 0;
    let quantidadeTotal = 0;

    container.innerHTML = "";

    if (carrinho.length === 0) {
        container.innerHTML =
            '<p class="empty">Seu carrinho está vazio.</p>';
    }

    carrinho.forEach(item => {
        total += item.preco * item.quantidade;
        quantidadeTotal += item.quantidade;

        container.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.nome}</h4>

                    <p>${formatarPreco(item.preco)}</p>

                    <small>Quantidade: ${item.quantidade}</small>
                </div>

                <button class="remove-button"
                    onclick="removerCarrinho(${item.id})">
                    Remover
                </button>
            </div>
        `;
    });

    document.getElementById("total").textContent =
        formatarPreco(total);

    document.getElementById("quantidade").textContent =
        quantidadeTotal;
}

// Abrir carrinho
function abrirCarrinho() {
    document.getElementById("carrinho")
        .classList.add("active");

    document.getElementById("overlay")
        .classList.add("active");
}

// Fechar carrinho
function fecharCarrinho() {
    document.getElementById("carrinho")
        .classList.remove("active");

    document.getElementById("overlay")
        .classList.remove("active");
}

// Finalizar pedido
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const total = carrinho.reduce((soma, item) => {
        return soma + item.preco * item.quantidade;
    }, 0);

    const confirmar = confirm(
        "Deseja confirmar seu pedido?\n\n" +
        "Total: " + formatarPreco(total)
    );

    if (confirmar) {
        alert(
            "Pedido realizado com sucesso!\n" +
            "Obrigado por comprar na Vitrine Nova!"
        );

        carrinho = [];

        atualizarCarrinho();

        fecharCarrinho();
    }
}

// Inicializar loja
mostrarProdutos(produtos);
atualizarCarrinho();
