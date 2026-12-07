
// Lista de produtos
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

// Elementos da página
const formulario = document.getElementById("formProduto");
const listaProdutos = document.getElementById("listaProdutos");

// Formatação de valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Salvar produtos no navegador
function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Cadastrar produto
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (!codigo || !descricao || !Number.isInteger(quantidade) ||
        quantidade < 0 || !Number.isFinite(valor) || valor < 0) {
        alert("Preencha os campos corretamente.");
        return;
    }

    // Verificar se o código já existe
    const codigoExiste = produtos.some(
        produto => produto.codigo.toLowerCase() === codigo.toLowerCase()
    );

    if (codigoExiste) {
        alert("Já existe um produto com esse código!");
        return;
    }

    const novoProduto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(novoProduto);

    salvarProdutos();
    atualizarTela();

    formulario.reset();

    alert("Produto cadastrado com sucesso!");
});

// Listar produtos
function atualizarTela() {
    listaProdutos.replaceChildren();

    let totalQuantidade = 0;
    let valorEstoque = 0;

    produtos.forEach(function(produto, indice) {

        totalQuantidade += produto.quantidade;
        valorEstoque += produto.quantidade * produto.valor;

        const linha = document.createElement("tr");

        const dados = [
            produto.codigo,
            produto.descricao,
            produto.quantidade,
            formatarMoeda(produto.valor),
            formatarMoeda(produto.quantidade * produto.valor)
        ];

        dados.forEach(function(dado) {
            const celula = document.createElement("td");
            celula.textContent = dado;
            linha.appendChild(celula);
        });

        // Coluna de ações
        const celulaAcoes = document.createElement("td");

        const botaoValor = document.createElement("button");
        botaoValor.textContent = "Alterar valor";
        botaoValor.className = "btn-acao btn-valor";
        botaoValor.dataset.indice = indice;
        botaoValor.dataset.acao = "valor";

        const botaoQuantidade = document.createElement("button");
        botaoQuantidade.textContent = "Alterar quantidade";
        botaoQuantidade.className = "btn-acao btn-quantidade";
        botaoQuantidade.dataset.indice = indice;
        botaoQuantidade.dataset.acao = "quantidade";

        celulaAcoes.append(botaoValor, botaoQuantidade);
        linha.appendChild(celulaAcoes);

        listaProdutos.appendChild(linha);
    });

    // Atualizar os indicadores
    document.getElementById("totalProdutos").textContent = produtos.length;

    document.getElementById("totalQuantidade").textContent =
        totalQuantidade;

    document.getElementById("valorEstoque").textContent =
        formatarMoeda(valorEstoque);

    // Mostrar mensagem quando não houver produtos
    document.getElementById("mensagemVazia").style.display =
        produtos.length === 0 ? "block" : "none";
}

// Alterar valor ou quantidade
listaProdutos.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    const indice = Number(botao.dataset.indice);
    const acao = botao.dataset.acao;
    const produto = produtos[indice];

    if (!produto) return;

    if (acao === "valor") {

        const novoValor = prompt(
            "Digite o novo valor do produto:",
            produto.valor
        );

        if (novoValor === null || novoValor.trim() === "") return;

        const valor = Number(novoValor.replace(",", "."));

        if (!Number.isFinite(valor) || valor < 0) {
            alert("Digite um valor válido!");
            return;
        }

        produto.valor = valor;

        alert("Valor atualizado com sucesso!");

    } else if (acao === "quantidade") {

        const novaQuantidade = prompt(
            "Digite a nova quantidade do produto:",
            produto.quantidade
        );

        if (novaQuantidade === null || novaQuantidade.trim() === "") return;

        const quantidade = Number(novaQuantidade);

        if (!Number.isInteger(quantidade) || quantidade < 0) {
            alert("Digite uma quantidade inteira válida!");
            return;
        }

        produto.quantidade = quantidade;

        alert("Quantidade atualizada com sucesso!");
    }

    salvarProdutos();
    atualizarTela();
});

// Mostrar produtos salvos ao abrir a página
atualizarTela();
