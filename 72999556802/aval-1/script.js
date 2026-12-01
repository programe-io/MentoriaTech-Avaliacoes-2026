
let produtos = [];

function cadastrarProduto() {

    let nome = document.getElementById("nome").value.trim();

    let quantidade = Number(
        document.getElementById("quantidade").value
    );

    let preco = Number(
        document.getElementById("preco").value
    );

    if (nome === "" || 
        document.getElementById("quantidade").value === "" ||
        document.getElementById("preco").value === "") {

        alert("Preencha todos os campos!");
        return;
    }

    if (!Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isFinite(preco) || preco < 0) {

        alert("Informe uma quantidade inteira e valores válidos!");
        return;
    }

    let produtoExistente = produtos.find(
        produto => produto.nome.toLowerCase() === nome.toLowerCase()
    );

    if (produtoExistente) {
        alert("Esse produto já está cadastrado!");
        return;
    }

    let produto = {
        nome: nome,
        quantidade: quantidade,
        preco: preco
    };

    produtos.push(produto);

    alert("Produto cadastrado com sucesso!");

    document.getElementById("nome").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";

    mostrarProdutos();
}

function mostrarProdutos() {

    let lista = document.getElementById("listaProdutos");

    let pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    lista.innerHTML = "";

    produtos.forEach((produto, index) => {

        if (produto.nome.toLowerCase().includes(pesquisa)) {

            let linha = document.createElement("tr");

            linha.innerHTML = `
                <td>${produto.nome}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.preco.toFixed(2)}</td>
                <td>
                    <button onclick="adicionarQuantidade(${index})">
                        +
                    </button>

                    <button onclick="retirarQuantidade(${index})">
                        -
                    </button>

                    <button class="excluir"
                        onclick="excluirProduto(${index})">
                        Excluir
                    </button>
                </td>
            `;

            lista.appendChild(linha);
        }
    });

    atualizarResumo();
}

function adicionarQuantidade(index) {

    let quantidade = Number(
        prompt("Quantas unidades deseja adicionar?")
    );

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Digite uma quantidade inteira maior que zero!");
        return;
    }

    produtos[index].quantidade += quantidade;

    mostrarProdutos();
}

function retirarQuantidade(index) {

    let quantidade = Number(
        prompt("Quantas unidades deseja retirar?")
    );

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Digite uma quantidade inteira maior que zero!");
        return;
    }

    if (quantidade > produtos[index].quantidade) {
        alert("Estoque insuficiente!");
        return;
    }

    produtos[index].quantidade -= quantidade;

    mostrarProdutos();
}

function excluirProduto(index) {

    let confirmar = confirm(
        "Deseja excluir este produto?"
    );

    if (confirmar) {
        produtos.splice(index, 1);
        mostrarProdutos();
    }
}

function atualizarResumo() {

    let totalProdutos = produtos.length;

    let totalQuantidade = 0;
    let valorTotal = 0;

    produtos.forEach(produto => {

        totalQuantidade += produto.quantidade;

        valorTotal += produto.quantidade * produto.preco;

    });

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalQuantidade").textContent =
        totalQuantidade;

    document.getElementById("valorTotal").textContent =
        valorTotal.toFixed(2);
}

mostrarProdutos();
