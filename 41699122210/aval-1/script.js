
let produtos = JSON.parse(
    localStorage.getItem("produtos")
) || [];

// Salvar produtos
function salvarProdutos() {
    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );
}

// Cadastrar produto
function cadastrarProduto() {

    const nome = document
        .getElementById("nome").value.trim();

    const quantidadeTexto = document
        .getElementById("quantidade").value;

    const precoTexto = document
        .getElementById("preco").value;

    const quantidade = Number(quantidadeTexto);
    const preco = Number(precoTexto);

    if (
        nome === "" ||
        quantidadeTexto === "" ||
        precoTexto === "" ||
        !Number.isInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isFinite(preco) ||
        preco <= 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const produto = {
        id: Date.now(),
        nome: nome,
        quantidade: quantidade,
        preco: preco
    };

    produtos.push(produto);

    salvarProdutos();
    listarProdutos();

    document.getElementById("nome").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";

    alert("Produto cadastrado com sucesso!");
}

// Listar produtos
function listarProdutos() {

    const lista = document.getElementById("listaProdutos");

    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    lista.innerHTML = "";

    produtos
        .filter(produto =>
            produto.nome.toLowerCase().includes(pesquisa)
        )
        .forEach(produto => {

            const linha = document.createElement("tr");

            const nome = document.createElement("td");
            nome.textContent = produto.nome;

            const quantidade = document.createElement("td");
            quantidade.textContent = produto.quantidade;

            if (produto.quantidade <= 5) {
                quantidade.classList.add("baixo");
            }

            const preco = document.createElement("td");
            preco.textContent =
                "R$ " + produto.preco.toFixed(2);

            const acoes = document.createElement("td");

            const editar = document.createElement("button");
            editar.textContent = "Editar";
            editar.className = "editar";

            editar.onclick = function() {
                editarProduto(produto.id);
            };

            const excluir = document.createElement("button");
            excluir.textContent = "Excluir";
            excluir.className = "excluir";

            excluir.onclick = function() {
                excluirProduto(produto.id);
            };

            acoes.appendChild(editar);
            acoes.appendChild(excluir);

            linha.appendChild(nome);
            linha.appendChild(quantidade);
            linha.appendChild(preco);
            linha.appendChild(acoes);

            lista.appendChild(linha);
        });

    atualizarResumo();
}

// Editar produto
function editarProduto(id) {

    const produto = produtos.find(p => p.id === id);

    if (!produto) return;

    const novoNome = prompt(
        "Novo nome do produto:",
        produto.nome
    );

    if (novoNome === null) return;

    if (novoNome.trim() === "") {
        alert("Nome inválido!");
        return;
    }

    const novaQuantidade = prompt(
        "Nova quantidade:",
        produto.quantidade
    );

    if (novaQuantidade === null) return;

    const quantidade = Number(novaQuantidade);

    if (
        novaQuantidade.trim() === "" ||
        !Number.isInteger(quantidade) ||
        quantidade < 0
    ) {
        alert("Quantidade inválida!");
        return;
    }

    produto.nome = novoNome.trim();
    produto.quantidade = quantidade;

    salvarProdutos();
    listarProdutos();

    alert("Produto atualizado!");
}

// Excluir produto
function excluirProduto(id) {

    const confirmar = confirm(
        "Deseja excluir este produto?"
    );

    if (!confirmar) return;

    produtos = produtos.filter(
        produto => produto.id !== id
    );

    salvarProdutos();
    listarProdutos();
}

// Atualizar indicadores
function atualizarResumo() {

    document.getElementById("totalProdutos")
        .textContent = produtos.length;

    const baixo = produtos.filter(
        produto => produto.quantidade <= 5
    ).length;

    document.getElementById("estoqueBaixo")
        .textContent = baixo;
}

// Inicializar sistema
listarProdutos();
