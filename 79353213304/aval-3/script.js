const toast = document.querySelector('.toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
    toast.classList.add('visible');
      clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('visible'), 1800);
        }

        document.querySelectorAll('.like-button').forEach((button) => {
          button.addEventListener('click', () => {
              const liked = button.getAttribute('aria-pressed') !== 'true';
                  button.setAttribute('aria-pressed', String(liked));
                      button.classList.toggle('liked', liked);
                          button.textContent = liked ? '♥' : '♡';
                              const likes = button.closest('.post').querySelector('.likes');
                                  const count = Number(likes.dataset.count || likes.textContent.replace(/[^\d]/g, ''));
                                      const nextCount = count + (liked ? 1 : -1);
                                          likes.dataset.count = nextCount;
                                              likes.textContent = `${nextCount.toLocaleString('pt-BR')} curtidas`;
                                                });
                                                });

                                                document.querySelectorAll('.follow-button:not(.following)').forEach((button) => {
                                                  button.addEventListener('click', () => {
                                                      const following = button.textContent === 'Seguir';
                                                          button.textContent = following ? 'Seguindo' : 'Seguir';
                                                              button.style.color = following ? '#262626' : '#0095f6';
                                                                });
                                                                });

                                                                document.querySelectorAll('.story').forEach((story) => {
                                                                  story.addEventListener('click', () => showToast(`Story de ${story.dataset.story}`));
                                                                  });

                                                                  document.querySelectorAll('.comment-form').forEach((form) => {
                                                                    form.addEventListener('submit', (event) => {
                                                                        event.preventDefault();
                                                                            const input = form.querySelector('input');
                                                                                if (input.value.trim()) {
                                                                                      showToast('Comentário publicado');
                                                                                            input.value = '';
                                                                                                }
                                                                                                  });
                                                                                                  });

                                                                                                  document.querySelectorAll('.comment-button').forEach((button) => {
                                                                                                    button.addEventListener('click', () => button.closest('.post').querySelector('input').focus());
                                                                                                    });
                                                                                                    document.querySelectorAll('.share-button').forEach((button) => {
                                                                                                      button.addEventListener('click', () => showToast('Publicação compartilhada'));
                                                                                                      });
                                                                                                      document.querySelectorAll('.save-button').forEach((button) => {
                                                                                                        button.addEventListener('click', () => {
                                                                                                            button.classList.toggle('liked');
                                                                                                                showToast(button.classList.contains('liked') ? 'Publicação salva' : 'Publicação removida dos salvos');
                                                                                                                  });
                                                                                                                  });
                                                                                                                  document.querySelectorAll('.more').forEach((button) => {
                                                                                                                    button.addEventListener('click', () => showToast('Mais opções da publicação'));
                                                                                                                    });