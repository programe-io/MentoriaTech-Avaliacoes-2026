
// LOJA DE PERFUMES - ESSÊNCIA E CHARME

// Lista de produtos
const perfumes = [
    {
        id: 1,
        nome: "Flor de Cerejeira",
        preco: 129.90,
        categoria: "Feminino"
    \},
    {
        id: 2,
        nome: "Blue Ocean",
        preco: 159.90,
        categoria: "Masculino"
    \},
    {
        id: 3,
        nome: "Vanilla Dream",
        preco: 119.90,
        categoria: "Feminino"
    \},
    {
        id: 4,
        nome: "Black Intense",
        preco: 189.90,
        categoria: "Masculino"
    \},
    {
        id: 5,
        nome: "Sweet Flower",
        preco: 99.90,
        categoria: "Feminino"
    \}
];

// Carrinho de compras
let carrinho = [];

// Mostrar perfumes
function mostrarPerfumes() {
    console.log("=== ESSÊNCIA E CHARME ===");

    perfumes.forEach(perfume => {
        console.log(
            perfume.id + " - " +
            perfume.nome + " - R\$ " +
            perfume.preco.toFixed(2)
        );
    \});
\}

// Adicionar perfume ao carrinho
function adicionarCarrinho(id) {
    const perfume = perfumes.find(item => item.id === id);

    if (perfume) {
        carrinho.push(perfume);

        console.log(perfume.nome + " foi adicionado ao carrinho!");
    \} else {
        console.log("Perfume não encontrado!");
    \}
\}

// Mostrar carrinho
function mostrarCarrinho() {
    console.log("=== SEU CARRINHO ===");

    if (carrinho.length === 0) {
        console.log("Seu carrinho está vazio!");
        return;
    \}

    carrinho.forEach(item => {
        console.log(
            item.nome + " - R\$ " +
            item.preco.toFixed(2)
        );
    \});

    console.log("Total: R\$ " + calcularTotal().toFixed(2));
\}

// Calcular valor total
function calcularTotal() {
    return carrinho.reduce((total, item) => {
        return total + item.preco;
    \}, 0);
\}

// Finalizar compra
function finalizarCompra() {
    if (carrinho.length === 0) {
        console.log("Adicione algum perfume antes!");
        return;
    \}

    console.log("Compra realizada com sucesso!");
    console.log("Total pago: R\$ " + calcularTotal().toFixed(2));

    carrinho = [];
\}

// Executar loja
mostrarPerfumes();

// Exemplo de utilização:
// adicionarCarrinho(1);
// adicionarCarrinho(3);
// mostrarCarrinho();
// finalizarCompra();$0