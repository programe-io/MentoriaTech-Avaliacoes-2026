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
}

function listarProdutos() {
    let lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach(produto => {
        lista.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
            </tr>
        `;
    });
}

function atualizarValor(codigoProduto, novoValor) {
    if (novoValor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero");
    }

    const produto = produtos.find(
        prod => prod.codigo === codigoProduto
    );

    if (produto) {
        produto.valor = novoValor;
    } else {
        throw new Error("Produto não encontrado");
    }
}

function atualizarQuantidade(codigoProduto, novaQuantidade) {
    if (novaQuantidade < 1) {
        throw new Error("Quantidade deve ser maior que zero");
    }

    const produto = produtos.find(
        prod => prod.codigo === codigoProduto
    );

    if (produto) {
        produto.quantidade += novaQuantidade;
    } else {
        throw new Error("Produto não encontrado");
    }
}

function cadastrar() {
    try {
        let descricao = document.getElementById("descricao").value;
        let quantidade = Number(document.getElementById("quantidade").value);
        let valor = Number(document.getElementById("valor").value);

        cadastrarProduto(descricao, quantidade, valor);

        listarProdutos();

        document.getElementById("mensagem").innerText =
            "Produto cadastrado com sucesso!";

    } catch (erro) {
        document.getElementById("mensagem").innerText = erro.message;
    }
}

function atualizarPreco() {
    try {
        let codigo = Number(document.getElementById("codigo").value);
        let valor = Number(document.getElementById("novoValor").value);

        atualizarValor(codigo, valor);

        listarProdutos();

        document.getElementById("mensagem").innerText =
            "Valor atualizado com sucesso!";

    } catch (erro) {
        document.getElementById("mensagem").innerText = erro.message;
    }
}

function atualizarEstoque() {
    try {
        let codigo = Number(document.getElementById("codigo").value);
        let quantidade = Number(document.getElementById("novaQuantidade").value);

        atualizarQuantidade(codigo, quantidade);

        listarProdutos();

        document.getElementById("mensagem").innerText =
            "Quantidade atualizada com sucesso!";

    } catch (erro) {
        document.getElementById("mensagem").innerText = erro.message;
    }
}

listarProdutos();