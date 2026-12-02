
// Array que armazena os produtos
let produtos = [];

// Elementos do HTML
const formProduto = document.getElementById("formProduto");
const listaProdutos = document.getElementById("listaProdutos");

// Cadastrar novo produto
formProduto.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    // Verificar se o código já existe
    const existe = produtos.some(produto => produto.codigo === codigo);

    if (existe) {
        alert("Esse código já está cadastrado!");
        return;
    }

    if (quantidade < 0 || valor < 0) {
        alert("Informe valores válidos!");
        return;
    }

    const produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);

    formProduto.reset();

    listarProdutos();
});

// Listar produtos cadastrados
function listarProdutos() {

    listaProdutos.innerHTML = "";

    produtos.forEach(function(produto, index) {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.codigo}</td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade}</td>
            <td>${produto.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}</td>

            <td>
                <div class="acoes">
                    <button class="btn-editar" onclick="alterarValor(${index})">
                        Valor
                    </button>

                    <button class="btn-quantidade" onclick="alterarQuantidade(${index})">
                        Quantidade
                    </button>
                </div>
            </td>
        `;

        listaProdutos.appendChild(linha);
    });
}

// Alterar valor do produto
function alterarValor(index) {

    const novoValor = prompt("Digite o novo valor do produto:");

    if (novoValor === null || novoValor.trim() === "") {
        return;
    }

    const valor = Number(novoValor);

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produtos[index].valor = valor;

    listarProdutos();

    alert("Valor alterado com sucesso!");
}

// Alterar quantidade do produto
function alterarQuantidade(index) {

    const novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") {
        return;
    }

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Digite uma quantidade inteira válida!");
        return;
    }

    produtos[index].quantidade = quantidade;

    listarProdutos();

    alert("Quantidade alterada com sucesso!");
}
