document.addEventListener('DOMContentLoaded', () => {
      // 1. Funcionalidade de Curtir
        const likeBtn = document.querySelector('.like-btn');
          const likeIcon = likeBtn.querySelector('i');
            const likeNumber = document.getElementById('like-number');
              let isLiked = false;

                likeBtn.addEventListener('click', () => {
                    isLiked = !isLiked;
                        let currentLikes = parseInt(likeNumber.textContent, 10);

                            if (isLiked) {
                                  likeBtn.classList.add('liked');
                                        likeIcon.classList.replace('bx-heart', 'bxs-heart');
                                              likeNumber.textContent = currentLikes + 1;
                                                  } else {
                                                        likeBtn.classList.remove('liked');
                                                              likeIcon.classList.replace('bxs-heart', 'bx-heart');
                                                                    likeNumber.textContent = currentLikes - 1;
                                                                        }
                                                                          });

                                                                            // 2. Funcionalidade de Salvar Postagem
                                                                              const saveBtn = document.querySelector('.save-btn');
                                                                                const saveIcon = saveBtn.querySelector('i');

                                                                                  saveBtn.addEventListener('click', () => {
                                                                                      if (saveIcon.classList.contains('bx-bookmark')) {
                                                                                            saveIcon.classList.replace('bx-bookmark', 'bxs-bookmark');
                                                                                                } else {
                                                                                                      saveIcon.classList.replace('bxs-bookmark', 'bx-bookmark');
                                                                                                          }
                                                                                                            });

                                                                                                              // 3. Focar no campo de comentário ao clicar no balão
                                                                                                                const commentFocusBtn = document.querySelector('.comment-focus-btn');
                                                                                                                  const commentInput = document.getElementById('comment-input');

                                                                                                                    commentFocusBtn.addEventListener('click', () => {
                                                                                                                        commentInput.focus();
                                                                                                                          });

                                                                                                                            // 4. Adicionar novo comentário
                                                                                                                              const commentForm = document.getElementById('comment-form');
                                                                                                                                const commentsList = document.getElementById('comments-list');

                                                                                                                                  commentForm.addEventListener('submit', (event) => {
                                                                                                                                      event.preventDefault();
                                                                                                                                          const commentText = commentInput.value.trim();

                                                                                                                                              if (commentText !== '') {
                                                                                                                                                    const newComment = document.createElement('p');
                                                                                                                                                          newComment.classList.add('comment-item');
                                                                                                                                                                newComment.innerHTML = `<strong>frojo_dev</strong> ${commentText}`;
                                                                                                                                                                      
                                                                                                                                                                            commentsList.appendChild(newComment);
                                                                                                                                                                                  commentInput.value = '';
                                                                                                                                                                                      }
                                                                                                                                                                                        });

                                                                                                                                                                                          // 5. Botão de Seguir na barra lateral
                                                                                                                                                                                            const followBtn = document.querySelector('.follow-btn');
                                                                                                                                                                                              if (followBtn) {
                                                                                                                                                                                                  followBtn.addEventListener('click', () => {
                                                                                                                                                                                                        if (followBtn.textContent === 'Seguir') {
                                                                                                                                                                                                                followBtn.textContent = 'Seguindo';
                                                                                                                                                                                                                        followBtn.style.color = '#262626';
                                                                                                                                                                                                                              } else {
                                                                                                                                                                                                                                      followBtn.textContent = 'Seguir';
                                                                                                                                                                                                                                              followBtn.style.color = '#0095f6';
                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                          });
                                                                                                                                                                                                                                                          
})