
// ======================================
// JAVASCRIPT - LOJA VIRTUAL
// ======================================

// LISTA DE PRODUTOS

const produtos = [
    {
        id: 1,
        nome: "Fone Bluetooth",
        preco: 99.90,
        imagem: "fone.jpg",
        categoria: "Eletrônicos"
    },
    {
        id: 2,
        nome: "Relógio Digital",
        preco: 149.90,
        imagem: "relogio.jpg",
        categoria: "Acessórios"
    },
    {
        id: 3,
        nome: "Tênis Esportivo",
        preco: 199.90,
        imagem: "tenis.jpg",
        categoria: "Calçados"
    },
    {
        id: 4,
        nome: "Smartphone",
        preco: 1299.90,
        imagem: "celular.jpg",
        categoria: "Eletrônicos"
    }
];

// CARRINHO DE COMPRAS

let carrinho = [];

// FORMATAR PREÇOS

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS

function mostrarProdutos(lista = produtos) {
    const area = document.getElementById("produtos");

    if (!area) return;

    area.innerHTML = "";

    lista.forEach(produto => {
        area.innerHTML += `
            <div class="produto">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>${produto.categoria}</p>
                <strong>${formatarPreco(produto.preco)}</strong>
                <button onclick="adicionarCarrinho(${produto.id})">
                    Comprar agora
                </button>
            </div>
        `;
    });
}

// ADICIONAR AO CARRINHO

function adicionarCarrinho(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    const item = carrinho.find(item => item.id === id);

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

// REMOVER PRODUTO

function removerCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    atualizarCarrinho();
}

// ALTERAR QUANTIDADE

function alterarQuantidade(id, quantidade) {
    const item = carrinho.find(item => item.id === id);

    if (!item) return;

    item.quantidade += quantidade;

    if (item.quantidade <= 0) {
        removerCarrinho(id);
        return;
    }

    atualizarCarrinho();
}

// CALCULAR TOTAL

function calcularTotal() {
    return carrinho.reduce((total, item) => {
        return total + item.preco * item.quantidade;
    }, 0);
}

// ATUALIZAR CARRINHO

function atualizarCarrinho() {
    const area = document.getElementById("itens");
    const total = document.getElementById("total");
    const quantidade = document.getElementById("quantidade");

    if (!area) return;

    if (carrinho.length === 0) {
        area.innerHTML = "<p>Seu carrinho está vazio.</p>";
    } else {
        area.innerHTML = carrinho.map(item => `
            <div class="item-carrinho">
                <h3>${item.nome}</h3>

                <p>${formatarPreco(item.preco)}</p>

                <button onclick="alterarQuantidade(${item.id}, -1)">
                    -
                </button>

                <span>${item.quantidade}</span>

                <button onclick="alterarQuantidade(${item.id}, 1)">
                    +
                </button>

                <button onclick="removerCarrinho(${item.id})">
                    Remover
                </button>
            </div>
        `).join("");
    }

    if (total) {
        total.textContent = formatarPreco(calcularTotal());
    }

    if (quantidade) {
        quantidade.textContent = carrinho.reduce(
            (soma, item) => soma + item.quantidade, 0
        );
    }
}

// PESQUISAR PRODUTOS

function pesquisarProduto() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    const resultado = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(pesquisa) ||
        produto.categoria.toLowerCase().includes(pesquisa)
    );

    mostrarProdutos(resultado);
}

// FILTRAR POR CATEGORIA

function filtrarCategoria(categoria) {
    if (categoria === "Todos") {
        mostrarProdutos();
        return;
    }

    const resultado = produtos.filter(produto =>
        produto.categoria === categoria
    );

    mostrarProdutos(resultado);
}

// FINALIZAR COMPRA

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert(
        "Pedido realizado com sucesso!\n" +
        "Total: " + formatarPreco(calcularTotal()) +
        "\nConfigure um gateway de pagamento para concluir a cobrança."
    );
}

// LIMPAR CARRINHO

function limparCarrinho() {
    carrinho = [];
    atualizarCarrinho();
}

// INICIALIZAR LOJA

document.addEventListener("DOMContentLoaded", () => {
    mostrarProdutos();
    atualizarCarrinho();
});
