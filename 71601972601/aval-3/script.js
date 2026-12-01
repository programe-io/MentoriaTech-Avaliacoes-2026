
const produtos = [
    {
        id: 1,
        nome: "Kit de Bem-estar",
        preco: 89.90,
        categoria: "bem-estar",
        imagem: "🎁"
    },
    {
        id: 2,
        nome: "Acessório Premium",
        preco: 59.90,
        categoria: "acessorios",
        imagem: "✨"
    },
    {
        id: 3,
        nome: "Kit de Autocuidado",
        preco: 79.90,
        categoria: "bem-estar",
        imagem: "💝"
    },
    {
        id: 4,
        nome: "Lingerie",
        preco: 99.90,
        categoria: "lingerie",
        imagem: "🎀"
    },
    {
        id: 5,
        nome: "Acessório Especial",
        preco: 49.90,
        categoria: "acessorios",
        imagem: "🌸"
    },
    {
        id: 6,
        nome: "Kit Presente",
        preco: 119.90,
        categoria: "bem-estar",
        imagem: "🎁"
    }
];

let carrinho = [];

function mostrarProdutos(lista = produtos) {
    const container = document.getElementById("listaProdutos");

    container.innerHTML = "";

    lista.forEach(produto => {
        container.innerHTML += `
            <div class="produto">
                <div class="imagem">${produto.imagem}</div>

                <h3>${produto.nome}</h3>

                <p class="preco">
                    R$ ${produto.preco.toFixed(2)}
                </p>

                <button onclick="adicionarCarrinho(${produto.id})">
                    Adicionar ao carrinho
                </button>
            </div>
        `;
    });

    if (lista.length === 0) {
        container.innerHTML = "<p>Nenhum produto encontrado.</p>";
    }
}

function adicionarCarrinho(id) {
    const produto = produtos.find(p => p.id === id);

    const item = carrinho.find(p => p.id === id);

    if (item) {
        item.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarCarrinho();

    alert("Produto adicionado ao carrinho!");
}

function atualizarCarrinho() {
    const container = document.getElementById("itensCarrinho");

    container.innerHTML = "";

    let total = 0;
    let quantidade = 0;

    carrinho.forEach(item => {
        total += item.preco * item.quantidade;
        quantidade += item.quantidade;

        container.innerHTML += `
            <div class="item-carrinho">
                <strong>${item.nome}</strong>

                <p>Quantidade: ${item.quantidade}</p>

                <p>
                    R$ ${(item.preco * item.quantidade).toFixed(2)}
                </p>

                <button onclick="removerProduto(${item.id})">
                    Remover
                </button>
            </div>
        `;
    });

    document.getElementById("total").textContent =
        total.toFixed(2);

    document.getElementById("quantidade").textContent =
        quantidade;
}

function removerProduto(id) {
    carrinho = carrinho.filter(item => item.id !== id);

    atualizarCarrinho();
}

function abrirCarrinho() {
    document.getElementById("carrinho").style.display = "flex";
}

function fecharCarrinho() {
    document.getElementById("carrinho").style.display = "none";
}

function filtrar(categoria) {
    if (categoria === "todos") {
        mostrarProdutos();
    } else {
        const resultado = produtos.filter(
            p => p.categoria === categoria
        );

        mostrarProdutos(resultado);
    }
}

function pesquisarProdutos() {
    const texto = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    const resultado = produtos.filter(p =>
        p.nome.toLowerCase().includes(texto)
    );

    mostrarProdutos(resultado);
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let mensagem = "Olá! Gostaria de fazer um pedido:\n\n";

    let total = 0;

    carrinho.forEach(item => {
        mensagem += `${item.nome} - Quantidade: ${item.quantidade}\n`;

        total += item.preco * item.quantidade;
    });

    mensagem += `\nTotal: R$ ${total.toFixed(2)}`;

    // Substitua pelo número comercial da loja.
    const telefone = "5500000000000";

    const url = "https://wa.me/" + telefone +
        "?text=" + encodeURIComponent(mensagem);

    window.open(url, "_blank");
}

mostrarProdutos();
