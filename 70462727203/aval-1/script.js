// Aguarda o carregamento completo do DOM para executar os scripts
document.addEventListener('DOMContentLoaded', () => {

    // 1. Botão do Banner para rolar suavemente até o cardápio
    const btnCardapio = document.getElementById('btn-cardapio');
    const secaoCardapio = document.getElementById('cardapio');

    if (btnCardapio && secaoCardapio) {
        btnCardapio.addEventListener('click', () => {
            secaoCardapio.scrollIntoView({ behavior: 'smooth' \});
        \});
    \}

    // 2. Interatividade nos botões de pedido do cardápio
    const botoesPedir = document.querySelectorAll('.pedir-btn');

    botoesPedir.forEach(botao => {
        botao.addEventListener('click', (evento) => {
            // Pega o nome do item com base no elemento pai (card)
            const cardItem = evento.target.closest('.menu-item');
            const nomeItem = cardItem.querySelector('h3').innerText;

            // Exibe um alerta simulando a adição ao pedido
            alert(`☕ Item adicionado com sucesso!\\n\\nVocê selecionou: \${nomeItem\}.`);
        \});
    \});

\});$0