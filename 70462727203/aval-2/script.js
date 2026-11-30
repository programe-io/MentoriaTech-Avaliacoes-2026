// Executa os scripts após o carregamento completo da página
document.addEventListener('DOMContentLoaded', () => {

    // 1. Rolagem suave ao clicar no botão do banner
    const btnCatalogo = document.getElementById('btn-catalogo');
    const secaoCatalogo = document.getElementById('catalogo');

    if (btnCatalogo && secaoCatalogo) {
        btnCatalogo.addEventListener('click', () => {
            secaoCatalogo.scrollIntoView({ behavior: 'smooth' \});
        \});
    \}

    // 2. Interatividade ao clicar nos botões de compra
    const botoesComprar = document.querySelectorAll('.comprar-btn');

    botoesComprar.forEach(botao => {
        botao.addEventListener('click', (evento) => {
            const cardProduto = evento.target.closest('.catalog-item');
            const nomeProduto = cardProduto.querySelector('h3').innerText;
            const precoProduto = cardProduto.querySelector('.price').innerText;

            alert(`🌸 Produto adicionado à cesta!\\n\\nItem: \${nomeProduto\}\\nValor: \${precoProduto\}`);
        \});
    \});

\});
$0