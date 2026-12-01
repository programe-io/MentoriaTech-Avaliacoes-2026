let produtos = JSON.parse(
    localStorage.getItem("produtos")
) || [];

function salvar() {
    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );
}

function adicionarProduto() {
    const nome = document.getElementById("nome").value.trim();
    const quantidade = Number(
        document.getElementById("quantidade").value
    );
    const preco = Number(
        document.getElementById("preco").value
    );

    if (!nome || !Number.isInteger(quantidade) ||
        quantidade < 1 || !Number.isFinite(preco) || preco < 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    produtos.push({
        nome,
        quantidade,
        preco
    });

    salvar();
    listarProdutos();

    document.getElementById("nome").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";
}

function listarProdutos() {
    const lista = document.getElementById("listaProdutos");
    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    lista.innerHTML = "";

    const encontrados = produtos
        .map((produto, indice) => ({ produto, indice }))
        .filter(item =>
            item.produto.nome.toLowerCase().includes(pesquisa)
        );

    encontrados.forEach(({ produto, indice }) => {
        const status = produto.quantidade <= 5
            ? "Estoque baixo"
            : "Normal";

        const classe = produto.quantidade <= 5
            ? "baixo"
            : "normal";

        lista.innerHTML += `
            <tr>
                <td>${escaparHTML(produto.nome)}</td>
                <td>${produto.quantidade}</td>
                <td>${produto.preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                })}</td>
                <td class="status ${classe}">${status}</td>
                <td>
                    <button onclick="editarProduto(${indice})">
                        Editar
                    </button>
                    <button class="excluir"
                        onclick="excluirProduto(${indice})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });

    atualizarResumo();
}

function escaparHTML(texto) {
    return texto.replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

function editarProduto(indice) {
    const produto = produtos[indice];

    const novaQuantidade = prompt(
        "Digite a nova quantidade:",
        produto.quantidade
    );

    if (novaQuantidade === null) return;

    if (!/^\d+$/.test(novaQuantidade) ||
        Number(novaQuantidade) < 0) {
        alert("Digite uma quantidade válida!");
        return;
    }

    produto.quantidade = Number(novaQuantidade);

    salvar();
    listarProdutos();
}

function excluirProduto(indice) {
    if (confirm("Deseja excluir este produto?")) {
        produtos.splice(indice, 1);
        salvar();
        listarProdutos();
    }
}

function atualizarResumo() {
    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalItens").textContent =
        produtos.reduce(
            (total, produto) => total + produto.quantidade, 0
        );

    document.getElementById("estoqueBaixo").textContent =
        produtos.filter(
            produto => produto.quantidade <= 5
        ).length;
}

listarProdutos();