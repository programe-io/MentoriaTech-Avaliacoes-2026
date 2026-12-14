
const produtos = [];

const codigo = document.querySelector("#codigo");
const descricao = document.querySelector("#descricao");
const quantidade = document.querySelector("#quantidade");
const valor = document.querySelector("#valor");

const codigoAlterar = document.querySelector("#codigoAlterar");
const novoValor = document.querySelector("#novoValor");
const novaQuantidade = document.querySelector("#novaQuantidade");

const resultado = document.querySelector("#resultado");

// Função para cadastrar produtos
function cadastrarProduto() {

    const cod = Number(codigo.value);
    const desc = descricao.value.trim();
    const qtd = Number(quantidade.value);
    const val = Number(valor.value);

    if (
        codigo.value === "" ||
        desc === "" ||
        quantidade.value === "" ||
        valor.value === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    if (cod <= 0 || qtd < 0 || val < 0) {
        alert("Informe valores válidos!");
        return;
    }

    const produtoExiste = produtos.find(function(produto) {
        return produto.codigo === cod;
    });

    if (produtoExiste) {
        alert("Já existe um produto com esse código!");
        return;
    }

    const produto = {
        codigo: cod,
        descricao: desc,
        quantidade: qtd,
        valor: val
    };

    produtos.push(produto);

    alert("Produto cadastrado com sucesso!");

    codigo.value = "";
    descricao.value = "";
    quantidade.value = "";
    valor.value = "";

    listarProdutos();
}

// Função para listar produtos
function listarProdutos() {

    resultado.innerHTML = "";

    if (produtos.length === 0) {
        resultado.textContent = "Nenhum produto cadastrado.";
        return;
    }

    let totalEstoque = 0;

    produtos.forEach(function(produto) {

        const div = document.createElement("div");
        div.classList.add("produto");

        div.innerHTML = `
            <p><strong>Código:</strong> ${produto.codigo}</p>
            <p><strong>Descrição:</strong> ${produto.descricao}</p>
            <p><strong>Quantidade:</strong> ${produto.quantidade}</p>
            <p><strong>Valor unitário:</strong> R$ ${produto.valor.toFixed(2)}</p>
            <p><strong>Subtotal:</strong> R$ ${(produto.quantidade * produto.valor).toFixed(2)}</p>
        `;

        resultado.appendChild(div);

        totalEstoque += produto.quantidade * produto.valor;
    });

    const total = document.createElement("div");
    total.classList.add("total");

    total.textContent =
        "Valor total do estoque: R$ " + totalEstoque.toFixed(2);

    resultado.appendChild(total);
}

// Função para buscar produto pelo código
function buscarProduto(cod) {

    return produtos.find(function(produto) {
        return produto.codigo === cod;
    });

}

// Função para alterar o valor
function alterarValor() {

    const cod = Number(codigoAlterar.value);
    const val = Number(novoValor.value);

    if (codigoAlterar.value === "" || novoValor.value === "") {
        alert("Informe o código e o novo valor!");
        return;
    }

    if (val < 0) {
        alert("O valor não pode ser negativo!");
        return;
    }

    const produto = buscarProduto(cod);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    produto.valor = val;

    alert("Valor alterado com sucesso!");

    novoValor.value = "";

    listarProdutos();
}

// Função para alterar a quantidade
function alterarQuantidade() {

    const cod = Number(codigoAlterar.value);
    const qtd = Number(novaQuantidade.value);

    if (codigoAlterar.value === "" || novaQuantidade.value === "") {
        alert("Informe o código e a nova quantidade!");
        return;
    }

    if (qtd < 0) {
        alert("A quantidade não pode ser negativa!");
        return;
    }

    const produto = buscarProduto(cod);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    produto.quantidade = qtd;

    alert("Quantidade alterada com sucesso!");

    novaQuantidade.value = "";

    listarProdutos();
}

// Eventos dos botões
document.querySelector("#btnCadastrar")
    .addEventListener("click", cadastrarProduto);

document.querySelector("#btnListar")
    .addEventListener("click", listarProdutos);

document.querySelector("#btnAlterarValor")
    .addEventListener("click", alterarValor);

document.querySelector("#btnAlterarQuantidade")
    .addEventListener("click", alterarQuantidade);
