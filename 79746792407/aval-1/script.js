const btnTema = document.getElementById('btn-tema');

btnTema.addEventListener('click', () => {
  document.body.classList.toggle('escuro');
  const modoEscuro = document.body.classList.contains('escuro');
  btnTema.textContent = modoEscuro ? '☀️ Tema Claro' : '🌙 Tema Escuro';
});

document.querySelectorAll('.btn-curtir').forEach((botao) => {
  botao.addEventListener('click', () => {
    let total = Number(botao.dataset.curtidas) + 1;
    botao.dataset.curtidas = total;
    botao.textContent = `❤️ Curtir (${total})`;
  });
});