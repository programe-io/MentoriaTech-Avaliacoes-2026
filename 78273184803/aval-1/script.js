
const produtos = [
    {
        nome: "PC Gamer RTX",
        preco: 4500,
        imagem: "https://placehold.co/300x200/151e2d/00e5ff?text=PC+Gamer"
    },
    {
        nome: "PC Gamer RGB",
        preco: 3800,
        imagem: "https://placehold.co/300x200/151e2d/00e5ff?text=PC+RGB"
    },
    {
        nome: "Notebook Gamer",
        preco: 5200,
        imagem: "https://placehold.co/300x200/151e2d/00e5ff?text=Notebook"
    },
    {
        nome: "Monitor 144Hz",
        preco: 1100,
        imagem: "https://placehold.co/300x200/151e2d/00e5ff?text=Monitor"
    },
    {
        nome: "Teclado Mecânico",
        preco: 250,
        imagem: "https://placehold.co/300x200/151e2d/00e5ff?text=Teclado"
    },
    {
        nome: "Mouse Gamer",
        preco: 150,
        imagem: "https://placehold.co/300x200/151e2d/00e5ff?text=Mouse"
    }
];

let carrinho = [];

// FORMATAR PREÇO
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS
function mostrarProdutos() {
    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach((produto, index) => {
        lista.innerHTML += `
            <div class="card">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>Produto de alta qualidade!</p>

                <div class="preco">
                    ${formatarPreco(produto.preco)}
                </div>

                <button class="botao" onclick="adicionar(${index})">
                    Adicionar ao carrinho
                </button>
            </div>
        `;
    });
}

// ADICIONAR AO CARRINHO
function adicionar(index) {
    carrinho.push(produtos[index]);

    atualizarCarrinho();

    alert("Produto adicionado ao carrinho!");
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    const itens = document.getElementById("itensCarrinho");
    const total = document.getElementById("total");

    if (carrinho.length === 0) {
        itens.innerHTML = "Seu carrinho está vazio.";
    } else {
        itens.innerHTML = "";

        carrinho.forEach((produto, index) => {
            itens.innerHTML += `
                <div class="item">
                    <span>
                        ${produto.nome} - ${formatarPreco(produto.preco)}
                    </span>

                    <button onclick="remover(${index})">
                        ❌
                    </button>
                </div>
            `;
        });
    }

    const soma = carrinho.reduce(
        (valor, produto) => valor + produto.preco,
        0
    );

    total.innerText = "Total: " + formatarPreco(soma);
}

// REMOVER PRODUTO
function remover(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// FINALIZAR COMPRA
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const soma = carrinho.reduce(
        (valor, produto) => valor + produto.preco,
        0
    );

    alert(
        "Pedido realizado com sucesso!\n" +
        "Total: " + formatarPreco(soma) +
        "\n\nEsta é uma simulação de compra."
    );

    carrinho = [];
    atualizarCarrinho();
}

// INICIAR LOJA
mostrarProdutos();
atualizarCarrinho();
