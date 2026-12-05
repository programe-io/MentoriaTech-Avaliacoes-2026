
let produtos = [];

function cadastrarProduto() {
    const codigo = Number(document.getElementById("codigo").value);
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (
        !Number.isInteger(codigo) || codigo <= 0 ||
        descricao === "" ||
        !Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isFinite(valor) || valor < 0 ||
        document.getElementById("valor").value === ""
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    if (produtos.some(p => p.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    const produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);

    listarProdutos();

    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";
}

function listarProdutos() {
    const tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach(produto => {
        tabela.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
                <td>
                    <button class="editar"
                        onclick="alterarValor(${produto.codigo})">
                        Alterar Valor
                    </button>

                    <button class="editar"
                        onclick="alterarQuantidade(${produto.codigo})">
                        Alterar Quantidade
                    </button>
                </td>
            </tr>
        `;
    });
}

function alterarValor(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);

    const novoValor = prompt("Digite o novo valor do produto:");

    if (novoValor === null || novoValor.trim() === "") return;

    const valor = Number(novoValor);

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Valor inválido!");
        return;
    }

    produto.valor = valor;

    listarProdutos();

    alert("Valor atualizado com sucesso!");
}

function alterarQuantidade(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);

    const novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") return;

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Quantidade inválida!");
        return;
    }

    produto.quantidade = quantidade;

    listarProdutos();

    alert("Quantidade atualizada com sucesso!");
}
