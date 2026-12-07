
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const form = document.getElementById("produtoForm");

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// CADASTRAR E EDITAR PRODUTOS
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const editando = document.getElementById("editando").value;

    const codigo = document.getElementById("codigo").value.trim();
    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const preco = Number(document.getElementById("preco").value);
    const quantidade = Number(document.getElementById("quantidade").value);
    const minimo = Number(document.getElementById("minimo").value);

    if (
        !codigo || !nome || !categoria ||
        !Number.isFinite(preco) || preco < 0 ||
        !Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isInteger(minimo) || minimo < 0
    ) {
        alert("Preencha os campos corretamente!");
        return;
    }

    const codigoExistente = produtos.find(p =>
        p.codigo.toLowerCase() === codigo.toLowerCase() &&
        p.id !== Number(editando)
    );

    if (codigoExistente) {
        alert("Este código já está cadastrado!");
        return;
    }

    const produto = {
        id: editando ? Number(editando) : Date.now(),
        codigo,
        nome,
        categoria,
        preco,
        quantidade,
        minimo
    };

    if (editando) {
        const indice = produtos.findIndex(
            p => p.id === Number(editando)
        );

        produtos[indice] = produto;
    } else {
        produtos.push(produto);
    }

    salvarDados();
    atualizarSistema();
    form.reset();

    document.getElementById("editando").value = "";
    document.getElementById("minimo").value = 5;
    document.getElementById("btnSalvar").textContent =
        "Cadastrar Produto";
});

// LISTAR PRODUTOS
function listarProdutos(filtro = "") {

    const tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    const filtrados = produtos.filter(p =>
        p.nome.toLowerCase().includes(filtro.toLowerCase()) ||
        p.codigo.toLowerCase().includes(filtro.toLowerCase()) ||
        p.categoria.toLowerCase().includes(filtro.toLowerCase())
    );

    if (filtrados.length === 0) {
        tabela.innerHTML = `
            <tr>
                <td colspan="7">Nenhum produto encontrado.</td>
            </tr>
        `;
    }

    filtrados.forEach(p => {

        const situacao = p.quantidade <= p.minimo
            ? '<span class="baixo">Estoque baixo</span>'
            : '<span class="normal">Normal</span>';

        tabela.innerHTML += `
            <tr>
                <td>${p.codigo}</td>
                <td>${p.nome}</td>
                <td>${p.categoria}</td>
                <td>${formatarMoeda(p.preco)}</td>
                <td>${p.quantidade}</td>
                <td>${situacao}</td>

                <td>
                    <button class="btn-editar"
                        onclick="editarProduto(${p.id})">
                        Editar
                    </button>

                    <button class="btn-movimento"
                        onclick="movimentarProduto(${p.id})">
                        Entrada/Saída
                    </button>

                    <button class="btn-excluir"
                        onclick="excluirProduto(${p.id})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}

// EDITAR PRODUTO
function editarProduto(id) {

    const p = produtos.find(p => p.id === id);

    if (!p) return;

    document.getElementById("editando").value = p.id;
    document.getElementById("codigo").value = p.codigo;
    document.getElementById("nome").value = p.nome;
    document.getElementById("categoria").value = p.categoria;
    document.getElementById("preco").value = p.preco;
    document.getElementById("quantidade").value = p.quantidade;
    document.getElementById("minimo").value = p.minimo;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// EXCLUIR PRODUTO
function excluirProduto(id) {

    if (!confirm("Deseja realmente excluir este produto?")) {
        return;
    }

    produtos = produtos.filter(p => p.id !== id);

    salvarDados();
    atualizarSistema();
}

// ENTRADA E SAÍDA DE PRODUTOS
function movimentarProduto(id) {

    const p = produtos.find(p => p.id === id);

    if (!p) return;

    const tipo = prompt(
        "Digite E para entrada ou S para saída:"
    );

    if (!tipo) return;

    const operacao = tipo.trim().toUpperCase();

    if (operacao !== "E" && operacao !== "S") {
        alert("Operação inválida!");
        return;
    }

    const quantidade = Number(
        prompt("Informe a quantidade:")
    );

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe uma quantidade inteira válida!");
        return;
    }

    if (operacao === "E") {
        p.quantidade += quantidade;
    } else {

        if (quantidade > p.quantidade) {
            alert("Estoque insuficiente!");
            return;
        }

        p.quantidade -= quantidade;
    }

    salvarDados();
    atualizarSistema();

    alert("Movimentação realizada com sucesso!");
}

// ATUALIZAR INDICADORES
function atualizarDashboard() {

    const totalProdutos = produtos.length;

    const totalItens = produtos.reduce(
        (total, p) => total + p.quantidade, 0
    );

    const estoqueBaixo = produtos.filter(
        p => p.quantidade <= p.minimo
    ).length;

    const valorEstoque = produtos.reduce(
        (total, p) => total + (p.preco * p.quantidade), 0
    );

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalItens").textContent =
        totalItens;

    document.getElementById("estoqueBaixo").textContent =
        estoqueBaixo;

    document.getElementById("valorEstoque").textContent =
        formatarMoeda(valorEstoque);
}

// PESQUISAR PRODUTOS
document.getElementById("pesquisa").addEventListener(
    "input", function() {
        listarProdutos(this.value);
    }
);

// ATUALIZAR SISTEMA
function atualizarSistema() {
    atualizarDashboard();

    listarProdutos(
        document.getElementById("pesquisa").value
    );
}

// INICIAR SISTEMA
atualizarSistema();
