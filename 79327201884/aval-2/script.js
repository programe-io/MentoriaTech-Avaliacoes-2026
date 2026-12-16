const formPost = document.getElementById('form-post');
const feed = document.getElementById('feed');

// Criar nova postagem ao enviar o formulário
formPost.addEventListener('submit', function(evento) {
  evento.preventDefault();

    let usuario = document.getElementById('usuario').value.trim();
      const conteudo = document.getElementById('conteudo').value.trim();

        // Garante que o nome comece com "@"
          if (!usuario.startsWith('@')) {
              usuario = '@' + usuario;
                }

                  // Pega a primeira letra após o "@" para o avatar
                    const inicial = usuario.charAt(1).toUpperCase() || 'U';

                      // Cria o elemento HTML do novo post
                        const novoPost = document.createElement('article');
                          novoPost.classList.add('post');

                            novoPost.innerHTML = `
                                <div class="post-cabecalho">
                                      <div class="avatar">${inicial}</div>
                                            <div>
                                                    <strong>${usuario}</strong>
                                                            <span class="tempo">Agora mesmo</span>
                                                                  </div>
                                                                      </div>
                                                                          <p class="post-texto"></p>
                                                                              <div class="post-acoes">
                                                                                    <button class="btn-acao btn-like" onclick="alternarLike(this)">❤️ <span>0</span></button>
                                                                                          <button class="btn-acao btn-excluir" onclick="excluirPost(this)">🗑️ Excluir</button>
                                                                                              </div>
                                                                                                `;

                                                                                                  // Insere o texto de forma segura (evita injeção de HTML)
                                                                                                    novoPost.querySelector('.post-texto').textContent = conteudo;

                                                                                                      // Adiciona o post no topo do feed
                                                                                                        feed.prepend(novoPost);

                                                                                                          // Limpa os campos do formulário
                                                                                                            formPost.reset();
                                                                                                            });

                                                                                                            // Curtir e descurtir postagem
                                                                                                            function alternarLike(botao) {
                                                                                                              const contador = botao.querySelector('span');
                                                                                                                let likes = parseInt(contador.textContent);

                                                                                                                  if (botao.classList.contains('curtido')) {
                                                                                                                      botao.classList.remove('curtido');
                                                                                                                          contador.textContent = likes - 1;
                                                                                                                            } else {
                                                                                                                                botao.classList.add('curtido');
                                                                                                                                    contador.textContent = likes + 1;
                                                                                                                                      }
                                                                                                                                      }

                                                                                                                                      // Remover postagem do feed
                                                                                                                                      function excluirPost(botao) {
                                                                                                                                        const post = botao.closest('.post');
                                                                                                                                          post.remove();
                                                                                                                                          }
                                                                                                                                          