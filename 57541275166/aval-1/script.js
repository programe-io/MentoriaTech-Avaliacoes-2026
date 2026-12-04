
// ==========================================
// PROJETO CRUD E ESTOQUE EM JAVASCRIPT
// ==========================================

// 1. CRIAÇÃO DA LISTA DE PRODUTOS

let produtos = [];

// ==========================================
// 2. FUNÇÃO PARA VALIDAR PRODUTO
// ==========================================

function validarProduto(descricao, quantidade, valor) {

    if (typeof descricao !== "string" || descricao.trim().length < 5) {
        throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        throw new Error("Quantidade deve ser maior que zero");
    }

    if (typeof valor !== "number" || !Number.isFinite(valor) || valor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero");
    }
}

// ==========================================
// 3. FUNÇÃO PARA CADASTRAR PRODUTO
// ==========================================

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

// ==========================================
// 4. FUNÇÃO PARA LISTAR PRODUTOS
// ==========================================

function listarProdutos() {

    console.log("\n===== LISTA DE PRODUTOS =====");

    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }

    console.log(produtos);
}

// ==========================================
// 5. FUNÇÃO PARA ATUALIZAR VALOR
// ==========================================

function atualizarValor(codigoProduto, novoValor) {

    if (typeof novoValor !== "number" ||
        !Number.isFinite(novoValor) || novoValor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero");
    }

    const produto = produtos.find((prod) =>
        prod.codigo === codigoProduto
    );

    if (produto) {

        produto.valor = novoValor;

        console.log("Valor atualizado com sucesso!");

    } else {

        throw new Error("Produto não encontrado");
    }
}

// ==========================================
// 6. FUNÇÃO PARA ATUALIZAR QUANTIDADE
// ==========================================

function atualizarQuantidade(codigoProduto, novaQuantidade) {

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 1) {
        throw new Error("Quantidade deve ser maior que zero");
    }

    const produto = produtos.find((prod) =>
        prod.codigo === codigoProduto
    );

    if (produto) {

        produto.quantidade = produto.quantidade + novaQuantidade;

        console.log("Quantidade atualizada com sucesso!");

    } else {

        throw new Error("Produto não encontrado");
    }
}

// ==========================================
// 7. FUNÇÃO EXTRA: CALCULAR ESTOQUE
// ==========================================

function calcularEstoque() {

    let total = 0;

    produtos.forEach((produto) => {
        total += produto.quantidade * produto.valor;
    });

    console.log("Valor total do estoque: R$ " + total.toFixed(2));

    return total;
}

// ==========================================
// 8. TESTANDO O SISTEMA
// ==========================================

try {

    console.log("===== CADASTRANDO PRODUTOS =====");

    cadastrarProduto("Teclado", 10, 89.90);
    cadastrarProduto("Mouse", 15, 49.90);
    cadastrarProduto("Monitor", 5, 799.90);

    console.log("\n===== PRODUTOS CADASTRADOS =====");

    listarProdutos();

    // Atualizar valor do Mouse

    console.log("\n===== ATUALIZANDO VALOR =====");

    atualizarValor(2, 59.90);

    // Adicionar 5 unidades ao Teclado

    console.log("\n===== ATUALIZANDO QUANTIDADE =====");

    atualizarQuantidade(1, 5);

    // Cadastrar Impressora

    console.log("\n===== CADASTRANDO IMPRESSORA =====");

    cadastrarProduto("Impressora", 8, 450.00);

    // Atualizar preço da Impressora

    console.log("\n===== ATUALIZANDO PREÇO =====");

    atualizarValor(4, 500.00);

    // Adicionar 2 unidades à Impressora

    console.log("\n===== ADICIONANDO QUANTIDADE =====");

    atualizarQuantidade(4, 2);

    // Exibir estoque final

    console.log("\n===== ESTOQUE FINAL =====");

    listarProdutos();

    // Calcular valor total

    console.log("\n===== VALOR TOTAL DO ESTOQUE =====");

    calcularEstoque();

} catch (erro) {

    console.log("ERRO: " + erro.message);

}
