// CARRINHO DE COMPRAS
let carrinho = [];

// ADICIONAR PRODUTOS
function adicionarCarrinho(nome, preco) {

    let produto = {
        nome: nome,
        preco: preco
    \};

    carrinho.push(produto);

    atualizarCarrinho();

    alert(nome + " adicionado ao carrinho!");
\}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {

    let lista = document.getElementById("lista-carrinho");
    let quantidade = document.getElementById("quantidade");
    let valorTotal = document.getElementById("valor-total");

    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach(function(produto, index) {

        total += produto.preco;

        let item = document.createElement("li");

        item.innerHTML = `
            \${produto.nome\} - R\$ \${produto.preco.toFixed(2)\}
            <button onclick="removerProduto(\${index\})">
                Remover
            </button>
        `;

        lista.appendChild(item);

    \});

    quantidade.textContent = carrinho.length;

    valorTotal.textContent = total.toFixed(2);
\}

// REMOVER PRODUTO
function removerProduto(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();

\}

// FINALIZAR COMPRA
function finalizarCompra() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;
    \}

    let total = carrinho.reduce(function(soma, produto) {
        return soma + produto.preco;
    \}, 0);

    alert(
        "Compra realizada com sucesso!\\n" +
        "Total da compra: R\$ " + total.toFixed(2)
    );

    carrinho = [];

    atualizarCarrinho();

\}

// MENSAGEM DE BOAS-VINDAS
window.onload = function() {

    console.log("Bem-vindo à CellPhone Store!");
$0