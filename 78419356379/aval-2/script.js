// Seleção de elementos
const publishBtn = document.getElementById('publish-btn');
const postInput = document.getElementById('post-input');
const feedContainer = document.getElementById('feed-container');

// Função para publicar um novo post no feed
publishBtn.addEventListener('click', () => {
  const texto = postInput.value.trim();

    if (texto === '') {
        alert('Digite algo antes de publicar!');
            return;
              }

                // Cria o elemento <article class="post">
                  const novoPost = document.createElement('article');
                    novoPost.classList.add('post');

                      novoPost.innerHTML = `
                          <div class="post-header">
                                <div class="avatar">U</div>
                                      <div class="user-info">
                                              <strong>Usuário Logado</strong>
                                                      <span>agora mesmo</span>
                                                            </div>
                                                                </div>
                                                                    <div class="post-text">
                                                                          <p>${texto}</p>
                                                                              </div>
                                                                                  <div class="post-actions">
                                                                                        <button class="btn-like">Curtir (<span>0</span>)</button>
                                                                                              <button class="btn-comment">Comentar</button>
                                                                                                  </div>
                                                                                                    `;

                                                                                                      // Adiciona o novo post no topo do feed e limpa o campo
                                                                                                        feedContainer.prepend(novoPost);
                                                                                                          postInput.value = '';
                                                                                                          });

                                                                                                          // Delegação de eventos para Curtir e Comentar (funciona em posts antigos e novos)
                                                                                                          feedContainer.addEventListener('click', (event) => {
                                                                                                            // Lógica do botão Curtir
                                                                                                              const likeBtn = event.target.closest('.btn-like');
                                                                                                                if (likeBtn) {
                                                                                                                    const countSpan = likeBtn.querySelector('span');
                                                                                                                        let likes = parseInt(countSpan.textContent);

                                                                                                                            if (likeBtn.classList.contains('liked')) {
                                                                                                                                  likes--;
                                                                                                                                        likeBtn.classList.remove('liked');
                                                                                                                                            } else {
                                                                                                                                                  likes++;
                                                                                                                                                        likeBtn.classList.add('liked');
                                                                                                                                                            }
                                                                                                                                                                countSpan.textContent = likes;
                                                                                                                                                                  }

                                                                                                                                                                    // Lógica do botão Comentar
                                                                                                                                                                      const commentBtn = event.target.closest('.btn-comment');
                                                                                                                                                                        if (commentBtn) {
                                                                                                                                                                            const comentario = prompt('Escreva seu comentário:');
                                                                                                                                                                                if (comentario && comentario.trim() !== '') {
                                                                                                                                                                                      const post = commentBtn.closest('.post');
                                                                                                                                                                                            const commentEl = document.createElement('p');
                                                                                                                                                                                                  commentEl.style.marginTop = '10px';
                                                                                                                                                                                                        commentEl.style.fontSize = '14px';
                                                                                                                                                                                                              commentEl.style.padding = '8px';
                                                                                                                                                                                                                    commentEl.style.backgroundColor = '#f0f2f5';
                                                                                                                                                                                                                          commentEl.style.borderRadius = '6px';
                                                                                                                                                                                                                                commentEl.innerHTML = `<strong>Usuário Logado:</strong> ${comentario}`;
                                                                                                                                                                                                                                      post.appendChild(commentEl);
                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                            