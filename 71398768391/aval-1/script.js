
let produtos = [];

function validarProduto(descricao, quantidade, valor) {
    if (typeof descricao !== "string" || descricao.trim().length < 5) {
        throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        throw new Error("Quantidade deve ser maior que zero");
    }

    if (!Number.isFinite(valor) || valor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero");
    }
}

function cadastrarProduto(descricao, quantidade, valor) {
    validarProduto(descricao, quantidade, valor);

    let novoProduto = {
        codigo: produtos.length + 1,
        descricao: descricao.trim(),
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(novoProduto);
    listarProdutos();
}

function listarProdutos() {
    const tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach((produto) => {
        tabela.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
                <td>
                    <button class="btn-atualizar"
                        onclick="atualizarValor(${produto.codigo})">
                        Atualizar valor
                    </button>
                </td>
            </tr>
        `;
    });
}

function atualizarValor(codigoProduto) {
    const produto = produtos.find(
        (prod) => prod.codigo === codigoProduto
    );

    if (!produto) {
        alert("Produto não encontrado");
        return;
    }

    const novoValor = Number(
        prompt("Digite o novo valor do produto:")
    );

    if (novoValor === null || !Number.isFinite(novoValor) || novoValor < 0) {
        alert("Digite um valor válido, maior ou igual a zero.");
        return;
    }

    produto.valor = novoValor;
    listarProdutos();

    alert("Valor atualizado com sucesso!");
}

document.getElementById("formProduto").addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricao").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    try {
        cadastrarProduto(descricao, quantidade, valor);

        document.getElementById("formProduto").reset();

        alert("Produto cadastrado com sucesso!");

    } catch (erro) {
        alert(erro.message);
    }
});
