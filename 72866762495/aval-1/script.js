// ==========================================
// SISTEMA DE CONTROLE DE ESTOQUE
// ==========================================

const CHAVE_ESTOQUE = "meuSistemaEstoque";

let produtos = JSON.parse(
    localStorage.getItem(CHAVE_ESTOQUE) || "[]"
);

const form = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");
const busca = document.getElementById("busca");
const mensagem = document.getElementById("mensagem");

// Salvar produtos
function salvarProdutos() {
    localStorage.setItem(
        CHAVE_ESTOQUE,
        JSON.stringify(produtos)
    );
}

// Formatar valores em reais
function formatarMoeda(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Cadastrar produto
form.addEventListener("submit", function(evento) {

    evento.preventDefault();

    let codigo = document.getElementById("codigo").value.trim();
    let descricao = document.getElementById("descricao").value.trim();

    let quantidade = Number(
        document.getElementById("quantidade").value
    );

    let valor = Number(
        document.getElementById("valor").value
    );

    if (!codigo || !descricao ||
        !Number.isInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isFinite(valor) ||
        valor < 0) {

        mensagem.textContent = "Dados inválidos!";
        return;
    }

    let existe = produtos.some(
        produto => produto.codigo.toLowerCase() === codigo.toLowerCase()
    );

    if (existe) {
        mensagem.textContent = "Código já cadastrado!";
        return;
    }

    let produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);

    salvarProdutos();
    atualizarTela();

    form.reset();

    mensagem.textContent = "Produto cadastrado com sucesso!";
});

// Listar produtos
function listarProdutos() {

    let termo = busca.value.toLowerCase();

    let encontrados = produtos.filter(produto =>
        produto.codigo.toLowerCase().includes(termo) ||
        produto.descricao.toLowerCase().includes(termo)
    );

    lista.innerHTML = "";

    if (encontrados.length === 0) {

        lista.innerHTML = `
            <tr>
                <td colspan="6">
                    Nenhum produto encontrado.
                </td>
            </tr>
        `;

        return;
    }

    encontrados.forEach(function(produto) {

        let linha = document.createElement("tr");

        let dados = [
            produto.codigo,
            produto.descricao,
            produto.quantidade,
            formatarMoeda(produto.valor),
            formatarMoeda(produto.quantidade * produto.valor)
        ];

        dados.forEach(function(texto) {

            let coluna = document.createElement("td");
            coluna.textContent = texto;
            linha.appendChild(coluna);

        });

        let acoes = document.createElement("td");

        acoes.innerHTML = `
            <button class="alterar-valor">Alterar valor</button>
            <button class="alterar-qtd">Alterar qtd.</button>
            <button class="excluir">Excluir</button>
        `;

        acoes.querySelector(".alterar-valor").onclick =
            () => alterarValor(produto.codigo);

        acoes.querySelector(".alterar-qtd").onclick =
            () => alterarQuantidade(produto.codigo);

        acoes.querySelector(".excluir").onclick =
            () => excluirProduto(produto.codigo);

        linha.appendChild(acoes);

        lista.appendChild(linha);

    });
}

// Alterar valor do produto
function alterarValor(codigo) {

    let produto = produtos.find(p => p.codigo === codigo);

    let novoValor = prompt("Digite o novo valor:");

    if (novoValor === null) return;

    novoValor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        alert("Valor inválido!");
        return;
    }

    produto.valor = novoValor;

    salvarProdutos();
    atualizarTela();

    mensagem.textContent = "Valor alterado com sucesso!";
}

// Alterar quantidade
function alterarQuantidade(codigo) {

    let produto = produtos.find(p => p.codigo === codigo);

    let novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null) return;

    novaQuantidade = Number(novaQuantidade);

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Quantidade inválida!");
        return;
    }

    produto.quantidade = novaQuantidade;

    salvarProdutos();
    atualizarTela();

    mensagem.textContent = "Quantidade alterada com sucesso!";
}

// Excluir produto
function excluirProduto(codigo) {

    let confirmar = confirm(
        "Deseja excluir este produto?"
    );

    if (!confirmar) return;

    produtos = produtos.filter(
        produto => produto.codigo !== codigo
    );

    salvarProdutos();
    atualizarTela();

    mensagem.textContent = "Produto excluído!";
}

// Atualizar os números do estoque
function atualizarResumo() {

    let totalProdutos = produtos.length;

    let totalUnidades = produtos.reduce(
        (soma, produto) => soma + produto.quantidade,
        0
    );

    let valorEstoque = produtos.reduce(
        (soma, produto) =>
            soma + produto.quantidade * produto.valor,
        0
    );

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalUnidades").textContent =
        totalUnidades;

    document.getElementById("valorEstoque").textContent =
        formatarMoeda(valorEstoque);
}

// Atualizar a tela
function atualizarTela() {
    listarProdutos();
    atualizarResumo();
}

// Buscar produtos
busca.addEventListener("input", listarProdutos);

// Iniciar sistema
atualizarTela();