// Lista de produtos
const produtos = [
    {
        id: 1,
        nome: "Camisa Preta",
        preco: 49.90,
        categoria: "masculina",
        imagem: "https://placehold.co/300x300/222222/ffffff?text=Camisa+Preta"
    },
    {
        id: 2,
        nome: "Camisa Branca",
        preco: 45.90,
        categoria: "feminina",
        imagem: "https://placehold.co/300x300/eeeeee/222222?text=Camisa+Branca"
    },
    {
        id: 3,
        nome: "Camisa Esportiva",
        preco: 79.90,
        categoria: "esportiva",
        imagem: "https://placehold.co/300x300/1565c0/ffffff?text=Esportiva"
    },
    {
        id: 4,
        nome: "Camisa Azul",
        preco: 59.90,
        categoria: "masculina",
        imagem: "https://placehold.co/300x300/1565c0/ffffff?text=Camisa+Azul"
    },
    {
        id: 5,
        nome: "Camisa Rosa",
        preco: 54.90,
        categoria: "feminina",
        imagem: "https://placehold.co/300x300/e91e63/ffffff?text=Camisa+Rosa"
    },
    {
        id: 6,
        nome: "Camisa de Time",
        preco: 89.90,
        categoria: "esportiva",
        imagem: "https://placehold.co/300x300/388e3c/ffffff?text=Camisa+Time"
    }
];

// Carrinho
let carrinho = [];

// Elementos do HTML
const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.getElementById("itens-carrinho");
const totalElemento = document.getElementById("total");

// Mostrar produtos na tela
function mostrarProdutos(categoria = "todos") {

    listaProdutos.innerHTML = "";

    const filtrados = produtos.filter(produto =>
        categoria === "todos" ||
        produto.categoria === categoria
    );

    filtrados.forEach(produto => {

        const card = document.createElement("div");
        card.className = "produto";

        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">

            <h3>${produto.nome}</h3>

            <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>

            <label for="tamanho-${produto.id}">Tamanho:</label>

            <select id="tamanho-${produto.id}">
                <option value="P">P</option>
                <option value="M">M</option>
                <option value="G">G</option>
                <option value="GG">GG</option>
            </select>

            <button class="comprar" data-id="${produto.id}">
                Adicionar ao carrinho
            </button>
        `;

        listaProdutos.appendChild(card);
    });
}

// Filtrar pelas abas
document.querySelectorAll(".aba").forEach(botao => {

    botao.addEventListener("click", () => {

        document.querySelectorAll(".aba").forEach(aba => {
            aba.classList.remove("ativa");
        });

        botao.classList.add("ativa");

        mostrarProdutos(botao.dataset.categoria);
    });
});

// Adicionar produto ao carrinho
listaProdutos.addEventListener("click", evento => {

    if (evento.target.classList.contains("comprar")) {

        const id = Number(evento.target.dataset.id);

        const produto = produtos.find(p => p.id === id);

        const tamanho = document.getElementById(
            `tamanho-${id}`
        ).value;

        carrinho.push({
            ...produto,
            tamanho: tamanho
        });

        atualizarCarrinho();

        alert("Produto adicionado ao carrinho!");
    }
});

// Atualizar carrinho
function atualizarCarrinho() {

    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach((produto, indice) => {

        const item = document.createElement("div");

        item.className = "item-carrinho";

        const nome = document.createElement("span");
        nome.textContent =
            `${produto.nome} - Tamanho ${produto.tamanho} - R$ ${produto.preco.toFixed(2)}`;

        const remover = document.createElement("button");
        remover.textContent = "Remover";

        remover.addEventListener("click", () => {
            carrinho.splice(indice, 1);
            atualizarCarrinho();
        });

        item.append(nome, remover);
        itensCarrinho.appendChild(item);
    });

    const total = carrinho.reduce(
        (soma, produto) => soma + produto.preco,
        0
    );

    totalElemento.textContent = total.toFixed(2).replace(".", ",");
}

// Finalizar compra
document.getElementById("finalizar").addEventListener("click", () => {

    if (carrinho.length === 0) {
        alert("Adicione algum produto antes de finalizar!");
        return;
    }

    alert("Pedido realizado com sucesso! Entre em contato para combinar o pagamento.");

    carrinho = [];
    atualizarCarrinho();
});

// Inicializar loja
mostrarProdutos();