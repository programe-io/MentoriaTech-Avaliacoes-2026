// 1. Seleciona o botão e o parágrafo do HTML usando o ID e a tag
const botao = document.getElementById('meuBotao');
const paragrafo = document.querySelector('#inicio p');

// 2. Adiciona um "ouvinte" que espera o usuário clicar no botão
botao.addEventListener('click', function() {
  // Altera o texto do parágrafo na tela
  paragrafo.textContent = 'Você clicou no botão! O JavaScript está funcionando.';
  
  // Muda a cor de fundo do botão para verde
  botao.style.backgroundColor = '#27ae60';
  botao.textContent = 'Clicado!';
});