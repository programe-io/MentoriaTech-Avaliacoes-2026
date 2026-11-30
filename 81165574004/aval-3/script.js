// SISTEMA DE LOJA VIRTUAL

let produtos = [
    {
        id: 1,
        nome: "Camisa Premium",
        preco: 79.90,
        imagem: "camisa.jpg",
        estoque: 10
    },
    {
        id: 2,
        nome: "Tênis Esportivo",
        preco: 199.90,
        imagem: "tenis.jpg",
        estoque: 5
    },
    {
        id: 3,
        nome: "Relógio Moderno",
        preco: 149.90,
        imagem: "relogio.jpg",
        estoque: 8
    },
    {
        id: 4,
        nome: "Mochila Casual",
        preco: 89.90,
        imagem: "mochila.jpg",
        estoque: 12
    }
];

let carrinho = [];

// FORMATAR PREÇOS
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS
function mostrarProdutos() {
    const lista = document.querySelector(".lista-produtos");

    lista.innerHTML = "";

    produtos.forEach(produto => {
        lista.innerHTML += `
            <div class="produto">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>${formatarPreco(produto.preco)}</p>
                <button onclick="adicionarCarrinho(${produto.id})">
                    Comprar
                </button>
            </div>
        `;
    });
}

// ADICIONAR AO CARRINHO
function adicionarCarrinho(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto || produto.estoque <= 0) {
        alert("Produto indisponível!");
        return;
    }

    const item = carrinho.find(item => item.id === id);

    if (item) {
        if (item.quantidade >= produto.estoque) {
            alert("Estoque insuficiente!");
            return;
        }

        item.quantidade++;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1
        });
    }

    atualizarCarrinho();

    alert("Produto adicionado ao carrinho!");
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    const lista = document.getElementById("itens-carrinho");
    const totalElemento = document.getElementById("total");

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;

        total += subtotal;

        lista.innerHTML += `
            <div class="item-carrinho">
                <h3>${item.nome}</h3>
                <p>Preço: ${formatarPreco(item.preco)}</p>
                <p>Quantidade: ${item.quantidade}</p>
                <p>Subtotal: ${formatarPreco(subtotal)}</p>

                <button onclick="diminuirQuantidade(${item.id})">
                    -
                </button>

                <button onclick="adicionarCarrinho(${item.id})">
                    +
                </button>

                <button onclick="removerProduto(${item.id})">
                    Remover
                </button>
            </div>
        `;
    });

    if (carrinho.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    totalElemento.textContent = "Total: " + formatarPreco(total);
}

// DIMINUIR QUANTIDADE
function diminuirQuantidade(id) {
    const item = carrinho.find(item => item.id === id);

    if (!item) return;

    item.quantidade--;

    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(item => item.id !== id);
    }

    atualizarCarrinho();
}

// REMOVER PRODUTO
function removerProduto(id) {
    carrinho = carrinho.filter(item => item.id !== id);

    atualizarCarrinho();
}

// FINALIZAR COMPRA
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let resumo = "RESUMO DO PEDIDO\n\n";
    let total = 0;

    carrinho.forEach(item => {
        resumo += `${item.nome} x${item.quantidade}\n`;

        total += item.preco * item.quantidade;
    });

    resumo += "\nTotal: " + formatarPreco(total);

    alert(resumo);

    alert("Demonstração de compra. Configure um sistema de pagamento para receber pedidos reais.");
}

// PESQUISAR PRODUTOS
function pesquisarProdutos() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    const encontrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(pesquisa)
    );

    const lista = document.querySelector(".lista-produtos");

    lista.innerHTML = "";

    encontrados.forEach(produto => {
        lista.innerHTML += `
            <div class="produto">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>${formatarPreco(produto.preco)}</p>
                <button onclick="adicionarCarrinho(${produto.id})">
                    Comprar
                </button>
            </div>
        `;
    });
}

// INICIALIZAR LOJA
document.addEventListener("DOMContentLoaded", () => {
    mostrarProdutos();
    atualizarCarrinho();
});
