
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

let proximoCodigo = Number(
    localStorage.getItem("proximoCodigo")
) || 1;


// SALVAR DADOS

function salvarDados() {

    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );

    localStorage.setItem(
        "proximoCodigo",
        proximoCodigo
    );

}


// VALIDAR PRODUTO

function validarProduto(descricao, quantidade, valor) {

    if (typeof descricao !== "string" ||
        descricao.trim().length < 5) {

        throw new Error(
            "A descrição deve ter no mínimo 5 caracteres."
        );

    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {

        throw new Error(
            "A quantidade deve ser um número inteiro maior que zero."
        );

    }

    if (!Number.isFinite(valor) || valor < 0) {

        throw new Error(
            "O valor deve ser maior ou igual a zero."
        );

    }

}


// CADASTRAR PRODUTO

function cadastrarProduto(descricao, quantidade, valor) {

    validarProduto(descricao, quantidade, valor);

    const novoProduto = {

        codigo: proximoCodigo++,

        descricao: descricao.trim(),

        quantidade: quantidade,

        valor: valor

    };

    produtos.push(novoProduto);

    salvarDados();

    listarProdutos();

    alert("Produto cadastrado com sucesso!");

}


// BUSCAR PRODUTO

function buscarProdutoPorCodigo(codigoProduto) {

    return produtos.find(
        (prod) => prod.codigo === codigoProduto
    );

}


// LISTAR PRODUTOS

function listarProdutos(filtro = "") {

    const tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    const produtosFiltrados = produtos.filter((produto) =>
        produto.descricao.toLowerCase().includes(
            filtro.toLowerCase()
        )
    );

    produtosFiltrados.forEach((produto) => {

        const linha = document.createElement("tr");

        const valorTotal = produto.quantidade * produto.valor;

        linha.innerHTML = `

            <td>${produto.codigo}</td>

            <td>${produto.descricao}</td>

            <td>${produto.quantidade}</td>

            <td>${formatarMoeda(produto.valor)}</td>

            <td>${formatarMoeda(valorTotal)}</td>

            <td>

                <button
                    class="btn-editar"
                    onclick="atualizarValor(${produto.codigo})">
                    Preço
                </button>

                <button
                    class="btn-entrada"
                    onclick="atualizarQuantidade(${produto.codigo})">
                    Entrada
                </button>

                <button
                    class="btn-excluir"
                    onclick="excluirProduto(${produto.codigo})">
                    Excluir
                </button>

            </td>

        `;

        tabela.appendChild(linha);

    });

    document.getElementById("mensagemVazia").style.display =
        produtosFiltrados.length === 0 ? "block" : "none";

    atualizarDashboard();

}


// FORMATAR MOEDA

function formatarMoeda(valor) {

    return valor.toLocaleString("pt-BR", {

        style: "currency",

        currency: "BRL"

    });

}


// ATUALIZAR VALOR

function atualizarValor(codigoProduto) {

    const produto = buscarProdutoPorCodigo(codigoProduto);

    if (!produto) {

        alert("Produto não encontrado!");

        return;

    }

    const entrada = prompt("Digite o novo valor:");

    if (entrada === null || entrada.trim() === "") return;

    const novoValor = Number(entrada);

    if (!Number.isFinite(novoValor) || novoValor < 0) {

        alert("Informe um valor válido e não negativo.");

        return;

    }

    produto.valor = novoValor;

    salvarDados();

    listarProdutos();

    alert("Valor atualizado com sucesso!");

}


// ATUALIZAR QUANTIDADE

function atualizarQuantidade(codigoProduto) {

    const produto = buscarProdutoPorCodigo(codigoProduto);

    if (!produto) {

        alert("Produto não encontrado!");

        return;

    }

    const entrada = prompt(
        "Digite a quantidade que deseja adicionar:"
    );

    if (entrada === null || entrada.trim() === "") return;

    const novaQuantidade = Number(entrada);

    if (!Number.isInteger(novaQuantidade) ||
        novaQuantidade < 1) {

        alert("Informe uma quantidade inteira maior que zero.");

        return;

    }

    produto.quantidade += novaQuantidade;

    salvarDados();

    listarProdutos();

    alert("Estoque atualizado com sucesso!");

}


// EXCLUIR PRODUTO

function excluirProduto(codigoProduto) {

    const produto = buscarProdutoPorCodigo(codigoProduto);

    if (!produto) {

        alert("Produto não encontrado!");

        return;

    }

    const confirmar = confirm(
        `Deseja excluir o produto ${produto.descricao}?`
    );

    if (!confirmar) return;

    produtos = produtos.filter(
        (prod) => prod.codigo !== codigoProduto
    );

    salvarDados();

    listarProdutos();

    alert("Produto excluído com sucesso!");

}


// ATUALIZAR INDICADORES

function atualizarDashboard() {

    const totalProdutos = produtos.length;

    const totalUnidades = produtos.reduce(
        (total, produto) => total + produto.quantidade,
        0
    );

    const valorEstoque = produtos.reduce(
        (total, produto) =>
            total + produto.quantidade * produto.valor,
        0
    );

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalUnidades").textContent =
        totalUnidades;

    document.getElementById("valorEstoque").textContent =
        formatarMoeda(valorEstoque);

}


// EVENTO DO FORMULÁRIO

document.getElementById("formProduto").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const descricao = document.getElementById(
            "descricao"
        ).value;

        const quantidade = Number(
            document.getElementById("quantidade").value
        );

        const valor = Number(
            document.getElementById("valor").value
        );

        try {

            cadastrarProduto(descricao, quantidade, valor);

            this.reset();

        } catch (erro) {

            alert(erro.message);

        }

    }
);


// PESQUISAR PRODUTOS

document.getElementById("pesquisa").addEventListener(
    "input",
    function() {

        listarProdutos(this.value);

    }
);


// INICIALIZAR SISTEMA

listarProdutos();
