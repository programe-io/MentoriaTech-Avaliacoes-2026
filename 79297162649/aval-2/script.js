const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

if (themeToggleBtn) {
  if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeToggleBtn.textContent = '☀️ Modo Claro';
  }

  themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
      themeToggleBtn.textContent = '☀️ Modo Claro';
      localStorage.setItem('theme', 'dark');
    } else {
      themeToggleBtn.textContent = '🌙 Modo Escuro';
      localStorage.setItem('theme', 'light');
    }
  });
}

document.querySelectorAll('.like-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('liked');
    const postFooter = btn.closest('.post-footer');
    const countSpan = postFooter.querySelector('.likes-count');
    let count = parseInt(countSpan.textContent);

    if (btn.classList.contains('liked')) {
      countSpan.textContent = count + 1;
    } else {
      countSpan.textContent = count - 1;
    }
  });
});

document.querySelectorAll('.save-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('saved');
  });
});

document.querySelectorAll('.follow-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('following');
    btn.textContent = btn.classList.contains('following') ? 'Seguindo' : 'Seguir';
  });
});

document.querySelectorAll('.comment-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const postFooter = btn.closest('.post-footer');
    const input = postFooter.querySelector('.comment-form input');
    if (input) input.focus();
  });
});

document.querySelectorAll('.comment-form').forEach(form => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = form.querySelector('input');
    const commentText = input.value.trim();

    if (commentText !== '') {
      const commentsList = form.closest('.post-footer').querySelector('.comments-list');
      const newComment = document.createElement('p');
      newComment.innerHTML = `<strong>Você:</strong> ${commentText}`;
      commentsList.appendChild(newComment);
      input.value = '';
    }
  });
});

document.querySelectorAll('.share-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link da publicação copiado!');
  });
});
