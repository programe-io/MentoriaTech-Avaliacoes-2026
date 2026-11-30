
// ===================================
// LOJA DE CELULARES - PASSO TECH
// ===================================

// LISTA DE PRODUTOS
const produtos = [
    {
        id: 1,
        nome: "iPhone 15",
        marca: "Apple",
        preco: 4299.90,
        imagem: "https://placehold.co/300x250?text=iPhone+15"
    \},
    {
        id: 2,
        nome: "Samsung Galaxy S24",
        marca: "Samsung",
        preco: 3599.90,
        imagem: "https://placehold.co/300x250?text=Galaxy+S24"
    \},
    {
        id: 3,
        nome: "Motorola Edge 50",
        marca: "Motorola",
        preco: 2199.90,
        imagem: "https://placehold.co/300x250?text=Motorola+Edge"
    \},
    {
        id: 4,
        nome: "Xiaomi Redmi Note 13",
        marca: "Xiaomi",
        preco: 1499.90,
        imagem: "https://placehold.co/300x250?text=Redmi+Note+13"
    \},
    {
        id: 5,
        nome: "iPhone 14",
        marca: "Apple",
        preco: 3299.90,
        imagem: "https://placehold.co/300x250?text=iPhone+14"
    \},
    {
        id: 6,
        nome: "Samsung Galaxy A55",
        marca: "Samsung",
        preco: 1899.90,
        imagem: "https://placehold.co/300x250?text=Galaxy+A55"
    \}
];

// CARRINHO
let carrinho = [];

// ELEMENTOS HTML
const listaProdutos = document.getElementById("lista-produtos");
const listaCarrinho = document.getElementById("lista-carrinho");
const totalCarrinho = document.getElementById("total");
const quantidadeCarrinho = document.getElementById("quantidade");
const campoPesquisa = document.getElementById("pesquisa");
const filtroMarca = document.getElementById("filtro-marca");

// FORMATAR PREÇOS
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    \});
\}

// MOSTRAR PRODUTOS
function mostrarProdutos(lista = produtos) {
    listaProdutos.innerHTML = "";

    if (lista.length === 0) {
        listaProdutos.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    \}

    lista.forEach(produto => {
        const card = document.createElement("div");
        card.className = "produto";

        card.innerHTML = `
            <img src="\${produto.imagem\}" alt="\${produto.nome\}">
            <h3>\${produto.nome\}</h3>
            <p>Marca: \${produto.marca\}</p>
            <strong>\${formatarPreco(produto.preco)\}</strong>
            <button onclick="adicionarCarrinho(\${produto.id\})">
                Adicionar ao carrinho
            </button>
        `;

        listaProdutos.appendChild(card);
    \});
\}

// ADICIONAR AO CARRINHO
function adicionarCarrinho(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    carrinho.push(produto);

    atualizarCarrinho();

    alert(`\${produto.nome\} foi adicionado ao carrinho!`);
\}

// REMOVER DO CARRINHO
function removerCarrinho(indice) {
    carrinho.splice(indice, 1);
    atualizarCarrinho();
\}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    listaCarrinho.innerHTML = "";

    let total = 0;

    carrinho.forEach((produto, indice) => {
        total += produto.preco;

        const item = document.createElement("div");
        item.className = "item-carrinho";

        item.innerHTML = `
            <span>\${produto.nome\}</span>
            <strong>\${formatarPreco(produto.preco)\}</strong>
            <button onclick="removerCarrinho(\${indice\})">
                Remover
            </button>
        `;

        listaCarrinho.appendChild(item);
    \});

    totalCarrinho.textContent = formatarPreco(total);
    quantidadeCarrinho.textContent = carrinho.length;
\}

// PESQUISAR PRODUTOS
function pesquisarProdutos() {
    const texto = campoPesquisa.value.toLowerCase();

    const resultado = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(texto) ||
        produto.marca.toLowerCase().includes(texto)
    );

    mostrarProdutos(resultado);
\}

// FILTRAR POR MARCA
function filtrarMarca() {
    const marca = filtroMarca.value;

    const resultado = marca === "Todas"
        ? produtos
        : produtos.filter(produto => produto.marca === marca);

    mostrarProdutos(resultado);
\}

// FINALIZAR COMPRA
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    \}

    const total = carrinho.reduce(
        (soma, produto) => soma + produto.preco,
        0
    );

    alert(
        "Compra simulada com sucesso!\\n" +
        "Total: " + formatarPreco(total)
    );

    carrinho = [];
    atualizarCarrinho();
\}

// EVENTOS
campoPesquisa.addEventListener("input", pesquisarProdutos);
filtroMarca.addEventListener("change", filtrarMarca);

// INICIAR LOJA
mostrarProdutos();
atualizarCarrinho();$0