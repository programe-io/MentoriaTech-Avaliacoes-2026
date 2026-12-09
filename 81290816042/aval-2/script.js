
const produtos = [
    {
        id: 1,
        nome: "X-Burger",
        descricao: "Pão, hambúrguer, queijo e molho especial.",
        preco: 15.00,
        imagem: "🍔",
        categoria: "lanches"
    },
    {
        id: 2,
        nome: "X-Bacon",
        descricao: "Hambúrguer, queijo e bacon crocante.",
        preco: 20.00,
        imagem: "🍔",
        categoria: "lanches"
    },
    {
        id: 3,
        nome: "Batata frita",
        descricao: "Porção de batatas crocantes.",
        preco: 12.00,
        imagem: "🍟",
        categoria: "lanches"
    },
    {
        id: 4,
        nome: "Refrigerante",
        descricao: "Refrigerante gelado de 350 ml.",
        preco: 6.00,
        imagem: "🥤",
        categoria: "bebidas"
    },
    {
        id: 5,
        nome: "Milk-shake",
        descricao: "Milk-shake cremoso de chocolate.",
        preco: 14.00,
        imagem: "🥛",
        categoria: "bebidas"
    },
    {
        id: 6,
        nome: "Sorvete",
        descricao: "Sorvete com cobertura de chocolate.",
        preco: 10.00,
        imagem: "🍦",
        categoria: "sobremesas"
    },
    {
        id: 7,
        nome: "Donut",
        descricao: "Donut com cobertura e confeitos.",
        preco: 8.00,
        imagem: "🍩",
        categoria: "sobremesas"
    },
    {
        id: 8,
        nome: "Combo Especial",
        descricao: "Hambúrguer, batata e refrigerante.",
        preco: 29.90,
        imagem: "🍔🍟🥤",
        categoria: "combos"
    }
];

let pedido = [];
let categoriaAtual = "todos";

function dinheiro(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarProdutos() {
    const area = document.getElementById("produtos");

    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase().trim();

    area.innerHTML = "";

    const filtrados = produtos.filter(produto => {
        const categoriaCorreta =
            categoriaAtual === "todos" ||
            produto.categoria === categoriaAtual;

        const nomeCorreto =
            produto.nome.toLowerCase().includes(pesquisa);

        return categoriaCorreta && nomeCorreto;
    });

    if (filtrados.length === 0) {
        area.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    filtrados.forEach(produto => {
        area.innerHTML += `
            <div class="produto">

                <div class="imagem">
                    ${produto.imagem}
                </div>

                <h3>${produto.nome}</h3>

                <p class="descricao">
                    ${produto.descricao}
                </p>

                <p class="preco">
                    ${dinheiro(produto.preco)}
                </p>

                <button onclick="adicionar(${produto.id})">
                    Adicionar ao pedido
                </button>

            </div>
        `;
    });
}

function filtrar(categoria) {
    categoriaAtual = categoria;
    mostrarProdutos();
}

function adicionar(id) {
    const produto = produtos.find(p => p.id === id);
    const existente = pedido.find(p => p.id === id);

    if (existente) {
        existente.quantidade++;
    } else {
        pedido.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarPedido();

    document.getElementById("mensagem").textContent =
        produto.nome + " adicionado ao pedido!";
}

function atualizarPedido() {
    const area = document.getElementById("itensPedido");

    area.innerHTML = "";

    let total = 0;

    if (pedido.length === 0) {
        area.innerHTML = "<p>Seu pedido está vazio.</p>";
    }

    pedido.forEach(produto => {
        const subtotal = produto.preco * produto.quantidade;

        total += subtotal;

        area.innerHTML += `
            <div class="item">

                <div>
                    <strong>${produto.nome}</strong>
                    <p>${dinheiro(subtotal)}</p>
                </div>

                <div class="controles">

                    <button onclick="diminuir(${produto.id})">
                        -
                    </button>

                    <span>${produto.quantidade}</span>

                    <button onclick="adicionar(${produto.id})">
                        +
                    </button>

                    <button onclick="remover(${produto.id})">
                        Excluir
                    </button>

                </div>

            </div>
        `;
    });

    document.getElementById("total").textContent =
        dinheiro(total);
}

function diminuir(id) {
    const produto = pedido.find(p => p.id === id);

    if (produto) {
        produto.quantidade--;

        if (produto.quantidade <= 0) {
            pedido = pedido.filter(p => p.id !== id);
        }
    }

    atualizarPedido();
    document.getElementById("mensagem").textContent = "";
}

function remover(id) {
    pedido = pedido.filter(p => p.id !== id);

    atualizarPedido();
    document.getElementById("mensagem").textContent = "";
}

function limparPedido() {
    pedido = [];

    atualizarPedido();

    document.getElementById("mensagem").textContent =
        "Pedido removido!";
}

function finalizarPedido() {
    if (pedido.length === 0) {
        alert("Adicione algum produto ao pedido!");
        return;
    }

    const total = pedido.reduce((soma, produto) => {
        return soma + produto.preco * produto.quantidade;
    }, 0);

    alert(
        "Pedido simulado com sucesso!\n" +
        "Valor total: " + dinheiro(total)
    );

    pedido = [];
    atualizarPedido();

    document.getElementById("mensagem").textContent =
        "Pedido demonstrativo finalizado!";
}

mostrarProdutos();
atualizarPedido();
