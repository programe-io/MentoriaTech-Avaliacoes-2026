let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let historico = JSON.parse(localStorage.getItem("historico")) || [];

const form = document.getElementById("produtoForm");

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
    localStorage.setItem("historico", JSON.stringify(historico));
\}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    \});
\}

// CADASTRAR E EDITAR PRODUTOS

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("produtoId").value;
    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);
    const minimo = Number(document.getElementById("minimo").value);

    if (!nome || !categoria ||
        quantidade < 0 || preco < 0 || minimo < 0) {
        alert("Preencha os campos corretamente!");
        return;
    \}

    if (id) {
        const produto = produtos.find(p => p.id === Number(id));

        if (!produto) return;

        produto.nome = nome;
        produto.categoria = categoria;
        produto.quantidade = quantidade;
        produto.preco = preco;
        produto.minimo = minimo;

    \} else {
        const produto = {
            id: Date.now(),
            nome,
            categoria,
            quantidade,
            preco,
            minimo
        \};

        produtos.push(produto);
    \}

    salvarDados();
    form.reset();
    document.getElementById("produtoId").value = "";
    document.getElementById("btnSalvar").textContent =
        "Cadastrar Produto";
    document.getElementById("btnCancelar").hidden = true;

    atualizarSistema();
\});

// LISTAR PRODUTOS

function listarProdutos(filtro = "") {
    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    const filtrados = produtos.filter(p =>
        p.nome.toLowerCase().includes(filtro.toLowerCase()) ||
        p.categoria.toLowerCase().includes(filtro.toLowerCase())
    );

    filtrados.forEach(p => {

        const status = p.quantidade <= p.minimo
            ? '<span class="status baixo">Estoque baixo</span>'
            : '<span class="status normal">Normal</span>';

        lista.innerHTML += `
            <tr>
                <td>\${escapar(p.nome)\}</td>
                <td>\${escapar(p.categoria)\}</td>
                <td>\${p.quantidade\}</td>
                <td>\${formatarMoeda(p.preco)\}</td>
                <td>\${status\}</td>
                <td>
                    <div class="acoes">
                        <button class="editar"
                            onclick="editarProduto(\${p.id\})">
                            Editar
                        </button>

                        <button class="excluir"
                            onclick="excluirProduto(\${p.id\})">
                            Excluir
                        </button>
                    </div>
                </td>
            </tr>
        `;
    \});
\}

// PROTEGER TEXTO INSERIDO NA TABELA

function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    \})[char]);
\}

// EDITAR PRODUTO

function editarProduto(id) {
    const p = produtos.find(p => p.id === id);

    if (!p) return;

    document.getElementById("produtoId").value = p.id;
    document.getElementById("nome").value = p.nome;
    document.getElementById("categoria").value = p.categoria;
    document.getElementById("quantidade").value = p.quantidade;
    document.getElementById("preco").value = p.preco;
    document.getElementById("minimo").value = p.minimo;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    document.getElementById("btnCancelar").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" \});
\}

// CANCELAR EDIÇÃO

document.getElementById("btnCancelar").addEventListener("click", () => {
    form.reset();
    document.getElementById("produtoId").value = "";
    document.getElementById("btnSalvar").textContent =
        "Cadastrar Produto";
    document.getElementById("btnCancelar").hidden = true;
\});

// EXCLUIR PRODUTO

function excluirProduto(id) {
    if (!confirm("Deseja realmente excluir este produto?")) return;

    produtos = produtos.filter(p => p.id !== id);

    salvarDados();
    atualizarSistema();
\}

// MOVIMENTAÇÃO DE ESTOQUE

function movimentarEstoque() {
    const id = Number(document.getElementById("produtoMovimento").value);
    const quantidade = Number(
        document.getElementById("quantidadeMovimento").value
    );

    const tipo = document.getElementById("tipoMovimento").value;

    const produto = produtos.find(p => p.id === id);

    if (!produto || !Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Selecione um produto e informe uma quantidade válida!");
        return;
    \}

    if (tipo === "entrada") {
        produto.quantidade += quantidade;
    \} else {
        if (produto.quantidade < quantidade) {
            alert("Estoque insuficiente!");
            return;
        \}

        produto.quantidade -= quantidade;
    \}

    historico.unshift({
        produto: produto.nome,
        tipo,
        quantidade,
        data: new Date().toLocaleString("pt-BR")
    \});

    document.getElementById("quantidadeMovimento").value = "";

    salvarDados();
    atualizarSistema();
\}

// ATUALIZAR DASHBOARD

function atualizarDashboard() {
    const totalProdutos = produtos.length;

    const totalItens = produtos.reduce(
        (total, p) => total + p.quantidade, 0
    );

    const estoqueBaixo = produtos.filter(
        p => p.quantidade <= p.minimo
    ).length;

    const valorEstoque = produtos.reduce(
        (total, p) => total + p.quantidade * p.preco, 0
    );

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalItens").textContent =
        totalItens;

    document.getElementById("estoqueBaixo").textContent =
        estoqueBaixo;

    document.getElementById("valorEstoque").textContent =
        formatarMoeda(valorEstoque);
\}

// ATUALIZAR SELEÇÃO DE PRODUTOS

function atualizarSelecao() {
    const select = document.getElementById("produtoMovimento");

    select.innerHTML =
        '<option value="">Selecione um produto</option>';

    produtos.forEach(p => {
        select.innerHTML += `
            <option value="\${p.id\}">
                \${escapar(p.nome)\}
            </option>
        `;
    \});
\}

// HISTÓRICO

function atualizarHistorico() {
    const lista = document.getElementById("historico");

    lista.innerHTML = "";

    historico.forEach(item => {
        const li = document.createElement("li");

        li.textContent =
            `\${item.data\} - \${item.tipo === "entrada" ? "Entrada" : "Saída"\}: ` +
            `\${item.quantidade\} unidade(s) de \${item.produto\}`;

        lista.appendChild(li);
    \});
\}

// PESQUISAR PRODUTOS

document.getElementById("pesquisa").addEventListener("input", function() {
    listarProdutos(this.value);
\});

// ATUALIZAR SISTEMA

function atualizarSistema() {
    atualizarDashboard();
    listarProdutos(document.getElementById("pesquisa").value);
    atualizarSelecao();
    atualizarHistorico();
\}

// INICIALIZAÇÃO$0