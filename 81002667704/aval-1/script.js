// Mostra uma mensagem quando clicar em uma categoria
const linksCategorias = document.querySelectorAll('.widget ul li a');

linksCategorias.forEach(function(link) {
  link.addEventListener('click', function(evento) {
    evento.preventDefault();
    alert('Você clicou na categoria: ' + link.textContent);
  });
});

// Conta quantos posts tem na página e mostra no console
const posts = document.querySelectorAll('.post');
console.log('Total de posts: ' + posts.length);

// Deixa o ano do rodapé sempre atualizado
const footer = document.querySelector('.site-footer p');
footer.textContent = 'Meu Blog © ' + new Date().getFullYear() + ' Todos os direitos reservados.';