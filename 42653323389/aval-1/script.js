
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

let indiceEdicao = null;

const formulario = document.getElementById("formProduto");
const listaProdutos = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function renderizarProdutos(lista = produtos) {
    listaProdutos.innerHTML = "";

    lista.forEach((produto) => {
        const linha = document.createElement("tr");

        const colunaNome = document.createElement("td");
        colunaNome.textContent = produto.nome;

        const colunaCategoria = document.createElement("td");
        colunaCategoria.textContent = produto.categoria;

        const colunaQuantidade = document.createElement("td");
        colunaQuantidade.textContent = produto.quantidade;

        const colunaPreco = document.createElement("td");
        colunaPreco.textContent = Number(produto.preco).toLocaleString(
            "pt-BR",
            { style: "currency", currency: "BRL" }
        );

        const colunaAcoes = document.createElement("td");
        colunaAcoes.className = "acoes";

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn-editar";
        btnEditar.addEventListener("click", () => editarProduto(produto.id));

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "btn-excluir";
        btnExcluir.addEventListener("click", () => excluirProduto(produto.id));

        colunaAcoes.append(btnEditar, btnExcluir);

        linha.append(
            colunaNome,
            colunaCategoria,
            colunaQuantidade,
            colunaPreco,
            colunaAcoes
        );

        listaProdutos.appendChild(linha);
    });
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    if (!nome || !categoria || quantidade < 0 || preco < 0 ||
        !Number.isFinite(quantidade) || !Number.isFinite(preco)) {
        alert("Preencha os campos corretamente!");
        return;
    }

    const produto = {
        id: indiceEdicao !== null
            ? produtos[indiceEdicao].id
            : Date.now(),
        nome,
        categoria,
        quantidade,
        preco
    };

    if (indiceEdicao !== null) {
        produtos[indiceEdicao] = produto;
        indiceEdicao = null;
        document.getElementById("btnSalvar").textContent =
            "Cadastrar Produto";
    } else {
        produtos.push(produto);
    }

    salvarDados();
    renderizarProdutos();
    formulario.reset();
});

function editarProduto(id) {
    const indice = produtos.findIndex(produto => produto.id === id);

    if (indice === -1) return;

    const produto = produtos[indice];

    document.getElementById("nome").value = produto.nome;
    document.getElementById("categoria").value = produto.categoria;
    document.getElementById("quantidade").value = produto.quantidade;
    document.getElementById("preco").value = produto.preco;

    indiceEdicao = indice;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";
}

function excluirProduto(id) {
    const confirmar = confirm("Deseja excluir este produto?");

    if (!confirmar) return;

    produtos = produtos.filter(produto => produto.id !== id);

    if (indiceEdicao !== null) {
        indiceEdicao = null;
        formulario.reset();
        document.getElementById("btnSalvar").textContent =
            "Cadastrar Produto";
    }

    salvarDados();
    renderizarProdutos();
}

pesquisa.addEventListener("input", function() {
    const termo = pesquisa.value.toLowerCase();

    const resultado = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo) ||
        produto.categoria.toLowerCase().includes(termo)
    );

    renderizarProdutos(resultado);
});

renderizarProdutos();
