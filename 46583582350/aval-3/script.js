
const produtos = [
    {
        id: 1,
        nome: "Headset Gamer",
        preco: 149.90,
        imagem: "🎧"
    },
    {
        id: 2,
        nome: "Mouse Gamer RGB",
        preco: 89.90,
        imagem: "🖱️"
    },
    {
        id: 3,
        nome: "Teclado Mecânico",
        preco: 249.90,
        imagem: "⌨️"
    },
    {
        id: 4,
        nome: "Controle Gamer",
        preco: 179.90,
        imagem: "🎮"
    },
    {
        id: 5,
        nome: "Monitor Gamer",
        preco: 899.90,
        imagem: "🖥️"
    },
    {
        id: 6,
        nome: "Mousepad RGB",
        preco: 59.90,
        imagem: "🌈"
    }
];

let carrinho = [];

const estilo = document.createElement("style");

estilo.textContent = `
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: Arial, sans-serif;
    }

    body {
        background: #101018;
        color: white;
    }

    header {
        background: #191925;
        padding: 20px 8%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 15px;
    }

    header h1 {
        color: #00ff99;
        font-size: 28px;
    }

    header button {
        background: #00ff99;
        color: #101018;
        border: none;
        padding: 12px 20px;
        border-radius: 8px;
        cursor: pointer;
        font-weight: bold;
    }

    .banner {
        text-align: center;
        padding: 60px 20px;
        background: linear-gradient(135deg, #191925, #29294a);
    }

    .banner h2 {
        font-size: 38px;
        color: #00ff99;
        margin-bottom: 15px;
    }

    .banner p {
        color: #ccc;
        font-size: 18px;
    }

    .container {
        padding: 40px 8%;
    }

    .container h2 {
        margin-bottom: 25px;
        font-size: 28px;
    }

    .produtos {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 25px;
    }

    .produto {
        background: #191925;
        padding: 25px;
        border-radius: 12px;
        text-align: center;
        transition: 0.3s;
        border: 1px solid #29293a;
    }

    .produto:hover {
        transform: translateY(-5px);
        border-color: #00ff99;
    }

    .imagem {
        font-size: 70px;
        margin-bottom: 20px;
    }

    .produto h3 {
        margin-bottom: 12px;
    }

    .preco {
        color: #00ff99;
        font-size: 22px;
        font-weight: bold;
        margin-bottom: 20px;
    }

    .produto button {
        background: #00ff99;
        border: none;
        padding: 12px;
        width: 100%;
        border-radius: 8px;
        cursor: pointer;
        font-weight: bold;
    }

    .produto button:hover {
        background: #00cc77;
    }

    #carrinho {
        background: #191925;
        margin: 30px 8%;
        padding: 25px;
        border-radius: 12px;
        display: none;
    }

    #carrinho h2 {
        margin-bottom: 20px;
    }

    .item-carrinho {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        padding: 15px 0;
        border-bottom: 1px solid #333;
    }

    .item-carrinho button {
        background: #ff4444;
        color: white;
        border: none;
        padding: 8px 12px;
        border-radius: 5px;
        cursor: pointer;
    }

    #total {
        color: #00ff99;
        font-size: 24px;
        margin: 20px 0;
    }

    .finalizar {
        background: #00ff99;
        border: none;
        padding: 14px 25px;
        border-radius: 8px;
        cursor: pointer;
        font-weight: bold;
    }

    footer {
        text-align: center;
        padding: 25px;
        background: #191925;
        color: #aaa;
        margin-top: 40px;
    }

    @media (max-width: 600px) {
        .banner h2 {
            font-size: 28px;
        }

        header {
            padding: 20px;
        }

        .container {
            padding: 30px 20px;
        }
    }
`;

document.head.appendChild(estilo);

// Criando o cabeçalho
const header = document.createElement("header");

header.innerHTML = `
    <h1>🎮 GamerZone</h1>

    <button onclick="mostrarCarrinho()">
        🛒 Carrinho (<span id="quantidade">0</span>)
    </button>
`;

document.body.appendChild(header);

// Criando o banner
const banner = document.createElement("section");

banner.className = "banner";

banner.innerHTML = `
    <h2>Bem-vindo à GamerZone!</h2>
    <p>Os melhores acessórios para elevar seu nível de jogo.</p>
`;

document.body.appendChild(banner);

// Criando a área de produtos
const container = document.createElement("section");

container.className = "container";

container.innerHTML = `
    <h2>🔥 Nossos produtos</h2>
    <div class="produtos" id="produtos"></div>
`;

document.body.appendChild(container);

// Criando o carrinho
const areaCarrinho = document.createElement("section");

areaCarrinho.id = "carrinho";

areaCarrinho.innerHTML = `
    <h2>🛒 Meu carrinho</h2>

    <div id="itens"></div>

    <h3 id="total">Total: R$ 0,00</h3>

    <button class="finalizar" onclick="finalizarCompra()">
        Finalizar compra
    </button>
`;

document.body.appendChild(areaCarrinho);

// Criando o rodapé
const footer = document.createElement("footer");

footer.innerHTML = `
    <p>© 2026 GamerZone - Todos os direitos reservados.</p>
`;

document.body.appendChild(footer);

// Exibindo os produtos
function carregarProdutos() {
    const areaProdutos = document.getElementById("produtos");

    produtos.forEach(produto => {
        const card = document.createElement("div");

        card.className = "produto";

        card.innerHTML = `
            <div class="imagem">${produto.imagem}</div>

            <h3>${produto.nome}</h3>

            <p class="preco">
                ${produto.preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                })}
            </p>

            <button onclick="adicionarCarrinho(${produto.id})">
                Adicionar ao carrinho
            </button>
        `;

        areaProdutos.appendChild(card);
    });
}

// Adicionando produtos ao carrinho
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

// Atualizando o carrinho
function atualizarCarrinho() {
    const areaItens = document.getElementById("itens");

    areaItens.innerHTML = "";

    let total = 0;
    let quantidadeTotal = 0;

    carrinho.forEach(item => {
        total += item.preco * item.quantidade;

        quantidadeTotal += item.quantidade;

        const elemento = document.createElement("div");

        elemento.className = "item-carrinho";

        elemento.innerHTML = `
            <div>
                <strong>${item.nome}</strong>
                <p>Quantidade: ${item.quantidade}</p>
            </div>

            <strong>
                ${(item.preco * item.quantidade).toLocaleString(
                    "pt-BR",
                    {
                        style: "currency",
                        currency: "BRL"
                    }
                )}
            </strong>

            <button onclick="removerCarrinho(${item.id})">
                Remover
            </button>
        `;

        areaItens.appendChild(elemento);
    });

    document.getElementById("total").textContent =
        "Total: " + total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    document.getElementById("quantidade").textContent =
        quantidadeTotal;
}

// Removendo produtos
function removerCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);

    atualizarCarrinho();
}

// Mostrando ou escondendo o carrinho
function mostrarCarrinho() {
    const carrinhoElement = document.getElementById("carrinho");

    if (carrinhoElement.style.display === "block") {
        carrinhoElement.style.display = "none";
    } else {
        carrinhoElement.style.display = "block";

        carrinhoElement.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// Finalizando a compra
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let total = carrinho.reduce((soma, item) => {
        return soma + item.preco * item.quantidade;
    }, 0);

    alert(
        "Compra realizada com sucesso!\n" +
        "Valor total: " +
        total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })
    );

    carrinho = [];

    atualizarCarrinho();

    document.getElementById("carrinho").style.display = "none";
}

// Iniciando a loja
carregarProdutos();
