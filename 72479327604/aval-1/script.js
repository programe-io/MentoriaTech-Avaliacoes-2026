
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const form = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");

// Salvar produtos no navegador
function salvar() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Cadastrar produto
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    if (!nome || !categoria || quantidade <= 0 || preco <= 0 ||
        !Number.isFinite(quantidade) || !Number.isInteger(quantidade) ||
        !Number.isFinite(preco)) {
        alert("Preencha os dados corretamente!");
        return;
    }

    const produto = {
        id: Date.now(),
        nome: nome,
        categoria: categoria,
        quantidade: quantidade,
        preco: preco
    };

    produtos.push(produto);

    salvar();
    atualizarTela();

    form.reset();

    alert("Produto cadastrado com sucesso!");
});

// Mostrar produtos na tabela
function atualizarTela(filtro = "") {
    lista.innerHTML = "";

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(filtro.toLowerCase())
    );

    filtrados.forEach(produto => {
        const total = produto.quantidade * produto.preco;

        const status = produto.quantidade <= 5
            ? "Estoque Baixo"
            : "Disponível";

        const linha = document.createElement("tr");

        const valores = [
            produto.nome,
            produto.categoria,
            produto.quantidade,
            formatarMoeda(produto.preco),
            formatarMoeda(total),
            status
        ];

        valores.forEach(valor => {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });

        const acoes = document.createElement("td");

        const btnEntrada = document.createElement("button");
        btnEntrada.textContent = "+ Entrada";
        btnEntrada.className = "entrada";
        btnEntrada.onclick = () => entrada(produto.id);

        const btnSaida = document.createElement("button");
        btnSaida.textContent = "- Saída";
        btnSaida.className = "saida";
        btnSaida.onclick = () => saida(produto.id);

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "excluir";
        btnExcluir.onclick = () => excluir(produto.id);

        acoes.append(btnEntrada, btnSaida, btnExcluir);
        linha.appendChild(acoes);

        lista.appendChild(linha);
    });

    atualizarResumo();
}

// Formatar valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Registrar entrada de produtos
function entrada(id) {
    const produto = produtos.find(p => p.id === id);

    const quantidade = Number(
        prompt("Quantas unidades deseja adicionar?")
    );

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe uma quantidade inteira válida!");
        return;
    }

    produto.quantidade += quantidade;

    salvar();
    atualizarTela(pesquisa.value);
}

// Registrar saída de produtos
function saida(id) {
    const produto = produtos.find(p => p.id === id);

    const quantidade = Number(
        prompt("Quantas unidades deseja retirar?")
    );

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe uma quantidade inteira válida!");
        return;
    }

    if (quantidade > produto.quantidade) {
        alert("Quantidade insuficiente no estoque!");
        return;
    }

    produto.quantidade -= quantidade;

    salvar();
    atualizarTela(pesquisa.value);
}

// Excluir produto
function excluir(id) {
    if (confirm("Deseja realmente excluir este produto?")) {
        produtos = produtos.filter(p => p.id !== id);

        salvar();
        atualizarTela(pesquisa.value);

        alert("Produto excluído!");
    }
}

// Atualizar resumo do estoque
function atualizarResumo() {
    const totalProdutos = produtos.length;

    const totalQuantidade = produtos.reduce(
        (soma, produto) => soma + produto.quantidade, 0
    );

    const valorEstoque = produtos.reduce(
        (soma, produto) => soma + produto.quantidade * produto.preco, 0
    );

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalQuantidade").textContent =
        totalQuantidade;

    document.getElementById("valorEstoque").textContent =
        formatarMoeda(valorEstoque);
}

// Pesquisar produtos
pesquisa.addEventListener("input", function() {
    atualizarTela(this.value);
});

// Iniciar sistema
atualizarTela();
