
const produtos = [
    {
        id: 1,
        nome: "Tênis Esportivo",
        preco: 159.90,
        imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 2,
        nome: "Relógio Moderno",
        preco: 89.90,
        imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        nome: "Fone Bluetooth",
        preco: 119.90,
        imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 4,
        nome: "Mochila Escolar",
        preco: 79.90,
        imagem: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 5,
        nome: "Óculos de Sol",
        preco: 49.90,
        imagem: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 6,
        nome: "Câmera Digital",
        preco: 299.90,
        imagem: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    }
];

let carrinho = [];

function mostrarProdutos() {
    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = produtos.map(produto => `
        <div class="card">
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <p>Produto de qualidade!</p>
            <div class="preco">
                R$ ${produto.preco.toFixed(2).replace(".", ",")}
            </div>
            <button onclick="adicionar(${produto.id})">
                + Adicionar ao carrinho
            </button>
        </div>
    `).join("");
}

function adicionar(id) {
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
}

function alterarQuantidade(id, valor) {
    const item = carrinho.find(p => p.id === id);

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(p => p.id !== id);
    }

    atualizarCarrinho();
}

function remover(id) {
    carrinho = carrinho.filter(p => p.id !== id);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById("itensCarrinho");

    let total = 0;
    let quantidadeTotal = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = '<p class="vazio">Seu carrinho está vazio!</p>';
    } else {
        lista.innerHTML = carrinho.map(item => {
            const subtotal = item.preco * item.quantidade;

            total += subtotal;
            quantidadeTotal += item.quantidade;

            return `
                <div class="item">
                    <div>
                        <strong>${item.nome}</strong>
                        <p>R$ ${item.preco.toFixed(2).replace(".", ",")} cada</p>
                        <p>Subtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}</p>
                    </div>

                    <div class="quantidade">
                        <button onclick="alterarQuantidade(${item.id}, -1)">-</button>
                        <strong>${item.quantidade}</strong>
                        <button onclick="alterarQuantidade(${item.id}, 1)">+</button>
                        <button class="remover" onclick="remover(${item.id})">X</button>
                    </div>
                </div>
            `;
        }).join("");
    }

    document.getElementById("total").innerText =
        total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    document.getElementById("contador").innerText = quantidadeTotal;
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Adicione produtos ao carrinho primeiro!");
        return;
    }

    alert("Compra simulada com sucesso! Obrigado por comprar na ShopMax.");

    carrinho = [];
    atualizarCarrinho();
}

mostrarProdutos();
atualizarCarrinho();
