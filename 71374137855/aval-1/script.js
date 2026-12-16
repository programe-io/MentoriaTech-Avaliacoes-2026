
let produtos = [];

const formulario = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");

// Cadastrar produto
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    // Verificar código duplicado
    if (produtos.some(p => p.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    const produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);

    formulario.reset();

    listarProdutos();
});

// Listar produtos
function listarProdutos() {
    lista.innerHTML = "";

    produtos.forEach((produto, indice) => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.codigo}</td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.valor.toFixed(2)}</td>

            <td class="acoes">
                <button onclick="alterarValor(${indice})">
                    Alterar Valor
                </button>

                <button onclick="alterarQuantidade(${indice})">
                    Alterar Quantidade
                </button>
            </td>
        `;

        lista.appendChild(linha);
    });
}

// Alterar valor do produto
function alterarValor(indice) {
    const novoValor = prompt("Digite o novo valor:");

    if (novoValor === null || novoValor.trim() === "") return;

    const valor = Number(novoValor);

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produtos[indice].valor = valor;

    listarProdutos();
}

// Alterar quantidade do produto
function alterarQuantidade(indice) {
    const novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") return;

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Digite uma quantidade válida!");
        return;
    }

    produtos[indice].quantidade = quantidade;

    listarProdutos();
}
