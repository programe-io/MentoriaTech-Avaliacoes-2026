
let produtos = [];

// Validar produto
function validarProduto(descricao, quantidade, valor) {

    if (descricao.trim().length < 5) {
        throw new Error("A descrição deve ter pelo menos 5 caracteres.");
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        throw new Error("A quantidade deve ser maior que zero.");
    }

    if (!Number.isFinite(valor) || valor < 0) {
        throw new Error("O valor deve ser maior ou igual a zero.");
    }
}

// Cadastrar produto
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
}

// Listar produtos
function listarProdutos() {

    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach(produto => {

        lista.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
                <td>
                    <button class="btn-excluir"
                        onclick="excluirProduto(${produto.codigo})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}

// Cadastrar pelo formulário
document.getElementById("formProduto")
.addEventListener("submit", function(event) {

    event.preventDefault();

    try {

        const descricao =
            document.getElementById("descricao").value;

        const quantidade =
            Number(document.getElementById("quantidade").value);

        const valor =
            Number(document.getElementById("valor").value);

        cadastrarProduto(descricao, quantidade, valor);

        alert("Produto cadastrado com sucesso!");

        document.getElementById("formProduto").reset();

    } catch (erro) {

        alert(erro.message);

    }
});

// Buscar produto pelo código
function buscarProdutoPorCodigo(codigoProduto) {

    return produtos.find(produto =>
        produto.codigo === codigoProduto
    );
}

// Atualizar valor
function atualizarValor() {

    try {

        const codigo = Number(
            document.getElementById("codigoAtualizar").value
        );

        const novoValor = Number(
            document.getElementById("novoValor").value
        );

        if (!Number.isInteger(codigo) || codigo < 1) {
            throw new Error("Informe um código válido.");
        }

        if (!Number.isFinite(novoValor) || novoValor < 0) {
            throw new Error("Informe um valor válido.");
        }

        const produto = buscarProdutoPorCodigo(codigo);

        if (!produto) {
            throw new Error("Produto não encontrado.");
        }

        produto.valor = novoValor;

        listarProdutos();

        alert("Valor atualizado com sucesso!");

        document.getElementById("novoValor").value = "";

    } catch (erro) {

        alert(erro.message);

    }
}

// Atualizar quantidade
function atualizarQuantidade() {

    try {

        const codigo = Number(
            document.getElementById("codigoAtualizar").value
        );

        const quantidade = Number(
            document.getElementById("novaQuantidade").value
        );

        if (!Number.isInteger(codigo) || codigo < 1) {
            throw new Error("Informe um código válido.");
        }

        if (!Number.isInteger(quantidade) || quantidade < 1) {
            throw new Error("A quantidade deve ser maior que zero.");
        }

        const produto = buscarProdutoPorCodigo(codigo);

        if (!produto) {
            throw new Error("Produto não encontrado.");
        }

        produto.quantidade += quantidade;

        listarProdutos();

        alert("Estoque atualizado com sucesso!");

        document.getElementById("novaQuantidade").value = "";

    } catch (erro) {

        alert(erro.message);

    }
}

// Excluir produto
function excluirProduto(codigo) {

    const confirmar = confirm("Deseja excluir este produto?");

    if (!confirmar) return;

    produtos = produtos.filter(produto =>
        produto.codigo !== codigo
    );

    listarProdutos();

    alert("Produto excluído com sucesso!");
}
