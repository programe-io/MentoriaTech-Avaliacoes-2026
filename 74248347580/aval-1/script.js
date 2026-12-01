
// Carrega os produtos salvos no navegador
let produtos = JSON.parse(
    localStorage.getItem("estoque")
) || [];

// Salvar produtos
function salvar() {
    localStorage.setItem(
        "estoque",
        JSON.stringify(produtos)
    );
}

// Cadastrar produto
function cadastrarProduto() {

    let codigo = document.getElementById("codigo").value.trim();
    let descricao = document.getElementById("descricao").value.trim();
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (
        !codigo ||
        !descricao ||
        document.getElementById("quantidade").value === "" ||
        document.getElementById("valor").value === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    if (
        !Number.isFinite(quantidade) ||
        !Number.isInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isFinite(valor) ||
        valor < 0
    ) {
        alert("Informe valores válidos!");
        return;
    }

    // Verifica se o código já existe
    if (produtos.some(p => p.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    let produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);

    salvar();
    listarProdutos();

    // Limpar campos
    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";

    alert("Produto cadastrado com sucesso!");
}

// Listar produtos
function listarProdutos() {

    let lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach((produto, indice) => {

        let total = produto.quantidade * produto.valor;

        lista.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
                <td>R$ ${total.toFixed(2)}</td>

                <td>
                    <button class="alterar"
                        onclick="alterarValor(${indice})">
                        Valor
                    </button>

                    <button class="alterar"
                        onclick="alterarQuantidade(${indice})">
                        Quantidade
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

// Alterar valor
function alterarValor(indice) {

    let novoValor = prompt("Digite o novo valor:");

    if (novoValor === null || novoValor.trim() === "") {
        return;
    }

    novoValor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produtos[indice].valor = novoValor;

    salvar();
    listarProdutos();

    alert("Valor atualizado com sucesso!");
}

// Alterar quantidade
function alterarQuantidade(indice) {

    let novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") {
        return;
    }

    novaQuantidade = Number(novaQuantidade);

    if (
        !Number.isInteger(novaQuantidade) ||
        novaQuantidade < 0
    ) {
        alert("Digite uma quantidade válida!");
        return;
    }

    produtos[indice].quantidade = novaQuantidade;

    salvar();
    listarProdutos();

    alert("Quantidade atualizada com sucesso!");
}

// Excluir produto
function excluirProduto(indice) {

    let confirmar = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (confirmar) {
        produtos.splice(indice, 1);

        salvar();
        listarProdutos();
    }
}

// Atualizar resumo do estoque
function atualizarResumo() {

    let quantidadeTotal = produtos.length;

    let valorTotal = produtos.reduce(
        (total, produto) => {
            return total +
                (produto.quantidade * produto.valor);
        }, 0
    );

    document.getElementById("totalProdutos").textContent =
        quantidadeTotal;

    document.getElementById("valorEstoque").textContent =
        valorTotal.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
}

// Mostrar produtos ao abrir a página
listarProdutos();
