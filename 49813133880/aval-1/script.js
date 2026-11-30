// LISTA DE PRODUTOS
const produtos = [
    {
        id: 1,
        nome: "Caderno Universitário",
        preco: 25.90,
        categoria: "Cadernos",
        imagem: "caderno.jpg"
    \},
    {
        id: 2,
        nome: "Mochila Escolar",
        preco: 89.90,
        categoria: "Mochilas",
        imagem: "mochila.jpg"
    \},
    {
        id: 3,
        nome: "Estojo Escolar",
        preco: 19.90,
        categoria: "Estojos",
        imagem: "estojo.jpg"
    \},
    {
        id: 4,
        nome: "Kit de Canetas",
        preco: 15.90,
        categoria: "Escrita",
        imagem: "canetas.jpg"
    \},
    {
        id: 5,
        nome: "Lápis de Cor",
        preco: 22.90,
        categoria: "Escrita",
        imagem: "lapis.jpg"
    \},
    {
        id: 6,
        nome: "Borracha Escolar",
        preco: 3.50,
        categoria: "Escrita",
        imagem: "borracha.jpg"
    \}
];

// CARRINHO DE COMPRAS
let carrinho = [];

// FORMATAR PREÇO
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    \});
\}

// MOSTRAR PRODUTOS
function mostrarProdutos(lista = produtos) {

    const area = document.getElementById("produtos");

    area.innerHTML = "";

    lista.forEach(produto => {

        area.innerHTML += `
            <div class="produto">

                <img src="\${produto.imagem\}"
                     alt="\${produto.nome\}">

                <h3>\${produto.nome\}</h3>

                <p>\${produto.categoria\}</p>

                <strong>
                    \${formatarPreco(produto.preco)\}
                </strong>

                <button onclick="adicionarCarrinho(\${produto.id\})">
                    Adicionar ao Carrinho
                </button>

            </div>
        `;
    \});
\}

// ADICIONAR AO CARRINHO
function adicionarCarrinho(id) {

    const produto = produtos.find(p => p.id === id);

    if (produto) {

        carrinho.push(produto);

        atualizarCarrinho();

        alert(produto.nome + " adicionado ao carrinho!");
    \}
\}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {

    const area = document.getElementById("carrinho");

    area.innerHTML = "";

    let total = 0;

    carrinho.forEach((produto, index) => {

        total += produto.preco;

        area.innerHTML += `
            <div class="item-carrinho">

                <h4>\${produto.nome\}</h4>

                <p>\${formatarPreco(produto.preco)\}</p>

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

// PESQUISAR PRODUTOS
function pesquisarProduto() {

    const pesquisa = document
        .getElementById("pesquisa")
        .value.toLowerCase();

    const resultado = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(pesquisa)
    );

    mostrarProdutos(resultado);
\}

// FILTRAR CATEGORIAS
function filtrarCategoria(categoria) {

    if (categoria === "Todos") {

        mostrarProdutos();

    \} else {

        const resultado = produtos.filter(produto =>
            produto.categoria === categoria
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
        (soma, produto) => soma + produto.preco, 0
    );

    alert(
        "Pedido realizado com sucesso!\\n\\n" +
        "Quantidade de produtos: " + carrinho.length +
        "\\nValor total: " + formatarPreco(total)
    );

    carrinho = [];

    atualizarCarrinho();
\}

// INICIALIZAR LOJA
mostrarProdutos();

atualizarCarrinho();$0