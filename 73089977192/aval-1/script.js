let produtos = JSON.parse(
    localStorage.getItem("produtos")
) || [];

const form = document.getElementById("produtoForm");

function salvarDados() {
    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );
}

function atualizarDashboard() {

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    const unidades = produtos.reduce(
        (total, produto) => total + produto.quantidade, 0
    );

    document.getElementById("totalUnidades").textContent =
        unidades;

    const baixos = produtos.filter(
        produto => produto.quantidade <= produto.minimo
    ).length;

    document.getElementById("estoqueBaixo").textContent =
        baixos;

    const valor = produtos.reduce(
        (total, produto) =>
            total + produto.quantidade * produto.preco,
        0
    );

    document.getElementById("valorEstoque").textContent =
        valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

function listarProdutos(filtro = "") {

    const tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(filtro.toLowerCase())
    );

    filtrados.forEach(produto => {

        const status =
            produto.quantidade <= produto.minimo
                ? "Estoque baixo"
                : "Disponível";

        const classe =
            produto.quantidade <= produto.minimo
                ? "status-baixo"
                : "status-ok";

        const linha = document.createElement("tr");

        const criarCelula = (conteudo, classe = "") => {
            const td = document.createElement("td");
            td.textContent = conteudo;

            if (classe) td.className = classe;

            return td;
        };

        linha.appendChild(criarCelula(produto.nome));
        linha.appendChild(criarCelula(produto.categoria));
        linha.appendChild(criarCelula(produto.quantidade));
        linha.appendChild(criarCelula(
            produto.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
        ));

        linha.appendChild(criarCelula(status, classe));

        const acoes = document.createElement("td");

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "btn-editar";

        editar.addEventListener("click", () => {
            editarProduto(produto.id);
        });

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn-excluir";

        excluir.addEventListener("click", () => {
            excluirProduto(produto.id);
        });

        acoes.appendChild(editar);
        acoes.appendChild(excluir);

        linha.appendChild(acoes);

        tabela.appendChild(linha);

    });

    atualizarDashboard();
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("produtoId").value;

    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();

    const quantidade = Number(
        document.getElementById("quantidade").value
    );

    const preco = Number(
        document.getElementById("preco").value
    );

    const minimo = Number(
        document.getElementById("minimo").value
    );

    if (
        !nome ||
        !categoria ||
        !Number.isInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isFinite(preco) ||
        preco < 0 ||
        !Number.isInteger(minimo) ||
        minimo < 0
    ) {
        alert("Preencha os campos corretamente!");
        return;
    }

    if (id) {

        const indice = produtos.findIndex(
            produto => produto.id === Number(id)
        );

        if (indice !== -1) {

            produtos[indice] = {
                id: Number(id),
                nome,
                categoria,
                quantidade,
                preco,
                minimo
            };

        }

    } else {

        const novoProduto = {
            id: Date.now(),
            nome,
            categoria,
            quantidade,
            preco,
            minimo
        };

        produtos.push(novoProduto);

    }

    salvarDados();

    form.reset();

    document.getElementById("produtoId").value = "";

    document.getElementById("btnSalvar").textContent =
        "Cadastrar Produto";

    listarProdutos();

});

function editarProduto(id) {

    const produto = produtos.find(
        item => item.id === id
    );

    if (!produto) return;

    document.getElementById("produtoId").value = produto.id;
    document.getElementById("nome").value = produto.nome;
    document.getElementById("categoria").value = produto.categoria;
    document.getElementById("quantidade").value = produto.quantidade;
    document.getElementById("preco").value = produto.preco;
    document.getElementById("minimo").value = produto.minimo;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function excluirProduto(id) {

    const confirmar = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (!confirmar) return;

    produtos = produtos.filter(
        produto => produto.id !== id
    );

    salvarDados();

    listarProdutos();

}

document.getElementById("pesquisa").addEventListener(
    "input",
    function() {
        listarProdutos(this.value);
    }
);

// Inicialização do sistema
listarProdutos();
