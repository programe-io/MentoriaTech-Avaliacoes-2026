
// LOJA DE GARRAFAS

// LISTA DE PRODUTOS
const produtos = [
    {
        nome: "Garrafa Térmica",
        preco: 89.90,
        imagem: "garrafa1.jpg"
    \},
    {
        nome: "Garrafa Esportiva",
        preco: 49.90,
        imagem: "garrafa2.jpg"
    \},
    {
        nome: "Garrafa de Vidro",
        preco: 39.90,
        imagem: "garrafa3.jpg"
    \},
    {
        nome: "Garrafa Inox",
        preco: 69.90,
        imagem: "garrafa4.jpg"
    \}
];

// CARRINHO DE COMPRAS
let carrinho = [];

// MOSTRAR PRODUTOS
function mostrarProdutos() {
    const area = document.getElementById("produtos");

    area.innerHTML = "";

    produtos.forEach((produto, index) => {
        area.innerHTML += `
            <div class="produto">
                <img src="\${produto.imagem\}" alt="\${produto.nome\}">
                <h3>\${produto.nome\}</h3>
                <p>R\$ \${produto.preco.toFixed(2)\}</p>
                <button onclick="adicionarCarrinho(\${index\})">
                    Adicionar ao carrinho
                </button>
            </div>
        `;
    \});
\}

// ADICIONAR AO CARRINHO
function adicionarCarrinho(index) {
    carrinho.push(produtos[index]);

    atualizarCarrinho();

    alert("Produto adicionado ao carrinho!");
\}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    const lista = document.getElementById("carrinho");
    const total = document.getElementById("total");

    lista.innerHTML = "";

    let valorTotal = 0;

    carrinho.forEach((produto, index) => {
        valorTotal += produto.preco;

        lista.innerHTML += `
            <li>
                \${produto.nome\} - R\$ \${produto.preco.toFixed(2)\}
                <button onclick="removerCarrinho(\${index\})">
                    Remover
                </button>
            </li>
        `;
    \});

    total.innerText = "Total: R\$ " + valorTotal.toFixed(2);
\}

// REMOVER PRODUTO
function removerCarrinho(index) {
    carrinho.splice(index, 1);

    atualizarCarrinho();
\}

// FINALIZAR COMPRA
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    \}

    alert("Compra realizada com sucesso!");

    carrinho = [];

    atualizarCarrinho();
\}

// INICIAR LOJA
mostrarProdutos();$0