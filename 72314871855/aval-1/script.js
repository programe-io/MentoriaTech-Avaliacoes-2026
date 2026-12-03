let produtos = [];

const formulario = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");

// Cadastrar produto
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (produtos.some(p => p.codigo === codigo)) {
        alert("Este código já está cadastrado!");
        return;
    }

    produtos.push({
        codigo,
        descricao,
        quantidade,
        valor
    });

    formulario.reset();
    listarProdutos();

    alert("Produto cadastrado com sucesso!");
});

// Listar produtos
function listarProdutos() {
    lista.innerHTML = "";

    produtos.forEach((produto, index) => {
        let linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.codigo}</td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.valor.toFixed(2)}</td>
            <td class="acoes">
                <button class="alterar" onclick="alterarValor(${index})">
                    Alterar Valor
                </button>

                <button class="alterar" onclick="alterarQuantidade(${index})">
                    Alterar Quantidade
                </button>

                <button class="excluir" onclick="excluirProduto(${index})">
                    Excluir
                </button>
            </td>
        `;

        lista.appendChild(linha);
    });
}

// Alterar valor do produto
function alterarValor(index) {
    let novoValor = Number(prompt("Digite o novo valor:"));

    if (Number.isFinite(novoValor) && novoValor >= 0) {
        produtos[index].valor = novoValor;
        listarProdutos();
        alert("Valor alterado com sucesso!");
    } else {
        alert("Valor inválido!");
    }
}

// Alterar quantidade
function alterarQuantidade(index) {
    let novaQuantidade = Number(prompt("Digite a nova quantidade:"));

    if (Number.isInteger(novaQuantidade) && novaQuantidade >= 0) {
        produtos[index].quantidade = novaQuantidade;
        listarProdutos();
        alert("Quantidade alterada com sucesso!");
    } else {
        alert("Quantidade inválida!");
    }
}

// Excluir produto
function excluirProduto(index) {
    if (confirm("Deseja excluir este produto?")) {
        produtos.splice(index, 1);
        listarProdutos();
    }
}