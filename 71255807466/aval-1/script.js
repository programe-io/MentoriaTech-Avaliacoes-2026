
const form = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function salvarEstoque() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function atualizarTela() {
    lista.innerHTML = "";

    let totalUnidades = 0;
    let valorTotal = 0;

    produtos.forEach((produto, indice) => {
        const total = produto.quantidade * produto.preco;

        totalUnidades += produto.quantidade;
        valorTotal += total;

        const linha = document.createElement("tr");

        const nome = document.createElement("td");
        nome.textContent = produto.nome;

        const quantidade = document.createElement("td");
        quantidade.textContent = produto.quantidade;

        const preco = document.createElement("td");
        preco.textContent = produto.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        const valor = document.createElement("td");
        valor.textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        const acao = document.createElement("td");
        const botao = document.createElement("button");

        botao.textContent = "Excluir";
        botao.classList.add("excluir");

        botao.addEventListener("click", () => {
            produtos.splice(indice, 1);
            salvarEstoque();
            atualizarTela();
        });

        acao.appendChild(botao);

        linha.append(nome, quantidade, preco, valor, acao);
        lista.appendChild(linha);
    });

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalUnidades").textContent =
        totalUnidades;

    document.getElementById("valorTotal").textContent =
        valorTotal.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    if (!nome || quantidade < 0 || preco < 0 ||
        !Number.isFinite(quantidade) || !Number.isFinite(preco)) {
        alert("Preencha os dados corretamente!");
        return;
    }

    produtos.push({
        nome: nome,
        quantidade: quantidade,
        preco: preco
    });

    salvarEstoque();
    atualizarTela();

    form.reset();
});

atualizarTela();
