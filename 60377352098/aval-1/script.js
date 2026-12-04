
// =================================
// SISTEMA DE CONTROLE DE ESTOQUE
// =================================

// Array para armazenar os produtos
let produtos = [];

// Função para cadastrar produtos
function cadastrarProduto() {

    // Capturar os valores dos campos
    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidadeTexto = document.getElementById("quantidade").value;
    const valorTexto = document.getElementById("valor").value;

    const quantidade = Number(quantidadeTexto);
    const valor = Number(valorTexto);

    // Verificar campos vazios
    if (
        codigo === "" ||
        descricao === "" ||
        quantidadeTexto === "" ||
        valorTexto === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    // Verificar se o código já existe
    const codigoExiste = produtos.some(
        produto => produto.codigo === codigo
    );

    if (codigoExiste) {
        alert("Este código já está cadastrado!");
        return;
    }

    // Validar quantidade e valor
    if (
        !Number.isFinite(quantidade) ||
        !Number.isFinite(valor) ||
        quantidade < 0 ||
        valor < 0
    ) {
        alert("Informe valores válidos!");
        return;
    }

    // Criar objeto do produto
    const produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    // Adicionar produto ao array
    produtos.push(produto);

    // Atualizar a listagem
    listarProdutos();

    // Exibir confirmação
    alert("Produto cadastrado com sucesso!");

    // Limpar os campos
    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";
}


// =================================
// FUNÇÃO PARA LISTAR OS PRODUTOS
// =================================

function listarProdutos() {

    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    if (produtos.length === 0) {
        lista.textContent = "Nenhum produto cadastrado.";
        return;
    }

    produtos.forEach(function(produto) {

        const item = document.createElement("p");

        item.textContent =
            "Código: " + produto.codigo +
            " | Produto: " + produto.descricao +
            " | Quantidade: " + produto.quantidade +
            " | Valor: R$ " + produto.valor.toFixed(2);

        lista.appendChild(item);

    });
}


// =================================
// CONECTAR O BOTÃO DE CADASTRO
// =================================

document.getElementById("btnCadastrar")
    .addEventListener("click", cadastrarProduto);

// =================================
// FUNÇÃO PARA ALTERAR O VALOR
// =================================

function alterarValor() {

    // Solicitar o código do produto
    let codigo = prompt("Digite o código do produto:");

    if (codigo === null) {
        return;
    }

    codigo = codigo.trim();

    // Procurar o produto pelo código
    let produto = produtos.find(
        p => p.codigo === codigo
    );

    // Verificar se o produto existe
    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    // Solicitar o novo valor
    let novoValor = prompt(
        "Digite o novo valor do produto:"
    );

    if (novoValor === null || novoValor.trim() === "") {
        alert("Operação cancelada ou valor vazio!");
        return;
    }

    // Converter o valor para número
    novoValor = Number(novoValor.replace(",", "."));

    // Verificar se o valor é válido
    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    // Atualizar o preço
    produto.valor = novoValor;

    // Atualizar a listagem
    listarProdutos();

    // Confirmar alteração
    alert("Valor atualizado com sucesso!");
}

// =================================
// FUNÇÃO PARA ALTERAR A QUANTIDADE
// =================================

function alterarQuantidade() {

    // Solicitar o código do produto
    let codigo = prompt("Digite o código do produto:");

    if (codigo === null) {
        return;
    }

    codigo = codigo.trim();

    // Procurar o produto
    let produto = produtos.find(
        p => p.codigo === codigo
    );

    // Verificar se o produto existe
    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    // Solicitar a nova quantidade
    let novaQuantidade = prompt(
        "Digite a nova quantidade do produto:"
    );

    if (
        novaQuantidade === null ||
        novaQuantidade.trim() === ""
    ) {
        alert("Operação cancelada ou quantidade vazia!");
        return;
    }

    // Converter para número
    novaQuantidade = Number(novaQuantidade);

    // Validar quantidade
    if (
        !Number.isSafeInteger(novaQuantidade) ||
        novaQuantidade < 0
    ) {
        alert("Digite uma quantidade inteira válida!");
        return;
    }

    // Atualizar quantidade
    produto.quantidade = novaQuantidade;

    // Atualizar a listagem
    listarProdutos();

    // Confirmar alteração
    alert("Quantidade atualizada com sucesso!");
}
