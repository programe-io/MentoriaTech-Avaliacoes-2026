// Seleciona os elementos da página
const botao = document.querySelector('button');
const titulo = document.querySelector('h1');
const paragrafo = document.querySelector('p');

// Adiciona um evento de clique ao botão
botao.addEventListener('click', () => {
  titulo.textContent = 'Atividade Concluída!';
  paragrafo.textContent = 'O código JavaScript está funcionando perfeitamente.';
  botao.style.backgroundColor = '#16a34a'; // Muda a cor do botão para verde
});