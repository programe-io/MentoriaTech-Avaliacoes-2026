<script>
  // Seleciona o botão de curtir e o contador de curtidas
    const likeBtn = document.querySelector('.left-actions span:first-child');
      const likesCountElem = document.querySelector('.likes');
        
          let liked = false;
            let currentLikes = 1248; // Número inicial de curtidas

              likeBtn.addEventListener('click', () => {
                  liked = !liked;
                      
                          if (liked) {
                                likeBtn.textContent = '❤️';
                                      likeBtn.style.transform = 'scale(1.2)';
                                            currentLikes += 1;
                                                } else {
                                                      likeBtn.textContent = '🤍';
                                                            likeBtn.style.transform = 'scale(1)';
                                                                  currentLikes -= 1;
                                                                      }
                                                                          
                                                                              // Atualiza o texto na tela
                                                                                  likesCountElem.textContent = `${currentLikes.toLocaleString('pt-BR')} curtidas`;
                                                                                      
                                                                                          // Efeito visual rápido de animação
                                                                                              setTimeout(() => {
                                                                                                    likeBtn.style.transform = 'scale(1)';
                                                                                                        }, 150);
                                                                                                          });
                                                                                                          </script>
                                                                                                          