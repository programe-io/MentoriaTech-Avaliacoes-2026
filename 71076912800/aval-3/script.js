
let produtos = [];
let proximoCodigo = 1;

function validarProduto(descricao, quantidade, valor) {
    if (descricao.trim().length < 3) {
        throw new Error("Digite um nome com pelo menos 3 caracteres.");
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        throw new Error("Informe uma quantidade válida.");
    }

    if (!Number.isFinite(valor) || valor < 0) {
        throw new Error("Informe um preço válido.");
    }
}

function cadastrarProduto(descricao, quantidade, valor) {
    validarProduto(descricao, quantidade, valor);

    const produto = {
        codigo: proximoCodigo++,
        descricao: descricao.trim(),
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);
    listarProdutos();
}

function listarProdutos() {
    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach(produto => {
        lista.innerHTML += `
            <div class="produto">
                <h3>${produto.descricao}</h3>
                <p>Código: ${produto.codigo}</p>
                <p>Estoque: ${produto.quantidade} unidades</p>
                <p>Preço: R$ ${produto.valor.toFixed(2)}</p>

                <div class="acoes">
                    <button onclick="editarPreco(${produto.codigo})">
                        Alterar preço
                    </button>

                    <button onclick="adicionarEstoque(${produto.codigo})">
                        Adicionar estoque
                    </button>

                    <button class="excluir" onclick="excluirProduto(${produto.codigo})">
                        Excluir
                    </button>
                </div>
            </div>
        `;
    });

    atualizarResumo();
}

function atualizarResumo() {
    document.getElementById("totalProdutos").textContent = produtos.length;

    const total = produtos.reduce(
        (soma, produto) => soma + produto.quantidade, 0
    );

    document.getElementById("totalEstoque").textContent = total;
}

function editarPreco(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);

    const novoValor = Number(
        prompt("Digite o novo preço:")
    );

    if (produto && Number.isFinite(novoValor) && novoValor >= 0) {
        produto.valor = novoValor;
        listarProdutos();
    } else if (produto) {
        alert("Preço inválido.");
    }
}

function adicionarEstoque(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);

    const quantidade = Number(
        prompt("Quantas unidades deseja adicionar?")
    );

    if (produto && Number.isInteger(quantidade) && quantidade > 0) {
        produto.quantidade += quantidade;
        listarProdutos();
    } else if (produto) {
        alert("Quantidade inválida.");
    }
}

function excluirProduto(codigo) {
    produtos = produtos.filter(p => p.codigo !== codigo);
    listarProdutos();
}

document.getElementById("formProduto").addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = document.getElementById("descricao").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    try {
        cadastrarProduto(descricao, quantidade, valor);
        this.reset();
    } catch (erro) {
        alert(erro.message);
    }
});

listarProdutos();
