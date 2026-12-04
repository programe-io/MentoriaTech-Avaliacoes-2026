
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const form = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function atualizarDashboard() {
    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalUnidades").textContent =
        produtos.reduce((total, produto) =>
            total + produto.quantidade, 0);

    document.getElementById("estoqueBaixo").textContent =
        produtos.filter(produto =>
            produto.quantidade <= 5).length;
}

function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

function renderizarProdutos(filtro = "") {
    lista.innerHTML = "";

    const filtrados = produtos
        .map((produto, indice) => ({ produto, indice }))
        .filter(({ produto }) =>
            produto.nome.toLowerCase().includes(filtro.toLowerCase()) ||
            produto.codigo.toLowerCase().includes(filtro.toLowerCase())
        );

    filtrados.forEach(({ produto, indice }) => {
        const status = produto.quantidade <= 5
            ? '<span class="status baixo">Estoque baixo</span>'
            : '<span class="status disponivel">Disponível</span>';

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${escaparHTML(produto.nome)}</td>
            <td>${escaparHTML(produto.codigo)}</td>
            <td>${escaparHTML(produto.categoria)}</td>
            <td>${produto.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}</td>
            <td>${produto.quantidade}</td>
            <td>${status}</td>
            <td>
                <button class="editar"
                    onclick="editarProduto(${indice})">
                    Editar
                </button>

                <button class="excluir"
                    onclick="excluirProduto(${indice})">
                    Excluir
                </button>
            </td>
        `;

        lista.appendChild(linha);
    });

    if (filtrados.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 7;
        celula.textContent = "Nenhum produto encontrado.";
        celula.style.textAlign = "center";

        linha.appendChild(celula);
        lista.appendChild(linha);
    }

    atualizarDashboard();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const codigo = document.getElementById("codigo").value.trim();
    const categoria = document.getElementById("categoria").value.trim();

    const preco = Number(document.getElementById("preco").value);
    const quantidade = Number(document.getElementById("quantidade").value);

    const indice = document.getElementById("indice").value;

    if (!nome || !codigo || !categoria ||
        !Number.isFinite(preco) || preco < 0 ||
        !Number.isInteger(quantidade) || quantidade < 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const codigoExistente = produtos.some((produto, i) =>
        produto.codigo.toLowerCase() === codigo.toLowerCase() &&
        String(i) !== indice
    );

    if (codigoExistente) {
        alert("Já existe um produto com esse código!");
        return;
    }

    const produto = {
        nome,
        codigo,
        categoria,
        preco,
        quantidade
    };

    if (indice === "") {
        produtos.push(produto);
        alert("Produto cadastrado com sucesso!");
    } else {
        produtos[Number(indice)] = produto;
        alert("Produto atualizado com sucesso!");
    }

    salvarDados();
    form.reset();

    document.getElementById("indice").value = "";
    document.getElementById("tituloFormulario").textContent =
        "Cadastrar Produto";
    document.getElementById("btnSalvar").textContent =
        "Cadastrar Produto";

    renderizarProdutos(pesquisa.value);
});

function editarProduto(indice) {
    const produto = produtos[indice];

    document.getElementById("nome").value = produto.nome;
    document.getElementById("codigo").value = produto.codigo;
    document.getElementById("categoria").value = produto.categoria;
    document.getElementById("preco").value = produto.preco;
    document.getElementById("quantidade").value = produto.quantidade;

    document.getElementById("indice").value = indice;

    document.getElementById("tituloFormulario").textContent =
        "Editar Produto";

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function excluirProduto(indice) {
    const confirmar = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (confirmar) {
        produtos.splice(indice, 1);

        salvarDados();
        renderizarProdutos(pesquisa.value);

        alert("Produto excluído com sucesso!");
    }
}

pesquisa.addEventListener("input", function() {
    renderizarProdutos(this.value);
});

// Inicialização do sistema
renderizarProdutos();
