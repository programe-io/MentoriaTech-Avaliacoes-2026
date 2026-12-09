// Alternar entre modo claro e escuro
const btnTema = document.getElementById('btn-tema');

btnTema.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Contador de curtidas nos cards
function curtirProjeto(botao) {
  const contador = botao.querySelector('span');
  let valorAtual = parseInt(contador.textContent);
  contador.textContent = valorAtual + 1;
}