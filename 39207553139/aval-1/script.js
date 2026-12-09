
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let movimentos = JSON.parse(localStorage.getItem("movimentos")) || [];

const formProduto = document.getElementById("formProduto");
const formMovimento = document.getElementById("formMovimento");

const moeda = valor => Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
});

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
    localStorage.setItem("movimentos", JSON.stringify(movimentos));
}

function gerarId() {
    return crypto.randomUUID();
}

// DATA ATUAL
document.getElementById("dataAtual").textContent =
    new Date().toLocaleDateString("pt-BR");

// CADASTRAR PRODUTO
formProduto.addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("produtoId").value;
    const codigo = document.getElementById("codigo").value.trim();

    const codigoDuplicado = produtos.some(p =>
        p.codigo.toLowerCase() === codigo.toLowerCase() &&
        p.id !== id
    );

    if (codigoDuplicado) {
        alert("Este código já está cadastrado!");
        return;
    }

    const dados = {
        id: id || gerarId(),
        nome: document.getElementById("nome").value.trim(),
        codigo,
        categoria: document.getElementById("categoria").value.trim(),
        quantidade: Number(document.getElementById("quantidade").value),
        minimo: Number(document.getElementById("minimo").value),
        compra: Number(document.getElementById("compra").value),
        venda: Number(document.getElementById("venda").value),
        fornecedor: document.getElementById("fornecedor").value.trim()
    };

    if (id) {
        const index = produtos.findIndex(p => p.id === id);
        if (index !== -1) {
            produtos[index] = dados;
        }
    } else {
        produtos.push(dados);
    }

    salvarDados();
    formProduto.reset();
    cancelarEdicao();
    atualizarSistema();

    alert("Produto salvo com sucesso!");
});

