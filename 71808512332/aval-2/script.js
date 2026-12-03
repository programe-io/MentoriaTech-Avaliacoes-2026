// Aguarda o HTML carregar completamente antes de executar o código
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Seleciona os elementos do seu HTML
  const botao = document.querySelector('.btn');
  const titulo = document.querySelector('h1');
  const paragrafo = document.querySelector('p');

  // 2. Adiciona um evento de clique ao botão
  if (botao) {
    botao.addEventListener('click', (evento) => {
      // Evita que a página recarregue por causa do href="#"
      evento.preventDefault();

      // Altera o texto e a cor do título
      titulo.textContent = 'Interação Funcionando!';
      titulo.style.color = '#2563eb';

      // Altera o texto do parágrafo e do botão
      paragrafo.textContent = 'Você clicou no botão e o JavaScript atualizou a página dinamicamente.';
      botao.textContent = 'Clicado com sucesso!';
    });
  }

});
