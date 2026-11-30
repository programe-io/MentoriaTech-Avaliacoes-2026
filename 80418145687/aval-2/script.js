
const formCadastro = document.getElementById("formCadastro");
const formVenda = document.getElementById("formVenda");

const listaProdutos = document.getElementById("listaProdutos");
const produtoVenda = document.getElementById("produtoVenda");
const quantidadeVenda = document.getElementById("quantidadeVenda");
const totalCompra = document.getElementById("totalCompra");
const historicoVendas = document.getElementById("historicoVendas");

let produtos = [];
let faturamento = 0;
let vendas = 0;

// Formatar dinheiro
function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Cadastrar produto
formCadastro.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nomeProduto").value.trim();
    const categoria = document.getElementById("categoria").value;
    const preco = Number(document.getElementById("precoProduto").value);
    const quantidade = Number(document.getElementById("quantidadeProduto").value);

    if (!nome || preco <= 0 || quantidade < 0 ||
        !Number.isInteger(quantidade)) {
        alert("Preencha os dados corretamente.");
        return;
    }

    // Criar produto
    const produto = {
        id: Date.now(),
        nome: nome,
        categoria: categoria,
        preco: preco,
        quantidade: quantidade
    };

    produtos.push(produto);

    atualizarEstoque();
    atualizarSelect();
    atualizarPainel();

    alert("Produto cadastrado com sucesso!");

    formCadastro.reset();
});

// Mostrar produtos no estoque
function atualizarEstoque() {
    listaProdutos.innerHTML = "";

    produtos.forEach(function(produto) {
        const linha = document.createElement("tr");

        const status = produto.quantidade <= 5
            ? "Estoque baixo"
            : "Disponível";

        const classe = produto.quantidade <= 5
            ? "status-baixo"
            : "status-ok";

        const dados = [
            produto.nome,
            produto.categoria,
            moeda(produto.preco),
            produto.quantidade,
            status
        ];

        dados.forEach(function(dado, index) {
            const celula = document.createElement("td");
            celula.textContent = dado;

            if (index === 4) {
                celula.className = classe;
            }

            linha.appendChild(celula);
        });

        listaProdutos.appendChild(linha);
    });
}

// Atualizar opções de venda
function atualizarSelect() {
    produtoVenda.innerHTML = '<option value="">Selecione um produto</option>';

    produtos.forEach(function(produto) {
        if (produto.quantidade > 0) {
            const opcao = document.createElement("option");
            opcao.value = produto.id;
            opcao.textContent = produto.nome + " - " + moeda(produto.preco);
            produtoVenda.appendChild(opcao);
        }
    });
}

// Calcular total da compra
function calcularCompra() {
    const id = Number(produtoVenda.value);
    const quantidade = Number(quantidadeVenda.value);

    const produto = produtos.find(function(item) {
        return item.id === id;
    });

    if (produto && quantidade > 0) {
        totalCompra.textContent = moeda(produto.preco * quantidade);
    } else {
        totalCompra.textContent = "R$ 0,00";
    }
}

produtoVenda.addEventListener("change", calcularCompra);
quantidadeVenda.addEventListener("input", calcularCompra);

// Realizar venda
formVenda.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = Number(produtoVenda.value);
    const quantidade = Number(quantidadeVenda.value);

    const produto = produtos.find(function(item) {
        return item.id === id;
    });

    if (!produto) {
        alert("Selecione um produto válido.");
        return;
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe uma quantidade válida.");
        return;
    }

    if (quantidade > produto.quantidade) {
        alert("Estoque insuficiente!");
        return;
    }

    // Calcular venda
    const total = produto.preco * quantidade;

    // Descontar estoque
    produto.quantidade -= quantidade;

    // Atualizar dados
    faturamento += total;
    vendas++;

    // Criar histórico
    const linha = document.createElement("tr");

    const dados = [
        produto.nome,
        quantidade,
        moeda(total),
        new Date().toLocaleString("pt-BR")
    ];

    dados.forEach(function(dado) {
        const celula = document.createElement("td");
        celula.textContent = dado;
        linha.appendChild(celula);
    });

    historicoVendas.prepend(linha);

    atualizarEstoque();
    atualizarSelect();
    atualizarPainel();

    alert("Venda realizada com sucesso!");

    formVenda.reset();
    totalCompra.textContent = "R$ 0,00";
});

// Atualizar painel
function atualizarPainel() {
    document.getElementById("faturamento").textContent = moeda(faturamento);
    document.getElementById("totalProdutos").textContent = produtos.length;
    document.getElementById("totalVendas").textContent = vendas;
}
