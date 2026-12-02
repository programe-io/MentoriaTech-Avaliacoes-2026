
// Curtir e descurtir publicações
document.querySelectorAll('.post').forEach(post => {
  const likeButton = post.querySelector('.like-btn');
    const likesText = post.querySelector('.likes');

      let liked = false;
        let originalLikes = parseInt(likesText.textContent.replace(/\D/g, ''));

          likeButton.addEventListener('click', () => {
              liked = !liked;

                  likeButton.classList.toggle('liked', liked);
                      likeButton.classList.toggle('fa-solid', liked);
                          likeButton.classList.toggle('fa-regular', !liked);

                              likesText.textContent =
                                    (originalLikes + (liked ? 1 : 0)).toLocaleString('pt-BR') +
                                          ' curtidas';
                                            });

                                              // Salvar publicação
                                                const saveButton = post.querySelector('.save-btn');

                                                  saveButton.addEventListener('click', () => {
                                                      const saved = saveButton.classList.toggle('saved');

                                                          saveButton.classList.toggle('fa-solid', saved);
                                                              saveButton.classList.toggle('fa-regular', !saved);
                                                                });

                                                                  // Publicar comentários
                                                                    const commentInput = post.querySelector('.comment input');
                                                                      const commentButton = post.querySelector('.comment-btn');

                                                                        commentButton.addEventListener('click', () => {
                                                                            const message = commentInput.value.trim();

                                                                                if (message === '') {
                                                                                      alert('Escreva um comentário primeiro! 💗');
                                                                                            return;
                                                                                                }

                                                                                                    const newComment = document.createElement('p');
                                                                                                        newComment.style.marginTop = '10px';
                                                                                                            newComment.innerHTML = '';

                                                                                                                const username = document.createElement('strong');
                                                                                                                    username.textContent = 'meu.perfil ';

                                                                                                                        newComment.appendChild(username);
                                                                                                                            newComment.appendChild(document.createTextNode(message));

                                                                                                                                post.querySelector('.post-info').insertBefore(
                                                                                                                                      newComment,
                                                                                                                                            post.querySelector('.comment')
                                                                                                                                                );

                                                                                                                                                    commentInput.value = '';
                                                                                                                                                      });
                                                                                                                                                      });

                                                                                                                                                      // Botões de seguir
                                                                                                                                                      document.querySelectorAll('.follow-btn').forEach(button => {
                                                                                                                                                        button.addEventListener('click', () => {
                                                                                                                                                            if (button.textContent === 'Seguir') {
                                                                                                                                                                  button.textContent = 'Seguindo';
                                                                                                                                                                        button.style.background = '#c45b88';
                                                                                                                                                                              button.style.color = '#ffffff';
                                                                                                                                                                                  } else {
                                                                                                                                                                                        button.textContent = 'Seguir';
                                                                                                                                                                                              button.style.background = '#fce6ef';
                                                                                                                                                                                                    button.style.color = '#b95681';
                                                                                                                                                                                                        }
                                                                                                                                                                                                          });
                                                                                                                                                                                                          });

                                                                                                                                                                                                          // Barra de pesquisa
                                                                                                                                                                                                          const searchInput = document.querySelector('.search input');

                                                                                                                                                                                                          searchInput.addEventListener('input', () => {
                                                                                                                                                                                                            const search = searchInput.value.toLowerCase();

                                                                                                                                                                                                              document.querySelectorAll('.post').forEach(post => {
                                                                                                                                                                                                                  const content = post.textContent.toLowerCase();
                                                                                                                                                                                                                      post.style.display = content.includes(search) ? 'block' : 'none';
                                                                                                                                                                                                                        });
                                                                                                                                                                                                                        });

                                                                                                                                                                                                                        // Curtir com duplo clique na foto
                                                                                                                                                                                                                        document.querySelectorAll('.post-image').forEach(image => {
                                                                                                                                                                                                                          image.addEventListener('dblclick', () => {
                                                                                                                                                                                                                              const button = image.closest('.post').querySelector('.like-btn');

                                                                                                                                                                                                                                  if (!button.classList.contains('liked')) {
                                                                                                                                                                                                                                        button.click();
                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                              });
                                                                                                                                                                                                                                              });

                                                                                                                                                                                                                                              console.log('InstaLove carregado com sucesso! 💗');
                                                                                                                                                                                                                                              