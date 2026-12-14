const toast = document.querySelector('.toast');
let toastTimer;

function notify(message) {
  toast.textContent = message;
    toast.classList.add('show');
      clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
        }

        function setLike(post, liked) {
          const button = post.querySelector('.like-button');
            const count = post.querySelector('.like-count');
              const base = Number(count.dataset.base || count.textContent.replace(/[^0-9]/g, ''));
                count.dataset.base = base;
                  button.classList.toggle('liked', liked);
                    button.setAttribute('aria-label', liked ? 'Descurtir' : 'Curtir');
                      count.textContent = `${(base + (liked ? 1 : 0)).toLocaleString('pt-BR')} curtidas`;
                      }

                      document.querySelectorAll('.like-button').forEach(button => {
                        button.addEventListener('click', () => setLike(button.closest('.post'), !button.classList.contains('liked')));
                        });

                        document.querySelectorAll('.post-art').forEach(art => {
                          art.addEventListener('dblclick', () => setLike(art.closest('.post'), true));
                          });

                          document.querySelectorAll('.save-button').forEach(button => {
                            button.addEventListener('click', () => {
                                const saved = button.classList.toggle('saved');
                                    button.setAttribute('aria-label', saved ? 'Remover dos salvos' : 'Salvar');
                                        notify(saved ? 'Publicação salva' : 'Publicação removida dos salvos');
                                          });
                                          });

                                          document.querySelectorAll('.comment-form').forEach(form => {
                                            const input = form.querySelector('input');
                                              const submit = form.querySelector('button');
                                                const update = () => { submit.disabled = !input.value.trim(); };
                                                  input.addEventListener('input', update);
                                                    update();
                                                      form.addEventListener('submit', event => {
                                                          event.preventDefault();
                                                              const text = input.value.trim();
                                                                  if (!text) return;
                                                                      const paragraph = form.closest('.post').querySelector('.post-info p');
                                                                          const comment = document.createElement('p');
                                                                              const username = document.createElement('strong');
                                                                                  username.textContent = 'lua.silva';
                                                                                      comment.append(username, document.createTextNode(` ${text}`));
                                                                                          paragraph.after(comment);
                                                                                              input.value = '';
                                                                                                  update();
                                                                                                      notify('Comentário publicado');
                                                                                                        });
                                                                                                        });

                                                                                                        document.querySelectorAll('.comment-button').forEach(button => {
                                                                                                          button.addEventListener('click', () => button.closest('.post').querySelector('.comment-form input').focus());
                                                                                                          });

                                                                                                          document.querySelectorAll('.view-comments').forEach(button => {
                                                                                                            button.addEventListener('click', () => notify('Você está vendo os comentários mais recentes'));
                                                                                                            });

                                                                                                            document.querySelectorAll('.share-button').forEach(button => {
                                                                                                              button.addEventListener('click', async () => {
                                                                                                                  try {
                                                                                                                        await navigator.clipboard.writeText(location.href);
                                                                                                                              notify('Link copiado para compartilhar');
                                                                                                                                  } catch {
                                                                                                                                        n