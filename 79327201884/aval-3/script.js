// Abrir e fechar caixa de novo post
const btnAbrirModal = document.getElementById('btn-abrir-modal');
const btnCancelar = document.getElementById('btn-cancelar');
const caixaNovoPost = document.getElementById('caixa-novo-post');
const formPost = document.getElementById('form-post');
const feed = document.getElementById('feed');

btnAbrirModal.addEventListener('click', () => {
  caixaNovoPost.classList.toggle('oculto');
  });

  btnCancelar.addEventListener('click', () => {
    caixaNovoPost.classList.add('oculto');
      formPost.reset();
      });

      // Criar nova publicação
      formPost.addEventListener('submit', (e) => {
        e.preventDefault();

          const usuario = document.getElementById('input-usuario').value.trim();
            const imagemUrl = document.getElementById('input-imagem').value.trim() || 
                'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80';
                  const legenda = document.getElementById('input-legenda').value.trim();
                    const inicial = usuario.charAt(0).toUpperCase();

                      const novoPost = document.createElement('article');
                        novoPost.classList.add('post');

                          novoPost.innerHTML = `
                              <div class="post-header">
                                    <div class="user-info">
                                            <div class="avatar-pequeno">${inicial}</div>
                                                    <strong>${usuario}</strong>
                                                          </div>
                                                                <span class="opcoes">•••</span>
                                                                    </div>
                                                                        <div class="post-imagem" ondblclick="curtirPorDuploClique(this)">
                                                                              <img src="${imagemUrl}" alt="Publicação de ${usuario}">
                                                                                    <span class="coracao-animado">❤️</span>
                                                                                        </div>
                                                                                            <div class="post-footer">
                                                                                                  <div class="acoes">
                                                                                                          <div class="acoes-esquerda">
                                                                                                                    <button class="btn-icone btn-like" onclick="alternarLike(this)">🤍</button>
                                                                                                                              <button class="btn-icone" onclick="focarComentario(this)">💬</button>
                                                                                                                                      </div>
                                                                                                                                              <button class="btn-icone btn-salvar" onclick="alternarSalvar(this)">🔖</button>
                                                                                                                                                    </div>
                                                                                                                                                          <p class="curtidas">Curtido por <strong>você</strong> e outras <span class="contador-likes">0</span> pessoas</p>
                                                                                                                                                                <p class="legenda"><strong>${usuario}</strong> ${legenda}</p>
                                                                                                                                                                      <div class="lista-comentarios"></div>
                                                                                                                                                                            <form class="form-comentario" onsubmit="adicionarComentario(event, this)">
                                                                                                                                                                                    <input type="text" placeholder="Adicione um comentário..." required>
                                                                                                                                                                                            <button type="submit">Publicar</button>
                                                                                                                                                                                                  </form>
                                                                                                                                                                                                      </div>
                                                                                                                                                                                                        `;

                                                                                                                                                                                                          feed.prepend(novoPost);
                                                                                                                                                                                                            formPost.reset();
                                                                                                                                                                                                              caixaNovoPost.classList.add('oculto');
                                                                                                                                                                                                              });

                                                                                                                                                                                                              // Curtir / Descurtir pelo botão de coração
                                                                                                                                                                                                              function alternarLike(botao) {
                                                                                                                                                                                                                const post = botao.closest('.post');
                                                                                                                                                                                                                  const contador = post.querySelector('.contador-likes');
                                                                                                                                                                                                                    let total = parseInt(contador.textContent);

                                                                                                                                                                                                                      if (botao.classList.contains('curtido')) {
                                                                                                                                                                                                                          botao.classList.remove('curtido');
                                                                                                                                                                                                                              botao.textContent = '🤍';
                                                                                                                                                                                                                                  contador.textContent = total - 1;
                                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                                        botao.classList.add('curtido');
                                                                                                                                                                                                                                            botao.textContent = '❤️';
                                                                                                                                                                                                                                                contador.textContent = total + 1;
                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                  // Curtir com duplo clique na imagem
                                                                                                                                                                                                                                                  function curtirPorDuploClique(containerImagem) {
                                                                                                                                                                                                                                                    const post = containerImagem.closest('.post');
                                                                                                                                                                                                                                                      const btnLike = post.querySelector('.btn-like');
                                                                                                                                                                                                                                                        const coracao = containerImagem.querySelector('.coracao-animado');

                                                                                                                                                                                                                                                          // Animação do coração no centro da imagem
                                                                                                                                                                                                                                                            coracao.classList.add('mostrar');
                                                                                                                                                                                                                                                              setTimeout(() => coracao.classList.remove('mostrar'), 700);

                                                                                                                                                                                                                                                                // Só incrementa se ainda não estiver curtido
                                                                                                                                                                                                                                                                  if (!btnLike.classList.contains('curtido')) {
                                                                                                                                                                                                                                                                      alternarLike(btnLike);
                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        // Focar no campo de comentário ao clicar no balão
                                                                                                                                                                                                                                                                        function focarComentario(botao) {
                                                                                                                                                                                                                                                                          const post = botao.closest('.post');
                                                                                                                                                                                                                                                                            post.querySelector('.form-comentario input').focus();
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            // Adicionar comentário
                                                                                                                                                                                                                                                                            function adicionarComentario(evento, form) {
                                                                                                                                                                                                                                                                              evento.preventDefault();
                                                                                                                                                                                                                                                                                const input = form.querySelector('input');
                                                                                                                                                                                                                                                                                  const texto = input.value.trim();

                                                                                                                                                                                                                                                                                    if (texto) {
                                                                                                                                                                                                                                                                                        const lista = form.previousElementSibling;
                                                                                                                                                                                                                                                                                            const p = document.createElement('p');
                                                                                                                                                                                                                                                                                                p.innerHTML = `<strong>voce_dev</strong> ${texto}`;
                                                                                                                                                                                                                                                                                                    lista.appendChild(p);
                                                                                                                                                                                                                                                                                                        input.value = '';
                                                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                                          // Salvar publicação
                                                                                                                                                                                                                                                                                                          function alternarSalvar(botao) {
                                                                                                                                                                                                                                                                                                            botao.classList.toggle('salvo');
                                                                                                                                                                                                                                                                                                              alert(botao.classList.contains('salvo') ? 'Publicação salva!' : 'Removido dos salvos.');
                                                                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                                                              // Simular visualização de Story
                                                                                                                                                                                                                                                                                                              function verStory(usuario) {
                                                                                                                                                                                                                                                                                                                alert(`Visualizando o story de @${usuario} 📸`);
                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                