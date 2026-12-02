
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const form = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");
const mensagem = document.getElementById("mensagem");

// Salvar produtos
function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Cadastrar produto
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
    const descricao = document.getElementById("descricao").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (produtos.some(p => p.codigo === codigo)) {
        alert("Este código já está cadastrado!");
        return;
    }

    const produto = {
        codigo,
        descricao,
        quantidade,
        valor
    };

    produtos.push(produto);

    salvarProdutos();
    listarProdutos();

    form.reset();

    mensagem.textContent = "Produto cadastrado com sucesso!";
});

// Listar produtos
function listarProdutos() {
    lista.innerHTML = "";

    produtos.forEach(function(produto, index) {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.codigo}</td>
            <td></td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.valor.toFixed(2)}</td>
            <td class="acoes">
                <button class="alterar" onclick="alterarValor(${index})">
                    Alterar valor
                </button>

                <button class="alterar" onclick="alterarQuantidade(${index})">
                    Alterar quantidade
                </button>

                <button class="excluir" onclick="excluirProduto(${index})">
                    Excluir
                </button>
            </td>
        `;

        linha.children[1].textContent = produto.descricao;

        lista.appendChild(linha);
    });
}

// Alterar valor
function alterarValor(index) {
    const novoValor = prompt("Digite o novo valor:");

    if (novoValor === null || novoValor.trim() === "") {
        return;
    }

    const valor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produtos[index].valor = valor;

    salvarProdutos();
    listarProdutos();

    mensagem.textContent = "Valor alterado com sucesso!";
}

// Alterar quantidade
function alterarQuantidade(index) {
    const novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") {
        return;
    }

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Digite uma quantidade válida!");
        return;
    }

    produtos[index].quantidade = quantidade;

    salvarProdutos();
    listarProdutos();

    mensagem.textContent = "Quantidade alterada com sucesso!";
}

// Excluir produto
function excluirProduto(index) {
    if (confirm("Deseja realmente excluir este produto?")) {
        produtos.splice(index, 1);

        salvarProdutos();
        listarProdutos();

        mensagem.textContent = "Produto excluído com sucesso!";
    }
}

// Mostrar produtos ao abrir a página
listarProdutos();