// LISTAR PRODUTOS
function listarProdutos(filtro = "") {
    const lista = document.getElementById("listaProdutos");

    const filtrados = produtos.filter(p =>
        `${p.nome} ${p.codigo} ${p.categoria}`
        .toLowerCase().includes(filtro.toLowerCase())
    );

    lista.innerHTML = "";

    if (filtrados.length === 0) {
        lista.innerHTML = `
            <tr>
                <td colspan="7">Nenhum produto encontrado.</td>
            </tr>
        `;
        return;
    }

    filtrados.forEach(p => {
        const estoqueBaixo = p.quantidade <= p.minimo;

        lista.innerHTML += `
            <tr>
                <td>${escapar(p.nome)}</td>
                <td>${escapar(p.codigo)}</td>
                <td>${escapar(p.categoria || "-")}</td>
                <td>${p.quantidade}</td>
                <td>${moeda(p.venda)}</td>
                <td>
                    <span class="status ${estoqueBaixo ? "baixo" : "ok"}">
                        ${estoqueBaixo ? "Estoque baixo" : "Normal"}
                    </span>
                </td>
                <td>
                    <div class="acoes">
                        <button class="editar"
                            onclick="editarProduto('${p.id}')">
                            Editar
                        </button>
                        <button class="excluir"
                            onclick="excluirProduto('${p.id}')">
                            Excluir
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
}

// PROTEGER TEXTO EXIBIDO NA TABELA
function escapar(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

// EDITAR
function editarProduto(id) {
    const p = produtos.find(item => item.id === id);

    if (!p) return;

    document.getElementById("produtoId").value = p.id;
    document.getElementById("nome").value = p.nome;
    document.getElementById("codigo").value = p.codigo;
    document.getElementById("categoria").value = p.categoria;
    document.getElementById("quantidade").value = p.quantidade;
    document.getElementById("minimo").value = p.minimo;
    document.getElementById("compra").value = p.compra;
    document.getElementById("venda").value = p.venda;
    document.getElementById("fornecedor").value = p.fornecedor;

    document.getElementById("tituloFormulario").textContent =
        "Editar produto";

    document.getElementById("btnSalvar").textContent =
        "Atualizar produto";

    document.getElementById("btnCancelar").hidden = false;

    document.getElementById("cadastro").scrollIntoView({
        behavior: "smooth"
    });
}

// CANCELAR EDIÇÃO
function cancelarEdicao() {
    formProduto.reset();

    document.getElementById("produtoId").value = "";
    document.getElementById("tituloFormulario").textContent =
        "Cadastrar produto";

    document.getElementById("btnSalvar").textContent =
        "Cadastrar produto";

    document.getElementById("btnCancelar").hidden = true;
}

// EXCLUIR
function excluirProduto(id) {
    const p = produtos.find(item => item.id === id);

    if (!p) return;

    if (confirm(`Deseja excluir o produto ${p.nome}?`)) {
        produtos = produtos.filter(item => item.id !== id);
        salvarDados();
        atualizarSistema();
    }
}

// PESQUISAR
document.getElementById("pesquisa").addEventListener("input", e => {
    listarProdutos(e.target.value);
});

// SELECIONAR PRODUTOS PARA MOVIMENTAÇÃO
function atualizarSelect() {
    const select = document.getElementById("produtoMovimento");

    select.innerHTML = '<option value="">Selecione um produto</option>';

    produtos.forEach(p => {
        select.innerHTML += `
            <option value="${p.id}">
                ${escapar(p.nome)} (${escapar(p.codigo)})
            </option>
        `;
    });
}

// REGISTRAR ENTRADA OU SAÍDA
formMovimento.addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("produtoMovimento").value;
    const tipo = document.getElementById("tipoMovimento").value;
    const quantidade = Number(
        document.getElementById("quantidadeMovimento").value
    );
    const observacao = document.getElementById("observacao").value.trim();

    const produto = produtos.find(p => p.id === id);

    if (!produto || !Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe um produto e uma quantidade válida.");
        return;
    }

    if (tipo === "saida" && produto.quantidade < quantidade) {
        alert("Estoque insuficiente!");
        return;
    }

    if (tipo === "entrada") {
        produto.quantidade += quantidade;
    } else {
        produto.quantidade -= quantidade;
    }

    movimentos.unshift({
        id: gerarId(),
        produto: produto.nome,
        tipo,
        quantidade,
        observacao,
        data: new Date().toLocaleString("pt-BR")
    });

    salvarDados();
    formMovimento.reset();
    atualizarSistema();

    alert("Movimentação registrada com sucesso!");
});

// HISTÓRICO
function listarMovimentos() {
    const tabela = document.getElementById("historico");

    tabela.innerHTML = "";

    if (movimentos.length === 0) {
        tabela.innerHTML = `
            <tr><td colspan="5">Nenhuma movimentação registrada.</td></tr>
        `;
        return;
    }

    movimentos.forEach(m => {
        tabela.innerHTML += `
            <tr>
                <td>${escapar(m.data)}</td>
                <td>${escapar(m.produto)}</td>
                <td class="${m.tipo}">
                    ${m.tipo === "entrada" ? "Entrada" : "Saída"}
                </td>
                <td>${m.quantidade}</td>
                <td>${escapar(m.observacao || "-")}</td>
            </tr>
        `;
    });
}

// DASHBOARD
function atualizarDashboard() {
    const total = produtos.length;

    const unidades = produtos.reduce(
        (soma, p) => soma + p.quantidade, 0
    );

    const baixo = produtos.filter(
        p => p.quantidade <= p.minimo
    ).length;

    const valor = produtos.reduce(
        (soma, p) => soma + (p.quantidade * p.compra), 0
    );

    document.getElementById("totalProdutos").textContent = total;
    document.getElementById("totalUnidades").textContent = unidades;
    document.getElementById("estoqueBaixo").textContent = baixo;
    document.getElementById("valorEstoque").textContent = moeda(valor);
}

// ATUALIZAR SISTEMA
function atualizarSistema() {
    listarProdutos(document.getElementById("pesquisa").value);
    atualizarDashboard();
    atualizarSelect();
    listarMovimentos();
}

// INICIALIZAÇÃO
atualizarSistema();
