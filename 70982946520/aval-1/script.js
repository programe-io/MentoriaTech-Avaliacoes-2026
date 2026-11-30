
// SISTEMA DE CONTROLE DE ESTOQUE

let produtos = [];

// CADASTRAR PRODUTO
function cadastrarProduto(codigo, descricao, quantidade, valor) {
    const produtoExistente = produtos.find(
        p => p.codigo === codigo
    );

    if (produtoExistente) {
        alert("Esse código já está cadastrado!");
        return;
    }

    const produto = {
        codigo,
        descricao,
        quantidade,
        valor
    };

    produtos.push(produto);

    alert("Produto cadastrado com sucesso!");

    listarProdutos();
}

// LISTAR PRODUTOS
function listarProdutos() {
    const tabela = document.getElementById("listaProdutos");

    if (!tabela) return;

    tabela.innerHTML = "";

    produtos.forEach((produto, index) => {
        tabela.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
                <td>
                    <button onclick="editarProduto(${index})">
                        Editar
                    </button>

                    <button class="btn-excluir"
                    onclick="excluirProduto(${index})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });

    atualizarResumo();
}

// EDITAR PRODUTO
function editarProduto(index) {
    const produto = produtos[index];

    const novaDescricao = prompt(
        "Digite a nova descrição:",
        produto.descricao
    );

    if (novaDescricao === null || novaDescricao.trim() === "") {
        return;
    }

    const novaQuantidade = Number(prompt(
        "Digite a nova quantidade:",
        produto.quantidade
    ));

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Quantidade inválida!");
        return;
    }

    const novoValor = Number(prompt(
        "Digite o novo preço:",
        produto.valor
    ));

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Preço inválido!");
        return;
    }

    produto.descricao = novaDescricao.trim();
    produto.quantidade = novaQuantidade;
    produto.valor = novoValor;

    alert("Produto atualizado!");

    listarProdutos();
}

// EXCLUIR PRODUTO
function excluirProduto(index) {
    const confirmar = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (confirmar) {
        produtos.splice(index, 1);

        alert("Produto excluído!");

        listarProdutos();
    }
}

// ENTRADA DE ESTOQUE
function entradaEstoque(codigo, quantidade) {
    const produto = produtos.find(
        p => p.codigo === codigo
    );

    if (!produto || !Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Produto ou quantidade inválida!");
        return;
    }

    produto.quantidade += quantidade;

    listarProdutos();

    alert("Entrada realizada com sucesso!");
}

// SAÍDA DE ESTOQUE
function saidaEstoque(codigo, quantidade) {
    const produto = produtos.find(
        p => p.codigo === codigo
    );

    if (!produto || !Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Produto ou quantidade inválida!");
        return;
    }

    if (produto.quantidade >= quantidade) {
        produto.quantidade -= quantidade;

        listarProdutos();

        alert("Saída realizada com sucesso!");
    } else {
        alert("Estoque insuficiente!");
    }
}

// ATUALIZAR RESUMO
function atualizarResumo() {
    const totalProdutos = produtos.length;

    const valorTotal = produtos.reduce(
        (total, p) => total + p.quantidade * p.valor,
        0
    );

    const quantidadeTotal = produtos.reduce(
        (total, p) => total + p.quantidade,
        0
    );

    const totalElemento = document.getElementById("totalProdutos");
    const valorElemento = document.getElementById("valorEstoque");
    const quantidadeElemento = document.getElementById("quantidadeTotal");

    if (totalElemento) totalElemento.textContent = totalProdutos;

    if (valorElemento) {
        valorElemento.textContent = "R$ " + valorTotal.toFixed(2);
    }

    if (quantidadeElemento) {
        quantidadeElemento.textContent = quantidadeTotal;
    }
}

// VERIFICAR ESTOQUE BAIXO
function verificarEstoque() {
    const baixos = produtos.filter(
        p => p.quantidade <= 5
    );

    if (baixos.length === 0) {
        alert("Todos os produtos possuem estoque suficiente!");
        return;
    }

    const mensagem = baixos.map(
        p => p.descricao + ": " + p.quantidade + " unidades"
    ).join("\n");

    alert("ATENÇÃO! Produtos com estoque baixo:\n\n" + mensagem);
}

// CADASTRO PELO FORMULÁRIO HTML
document.addEventListener("DOMContentLoaded", function() {
    const formulario = document.getElementById("formProduto");

    if (formulario) {
        formulario.addEventListener("submit", function(event) {
            event.preventDefault();

            const codigo = Number(
                document.getElementById("codigo").value
            );

            const descricao = document.getElementById("descricao").value.trim();

            const quantidade = Number(
                document.getElementById("quantidade").value
            );

            const valor = Number(
                document.getElementById("valor").value
            );

            if (
                !Number.isInteger(codigo) || codigo <= 0 ||
                descricao === "" ||
                !Number.isInteger(quantidade) || quantidade < 0 ||
                !Number.isFinite(valor) || valor < 0
            ) {
                alert("Preencha todos os campos corretamente!");
                return;
            }

            cadastrarProduto(codigo, descricao, quantidade, valor);

            formulario.reset();
        });
    }

    listarProdutos();
});