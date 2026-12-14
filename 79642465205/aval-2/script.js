const feedList = document.getElementById('feed-list');
const postInput = document.getElementById('post-input');
const btnPublicar = document.getElementById('btn-publicar');

// Dados iniciais baseados na imagem
const postagens = [
  {
      inicial: 'M',
          autor: 'Maria',
              tempo: 'Há 10 minutos',
                  texto: 'Hoje eu vi o novo filme do homiranha, top, to feliz :D',
                      imagem: 'https://unsplash.com',
                          curtido: false
                            }
                            ];

                            // Função para desenhar os posts na tela
                            function renderizarFeed() {
                              feedList.innerHTML = '';

                                postagens.forEach((post, index) => {
                                    const article = document.createElement('article');
                                        article.className = 'card';

                                            const imgHTML = post.imagem 
                                                  ? `<img src="${post.imagem}" alt="Imagem da postagem" class="post-image">` 
                                                        : '';

                                                            article.innerHTML = `
                                                                  <div class="post-header">
                                                                          <div class="avatar">${post.inicial}</div>
                                                                                  <div class="post-meta">
                                                                                            <strong>${post.autor}</strong>
                                                                                                      <span>${post.tempo}</span>
                                                                                                              </div>
                                                                                                                    </div>
                                                                                                                          <p class="post-text">${post.texto}</p>
                                                                                                                                ${imgHTML}
                                                                                                                                      <div class="post-actions">
                                                                                                                                              <button class="btn-purple btn-curtir" data-index="${index}">
                                                                                                                                                        ${post.curtido ? 'Curtido ✓' : 'Curtir'}
                                                                                                                                                                </button>
                                                                                                                                                                        <button class="btn-purple">Comentar</button>
                                                                                                                                                                              </div>
                                                                                                                                                                                  `;

                                                                                                                                                                                      feedList.appendChild(article);
                                                                                                                                                                                        });

                                                                                                                                                                                          // Adiciona evento de clique nos botões de curtir
                                                                                                                                                                                            document.querySelectorAll('.btn-curtir').forEach(btn => {
                                                                                                                                                                                                btn.addEventListener('click', (e) => {
                                                                                                                                                                                                      const idx = e.target.getAttribute('data-index');
                                                                                                                                                                                                            postagens[idx].curtido = !postagens[idx].curtido;
                                                                                                                                                                                                                  renderizarFeed();
                                                                                                                                                                                                                      });
                                                                                                                                                                                                                        });
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        // Evento para publicar um novo texto do Jonathan
                                                                                                                                                                                                                        btnPublicar.addEventListener('click', () => {
                                                                                                                                                                                                                          const textoDigitado = postInput.value.trim();
                                                                                                                                                                                                                            
                                                                                                                                                                                                                              if (textoDigitado !== '') {
                                                                                                                                                                                                                                  postagens.unshift({
                                                                                                                                                                                                                                        inicial: 'J',
                                                                                                                                                                                                                                              autor: 'Jonathan',
                                                                                                                                                                                                                                                    tempo: 'Agora mesmo',
                                                                                                                                                                                                                                                          texto: textoDigitado,
                                                                                                                                                                                                                                                                imagem: null,
                                                                                                                                                                                                                                                                      curtido: false
                                                                                                                                                                                                                                                                          });
                                                                                                                                                                                                                                                                              
                                                                                                                                                                                                                                                                                  postInput.value = '';
                                                                                                                                                                                                                                                                                      renderizarFeed();
                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                        // Inicializa o feed na tela
                                                                                                                                                                                                                                                                                        renderizarFeed();