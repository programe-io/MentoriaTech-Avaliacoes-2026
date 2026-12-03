
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

let historico = JSON.parse(localStorage.getItem("historico")) || [];

const form = document.getElementById("formProduto");

// SALVAR DADOS

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
    localStorage.setItem("historico", JSON.stringify(historico));
\}

// FORMATAR MOEDA

function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    \});
\}

// CADASTRAR E EDITAR

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const id = document.getElementById("idProduto").value;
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

        produtos.push({
            id: Date.now(),
            nome,
            categoria,
            quantidade,
            preco,
            minimo
        \});

    \}

    salvarDados();
    form.reset();

    document.getElementById("idProduto").value = "";
    document.getElementById("btnSalvar").textContent =
        "Cadastrar Produto";
    document.getElementById("btnCancelar").hidden = true;

    atualizarSistema();
\});

// PROTEGER TEXTO

function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    \})[char]);
\}

// LISTAR PRODUTOS

function listarProdutos(filtro = "") {

    const tabela = document.getElementById("tabelaProdutos");

    tabela.innerHTML = "";

    const filtrados = produtos.filter(p =>
        p.nome.toLowerCase().includes(filtro.toLowerCase()) ||
        p.categoria.toLowerCase().includes(filtro.toLowerCase())
    );

    filtrados.forEach(p => {

        const status = p.quantidade <= p.minimo
            ? '<span class="status baixo">Estoque baixo</span>'
            : '<span class="status normal">Normal</span>';

        tabela.innerHTML += `
            <tr>
                <td>\${escapar(p.nome)\}</td>
                <td>\${escapar(p.categoria)\}</td>
                <td>\${p.quantidade\}</td>
                <td>\${moeda(p.preco)\}</td>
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

// EDITAR PRODUTO

function editarProduto(id) {

    const p = produtos.find(p => p.id === id);

    if (!p) return;

    document.getElementById("idProduto").value = p.id;
    document.getElementById("nome").value = p.nome;
    document.getElementById("categoria").value = p.categoria;
    document.getElementById("quantidade").value = p.quantidade;
    document.getElementById("preco").value = p.preco;
    document.getElementById("minimo").value = p.minimo;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    document.getElementById("btnCancelar").hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    \});
\}

// CANCELAR EDIÇÃO

document.getElementById("btnCancelar").addEventListener("click", () => {

    form.reset();

    document.getElementById("idProduto").value = "";

    document.getElementById("btnSalvar").textContent =
        "Cadastrar Produto";

    document.getElementById("btnCancelar").hidden = true;

\});

// EXCLUIR PRODUTO

function excluirProduto(id) {

    if (!confirm("Deseja excluir este produto?")) return;

    produtos = produtos.filter(p => p.id !== id);

    salvarDados();
    atualizarSistema();
\}

// REGISTRAR ENTRADA E SAÍDA

function registrarMovimentacao() {

    const id = Number(document.getElementById("produtoMov").value);

    const quantidade = Number(
        document.getElementById("qtdMov").value
    );

    const tipo = document.getElementById("tipoMov").value;

    const produto = produtos.find(p => p.id === id);

    if (!produto || !Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe um produto e uma quantidade válida!");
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
        tipo: tipo,
        quantidade: quantidade,
        data: new Date().toLocaleString("pt-BR")
    \});

    document.getElementById("qtdMov").value = "";

    salvarDados();
    atualizarSistema();
\}

// ATUALIZAR DASHBOARD

function atualizarDashboard() {

    const totalProdutos = produtos.length;

    const totalUnidades = produtos.reduce(
        (total, p) => total + p.quantidade, 0
    );

    const baixoEstoque = produtos.filter(
        p => p.quantidade <= p.minimo
    ).length;

    const valorTotal = produtos.reduce(
        (total, p) => total + p.quantidade * p.preco, 0
    );

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalUnidades").textContent =
        totalUnidades;

    document.getElementById("baixoEstoque").textContent =
        baixoEstoque;

    document.getElementById("valorTotal").textContent =
        moeda(valorTotal);
\}

// ATUALIZAR SELECT

function atualizarSelect() {

    const select = document.getElementById("produtoMov");

    select.innerHTML =
        '<option value="">Selecione um produto</option>';

    produtos.forEach(p => {

        const option = document.createElement("option");

        option.value = p.id;
        option.textContent = p.nome;

        select.appendChild(option);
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
            `\${item.quantidade\} unidade(s) - \${item.produto\}`;

        lista.appendChild(li);
    \});
\}

// PESQUISA

document.getElementById("buscar").addEventListener("input", function() {

    listarProdutos(this.value);

\});

// ATUALIZAR SISTEMA

function atualizarSistema() {

    atualizarDashboard();

    listarProdutos(document.getElementById("buscar").value);

    atualizarSelect();

    atualizarHistorico();

\}

// INICIAR SISTEMA

atualizarSistema();$0