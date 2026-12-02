
let produtos = JSON.parse(
    localStorage.getItem("produtos")
) || [];

const formulario = document.getElementById("formProduto");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const categoria = document.getElementById("categoria").value;
    const quantidade = Number(
        document.getElementById("quantidade").value
    );
    const preco = Number(
        document.getElementById("preco").value
    );

    const produto = {
        id: Date.now(),
        nome,
        categoria,
        quantidade,
        preco
    };

    produtos.push(produto);

    salvarProdutos();
    atualizarTabela();

    formulario.reset();

    alert("Produto cadastrado com sucesso!");
});

function salvarProdutos() {
    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );
}

function atualizarTabela(filtro = "") {

    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(
            filtro.toLowerCase()
        )
    );

    filtrados.forEach(produto => {

        const linha = document.createElement("tr");

        const classe = produto.quantidade <= 5
            ? "baixo"
            : "";

        linha.innerHTML = `
            <td>${escaparHTML(produto.nome)}</td>
            <td>${escaparHTML(produto.categoria)}</td>
            <td class="${classe}">
                ${produto.quantidade}
            </td>
            <td>
                ${produto.preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                })}
            </td>
            <td>
                <button class="editar"
                    onclick="editarProduto(${produto.id})">
                    Editar
                </button>

                <button class="excluir"
                    onclick="excluirProduto(${produto.id})">
                    Excluir
                </button>
            </td>
        `;

        lista.appendChild(linha);
    });

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("estoqueBaixo").textContent =
        produtos.filter(p => p.quantidade <= 5).length;
}

function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

function excluirProduto(id) {

    if (confirm("Deseja realmente excluir este produto?")) {

        produtos = produtos.filter(
            produto => produto.id !== id
        );

        salvarProdutos();
        atualizarTabela();
    }
}

function editarProduto(id) {

    const produto = produtos.find(p => p.id === id);

    const novoNome = prompt(
        "Nome do produto:", produto.nome
    );

    if (novoNome === null || novoNome.trim() === "") return;

    const novaQuantidade = prompt(
        "Quantidade:", produto.quantidade
    );

    if (novaQuantidade === null ||
        novaQuantidade.trim() === "" ||
        !Number.isInteger(Number(novaQuantidade)) ||
        Number(novaQuantidade) < 0) {
        alert("Quantidade inválida!");
        return;
    }

    const novoPreco = prompt(
        "Preço:", produto.preco
    );

    if (novoPreco === null ||
        novoPreco.trim() === "" ||
        !Number.isFinite(Number(novoPreco)) ||
        Number(novoPreco) < 0) {
        alert("Preço inválido!");
        return;
    }

    produto.nome = novoNome.trim();
    produto.quantidade = Number(novaQuantidade);
    produto.preco = Number(novoPreco);

    salvarProdutos();
    atualizarTabela();

    alert("Produto atualizado!");
}

document.getElementById("pesquisa")
    .addEventListener("input", function() {
        atualizarTabela(this.value);
    });

atualizarTabela();
