
const sapatos = [
    {
        id: 1,
        nome: "Tênis Sport Red",
        categoria: "esportivo",
        preco: 199.90,
        tamanhos: [35, 36, 37, 38, 39, 40, 41, 42],
        imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        descricao: "Tênis esportivo moderno e confortável."
    },
    {
        id: 2,
        nome: "Salto Elegance",
        categoria: "feminino",
        preco: 249.90,
        tamanhos: [34, 35, 36, 37, 38, 39],
        imagem: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
        descricao: "Elegância e sofisticação para seus momentos."
    },
    {
        id: 3,
        nome: "Tênis Urban",
        categoria: "casual",
        preco: 179.90,
        tamanhos: [36, 37, 38, 39, 40, 41, 42, 43],
        imagem: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        descricao: "Estilo casual para o dia a dia."
    },
    {
        id: 4,
        nome: "Classic Shoes",
        categoria: "masculino",
        preco: 289.90,
        tamanhos: [38, 39, 40, 41, 42, 43, 44],
        imagem: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500",
        descricao: "Sapato clássico com acabamento elegante."
    }
];

let carrinho = JSON.parse(
    localStorage.getItem("stepCarrinho") || "[]"
);

let favoritos = [];
let desconto = 0;

// FORMATAÇÃO DE PREÇO
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS
function mostrarSapatos(lista = sapatos) {
    const area = document.getElementById("listaSapatos");

    if (!area) return;

    area.innerHTML = lista.map(sapato => `
        <div class="produto">

            <img src="${sapato.imagem}" alt="${sapato.nome}">

            <h3>${sapato.nome}</h3>

            <p>${sapato.categoria}</p>

            <h4>${formatarPreco(sapato.preco)}</h4>

            <button onclick="verDetalhes(${sapato.id})">
                Ver detalhes
            </button>

            <button onclick="favoritar(${sapato.id})">
                ${favoritos.includes(sapato.id) ? "❤️" : "♡"}
            </button>

        </div>
    `).join("");
}

// PESQUISAR SAPATOS
function pesquisarSapatos() {
    const texto = document.getElementById("pesquisa")
        .value.toLowerCase();

    const resultado = sapatos.filter(sapato =>
        sapato.nome.toLowerCase().includes(texto)
    );

    mostrarSapatos(resultado);
}

// FILTRAR CATEGORIAS
function filtrarCategoria(categoria) {
    const resultado = categoria === "todos"
        ? sapatos
        : sapatos.filter(s => s.categoria === categoria);

    mostrarSapatos(resultado);
}

// FAVORITOS
function favoritar(id) {
    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(item => item !== id);
    } else {
        favoritos.push(id);
    }

    mostrarSapatos();
}

// DETALHES DO PRODUTO
function verDetalhes(id) {
    const sapato = sapatos.find(s => s.id === id);

    const area = document.getElementById("detalhes");

    area.innerHTML = `
        <img src="${sapato.imagem}"
             alt="${sapato.nome}"
             width="200">

        <h2>${sapato.nome}</h2>

        <p>${sapato.descricao}</p>

        <h3>${formatarPreco(sapato.preco)}</h3>

        <label>Escolha o tamanho:</label>

        <select id="tamanhoSelecionado">
            ${sapato.tamanhos.map(tamanho =>
                `<option value="${tamanho}">${tamanho}</option>`
            ).join("")}
        </select>

        <br><br>

        <button onclick="comprar(${sapato.id})">
            Adicionar ao carrinho
        </button>
    `;

    document.getElementById("modalDetalhes")
        .style.display = "flex";
}

// ADICIONAR AO CARRINHO
function comprar(id) {
    const sapato = sapatos.find(s => s.id === id);

    const tamanho = document.getElementById("tamanhoSelecionado").value;

    const existente = carrinho.find(item =>
        item.id === id && item.tamanho === tamanho
    );

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            id: sapato.id,
            nome: sapato.nome,
            preco: sapato.preco,
            imagem: sapato.imagem,
            tamanho: tamanho,
            quantidade: 1
        });
    }

    salvarCarrinho();
    atualizarCarrinho();

    fecharDetalhes();

    alert("Produto adicionado ao carrinho!");
}

// SALVAR CARRINHO
function salvarCarrinho() {
    localStorage.setItem(
        "stepCarrinho",
        JSON.stringify(carrinho)
    );
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    const area = document.getElementById("itensCarrinho");

    const contador = document.getElementById("contadorCarrinho");

    const totalElemento = document.getElementById("totalCarrinho");

    if (!area) return;

    let total = 0;
    let quantidade = 0;

    area.innerHTML = carrinho.map(item => {

        total += item.preco * item.quantidade;
        quantidade += item.quantidade;

        return `
            <div class="item-carrinho">

                <img src="${item.imagem}" width="60">

                <div>
                    <strong>${item.nome}</strong>
                    <p>Tamanho: ${item.tamanho}</p>
                    <p>Quantidade: ${item.quantidade}</p>
                    <p>${formatarPreco(item.preco)}</p>
                </div>

                <button onclick="remover(${item.id}, '${item.tamanho}')">
                    Remover
                </button>

            </div>
        `;
    }).join("");

    total = total * (1 - desconto);

    contador.textContent = quantidade;
    totalElemento.textContent = formatarPreco(total);
}

// REMOVER PRODUTO
function remover(id, tamanho) {
    carrinho = carrinho.filter(item =>
        !(item.id === id && item.tamanho === tamanho)
    );

    salvarCarrinho();
    atualizarCarrinho();
}

// CUPOM DE DESCONTO
function aplicarCupom() {
    const codigo = document.getElementById("cupom")
        .value.trim().toUpperCase();

    if (codigo === "STEP10") {
        desconto = 0.10;
        alert("Você ganhou 10% de desconto!");
    } else {
        desconto = 0;
        alert("Cupom inválido!");
    }

    atualizarCarrinho();
}

// ABRIR CARRINHO
function abrirCarrinho() {
    document.getElementById("modalCarrinho")
        .style.display = "flex";
}

// FECHAR CARRINHO
function fecharCarrinho() {
    document.getElementById("modalCarrinho")
        .style.display = "none";
}

// FECHAR DETALHES
function fecharDetalhes() {
    document.getElementById("modalDetalhes")
        .style.display = "none";
}

// FINALIZAR PEDIDO
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Seu pedido está preparado! Integre um sistema de pagamento para concluir a compra.");
}

// INICIALIZAR
mostrarSapatos();
atualizarCarrinho();
