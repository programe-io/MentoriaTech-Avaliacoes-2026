// Curtir / descurtir post
document.querySelectorAll('.btn-like').forEach((btn) => {
  btn.addEventListener('click', () => {
    const post = btn.closest('.post');
    const likesEl = post.querySelector('.likes-count strong');
    const liked = btn.dataset.liked === 'true';
    let count = Number(btn.dataset.likes);

    if (liked) {
      count--;
      btn.dataset.liked = 'false';
      btn.textContent = '🤍';
    } else {
      count++;
      btn.dataset.liked = 'true';
      btn.textContent = '❤️';
    }

    btn.dataset.likes = count;
    likesEl.textContent = `${count} curtidas`;
  });
});

// Salvar post
document.querySelectorAll('.btn-save').forEach((btn) => {
  btn.addEventListener('click', () => {
    const saved = btn.dataset.saved === 'true';
    btn.dataset.saved = saved ? 'false' : 'true';
    btn.style.opacity = saved ? '1' : '0.4';
  });
});

// Focar no campo de comentário ao clicar no ícone 💬
document.querySelectorAll('.btn-focus-comment').forEach((btn) => {
  btn.addEventListener('click', () => {
    const input = btn.closest('.post').querySelector('.comment-form input');
    input.focus();
  });
});

// Adicionar novo comentário
document.querySelectorAll('.comment-form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const texto = input.value.trim();
    if (!texto) return;

    const lista = form.closest('.post').querySelector('.comments-list');
    const p = document.createElement('p');
    p.innerHTML = `<strong>voce</strong> ${texto}`;
    lista.appendChild(p);

    input.value = '';
  });
});