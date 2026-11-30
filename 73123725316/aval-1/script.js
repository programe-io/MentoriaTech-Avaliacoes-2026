
var produtos = [];

var formulario = document.getElementById("formEstoque");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    var codigo = Number(document.getElementById("codigo").value);
    var descricao = document.getElementById("descricao").value.trim();
    var quantidade = Number(document.getElementById("quantidade").value);
    var valor = Number(document.getElementById("valor").value);

    if (codigo <= 0 || descricao === "" || quantidade < 0 || valor < 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    if (produtos.some(function(p) {
        return p.codigo === codigo;
    })) {
        alert("Código já cadastrado!");
        return;
    }

    produtos.push({
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    });

    formulario.reset();

    mostrarProdutos();

    alert("Produto cadastrado com sucesso!");

});

function mostrarProdutos() {

    var tabela = document.getElementById("tabela");
    var busca = document.getElementById("buscar").value.toLowerCase();

    tabela.innerHTML = "";

    produtos.forEach(function(p, indice) {

        if (
            p.descricao.toLowerCase().includes(busca) ||
            String(p.codigo).includes(busca)
        ) {

            var linha = document.createElement("tr");

            var codigo = document.createElement("td");
            codigo.textContent = p.codigo;

            var descricao = document.createElement("td");
            descricao.textContent = p.descricao;

            var quantidade = document.createElement("td");
            quantidade.textContent = p.quantidade;

            var valor = document.createElement("td");
            valor.textContent = p.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });

            var acoes = document.createElement("td");

            var botaoValor = document.createElement("button");
            botaoValor.textContent = "Alterar valor";
            botaoValor.className = "alterar";

            botaoValor.onclick = function() {
                alterarValor(indice);
            };

            var botaoQuantidade = document.createElement("button");
            botaoQuantidade.textContent = "Alterar quantidade";
            botaoQuantidade.className = "alterar";

            botaoQuantidade.onclick = function() {
                alterarQuantidade(indice);
            };

            var botaoExcluir = document.createElement("button");
            botaoExcluir.textContent = "Excluir";
            botaoExcluir.className = "excluir";

            botaoExcluir.onclick = function() {
                excluirProduto(indice);
            };

            acoes.appendChild(botaoValor);
            acoes.appendChild(botaoQuantidade);
            acoes.appendChild(botaoExcluir);

            linha.appendChild(codigo);
            linha.appendChild(descricao);
            linha.appendChild(quantidade);
            linha.appendChild(valor);
            linha.appendChild(acoes);

            tabela.appendChild(linha);
        }

    });

    atualizarResumo();

}

function alterarValor(indice) {

    var novoValor = prompt("Digite o novo valor:");

    if (novoValor === null || novoValor.trim() === "") return;

    novoValor = Number(novoValor.replace(",", "."));

    if (isNaN(novoValor) || novoValor < 0) {
        alert("Valor inválido!");
        return;
    }

    produtos[indice].valor = novoValor;

    mostrarProdutos();
}

function alterarQuantidade(indice) {

    var novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") return;

    novaQuantidade = Number(novaQuantidade);

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Quantidade inválida!");
        return;
    }

    produtos[indice].quantidade = novaQuantidade;

    mostrarProdutos();
}

function excluirProduto(indice) {

    if (confirm("Deseja excluir este produto?")) {

        produtos.splice(indice, 1);

        mostrarProdutos();
    }
}

function atualizarResumo() {

    var total = produtos.length;
    var quantidade = 0;
    var valor = 0;

    for (var i = 0; i < produtos.length; i++) {

        quantidade += produtos[i].quantidade;

        valor += produtos[i].quantidade * produtos[i].valor;
    }

    document.getElementById("total").textContent = total;

    document.getElementById("quantidadeTotal").textContent = quantidade;

    document.getElementById("valorTotal").textContent =
        valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

}

document.getElementById("buscar").addEventListener("input", mostrarProdutos);

mostrarProdutos();
