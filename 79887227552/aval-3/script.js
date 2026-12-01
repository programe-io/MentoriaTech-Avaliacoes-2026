document.addEventListener('DOMContentLoaded', () => {
  // 1. Interação no botão de menu do cabeçalho
  const btnMenu = document.querySelector('header button');
  if (btnMenu) {
    btnMenu.addEventListener('click', () => {
      alert('Menu do Instagram clicado!');
    });
  }

  // 2. Interação no botão de adicionar story ("+")
  const addStory = document.querySelector('section .flex-col:first-child');
  if (addStory) {
    addStory.style.cursor = 'pointer';
    addStory.addEventListener('click', () => {
      alert('Abrir painel para adicionar um novo story.');
    });
  }
});