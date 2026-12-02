
// CARRINHO DE COMPRAS
let carrinho = [];
let total = 0;

// ADICIONAR PRODUTO
function adicionarCarrinho(nome, preco) {
    carrinho.push({
        nome: nome,
        preco: preco
    \});

    atualizarCarrinho();

    alert(nome + " foi adicionado ao carrinho!");
\}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    let lista = document.getElementById("lista-carrinho");
    let quantidade = document.getElementById("quantidade");
    let valorTotal = document.getElementById("valor-total");

    lista.innerHTML = "";
    total = 0;

    carrinho.forEach((produto, index) => {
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
$0