1
/* ==========================================
   URBAN SHOES - JAVASCRIPT COMPLETO
   ========================================== */


/* ==========================================
   1. FILTRAR PRODUTOS POR CATEGORIA
   ========================================== */

function filtrarCategoria(categoria) {
    const produtos = document.querySelectorAll(".produto");

    produtos.forEach(produto => {
        if (
            categoria === "todos" ||
            produto.dataset.categoria === categoria
        ) {
            produto.style.display = "";
        } else {
            produto.style.display = "none";
        }
    });
}


/* ==========================================
   2. PESQUISAR PRODUTOS
   ========================================== */

function pesquisarProdutos() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    const produtos = document.querySelectorAll(".produto");

    produtos.forEach(produto => {
        const nome = produto
            .querySelector("h3")
            .textContent
            .toLowerCase();

        produto.style.display = nome.includes(pesquisa)
            ? ""
            : "none";
    });
}


/* ==========================================
   3. SISTEMA DE FAVORITOS
   ========================================== */

function favoritar(botao) {
    const produto = botao.closest(".produto");

    if (produto.classList.contains("favoritado")) {
        produto.classList.remove("favoritado");

        botao.textContent = "♡ Favoritar";
    } else {
        produto.classList.add("favoritado");

        botao.textContent = "♥ Favoritado";
    }
}


/* ==========================================
   4. ORDENAR PRODUTOS POR PREÇO
   ========================================== */

function ordenarProdutos() {
    const catalogo = document.querySelector(".catalogo");

    const produtos = Array.from(
        catalogo.querySelectorAll(".produto")
    );

    const ordem = document.getElementById("ordenacao").value;

    produtos.sort((a, b) => {
        const precoA = Number(a.dataset.preco);
        const precoB = Number(b.dataset.preco);

        if (ordem === "menor") {
            return precoA - precoB;
        }

        if (ordem === "maior") {
            return precoB - precoA;
        }

        return 0;
    });

    produtos.forEach(produto => {
        catalogo.appendChild(produto);
    });
}


/* ==========================================
   5. ABAS DE INFORMAÇÕES DOS PRODUTOS
   ========================================== */

function abrirAba(aba) {
    const conteudos = document.querySelectorAll(".conteudo-aba");

    conteudos.forEach(conteudo => {
        conteudo.style.display = "none";
    });

    const selecionada = document.getElementById(aba);

    if (selecionada) {
        selecionada.style.display = "block";
    }
}


/* ==========================================
   6. CARRINHO DE COMPRAS
   ========================================== */

let carrinho = [];


function adicionarCarrinho(nome, preco) {
    carrinho.push({
        nome: nome,
        preco: Number(preco)
    });

    atualizarCarrinho();
}


function removerCarrinho(index) {
    carrinho.splice(index, 1);

    atualizarCarrinho();
}


function atualizarCarrinho() {
    const itens = document.getElementById("itensCarrinho");
    const quantidade = document.getElementById("quantidade");
    const total = document.getElementById("total");

    quantidade.textContent = carrinho.length;

    if (carrinho.length === 0) {
        itens.innerHTML = "<p>Seu carrinho está vazio.</p>";
    } else {
        itens.innerHTML = carrinho.map((produto, index) => `
            <p>
                ${produto.nome} -
                ${produto.preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                })}

                <button onclick="removerCarrinho(${index})">
                    Remover
                </button>
            </p>
        `).join("");
    }

    const valorTotal = carrinho.reduce(
        (soma, produto) => soma + produto.preco,
        0
    );

    total.textContent = "Total: " +
        valorTotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}


/* ==========================================
   7. INICIALIZAÇÃO DO SITE
   ========================================== */

document.addEventListener("DOMContentLoaded", function() {

    // Inicializa o carrinho
    atualizarCarrinho();

    // Abre a primeira aba de informações, se existir
    const primeiraAba = document.querySelector(".conteudo-aba");

    if (primeiraAba) {
        primeiraAba.style.display = "block";
    }

});

$0