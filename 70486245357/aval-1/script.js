
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let historico = JSON.parse(localStorage.getItem("historico")) || [];

const formProduto = document.getElementById("formProduto");
const formMovimento = document.getElementById("formMovimento");

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
    localStorage.setItem("historico", JSON.stringify(historico));
}

function atualizarTela() {
    const lista = document.getElementById("listaProdutos");
    const select = document.getElementById("produtoMovimento");

    lista.innerHTML = "";
    select.innerHTML = '<option value="">Selecione um produto</option>';

    let totalItens = 0;
    let baixos = 0;

    produtos.forEach((produto, index) => {
        totalItens += produto.quantidade;

        const baixo = produto.quantidade <= produto.minimo;

        if (baixo) baixos++;

        lista.innerHTML += `
            <tr>
                <td>${produto.nome}</td>
                <td>${produto.categoria}</td>
                <td>${produto.quantidade}</td>
                <td>${produto.minimo}</td>
                <td class="${baixo ? 'status-baixo' : 'status-ok'}">
                    ${baixo ? 'Estoque Baixo' : 'Normal'}
                </td>
                <td>
                    <button class="excluir"
                        onclick="excluirProduto(${index})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;

        select.innerHTML += `
            <option value="${index}">${produto.nome}</option>
        `;
    });

    document.getElementById("totalProdutos").textContent = produtos.length;
    document.getElementById("totalItens").textContent = totalItens;
    document.getElementById("estoqueBaixo").textContent = baixos;

    atualizarHistorico();
}

formProduto.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const minimo = Number(document.getElementById("minimo").value);

    if (!nome || !categoria || quantidade < 0 || minimo < 0) {
        alert("Preencha os dados corretamente!");
        return;
    }

    produtos.push({
        nome,
        categoria,
        quantidade,
        minimo
    });

    registrarHistorico("Cadastro do produto: " + nome);

    salvarDados();
    atualizarTela();
    formProduto.reset();

    alert("Produto cadastrado com sucesso!");
});

formMovimento.addEventListener("submit", function(event) {
    event.preventDefault();

    const index = Number(document.getElementById("produtoMovimento").value);
    const tipo = document.getElementById("tipoMovimento").value;
    const quantidade = Number(document.getElementById("qtdMovimento").value);

    if (document.getElementById("produtoMovimento").value === "" ||
        !Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe um produto e uma quantidade válida!");
        return;
    }

    const produto = produtos[index];

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    if (tipo === "entrada") {
        produto.quantidade += quantidade;
    } else {
        if (quantidade > produto.quantidade) {
            alert("Estoque insuficiente!");
            return;
        }

        produto.quantidade -= quantidade;
    }

    registrarHistorico(
        `${tipo.toUpperCase()} de ${quantidade} unidade(s) de ${produto.nome}`
    );

    salvarDados();
    atualizarTela();
    formMovimento.reset();

    alert("Movimentação registrada com sucesso!");
});

function excluirProduto(index) {
    const produto = produtos[index];

    if (confirm("Deseja excluir " + produto.nome + "?")) {
        registrarHistorico("Produto excluído: " + produto.nome);

        produtos.splice(index, 1);

        salvarDados();
        atualizarTela();
    }
}

function registrarHistorico(mensagem) {
    historico.unshift({
        mensagem,
        data: new Date().toLocaleString("pt-BR")
    });

    historico = historico.slice(0, 50);
}

function atualizarHistorico() {
    const lista = document.getElementById("historico");

    lista.innerHTML = "";

    historico.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.data} - ${item.mensagem}`;
        lista.appendChild(li);
    });
}

atualizarTela();
