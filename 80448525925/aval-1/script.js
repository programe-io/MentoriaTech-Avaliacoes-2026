// Seleciona o botão e o título no HTML
const botao = document.querySelector('#meu-botao');
const titulo = document.querySelector('h1');

// Escuta o evento de clique no botão
botao.addEventListener('click', () => {
    titulo.textContent = 'Você clicou no botão!';
    titulo.style.color = 'blue';
});
