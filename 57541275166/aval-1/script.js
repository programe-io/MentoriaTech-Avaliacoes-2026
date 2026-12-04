let produtos = [];



function validarProduto(descricao, quantidade, valor) {

    if (typeof descricao !== "string" || descricao.trim().length < 5) {
        throw new Error("Descrição deve ter no mínimo cinco caracteres.");
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        throw new Error("Quantidade deve ser maior que zero.");
    }

    if (typeof valor !== "number" || !Number.isFinite(valor) || valor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero.");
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

    console.log("Produto cadastrado com sucesso!");
}


function listarProdutos() {

    console.log("\n===== LISTA DE PRODUTOS =====");

    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }

    console.log(produtos);
}



function atualizarValor(codigoProduto, novoValor) {

    if (typeof novoValor !== "number" ||
        !Number.isFinite(novoValor) || novoValor < 0) {
        throw new Error("Valor inválido.");
    }

    const produto = produtos.find(prod =>
        prod.codigo === codigoProduto
    );

    if (!produto) {
        throw new Error("Produto não encontrado.");
    }

    produto.valor = novoValor;

    console.log("Valor atualizado com sucesso!");
}



function atualizarQuantidade(codigoProduto, novaQuantidade) {

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 1) {
        throw new Error("Quantidade inválida.");
    }

    const produto = produtos.find(prod =>
        prod.codigo === codigoProduto
    );

    if (!produto) {
        throw new Error("Produto não encontrado.");
    }

    produto.quantidade += novaQuantidade;

    console.log("Quantidade atualizada com sucesso!");
}



function calcularEstoque() {

    let total = 0;

    produtos.forEach(produto => {
        total += produto.quantidade * produto.valor;
    });

    console.log("Valor total do estoque: R$ " + total.toFixed(2));

    return total;
}


try {

    console.log("===== CADASTRANDO PRODUTOS =====");

    cadastrarProduto("Teclado", 10, 89.90);
    cadastrarProduto("Mouse", 15, 49.90);
    cadastrarProduto("Monitor", 5, 799.90);

    console.log("\n===== PRODUTOS CADASTRADOS =====");

    listarProdutos();

    console.log("\n===== ATUALIZANDO VALOR =====");

    atualizarValor(2, 59.90);

    console.log("\n===== ATUALIZANDO QUANTIDADE =====");

    atualizarQuantidade(1, 5);

    console.log("\n===== CADASTRANDO IMPRESSORA =====");

    cadastrarProduto("Impressora", 8, 450.00);

    console.log("\n===== ATUALIZANDO PREÇO =====");

    atualizarValor(4, 500.00);

    console.log("\n===== ADICIONANDO QUANTIDADE =====");

    atualizarQuantidade(4, 2);

    console.log("\n===== ESTOQUE FINAL =====");

    listarProdutos();

    console.log("\n===== VALOR TOTAL DO ESTOQUE =====");

    calcularEstoque();

    

    const resultado = document.createElement("pre");

    resultado.textContent =
        "PROJETO CRUD E ESTOQUE EM JAVASCRIPT\n\n" +
        produtos.map(produto =>
            "Código: " + produto.codigo +
            " | Produto: " + produto.descricao +
            " | Quantidade: " + produto.quantidade +
            " | Valor: R$ " + produto.valor.toFixed(2)
        ).join("\n") +
        "\n\nValor total do estoque: R$ " +
        calcularEstoque().toFixed(2);

    document.body.appendChild(resultado);

} catch (erro) {

    console.log("ERRO: " + erro.message);

}