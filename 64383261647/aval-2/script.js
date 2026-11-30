
const perfumes = [
    {
        id: 1,
        nome: "Royal Essence",
        categoria: "feminino",
        preco: 189.90,
        imagem: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
        descricao: "Uma fragrância elegante e sofisticada."
    },
    {
        id: 2,
        nome: "Black Intense",
        categoria: "masculino",
        preco: 219.90,
        imagem: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500",
        descricao: "Uma fragrância marcante e intensa."
    },
    {
        id: 3,
        nome: "Golden Luxury",
        categoria: "unissex",
        preco: 249.90,
        imagem: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500",
        descricao: "Elegância e personalidade em cada detalhe."
    },
    {
        id: 4,
        nome: "Elegant Rose",
        categoria: "feminino",
        preco: 159.90,
        imagem: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=500",
        descricao: "Uma fragrância delicada e envolvente."
    }
];

let carrinho = JSON.parse(
    localStorage.getItem("carrinhoLuxe") || "[]"
);

let favoritos = [];
let desconto = 0;

function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// EXIBIR PRODUTOS
function mostrarProdutos(lista = perfumes) {
    const area = document.getElementById("listaPerfumes");

    if (!area) return;

    area.innerHTML = lista.map(perfume => `
        <div class="produto">
            <img src="${perfume.imagem}" alt="${perfume.nome}">

            <h3>${perfume.nome}</h3>

            <p>${perfume.categoria}</p>

            <h4>${moeda(perfume.preco)}</h4>

            <button onclick="adicionar(${perfume.id})">
                Comprar
            </button>

            <button onclick="favoritar(${perfume.id})">
                ${favoritos.includes(perfume.id) ? "❤️" : "♡"}
            </button>

            <button onclick="detalhes(${perfume.id})">
                Detalhes
            </button>
        </div>
    `).join("");
}

// ADICIONAR AO CARRINHO
function adicionar(id) {
    const perfume = perfumes.find(p => p.id === id);

    const item = carrinho.find(p => p.id === id);

    if (item) {
        item.quantidade++;
    } else {
        carrinho.push({
            ...perfume,
            quantidade: 1
        });
    }

    salvarCarrinho();
    atualizarCarrinho();

    alert(perfume.nome + " adicionado ao carrinho!");
}

// SALVAR CARRINHO
function salvarCarrinho() {
    localStorage.setItem(
        "carrinhoLuxe",
        JSON.stringify(carrinho)
    );
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    const area = document.getElementById("itensCarrinho");
    const contador = document.getElementById("contadorCarrinho");
    const totalElemento = document.getElementById("valorTotal");

    if (!area) return;

    let total = 0;
    let quantidadeTotal = 0;

    area.innerHTML = carrinho.map(item => {
        total += item.preco * item.quantidade;
        quantidadeTotal += item.quantidade;

        return `
            <div class="item-carrinho">
                <img src="${item.imagem}" width="55">

                <div>
                    <strong>${item.nome}</strong>
                    <p>${moeda(item.preco)}</p>
                    <p>Quantidade: ${item.quantidade}</p>
                </div>

                <button onclick="remover(${item.id})">
                    Remover
                </button>
            </div>
        `;
    }).join("");

    total *= (1 - desconto);

    if (contador) contador.textContent = quantidadeTotal;

    if (totalElemento) {
        totalElemento.textContent = moeda(total);
    }
}

// REMOVER PRODUTO
function remover(id) {
    carrinho = carrinho.filter(p => p.id !== id);

    salvarCarrinho();
    atualizarCarrinho();
}

// FAVORITOS
function favoritar(id) {
    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(p => p !== id);
    } else {
        favoritos.push(id);
    }

    mostrarProdutos();
}

// PESQUISA
function pesquisar() {
    const texto = document.getElementById("pesquisa")
        .value.toLowerCase();

    const resultado = perfumes.filter(p =>
        p.nome.toLowerCase().includes(texto)
    );

    mostrarProdutos(resultado);
}

// FILTRAR CATEGORIA
function filtrar(categoria) {
    if (categoria === "todos") {
        mostrarProdutos();
        return;
    }

    const resultado = perfumes.filter(p =>
        p.categoria === categoria
    );

    mostrarProdutos(resultado);
}

// DETALHES
function detalhes(id) {
    const perfume = perfumes.find(p => p.id === id);

    document.getElementById("conteudoDetalhes").innerHTML = `
        <img src="${perfume.imagem}" width="200">

        <h2>${perfume.nome}</h2>

        <p>${perfume.descricao}</p>

        <h3>${moeda(perfume.preco)}</h3>

        <button onclick="adicionar(${perfume.id})">
            Adicionar ao carrinho
        </button>
    `;

    document.getElementById("modalDetalhes").style.display = "flex";
}

// CUPOM
function aplicarCupom() {
    const codigo = document.getElementById("cupom")
        .value.trim().toUpperCase();

    if (codigo === "LUXE10") {
        desconto = 0.10;
        alert("Desconto de 10% aplicado!");
    } else {
        desconto = 0;
        alert("Cupom inválido!");
    }

    atualizarCarrinho();
}

// ABRIR E FECHAR CARRINHO
function abrirCarrinho() {
    document.getElementById("modalCarrinho").style.display = "flex";
}

function fecharCarrinho() {
    document.getElementById("modalCarrinho").style.display = "none";
}

// FECHAR DETALHES
function fecharDetalhes() {
    document.getElementById("modalDetalhes").style.display = "none";
}

// FINALIZAR PEDIDO
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Pedido preparado! Integre um meio de pagamento para concluir a compra.");
}

// INICIALIZAÇÃO
mostrarProdutos();
atualizarCarrinho();
