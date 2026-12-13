// 1. Renderiza Stories
const storiesList = document.getElementById('stories-list');
const storiesData = [
  { usuario: 'maria_dev', avatar: 'https://pravatar.cc' }
  ];

  storiesData.forEach(story => {
    const item = document.createElement('div');
      item.className = 'story-item';
        item.innerHTML = `
            <div class="story-ring">
                  <img src="${story.avatar}" alt="${story.usuario}">
                      </div>
                          <span>${story.usuario}</span>
                            `;
                              storiesList.appendChild(item);
                              });

                              // 2. Renderiza Postagens
                              const postsList = document.getElementById('posts-list');
                              const postsData = [
                                {
                                    usuario: 'tailwind_fan',
                                        local: 'São Paulo, Brasil',
                                            avatar: 'https://pravatar.cc'
                                              }
                                              ];

                                              postsData.forEach(post => {
                                                const article = document.createElement('article');
                                                  article.className = 'card';
                                                    article.innerHTML = `
                                                        <div class="post-header">
                                                              <div class="post-user">
                                                                      <img src="${post.avatar}" alt="${post.usuario}" class="avatar-sm">
                                                                              <div class="post-user-info">
                                                                                        <strong>${post.usuario}</strong>
                                                                                                  <span>${post.local}</span>
                                                                                                          </div>
                                                                                                                </div>
                                                                                                                      <span class="post-more">•••</span>
                                                                                                                          </div>

                                                                                                                              <div class="post-image-gradient"></div>

                                                                                                                                  <div class="post-actions">
                                                                                                                                        <div class="action-left">
                                                                                                                                                <!-- Botão Curtir -->
                                                                                                                                                        <svg class="btn-like" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none">
                                                                                                                                                                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                                                                                                                                                          </svg>
                                                                                                                                                                                  <!-- Botão Compartilhar (Avião) -->
                                                                                                                                                                                          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none">
                                                                                                                                                                                                    <line x1="22" y1="2" x2="11" y2="13"></line>
                                                                                                                                                                                                              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                                                                                                                                                                                                      </svg>
                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                  <!-- Botão Salvar -->
                                                                                                                                                                                                                                        <svg class="btn-save" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none">
                                                                                                                                                                                                                                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                                                                                                                                                                                                                                                      </svg>
                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                            `;
                                                                                                                                                                                                                                                              postsList.appendChild(article);
                                                                                                                                                                                                                                                              });

                                                                                                                                                                                                                                                              // 3. Renderiza Sugestões na Barra Lateral
                                                                                                                                                                                                                                                              const suggestionsList = document.getElementById('suggestions-list');
                                                                                                                                                                                                                                                              const suggestionsData = [
                                                                                                                                                                                                                                                                {
                                                                                                                                                                                                                                                                    usuario: 'dev_maria',
                                                                                                                                                                                                                                                                        subtitulo: 'Sugerido para você',
                                                                                                                                                                                                                                                                            avatar: 'https://pravatar.cc'
                                                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                                                              ];

                                                                                                                                                                                                                                                                              suggestionsData.forEach(sug => {
                                                                                                                                                                                                                                                                                const row = document.createElement('div');
                                                                                                                                                                                                                                                                                  row.className = 'suggestion-row';
                                                                                                                                                                                                                                                                                    row.innerHTML = `
                                                                                                                                                                                                                                                                                        <img src="${sug.avatar}" alt="${sug.usuario}" class="avatar-sm">
                                                                                                                                                                                                                                                                                            <div class="user-details">
                                                                                                                                                                                                                                                                                                  <strong>${sug.usuario}</strong>
                                                                                                                                                                                                                                                                                                        <span style="font-size: 12px;">${sug.subtitulo}</span>
                                                                                                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                                                                                                <button class="btn-link btn-follow">Seguir</button>
                                                                                                                                                                                                                                                                                                                  `;
                                                                                                                                                                                                                                                                                                                    suggestionsList.appendChild(row);
                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                    // 4. Interatividade (Curtir, Salvar e Seguir)
                                                                                                                                                                                                                                                                                                                    document.querySelectorAll('.btn-like').forEach(btn => {
                                                                                                                                                                                                                                                                                                                      btn.addEventListener('click', () => btn.classList.toggle('liked'));
                                                                                                                                                                                                                                                                                                                      });

                                                                                                                                                                                                                                                                                                                      document.querySelectorAll('.btn-save').forEach(btn => {
                                                                                                                                                                                                                                                                                                                        btn.addEventListener('click', () => btn.classList.toggle('saved'));
                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                        document.querySelectorAll('.btn-follow').forEach(btn => {
                                                                                                                                                                                                                                                                                                                          btn.addEventListener('click', () => {
                                                                                                                                                                                                                                                                                                                              btn.classList.toggle('following');
                                                                                                                                                                                                                                                                                                                                  btn.textContent = btn.classList.contains('following') ? 'Seguindo' : 'Seguir';
                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                    }); II