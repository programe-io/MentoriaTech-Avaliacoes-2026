
let produtos = [];

// Validar produto
function validarProduto(descricao, quantidade, valor) {
    if (typeof descricao !== "string" || descricao.trim().length < 5) {
        throw new Error("Descrição deve ter, no mínimo, cinco caracteres.");
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        throw new Error("Quantidade deve ser maior que zero.");
    }

    if (typeof valor !== "number" || isNaN(valor) || valor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero.");
    }
}

// Cadastrar produto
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
    return novoProduto;
}

// Listar produtos
function listarProdutos() {
    console.log("Lista de produtos:");

    produtos.forEach((produto) => {
        console.log(
            `Código: ${produto.codigo} | 
            Descrição: ${produto.descricao} | 
            Quantidade: ${produto.quantidade} | 
            Valor: R$ ${produto.valor.toFixed(2)}`
        );
    });

    return produtos;
}

// Atualizar valor do produto
function atualizarValor(codigoProduto, novoValor) {
    if (typeof novoValor !== "number" || isNaN(novoValor) || novoValor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero.");
    }

    const produto = produtos.find(
        (prod) => prod.codigo === codigoProduto
    );

    if (produto) {
        produto.valor = novoValor;
        console.log("Valor atualizado com sucesso!");
        return produto;
    } else {
        throw new Error("Produto não encontrado.");
    }
}
