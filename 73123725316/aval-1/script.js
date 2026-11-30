
let estoque = [];

const formulario = document.getElementById("formulario");
const tabela = document.getElementById("produtos");

formulario.onsubmit = function(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (
        !Number.isInteger(codigo) || codigo <= 0 ||
        descricao === "" ||
        !Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isFinite(valor) || valor < 0
    ) {
        alert("Confira os dados informados!");
        return;
    }

    if (estoque.some(p => p.codigo === codigo)) {
        alert("Este código já existe!");
        return;
    }

    estoque.push({
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    });

    formulario.reset();
    mostrarProdutos();

    alert("Produto cadastrado!");
};

function mostrarProdutos() {
    tabela.innerHTML = "";

    const busca = document.getElementById("pesquisa").value.toLowerCase();

    const filtrados = estoque.filter(p =>
        p.descricao.toLowerCase().includes(busca) ||
        String(p.codigo).includes(busca)
    );

    filtrados.forEach(function(p) {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${p.codigo}</td>
            <td></td>
            <td>${p.quantidade}</td>
            <td>${p.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}</td>
            <td>
                <button class="editar" data-acao="valor">Alterar valor</button>
                <button class="editar" data-acao="quantidade">Alterar quantidade</button>
                <button class="excluir" data-acao="excluir">Excluir</button>
            </td>
        `;

        linha.children[1].textContent = p.descricao;

        linha.querySelectorAll("button").forEach(function(botao) {
            botao.onclick = function() {
                if (botao.dataset.acao === "valor") alterarValor(p.codigo);
                if (botao.dataset.acao === "quantidade") alterarQuantidade(p.codigo);
                if (botao.dataset.acao === "excluir") excluirProduto(p.codigo);
            };
        });

        tabela.appendChild(linha);
    });

    atualizarPainel();
}

function alterarValor(codigo) {
    const produto = estoque.find(p => p.codigo === codigo);

    const novoValor = prompt("Digite o novo valor:", produto.valor);

    if (novoValor === null || novoValor.trim() === "") return;

    const valor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Valor inválido!");
        return;
    }

    produto.valor = valor;
    mostrarProdutos();
}

function alterarQuantidade(codigo) {
    const produto = estoque.find(p => p.codigo === codigo);

    const novaQuantidade = prompt("Digite a nova quantidade:", produto.quantidade);

    if (novaQuantidade === null || novaQuantidade.trim() === "") return;

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Quantidade inválida!");
        return;
    }

    produto.quantidade = quantidade;
    mostrarProdutos();
}

function excluirProduto(codigo) {
    if (!confirm("Deseja excluir este produto?")) return;

    estoque = estoque.filter(p => p.codigo !== codigo);

    mostrarProdutos();
}

function atualizarPainel() {
    const total = estoque.length;

    const itens = estoque.reduce((soma, p) => soma + p.quantidade, 0);

    const valor = estoque.reduce(
        (soma, p) => soma + p.quantidade * p.valor, 0
    );

    document.getElementById("totalProdutos").textContent = total;

    document.getElementById("totalItens").textContent = itens;

    document.getElementById("valorEstoque").textContent =
        valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

document.getElementById("pesquisa").oninput = mostrarProdutos;

mostrarProdutos();
