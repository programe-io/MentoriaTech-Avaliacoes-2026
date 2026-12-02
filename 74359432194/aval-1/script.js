
// Lista de produtos
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

// Elementos da página
const productForm = document.getElementById("productForm");
const listaProdutos = document.getElementById("listaProdutos");

// Salvar produtos
function salvar() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Cadastrar produto
productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (!Number.isSafeInteger(codigo) || codigo <= 0) {
        alert("Informe um código inteiro válido!");
        return;
    }

    if (produtos.some(p => p.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    if (!descricao || !Number.isSafeInteger(quantidade) ||
        quantidade < 0 || !Number.isFinite(valor) || valor < 0) {
        alert("Preencha os dados corretamente!");
        return;
    }

    const produto = {
        codigo,
        descricao,
        quantidade,
        valor
    };

    produtos.push(produto);

    salvar();
    listarProdutos();

    productForm.reset();

    alert("Produto cadastrado com sucesso!");
});

// Listar produtos
function listarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach(function(produto) {
        const linha = document.createElement("tr");

        const dados = [
            produto.codigo,
            produto.descricao,
            produto.quantidade,
            produto.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
        ];

        dados.forEach(function(dado) {
            const coluna = document.createElement("td");
            coluna.textContent = dado;
            linha.appendChild(coluna);
        });

        listaProdutos.appendChild(linha);
    });
}

// Alterar valor
document.getElementById("updateValueForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigoValor").value);
    const novoValor = Number(document.getElementById("novoValor").value);

    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Informe um valor válido!");
        return;
    }

    produto.valor = novoValor;

    salvar();
    listarProdutos();

    this.reset();

    alert("Valor atualizado com sucesso!");
});

// Alterar quantidade
document.getElementById("updateQuantityForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigoQuantidade").value);
    const novaQuantidade = Number(document.getElementById("novaQuantidade").value);

    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    if (!Number.isSafeInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Informe uma quantidade válida!");
        return;
    }

    produto.quantidade = novaQuantidade;

    salvar();
    listarProdutos();

    this.reset();

    alert("Quantidade atualizada com sucesso!");
});

// Mostrar produtos ao abrir a página
listarProdutos();
