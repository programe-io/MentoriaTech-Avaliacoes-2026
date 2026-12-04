
const STORAGE_KEY = "mentoriasTechEstoque";

let produtos = carregarProdutos();
let produtoMovimentacao = null;

const form = document.getElementById("productForm");
const tabela = document.getElementById("inventoryBody");
const search = document.getElementById("search");
const filterStatus = document.getElementById("filterStatus");

function carregarProdutos() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function salvarProdutos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(produtos));
}

function moeda(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

function mostrarMensagem(texto) {
    const toast = document.getElementById("toast");

    toast.textContent = texto;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// DETERMINAR SITUAÇÃO DO ESTOQUE

function situacao(produto) {
    if (produto.quantidade === 0) return "zerado";

    if (produto.quantidade <= produto.minimo) return "baixo";

    return "normal";
}

// ATUALIZAR PAINEL

function atualizarDashboard() {
    const totalProdutos = produtos.length;

    const totalUnidades = produtos.reduce(
        (total, p) => total + p.quantidade, 0
    );

    const estoqueBaixo = produtos.filter(
        p => situacao(p) === "baixo" ||
             situacao(p) === "zerado"
    ).length;

    const valorEstoque = produtos.reduce(
        (total, p) => total + p.quantidade * p.preco, 0
    );

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalUnidades").textContent =
        totalUnidades;

    document.getElementById("estoqueBaixo").textContent =
        estoqueBaixo;

    document.getElementById("valorEstoque").textContent =
        moeda(valorEstoque);
}

// MOSTRAR PRODUTOS

function renderizarProdutos() {
    const pesquisa = search.value.toLowerCase();
    const filtro = filterStatus.value;

    const filtrados = produtos.filter(produto => {
        const correspondePesquisa =
            produto.nome.toLowerCase().includes(pesquisa) ||
            produto.codigo.toLowerCase().includes(pesquisa) ||
            produto.categoria.toLowerCase().includes(pesquisa);

        const correspondeFiltro =
            filtro === "todos" || situacao(produto) === filtro;

        return correspondePesquisa && correspondeFiltro;
    });

    tabela.innerHTML = filtrados.map(produto => {
        const status = situacao(produto);

        const nomeStatus = {
            normal: "Normal",
            baixo: "Estoque baixo",
            zerado: "Zerado"
        };

        return `
            <tr>
                <td>${escapar(produto.codigo)}</td>
                <td>${escapar(produto.nome)}</td>
                <td>${escapar(produto.categoria)}</td>
                <td>${produto.quantidade}</td>
                <td>${moeda(produto.preco)}</td>
                <td>
                    <span class="status ${status}">
                        ${nomeStatus[status]}
                    </span>
                </td>
                <td>
                    <div class="action-buttons">

                        <button class="edit-button"
                            data-action="editar"
                            data-id="${produto.id}">
                            Editar
                        </button>

                        <button class="movement-button"
                            data-action="movimentar"
                            data-id="${produto.id}">
                            +/- Estoque
                        </button>

                        <button class="delete-button"
                            data-action="excluir"
                            data-id="${produto.id}">
                            Excluir
                        </button>

                    </div>
                </td>
            </tr>
        `;
    }).join("");

    document.getElementById("emptyMessage").hidden =
        filtrados.length > 0;

    atualizarDashboard();
}

// CADASTRAR E EDITAR PRODUTOS

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("productId").value;

    const produto = {
        id: id || String(Date.now()),

        nome: document.getElementById("nome").value.trim(),

        codigo: document.getElementById("codigo")
            .value.trim(),

        categoria: document.getElementById("categoria")
            .value.trim(),

        quantidade: Number(
            document.getElementById("quantidade").value
        ),

        minimo: Number(
            document.getElementById("minimo").value
        ),

        preco: Number(
            document.getElementById("preco").value
        )
    };

    if (
        !produto.nome ||
        !produto.codigo ||
        !produto.categoria ||
        !Number.isInteger(produto.quantidade) ||
        !Number.isInteger(produto.minimo) ||
        produto.quantidade < 0 ||
        produto.minimo < 0 ||
        !Number.isFinite(produto.preco) ||
        produto.preco < 0
    ) {
        mostrarMensagem("Verifique os dados informados.");
        return;
    }

    const codigoExistente = produtos.some(p =>
        p.codigo.toLowerCase() === produto.codigo.toLowerCase()
        && p.id !== produto.id
    );

    if (codigoExistente) {
        mostrarMensagem("Esse código já está cadastrado.");
        return;
    }

    if (id) {
        produtos = produtos.map(p =>
            p.id === id ? produto : p
        );

        mostrarMensagem("Produto atualizado!");
    } else {
        produtos.push(produto);
        mostrarMensagem("Produto cadastrado!");
    }

    salvarProdutos();
    form.reset();

    document.getElementById("productId").value = "";
    document.getElementById("minimo").value = 5;

    document.getElementById("saveButton").textContent =
        "Cadastrar Produto";

    document.getElementById("cancelEdit").hidden = true;

    renderizarProdutos();
});

