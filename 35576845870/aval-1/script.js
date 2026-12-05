
let produtos = [];
let proximoCodigo = 1;

const formulario = document.getElementById("formProduto");

// Validar produto
function validarProduto(descricao, quantidade, valor) {

    if (descricao.trim().length < 5) {
        throw new Error("Descrição deve ter no mínimo cinco caracteres.");
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        throw new Error("Quantidade deve ser maior que zero.");
    }

    if (!Number.isFinite(valor) || valor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero.");
    }
}

// Cadastrar produto
function cadastrarProduto(descricao, quantidade, valor) {

    validarProduto(descricao, quantidade, valor);

    let novoProduto = {
        codigo: proximoCodigo++,
        descricao: descricao.trim(),
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(novoProduto);

    listarProdutos();
    mostrarResumo();

}

// Listar produtos
function listarProdutos() {

    const lista = document.getElementById("listaProdutos");
    const termo = document.getElementById("busca").value.toLowerCase();

    lista.innerHTML = "";

    const encontrados = produtos.filter(produto =>
        produto.descricao.toLowerCase().includes(termo)
    );

    if (encontrados.length === 0) {
        lista.innerHTML = `
            <tr>
                <td colspan="5">Nenhum produto encontrado.</td>
            </tr>
        `;
        return;
    }

    encontrados.forEach(produto => {

        const linha = document.createElement("tr");

        const dados = [
            produto.codigo,
            produto.descricao,
            produto.quantidade,
            produto.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
        ];

        dados.forEach(dado => {
            const celula = document.createElement("td");
            celula.textContent = dado;
            linha.appendChild(celula);
        });

        const acoes = document.createElement("td");
        acoes.className = "acoes";

        const botaoValor = document.createElement("button");
        botaoValor.textContent = "Alterar valor";
        botaoValor.onclick = () => atualizarValor(produto.codigo);

        const botaoQuantidade = document.createElement("button");
        botaoQuantidade.textContent = "Adicionar";
        botaoQuantidade.onclick = () => atualizarQuantidade(produto.codigo);

        acoes.append(botaoValor, botaoQuantidade);
        linha.appendChild(acoes);

        lista.appendChild(linha);

    });
}

// Buscar produto
function buscarProduto(codigo) {
    return produtos.find(produto => produto.codigo === codigo);
}

// Atualizar valor
function atualizarValor(codigoProduto) {

    const produto = buscarProduto(codigoProduto);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    const novoValor = prompt("Digite o novo valor:");

    if (novoValor === null || novoValor.trim() === "") return;

    const valor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Valor inválido!");
        return;
    }

    produto.valor = valor;

    listarProdutos();
    mostrarResumo();

}

// Atualizar quantidade
function atualizarQuantidade(codigoProduto) {

    const produto = buscarProduto(codigoProduto);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    const quantidade = Number(
        prompt("Quantas unidades deseja adicionar?")
    );

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        alert("Quantidade inválida!");
        return;
    }

    produto.quantidade += quantidade;

    listarProdutos();
    mostrarResumo();

}

// Mostrar resumo do estoque
function mostrarResumo() {

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    const unidades = produtos.reduce(
        (total, produto) => total + produto.quantidade, 0
    );

    document.getElementById("totalUnidades").textContent =
        unidades;

    const valorTotal = produtos.reduce(
        (total, produto) =>
            total + produto.quantidade * produto.valor, 0
    );

    document.getElementById("valorEstoque").textContent =
        valorTotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

// Mensagem de cadastro
formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    try {

        const descricao = document.getElementById("descricao").value;
        const quantidade = Number(document.getElementById("quantidade").value);
        const valor = Number(document.getElementById("valor").value);

        cadastrarProduto(descricao, quantidade, valor);

        formulario.reset();

        document.getElementById("mensagem").textContent =
            "Produto cadastrado com sucesso!";

    } catch (erro) {

        document.getElementById("mensagem").textContent =
            erro.message;

    }

});

// Pesquisa de produtos
document.getElementById("busca").addEventListener("input", listarProdutos);

// Inicializar sistema
listarProdutos();
mostrarResumo();
