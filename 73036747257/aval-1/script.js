// Array para armazenar os produtos
let produtos = [];

// Cadastrar produto
function cadastrarProduto() {

    let codigo = document.getElementById("codigo").value;
    let descricao = document.getElementById("descricao").value;
    let quantidade = document.getElementById("quantidade").value;
    let valor = document.getElementById("valor").value;

    if (codigo === "" || descricao.trim() === "" ||
        quantidade === "" || valor === "") {

        alert("Preencha todos os campos!");
        return;
    }

    codigo = Number(codigo);
    quantidade = Number(quantidade);
    valor = Number(valor);

    if (!Number.isInteger(codigo) || codigo <= 0 ||
        !Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isFinite(valor) || valor < 0) {

        alert("Informe dados válidos!");
        return;
    }

    // Verificar se o código já existe
    let existe = produtos.some(p => p.codigo === codigo);

    if (existe) {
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

    alert("Produto cadastrado com sucesso!");

    limparCampos();
    listarProdutos();
}

// Listar produtos
function listarProdutos() {

    let tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach(function(produto, indice) {

        tabela.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>

                <td class="acoes">

                    <button class="editar"
                        onclick="alterarValor(${indice})">
                        Alterar Valor
                    </button>

                    <button class="editar"
                        onclick="alterarQuantidade(${indice})">
                        Alterar Quantidade
                    </button>

                    <button class="excluir"
                        onclick="excluirProduto(${indice})">
                        Excluir
                    </button>

                </td>
            </tr>
        `;

    });
}

// Alterar valor do produto
function alterarValor(indice) {

    let novoValor = prompt("Digite o novo valor:");

    if (novoValor === null || novoValor.trim() === "") {
        return;
    }

    novoValor = Number(novoValor);

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produtos[indice].valor = novoValor;

    alert("Valor alterado com sucesso!");

    listarProdutos();
}

// Alterar quantidade do produto
function alterarQuantidade(indice) {

    let novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") {
        return;
    }

    novaQuantidade = Number(novaQuantidade);

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Digite uma quantidade válida!");
        return;
    }

    produtos[indice].quantidade = novaQuantidade;

    alert("Quantidade alterada com sucesso!");

    listarProdutos();
}

// Excluir produto
function excluirProduto(indice) {

    let confirmar = confirm("Deseja realmente excluir este produto?");

    if (confirmar) {

        produtos.splice(indice, 1);

        listarProdutos();

        alert("Produto excluído com sucesso!");
    }
}

// Limpar campos
function limparCampos() {

    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";

}