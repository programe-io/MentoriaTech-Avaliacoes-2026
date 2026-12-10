
// LISTA DE PRODUTOS

const produtos = [

    {
        id: 1,
        nome: "Cajuína Piauiense",
        categoria: "Bebidas",
        descricao: "Bebida tradicional de caju, doce e refrescante.",
        preco: 12.00,
        imagem: "https://images.unsplash.com/photo-1543255006-d6395b6f1171?w=600"
    },

    {
        id: 2,
        nome: "Castanha de Caju",
        categoria: "Comidas",
        descricao: "Castanhas selecionadas, crocantes e saborosas.",
        preco: 25.00,
        imagem: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=600"
    },

    {
        id: 3,
        nome: "Paçoca de Carne de Sol",
        categoria: "Comidas",
        descricao: "Uma verdadeira tradição da culinária piauiense.",
        preco: 28.00,
        imagem: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
    },

    {
        id: 4,
        nome: "Doce de Buriti",
        categoria: "Doces",
        descricao: "Doce regional com o sabor característico do buriti.",
        preco: 18.00,
        imagem: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600"
    },

    {
        id: 5,
        nome: "Rapadura Artesanal",
        categoria: "Doces",
        descricao: "Doce tradicional produzido a partir da cana-de-açúcar.",
        preco: 10.00,
        imagem: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
    },

    {
        id: 6,
        nome: "Mel de Abelha",
        categoria: "Comidas",
        descricao: "Mel regional, ideal para acompanhar suas refeições.",
        preco: 22.00,
        imagem: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=600"
    },

    {
        id: 7,
        nome: "Farinha de Puba",
        categoria: "Comidas",
        descricao: "Ingrediente tradicional da culinária nordestina.",
        preco: 9.00,
        imagem: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=600"
    },

    {
        id: 8,
        nome: "Artesanato de Cerâmica",
        categoria: "Artesanato",
        descricao: "Peça decorativa inspirada na cultura regional.",
        preco: 45.00,
        imagem: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600"
    }

];

// CARRINHO

let carrinho = [];

// FORMATAR PREÇOS

function moeda(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}

// MOSTRAR PRODUTOS

function mostrarProdutos(categoria = "Todos") {

    const lista = document.getElementById("lista-produtos");

    const filtrados = categoria === "Todos"
        ? produtos
        : produtos.filter(p => p.categoria === categoria);

    lista.innerHTML = filtrados.map(p => `

        <article class="card">

            <img src="${p.imagem}"
                 alt="${p.nome}"
                 loading="lazy">

            <div class="card-info">

                <h3>${p.nome}</h3>

                <p>${p.descricao}</p>

                <div class="preco">
                    ${moeda(p.preco)}
                </div>

                <button onclick="adicionar(${p.id})">
                    Adicionar ao carrinho
                </button>

            </div>

        </article>

    `).join("");

}

// FILTRAR CATEGORIAS

function filtrar(categoria, botao) {

    document.querySelectorAll(".categorias button")
        .forEach(b => b.classList.remove("ativo"));

    botao.classList.add("ativo");

    mostrarProdutos(categoria);

}

// ADICIONAR AO CARRINHO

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

    alert(produto.nome + " adicionado ao carrinho!");

}

// ATUALIZAR CARRINHO

function atualizarCarrinho() {

    const quantidade = carrinho.reduce(
        (soma, item) => soma + item.quantidade,
        0
    );

    document.getElementById("quantidade").textContent = quantidade;

    const lista = document.getElementById("itens-carrinho");

    lista.innerHTML = carrinho.length

        ? carrinho.map(item => `

            <div class="item-carrinho">

                <div>
                    <strong>${item.nome}</strong><br>
                    ${item.quantidade} x ${moeda(item.preco)}
                </div>

                <button onclick="remover(${item.id})">
                    Remover
                </button>

            </div>

        `).join("")

        : "<p>Seu carrinho está vazio.</p>";

    const total = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    document.getElementById("total").textContent =
        "Total: " + moeda(total);

}

// REMOVER PRODUTO

function remover(id) {

    carrinho = carrinho.filter(item => item.id !== id);

    atualizarCarrinho();

}

// ABRIR CARRINHO

function abrirCarrinho() {

    document.getElementById("modal").style.display = "flex";

}

// FECHAR CARRINHO

function fecharCarrinho() {

    document.getElementById("modal").style.display = "none";

}

// FINALIZAR PEDIDO PELO WHATSAPP

function finalizarPedido() {

    if (carrinho.length === 0) {

        alert("Adicione produtos antes de finalizar!");

        return;

    }

    // SUBSTITUA PELO NÚMERO REAL DA LOJA
    const telefone = "5586999999999";

    let mensagem = "Olá! Gostaria de fazer um pedido:\n\n";

    carrinho.forEach(item => {

        mensagem += `• ${item.nome} - ${item.quantidade} unidade(s)\n`;

    });

    const total = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    mensagem += `\nTotal: ${moeda(total)}`;

    mensagem += "\n\nAguardo confirmação do pedido!";

    const url = "https://wa.me/" + telefone +
        "?text=" + encodeURIComponent(mensagem);

    window.open(url, "_blank");

}

// INICIALIZAR LOJA

mostrarProdutos();

atualizarCarrinho();
