
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const form = document.getElementById("formProduto");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (!codigo || !descricao || quantidade < 0 ||
        !Number.isFinite(quantidade) ||
        !Number.isFinite(valor) || valor < 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const existe = produtos.some(p => p.codigo === codigo);

    if (existe) {
        alert("Este código já está cadastrado!");
        return;
    }

    const produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);

    salvarDados();
    atualizarTela();

    form.reset();

    alert("Produto cadastrado com sucesso!");
});

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function listarProdutos() {
    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    if (produtos.length === 0) {
        lista.innerHTML = `
            <tr>
                <td colspan="5" class="vazio">
                    Nenhum produto cadastrado.
                </td>
            </tr>
        `;
        return;
    }

    produtos.forEach((produto, indice) => {

        const linha = document.createElement("tr");

        const valores = [
            produto.codigo,
            produto.descricao,
            produto.quantidade,
            produto.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
        ];

        valores.forEach(valor => {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });

        const acoes = document.createElement("td");

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Alterar";
        btnEditar.className = "editar";
        btnEditar.addEventListener("click", () => alterarProduto(indice));

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "excluir";
        btnExcluir.addEventListener("click", () => excluirProduto(indice));

        acoes.appendChild(btnEditar);
        acoes.appendChild(btnExcluir);

        linha.appendChild(acoes);
        lista.appendChild(linha);
    });
}

function alterarProduto(indice) {

    const produto = produtos[indice];

    const escolha = prompt(
        "O que deseja alterar?\n1 - Valor do produto\n2 - Quantidade"
    );

    if (escolha === "1") {

        const novoValor = prompt("Digite o novo valor:");

        if (novoValor === null || novoValor.trim() === "") return;

        const valor = Number(novoValor);

        if (!Number.isFinite(valor) || valor < 0) {
            alert("Digite um valor válido!");
            return;
        }

        produto.valor = valor;

        alert("Valor alterado com sucesso!");

    } else if (escolha === "2") {

        const novaQuantidade = prompt("Digite a nova quantidade:");

        if (novaQuantidade === null || novaQuantidade.trim() === "") return;

        const quantidade = Number(novaQuantidade);

        if (!Number.isFinite(quantidade) || quantidade < 0) {
            alert("Digite uma quantidade válida!");
            return;
        }

        produto.quantidade = quantidade;

        alert("Quantidade alterada com sucesso!");

    } else {
        alert("Opção inválida!");
        return;
    }

    salvarDados();
    atualizarTela();
}

function excluirProduto(indice) {

    const confirmar = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (confirmar) {
        produtos.splice(indice, 1);

        salvarDados();
        atualizarTela();

        alert("Produto excluído!");
    }
}

function atualizarResumo() {

    const totalProdutos = produtos.length;

    const totalQuantidade = produtos.reduce(
        (total, produto) => total + produto.quantidade, 0
    );

    const valorEstoque = produtos.reduce(
        (total, produto) => total + produto.quantidade * produto.valor, 0
    );

    document.getElementById("totalProdutos").textContent = totalProdutos;

    document.getElementById("totalQuantidade").textContent =
        totalQuantidade;

    document.getElementById("valorEstoque").textContent =
        valorEstoque.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

function atualizarTela() {
    listarProdutos();
    atualizarResumo();
}

// Carregar os produtos ao abrir o sistema
atualizarTela();
