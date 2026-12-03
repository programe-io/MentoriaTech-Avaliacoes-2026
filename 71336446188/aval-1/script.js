
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

let editando = null;

const form = document.getElementById("formProduto");

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function atualizarTela() {
    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    let totalItens = 0;
    let valorTotal = 0;
    let baixo = 0;

    produtos.forEach((produto, index) => {
        totalItens += produto.quantidade;
        valorTotal += produto.quantidade * produto.preco;

        if (produto.quantidade <= 5) {
            baixo++;
        }

        const status = produto.quantidade <= 5
            ? '<span class="status baixo">Estoque baixo</span>'
            : '<span class="status disponivel">Disponível</span>';

        lista.innerHTML += `
            <tr>
                <td>${produto.nome}</td>
                <td>${produto.categoria}</td>
                <td>${produto.quantidade}</td>
                <td>${produto.preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                })}</td>
                <td>${(produto.quantidade * produto.preco)
                    .toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}</td>
                <td>${status}</td>
                <td>
                    <div class="acoes">
                        <button class="btn-editar"
                            onclick="editarProduto(${index})">
                            Editar
                        </button>

                        <button class="btn-movimento"
                            onclick="movimentar(${index})">
                            Entrada/Saída
                        </button>

                        <button class="btn-excluir"
                            onclick="excluirProduto(${index})">
                            Excluir
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalItens").textContent =
        totalItens;

    document.getElementById("valorEstoque").textContent =
        valorTotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    document.getElementById("estoqueBaixo").textContent =
        baixo;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    if (!nome || !categoria || !Number.isInteger(quantidade) ||
        quantidade < 0 || !Number.isFinite(preco) || preco < 0) {
        alert("Preencha os dados corretamente!");
        return;
    }

    const produto = {
        nome,
        categoria,
        quantidade,
        preco
    };

    if (editando !== null) {
        produtos[editando] = produto;
        editando = null;
        document.getElementById("btnSalvar").textContent =
            "Adicionar Produto";
    } else {
        produtos.push(produto);
    }

    salvarDados();
    atualizarTela();
    form.reset();
});

function editarProduto(index) {
    const produto = produtos[index];

    document.getElementById("nome").value = produto.nome;
    document.getElementById("categoria").value = produto.categoria;
    document.getElementById("quantidade").value = produto.quantidade;
    document.getElementById("preco").value = produto.preco;

    editando = index;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    document.getElementById("cadastro").scrollIntoView({
        behavior: "smooth"
    });
}

function excluirProduto(index) {
    if (confirm("Deseja realmente excluir este produto?")) {
        produtos.splice(index, 1);
        salvarDados();
        atualizarTela();
    }
}

function movimentar(index) {
    const tipo = prompt(
        "Digite E para entrada ou S para saída:"
    );

    if (tipo === null) return;

    const operacao = tipo.trim().toUpperCase();

    if (operacao !== "E" && operacao !== "S") {
        alert("Operação inválida!");
        return;
    }

    const quantidade = Number(
        prompt("Digite a quantidade:")
    );

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Digite uma quantidade inteira válida!");
        return;
    }

    if (operacao === "E") {
        produtos[index].quantidade += quantidade;
    } else {
        if (quantidade > produtos[index].quantidade) {
            alert("Estoque insuficiente!");
            return;
        }

        produtos[index].quantidade -= quantidade;
    }

    salvarDados();
    atualizarTela();

    alert("Estoque atualizado com sucesso!");
}

document.getElementById("pesquisa")
    .addEventListener("input", function() {

        const busca = this.value.toLowerCase();

        document.querySelectorAll("#listaProdutos tr")
            .forEach((linha, index) => {
                linha.style.display =
                    produtos[index].nome.toLowerCase().includes(busca) ||
                    produtos[index].categoria.toLowerCase().includes(busca)
                    ? ""
                    : "none";
            });
    });

atualizarTela();
