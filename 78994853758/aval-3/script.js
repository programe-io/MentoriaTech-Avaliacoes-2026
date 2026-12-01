
// CURTIR E DESCURTIR PUBLICAÇÕES
document.querySelectorAll('.like-button').forEach((button) => {
  button.addEventListener('click', () => {
    const icon = button.querySelector('i');
    const article = button.closest('article');
    const count = article.querySelector('.like-count');

    const liked = button.classList.toggle('text-red-500');

    icon.className = liked ? 'bx bxs-heart' : 'bx bx-heart';

    const current = Number(count.textContent.replace(/\./g, ''));

    count.textContent = (current + (liked ? 1 : -1))
      .toLocaleString('pt-BR');
  });
});


// SALVAR E REMOVER PUBLICAÇÕES DOS SALVOS
document.querySelectorAll('.save-button').forEach((button) => {
  button.addEventListener('click', () => {
    const icon = button.querySelector('i');

    const saved = button.classList.toggle('text-slate-900');

    icon.className = saved
      ? 'bx bxs-bookmark'
      : 'bx bx-bookmark';
  });
});


// PESQUISAR PUBLICAÇÕES
const searchInput = document.getElementById('searchInput');

searchInput?.addEventListener('input', () => {
  const term = searchInput.value
    .toLocaleLowerCase('pt-BR')
    .trim();

  document.querySelectorAll('article').forEach((article) => {
    article.classList.toggle(
      'hidden',
      !article.textContent
        .toLocaleLowerCase('pt-BR')
        .includes(term)
    );
  });
});
