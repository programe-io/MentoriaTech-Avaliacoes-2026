// LISTA DE PERFUMES
const perfumes = [
    {
        id: 1,
        nome: "Perfume Elegance",
        preco: 159.90,
        categoria: "Feminino",
        imagem: "perfume1.jpg"
    \},
    {
        id: 2,
        nome: "Perfume Black",
        preco: 189.90,
        categoria: "Masculino",
        imagem: "perfume2.jpg"
    \},
    {
        id: 3,
        nome: "Perfume Floral",
        preco: 129.90,
        categoria: "Feminino",
        imagem: "perfume3.jpg"
    \},
    {
        id: 4,
        nome: "Perfume Premium",
        preco: 219.90,
        categoria: "Masculino",
        imagem: "perfume4.jpg"
    \}
];

// CARRINHO
let carrinho = [];

// FORMATAR PREÇOS
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    \});
\}

// MOSTRAR PRODUTOS
function mostrarProdutos(lista = perfumes) {
    const area = document.getElementById("produtos");

    area.innerHTML = "";

    lista.forEach(perfume => {
        area.innerHTML += `
            <div class="produto">
                <img src="\${perfume.imagem\}" alt="\${perfume.nome\}">

                <h3>\${perfume.nome\}</h3>

                <p>\${perfume.categoria\}</p>

                <strong>\${formatarPreco(perfume.preco)\}</strong>

                <button onclick="adicionarCarrinho(\${perfume.id\})">
                    Adicionar ao Carrinho
                </button>
            </div>
        `;
    \});
\}

// ADICIONAR AO CARRINHO
function adicionarCarrinho(id) {
    const perfume = perfumes.find(p => p.id === id);

    if (perfume) {
        carrinho.push(perfume);
        atualizarCarrinho();

        alert(perfume.nome + " adicionado ao carrinho!");
    \}
\}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    const area = document.getElementById("carrinho");

    area.innerHTML = "";

    let total = 0;

    carrinho.forEach((perfume, index) => {
        total += perfume.preco;

        area.innerHTML += `
            <div class="item-carrinho">
                <span>\${perfume.nome\}</span>

                <span>\${formatarPreco(perfume.preco)\}</span>

                <button onclick="removerCarrinho(\${index\})">
                    Remover
                </button>
            </div>
        `;
    \});

    document.getElementById("total").innerText =
        formatarPreco(total);

    document.getElementById("quantidade").innerText =
        carrinho.length;
\}

// REMOVER PRODUTO
function removerCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
\}

// PESQUISAR PERFUMES
function pesquisarPerfume() {
    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    const resultado = perfumes.filter(perfume =>
        perfume.nome.toLowerCase().includes(pesquisa)
    );

    mostrarProdutos(resultado);
\}

// FILTRAR CATEGORIAS
function filtrarCategoria(categoria) {
    if (categoria === "Todos") {
        mostrarProdutos();
    \} else {
        const resultado = perfumes.filter(perfume =>
            perfume.categoria === categoria
        );

        mostrarProdutos(resultado);
    \}
\}

// FINALIZAR COMPRA
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    \}

    const total = carrinho.reduce(
        (soma, perfume) => soma + perfume.preco, 0
    );

    alert(
        "Compra finalizada com sucesso!\\n" +
        "Total: " + formatarPreco(total)
    );

    carrinho = [];
    atualizarCarrinho();
\}

// INICIAR LOJA
mostrarProdutos();
atualizarCarrinho();

Elementos HTML necessários
Para esse JavaScript funcionar, adicione estes elementos ao HTML:

HTML




<!-- PESQUISA -->
<input
    type="text"
    id="pesquisa"
    placeholder="Pesquisar perfume..."
    oninput="pesquisarPerfume()"
>

<!-- FILTROS -->
<button onclick="filtrarCategoria('Todos')">Todos</button>
<button onclick="filtrarCategoria('Feminino')">Femininos</button>
<button onclick="filtrarCategoria('Masculino')">Masculinos</button>

<!-- PRODUTOS -->
<section id="produtos"></section>

<!-- CARRINHO -->
<h2>Meu Carrinho</h2>

<p>Quantidade: <span id="quantidade">0</span></p>

<div id="carrinho"></div>

<h3>Total: <span id="total">R\$ 0,00</span></h3>

<button onclick="finalizarCompra()">
    Finalizar Compra
</button>$0