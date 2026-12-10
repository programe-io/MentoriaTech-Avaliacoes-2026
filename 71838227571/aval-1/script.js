
// Lista de produtos
let produtos = [];


// Função para validar produto
function validarProduto(descricao, quantidade, valor) {

    if (descricao.trim().length < 5) {
        throw new Error(
            "A descrição deve ter pelo menos 5 caracteres."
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


// Função para mostrar mensagens
function mostrarMensagem(texto, tipo) {

    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;
    mensagem.className = tipo;
}


// Função para cadastrar produto
function cadastrarProduto(descricao, quantidade, valor) {

    validarProduto(descricao, quantidade, valor);

    let novoProduto = {

        codigo: produtos.length + 1,

        descricao: descricao.trim(),

        quantidade: quantidade,

        valor: valor

    };

    produtos.push(novoProduto);

    listarProdutos();

    mostrarMensagem(
        "Produto cadastrado com sucesso!",
        "sucesso"
    );
}


// Função para listar produtos
function listarProdutos() {

    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach(function(produto) {

        const linha = document.createElement("tr");

        const codigo = document.createElement("td");
        codigo.textContent = produto.codigo;

        const descricao = document.createElement("td");
        descricao.textContent = produto.descricao;

        const quantidade = document.createElement("td");
        quantidade.textContent = produto.quantidade;

        const valor = document.createElement("td");
        valor.textContent = produto.valor.toLocaleString(
            "pt-BR",
            {
                style: "currency",
                currency: "BRL"
            }
        );

        const acoes = document.createElement("td");

        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";

        botaoExcluir.onclick = function() {
            excluirProduto(produto.codigo);
        };

        acoes.appendChild(botaoExcluir);

        linha.appendChild(codigo);
        linha.appendChild(descricao);
        linha.appendChild(quantidade);
        linha.appendChild(valor);
        linha.appendChild(acoes);

        lista.appendChild(linha);

    });

    atualizarResumo();
}


// Função para buscar produto pelo código
function buscarProdutoPorCodigo(codigoProduto) {

    return produtos.find(
        (prod) => prod.codigo === codigoProduto
    );

}


// Função para atualizar valor
function atualizarValor() {

    try {

        const codigoProduto = Number(
            document.getElementById("codigoAtualizar").value
        );

        const novoValor = Number(
            document.getElementById("novoValor").value
        );

        if (!Number.isInteger(codigoProduto) || codigoProduto < 1) {
            throw new Error("Informe um código válido.");
        }

        if (!Number.isFinite(novoValor) || novoValor < 0) {
            throw new Error("Informe um valor válido.");
        }

        const produto = buscarProdutoPorCodigo(codigoProduto);

        if (produto) {

            produto.valor = novoValor;

            listarProdutos();

            mostrarMensagem(
                "Valor atualizado com sucesso!",
                "sucesso"
            );

        } else {

            throw new Error("Produto não encontrado.");

        }

    } catch (erro) {

        mostrarMensagem(erro.message, "erro");

    }

}


// Função para atualizar quantidade
function atualizarQuantidade() {

    try {

        const codigoProduto = Number(
            document.getElementById("codigoAtualizar").value
        );

        const novaQuantidade = Number(
            document.getElementById("novaQuantidade").value
        );

        if (!Number.isInteger(codigoProduto) || codigoProduto < 1) {
            throw new Error("Informe um código válido.");
        }

        if (!Number.isInteger(novaQuantidade) || novaQuantidade < 1) {
            throw new Error(
                "A quantidade deve ser um número inteiro maior que zero."
            );
        }

        const produto = buscarProdutoPorCodigo(codigoProduto);

        if (produto) {

            produto.quantidade += novaQuantidade;

            listarProdutos();

            mostrarMensagem(
                "Estoque atualizado com sucesso!",
                "sucesso"
            );

        } else {

            throw new Error("Produto não encontrado.");

        }

    } catch (erro) {

        mostrarMensagem(erro.message, "erro");

    }

}


// Função para excluir produto
function excluirProduto(codigoProduto) {

    const indice = produtos.findIndex(
        (prod) => prod.codigo === codigoProduto
    );

    if (indice !== -1) {

        produtos.splice(indice, 1);

        mostrarMensagem(
            "Produto excluído com sucesso!",
            "sucesso"
        );

        listarProdutos();

    }

}


// Função para atualizar os totais
function atualizarResumo() {

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    const total = produtos.reduce(
        (soma, produto) => soma + produto.quantidade,
        0
    );

    document.getElementById("totalUnidades").textContent =
        total;

}


// Evento do formulário de cadastro
document.getElementById("formProduto").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        try {

            const descricao = document.getElementById(
                "descricao"
            ).value;

            const quantidade = Number(
                document.getElementById("quantidade").value
            );

            const valor = Number(
                document.getElementById("valor").value
            );

            cadastrarProduto(descricao, quantidade, valor);

            document.getElementById("formProduto").reset();

        } catch (erro) {

            mostrarMensagem(erro.message, "erro");

        }

    }
);
