
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

// Cadastrar produto
document.getElementById("formProduto").addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
    const descricao = document.getElementById("descricao").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    // Verificar se o código já existe
    if (produtos.some(produto => produto.codigo === codigo)) {
        alert("Este código já está cadastrado!");
        return;
    }

    const produto = {
        codigo,
        descricao,
        quantidade,
        valor
    };

    produtos.push(produto);

    salvarProdutos();

    this.reset();

    alert("Produto cadastrado com sucesso!");
});

// Salvar no localStorage
function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
    listarProdutos();
}

// Listar produtos
function listarProdutos() {
    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach((produto, index) => {
        lista.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>

                <td>
                    <div class="acoes">
                        <button class="btn-editar"
                            onclick="alterarValor(${index})">
                            Alterar Valor
                        </button>

                        <button class="btn-editar"
                            onclick="alterarQuantidade(${index})">
                            Alterar Quantidade
                        </button>

                        <button class="btn-excluir"
                            onclick="excluirProduto(${index})">
                            Excluir
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
}

// Alterar valor do produto
function alterarValor(index) {
    let novoValor = prompt("Digite o novo valor do produto:");

    if (novoValor === null || novoValor.trim() === "") {
        return;
    }

    novoValor = Number(novoValor);

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produtos[index].valor = novoValor;

    salvarProdutos();

    alert("Valor alterado com sucesso!");
}

// Alterar quantidade do produto
function alterarQuantidade(index) {
    let novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") {
        return;
    }

    novaQuantidade = Number(novaQuantidade);

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Digite uma quantidade válida!");
        return;
    }

    produtos[index].quantidade = novaQuantidade;

    salvarProdutos();

    alert("Quantidade alterada com sucesso!");
}

// Excluir produto
function excluirProduto(index) {
    if (confirm("Deseja realmente excluir este produto?")) {
        produtos.splice(index, 1);

        salvarProdutos();

        alert("Produto excluído com sucesso!");
    }
}

// Mostrar produtos ao abrir a página
listarProdutos();
