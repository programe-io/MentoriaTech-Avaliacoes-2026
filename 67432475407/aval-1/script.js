
// ========================================
// SISTEMA DE CONTROLE DE ESTOQUE
// ========================================

// Array responsável por armazenar os produtos
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

// Elementos HTML
const formProduto = document.getElementById("formProduto");
const listaProdutos = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");

// ========================================
// SALVAR PRODUTOS
// ========================================

function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

// ========================================
// CADASTRAR PRODUTO
// ========================================

formProduto.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    // Validar informações
    if (!codigo || !descricao) {
        alert("Preencha todos os campos!");
        return;
    }

    if (!Number.isSafeInteger(quantidade) || quantidade < 0 ||
        !Number.isFinite(valor) || valor < 0) {
        alert("Informe uma quantidade inteira e valores válidos.");
        return;
    }

    // Verificar se o código já existe
    const existe = produtos.some(
        produto => produto.codigo.toLowerCase() === codigo.toLowerCase()
    );

    if (existe) {
        alert("Já existe um produto com esse código!");
        return;
    }

    // Criar produto
    const novoProduto = {
        codigo,
        descricao,
        quantidade,
        valor
    };

    // Adicionar ao estoque
    produtos.push(novoProduto);

    salvarProdutos();

    atualizarTela();

    formProduto.reset();

    alert("Produto cadastrado com sucesso!");
});

// ========================================
// LISTAR PRODUTOS
// ========================================

function listarProdutos(filtro = "") {

    listaProdutos.innerHTML = "";

    const filtrados = produtos.filter(produto =>
        produto.codigo.toLowerCase().includes(filtro.toLowerCase()) ||
        produto.descricao.toLowerCase().includes(filtro.toLowerCase())
    );

    if (filtrados.length === 0) {

        listaProdutos.innerHTML = `
            <tr>
                <td colspan="6" class="empty">
                    Nenhum produto encontrado.
                </td>
            </tr>
        `;

        return;
    }

    filtrados.forEach(produto => {

        const linha = document.createElement("tr");

        const codigo = document.createElement("td");
        codigo.textContent = produto.codigo;

        const descricao = document.createElement("td");
        descricao.textContent = produto.descricao;

        const quantidade = document.createElement("td");
        quantidade.textContent = produto.quantidade;

        const valor = document.createElement("td");
        valor.textContent = formatarMoeda(produto.valor);

        const total = document.createElement("td");
        total.textContent = formatarMoeda(
            produto.quantidade * produto.valor
        );

        const acoes = document.createElement("td");

        const botaoValor = document.createElement("button");
        botaoValor.textContent = "Alterar valor";
        botaoValor.className = "btn-edit";
        botaoValor.addEventListener("click", () => alterarValor(produto.codigo));

        const botaoQuantidade = document.createElement("button");
        botaoQuantidade.textContent = "Alterar qtd.";
        botaoQuantidade.className = "btn-edit";
        botaoQuantidade.addEventListener("click", () => alterarQuantidade(produto.codigo));

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.className = "btn-delete";
        botaoExcluir.addEventListener("click", () => excluirProduto(produto.codigo));

        acoes.append(botaoValor, botaoQuantidade, botaoExcluir);

        linha.append(
            codigo,
            descricao,
            quantidade,
            valor,
            total,
            acoes
        );

        listaProdutos.appendChild(linha);
    });
}

// ========================================
// ALTERAR VALOR DO PRODUTO
// ========================================

function alterarValor(codigo) {

    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) return;

    const novoValor = prompt(
        `Produto: ${produto.descricao}\nValor atual: ${formatarMoeda(produto.valor)}\nDigite o novo valor:`
    );

    if (novoValor === null || novoValor.trim() === "") return;

    const valor = Number(novoValor);

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produto.valor = valor;

    salvarProdutos();
    atualizarTela();

    alert("Valor atualizado com sucesso!");
}

// ========================================
// ALTERAR QUANTIDADE DO PRODUTO
// ========================================

function alterarQuantidade(codigo) {

    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) return;

    const novaQuantidade = prompt(
        `Produto: ${produto.descricao}\nQuantidade atual: ${produto.quantidade}\nDigite a nova quantidade:`
    );

    if (novaQuantidade === null || novaQuantidade.trim() === "") return;

    const quantidade = Number(novaQuantidade);

    if (!Number.isSafeInteger(quantidade) || quantidade < 0) {
        alert("Digite uma quantidade inteira válida!");
        return;
    }

    produto.quantidade = quantidade;

    salvarProdutos();
    atualizarTela();

    alert("Quantidade atualizada com sucesso!");
}

// ========================================
// EXCLUIR PRODUTO
// ========================================

function excluirProduto(codigo) {

    const confirmar = confirm(
        "Tem certeza que deseja excluir este produto?"
    );

    if (!confirmar) return;

    produtos = produtos.filter(
        produto => produto.codigo !== codigo
    );

    salvarProdutos();
    atualizarTela();

    alert("Produto excluído com sucesso!");
}

// ========================================
// PESQUISAR PRODUTOS
// ========================================

pesquisa.addEventListener("input", function() {

    listarProdutos(pesquisa.value);

});

// ========================================
// ATUALIZAR INDICADORES
// ========================================

function atualizarDashboard() {

    const totalProdutos = produtos.length;

    const totalQuantidade = produtos.reduce(
        (total, produto) => total + produto.quantidade, 0
    );

    const valorEstoque = produtos.reduce(
        (total, produto) => total + (produto.quantidade * produto.valor), 0
    );

    document.getElementById("totalProdutos").textContent = totalProdutos;

    document.getElementById("totalQuantidade").textContent = totalQuantidade;

    document.getElementById("valorEstoque").textContent = formatarMoeda(valorEstoque);
}

// ========================================
// FORMATAR MOEDA
// ========================================

function formatarMoeda(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ========================================
// ATUALIZAR SISTEMA
// ========================================

function atualizarTela() {

    listarProdutos(pesquisa.value);

    atualizarDashboard();
}

// Inicializar aplicação
atualizarTela();
