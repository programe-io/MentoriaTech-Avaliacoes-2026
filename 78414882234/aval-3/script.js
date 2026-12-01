document.addEventListener('DOMContentLoaded', () => {
      const likeButtons = document.querySelectorAll('.like-btn');
        const saveButtons = document.querySelectorAll('.save-btn');
          const postImages = document.querySelectorAll('.post-image');

            // Função para alternar curtida
              function toggleLike(button) {
                  const icon = button.querySelector('i');
                      const article = button.closest('article');
                          const likesSpan = article.querySelector('.likes-count');
                              let currentLikes = parseInt(likesSpan.textContent);

                                  if (icon.classList.contains('bx-heart')) {
                                        // Curtir
                                              icon.classList.remove('bx-heart');
                                                    icon.classList.add('bxs-heart', 'text-red-500');
                                                          likesSpan.textContent = currentLikes + 1;
                                                              } else {
                                                                    // Descurtir
                                                                          icon.classList.remove('bxs-heart', 'text-red-500');
                                                                                icon.classList.add('bx-heart');
                                                                                      likesSpan.textContent = currentLikes - 1;
                                                                                          }
                                                                                            }

                                                                                              // Clique no ícone de coração
                                                                                                likeButtons.forEach(btn => {
                                                                                                    btn.addEventListener('click', () => toggleLike(btn));
                                                                                                      });

                                                                                                        // Duplo clique na imagem do post para curtir
                                                                                                          postImages.forEach(img => {
                                                                                                              img.addEventListener('dblclick', () => {
                                                                                                                    const article = img.closest('article');
                                                                                                                          const likeBtn = article.querySelector('.like-btn');
                                                                                                                                const icon = likeBtn.querySelector('i');
                                                                                                                                      
                                                                                                                                            // Só curte se ainda não estiver curtido
                                                                                                                                                  if (icon.classList.contains('bx-heart')) {
                                                                                                                                                          toggleLike(likeBtn);
                                                                                                                                                                }
                                                                                                                                                                    });
                                                                                                                                                                      });

                                                                                                                                                                        // Clique no ícone de salvar (bookmark)
                                                                                                                                                                          saveButtons.forEach(btn => {
                                                                                                                                                                              btn.addEventListener('click', () => {
                                                                                                                                                                                    const icon = btn.querySelector('i');
                                                                                                                                                                                          icon.classList.toggle('bx-bookmark');
                                                                                                                                                                                                icon.classList.toggle('bxs-bookmark');
                                                                                                                                                                                                    });
                                                                                                                                                                                                      });
                                                                                                                                                                                                      });
                                                                                                                                                                                                      
})