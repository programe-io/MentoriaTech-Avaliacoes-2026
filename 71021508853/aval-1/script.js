
let produtos = [];

function validarProduto(descricao, quantidade, valor) {
    if (descricao.length < 5) {
        throw new Error("Descrição deve ter no mínimo cinco caracteres");
    }

    if (quantidade < 1) {
        throw new Error("Quantidade deve ser maior que zero");
    }

    if (valor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero");
    }
}

function cadastrarProduto(descricao, quantidade, valor) {
    validarProduto(descricao, quantidade, valor);

    let novoProduto = {
        codigo: produtos.length + 1,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(novoProduto);
    listarProdutos();
}

function listarProdutos() {
    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach(produto => {
        lista.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
                <td class="acoes">
                    <button onclick="atualizarValor(${produto.codigo})">
                        Alterar valor
                    </button>
                    <button onclick="atualizarQuantidade(${produto.codigo})">
                        Adicionar quantidade
                    </button>
                </td>
            </tr>
        `;
    });
}

function atualizarValor(codigoProduto) {
    const produto = produtos.find(prod => prod.codigo === codigoProduto);

    if (!produto) {
        alert("Produto não encontrado");
        return;
    }

    const novoValor = Number(prompt("Digite o novo valor:"));

    if (isNaN(novoValor) || novoValor < 0) {
        alert("Valor inválido");
        return;
    }

    produto.valor = novoValor;
    listarProdutos();
}

function atualizarQuantidade(codigoProduto) {
    const produto = produtos.find(prod => prod.codigo === codigoProduto);

    if (!produto) {
        alert("Produto não encontrado");
        return;
    }

    const novaQuantidade = Number(prompt("Digite a quantidade que deseja adicionar:"));

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 1) {
        alert("Quantidade inválida");
        return;
    }

    produto.quantidade += novaQuantidade;
    listarProdutos();
}

document.getElementById("formProduto").addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricao").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    try {
        cadastrarProduto(descricao, quantidade, valor);

        document.getElementById("formProduto").reset();

    } catch (erro) {
        alert(erro.message);
    }
});