// EDITAR E EXCLUIR PRODUTOS

tabela.addEventListener("click", function(event) {
    const botao = event.target.closest("button[data-action]");

    if (!botao) return;

    const id = botao.dataset.id;

    const produto = produtos.find(p => p.id === id);

    if (!produto) return;

    const acao = botao.dataset.action;

    if (acao === "editar") {
        document.getElementById("productId").value =
            produto.id;

        document.getElementById("nome").value =
            produto.nome;

        document.getElementById("codigo").value =
            produto.codigo;

        document.getElementById("categoria").value =
            produto.categoria;

        document.getElementById("quantidade").value =
            produto.quantidade;

        document.getElementById("minimo").value =
            produto.minimo;

        document.getElementById("preco").value =
            produto.preco;

        document.getElementById("saveButton").textContent =
            "Salvar Alterações";

        document.getElementById("cancelEdit").hidden = false;

        document.getElementById("cadastro").scrollIntoView({
            behavior: "smooth"
        });
    }

    if (acao === "excluir") {
        const confirmar = confirm(
            `Deseja excluir o produto ${produto.nome}?`
        );

        if (confirmar) {
            produtos = produtos.filter(p => p.id !== id);

            salvarProdutos();
            renderizarProdutos();

            mostrarMensagem("Produto excluído!");
        }
    }

    if (acao === "movimentar") {
        abrirModal(produto);
    }
});

// CANCELAR EDIÇÃO

document.getElementById("cancelEdit").addEventListener(
    "click", function() {
        form.reset();

        document.getElementById("productId").value = "";
        document.getElementById("minimo").value = 5;

        document.getElementById("saveButton").textContent =
            "Cadastrar Produto";

        this.hidden = true;
    }
);

// MOVIMENTAÇÃO DE ESTOQUE

function abrirModal(produto) {
    produtoMovimentacao = produto.id;

    document.getElementById("movementProduct").textContent =
        `Produto: ${produto.nome} | Estoque atual: ${produto.quantidade}`;

    document.getElementById("movementQuantity").value = "";

    document.getElementById("movementModal").hidden = false;
}

function fecharModal() {
    document.getElementById("movementModal").hidden = true;
    produtoMovimentacao = null;
}

document.getElementById("closeModal").addEventListener(
    "click", fecharModal
);

document.getElementById("movementForm").addEventListener(
    "submit", function(event) {
        event.preventDefault();

        const produto = produtos.find(
            p => p.id === produtoMovimentacao
        );

        if (!produto) return;

        const tipo = document.getElementById("movementType").value;

        const quantidade = Number(
            document.getElementById("movementQuantity").value
        );

        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            mostrarMensagem("Informe uma quantidade válida.");
            return;
        }

        if (tipo === "entrada") {
            produto.quantidade += quantidade;
        } else {
            if (quantidade > produto.quantidade) {
                mostrarMensagem("Estoque insuficiente!");
                return;
            }

            produto.quantidade -= quantidade;
        }

        salvarProdutos();
        renderizarProdutos();
        fecharModal();

        mostrarMensagem("Estoque atualizado!");
    }
);

// PESQUISA E FILTRO

search.addEventListener("input", renderizarProdutos);

filterStatus.addEventListener("change", renderizarProdutos);

// INICIALIZAÇÃO DO SISTEMA

renderizarProdutos();
