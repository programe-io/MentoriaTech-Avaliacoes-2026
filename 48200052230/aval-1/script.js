const produtos = [
    {
        id: 1,
        nome: "Camisa",
        preco: 59.90,
        imagem: "https://placehold.co/300x200?text=Camisa"
    },
    {
        id: 2,
        nome: "Tênis",
        preco: 149.90,
        imagem: "https://placehold.co/300x200?text=Tenis"
    },
    {
        id: 3,
        nome: "Relógio",
        preco: 99.90,
        imagem: "https://placehold.co/300x200?text=Relogio"
    },
    {
        id: 4,
        nome: "Mochila",
        preco: 89.90,
        imagem: "https://placehold.co/300x200?text=Mochila"
    }
];

let carrinho = [];

function mostrarProdutos() {
    const lista = document.getElementById("produtos");

    lista.innerHTML = "";

    produtos.forEach(produto => {
        lista.innerHTML += `
            <div class="produto">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>R$ ${produto.preco.toFixed(2)}</p>
                <button onclick="adicionarCarrinho(${produto.id})">
                    Adicionar ao carrinho
                </button>
            </div>
        `;
    });
}

function adicionarCarrinho(id) {
    const produto = produtos.find(item => item.id === id);

    carrinho.push(produto);

    atualizarCarrinho();

    alert(produto.nome + " foi adicionado ao carrinho!");
}

function removerCarrinho(indice) {
    carrinho.splice(indice, 1);

    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById("itens-carrinho");
    const totalElemento = document.getElementById("total");

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach((produto, indice) => {
        total += produto.preco;

        lista.innerHTML += `
            <div class="item-carrinho">
                <span>${produto.nome}</span>
                <span>R$ ${produto.preco.toFixed(2)}</span>
                <button onclick="removerCarrinho(${indice})">
                    Remover
                </button>
            </div>
        `;
    });

    totalElemento.innerText = "Total: R$ " + total.toFixed(2);
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Compra realizada com sucesso!");

    carrinho = [];

    atualizarCarrinho();
}

mostrarProdutos();