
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

function cadastrarProduto() {

    try {
        let descricao = document.getElementById("descricao").value;
        let quantidade = Number(document.getElementById("quantidade").value);
        let valor = Number(document.getElementById("valor").value);

        validarProduto(descricao, quantidade, valor);

        let novoProduto = {
            codigo: produtos.length + 1,
            descricao: descricao,
            quantidade: quantidade,
            valor: valor
        };

        produtos.push(novoProduto);

        listarProdutos();

        document.getElementById("descricao").value = "";
        document.getElementById("quantidade").value = "";
        document.getElementById("valor").value = "";

        mostrarMensagem("Produto cadastrado com sucesso!");

    } catch (erro) {
        mostrarMensagem(erro.message);
    }
}

function listarProdutos() {

    let tabela = document.getElementById("tabelaProdutos");

    tabela.innerHTML = "";

    produtos.forEach(produto => {

        tabela.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
            </tr>
        `;

    });
}

function atualizarValor() {

    try {
        let codigo = Number(document.getElementById("codigoValor").value);
        let campoValor = document.getElementById("novoValor");

        if (campoValor.value === "" || Number(campoValor.value) < 0) {
            throw new Error("Valor deve ser maior ou igual a zero");
        }

        let novoValor = Number(campoValor.value);

        const produto = produtos.find(prod => prod.codigo === codigo);

        if (!produto) {
            throw new Error("Produto não encontrado");
        }

        produto.valor = novoValor;

        listarProdutos();

        mostrarMensagem("Valor atualizado com sucesso!");

    } catch (erro) {
        mostrarMensagem(erro.message);
    }
}

function atualizarQuantidade() {

    try {
        let codigo = Number(document.getElementById("codigoQuantidade").value);
        let novaQuantidade = Number(document.getElementById("novaQuantidade").value);

        if (novaQuantidade < 1) {
            throw new Error("Quantidade deve ser maior que zero");
        }

        const produto = produtos.find(prod => prod.codigo === codigo);

        if (produto) {
            produto.quantidade += novaQuantidade;
        } else {
            throw new Error("Produto não encontrado");
        }

        listarProdutos();

        mostrarMensagem("Quantidade atualizada com sucesso!");

    } catch (erro) {
        mostrarMensagem(erro.message);
    }
}

function mostrarMensagem(texto) {
    document.getElementById("mensagem").textContent = texto;
}

function cadastrarProdutoInicial(descricao, quantidade, valor) {

    validarProduto(descricao, quantidade, valor);

    let novoProduto = {
        codigo: produtos.length + 1,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(novoProduto);
}

// Produtos iniciais

cadastrarProdutoInicial("Cadeira Gamer", 12, 699.00);
cadastrarProdutoInicial("Mouse Logi", 38, 99.00);

listarProdutos();
