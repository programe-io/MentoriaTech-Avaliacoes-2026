
const produtos = [
    {
        id: 1,
        nome: "Samsung Galaxy S24",
        marca: "Samsung",
        preco: 3299.90,
        imagem: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        nome: "Samsung Galaxy A55",
        marca: "Samsung",
        preco: 1899.90,
        imagem: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        nome: "Samsung Galaxy S24 Ultra",
        marca: "Samsung",
        preco: 5499.90,
        imagem: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        nome: "iPhone 15",
        marca: "Apple",
        preco: 4299.90,
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        nome: "iPhone 14",
        marca: "Apple",
        preco: 3499.90,
        imagem: "https://images.unsplash.com/photo-1678652197831-2d180705cd2c?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        nome: "iPhone 15 Pro",
        marca: "Apple",
        preco: 5999.90,
        imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=500&q=80"
    }
];

let carrinho = [];

// FORMATAÇÃO DE PREÇOS

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// CRIAR A LOJA

document.body.innerHTML = `
    <header>
        <h1>📱 TechStore</h1>
        <p>Samsung e Apple em um só lugar!</p>
    </header>

    <section>
        <h2>Nossos celulares</h2>

        <button onclick="filtrarProdutos('Todos')">
            Todos
        </button>

        <button onclick="filtrarProdutos('Samsung')">
            Samsung
        </button>

        <button onclick="filtrarProdutos('Apple')">
            Apple
        </button>

        <input
            type="text"
            id="pesquisa"
            placeholder="Pesquisar celular..."
            oninput="pesquisarProdutos()"
        >

        <div id="produtos"></div>
    </section>

    <section>
        <h2>🛒 Meu carrinho</h2>

        <div id="carrinho"></div>

        <h3 id="total">Total: R$ 0,00</h3>

        <button onclick="finalizarCompra()">
            Finalizar compra
        </button>
    </section>

    <footer>
        <p>TechStore © 2026</p>
        <p>Sua loja de tecnologia!</p>
    </footer>
`;

// MOSTRAR PRODUTOS

function mostrarProdutos(lista = produtos) {
    const container = document.getElementById("produtos");

    container.innerHTML = "";

    lista.forEach(produto => {
        const item = document.createElement("div");

        item.innerHTML = `
            <img
                src="${produto.imagem}"
                alt="${produto.nome}"
                width="200"
            >

            <h3>${produto.nome}</h3>

            <p>${produto.marca}</p>

            <h3>${formatarPreco(produto.preco)}</h3>

            <button onclick="adicionarCarrinho(${produto.id})">
                Comprar
            </button>
        `;

        container.appendChild(item);
    });
}

// FILTRAR POR MARCA

function filtrarProdutos(marca) {
    if (marca === "Todos") {
        mostrarProdutos();
        return;
    }

    const filtrados = produtos.filter(produto =>
        produto.marca === marca
    );

    mostrarProdutos(filtrados);
}

// PESQUISAR CELULARES

function pesquisarProdutos() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    const encontrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(pesquisa)
    );

    mostrarProdutos(encontrados);
}

// ADICIONAR AO CARRINHO

function adicionarCarrinho(id) {
    const produto = produtos.find(item => item.id === id);

    carrinho.push(produto);

    atualizarCarrinho();

    alert(produto.nome + " adicionado ao carrinho!");
}

// ATUALIZAR CARRINHO

function atualizarCarrinho() {
    const container = document.getElementById("carrinho");

    container.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {
        container.innerHTML = "Seu carrinho está vazio.";
    }

    carrinho.forEach((produto, indice) => {
        total += produto.preco;

        const item = document.createElement("div");

        item.innerHTML = `
            <p>
                ${produto.nome} -
                ${formatarPreco(produto.preco)}

                <button onclick="removerCarrinho(${indice})">
                    Remover
                </button>
            </p>
        `;

        container.appendChild(item);
    });

    document.getElementById("total").textContent =
        "Total: " + formatarPreco(total);
}

// REMOVER DO CARRINHO

function removerCarrinho(indice) {
    carrinho.splice(indice, 1);

    atualizarCarrinho();
}

// FINALIZAR COMPRA

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let total = 0;

    let mensagem = "RESUMO DA COMPRA:\n\n";

    carrinho.forEach(produto => {
        mensagem += produto.nome + " - " +
            formatarPreco(produto.preco) + "\n";

        total += produto.preco;
    });

    mensagem += "\nTotal: " + formatarPreco(total);

    alert(mensagem);
}

// INICIAR A LOJA

mostrarProdutos();
atualizarCarrinho();
