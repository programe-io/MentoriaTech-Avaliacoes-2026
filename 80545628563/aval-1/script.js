const botao = document.getElementById('btnTema');
const cartao = document.getElementById('cartao');

botao.addEventListener('click', () => {
  document.body.classList.toggle('escuro');
  cartao.classList.toggle('escuro');
});