* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

body {
  background-color: #fafafa;
  color: #262626;
}

/* Barra Superior */
.navbar {
  background-color: #ffffff;
  border-bottom: 1px solid #dbdbdb;
  height: 60px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-content {
  max-width: 935px;
  height: 100%;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.search-box {
  background-color: #efefef;
  border-radius: 8px;
  padding: 8px 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 260px;
  color: #8e8e8e;
}

.search-box input {
  border: none;
  background: transparent;
  outline: none;
  font-size: 14px;
  width: 100%;
}

.nav-icons {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-icons svg {
  cursor: pointer;
}

.nav-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
  cursor: pointer;
}

/* Layout Principal */
.main-container {
  max-width: 850px;
  margin: 24px auto;
  padding: 0 20px;
  display: flex;
  gap: 32px;
}

.feed-column {
  flex: 1;
  max-width: 470px;
}

.sidebar-column {
  width: 310px;
  padding-top: 12px;
}

/* Cards Gerais */
.card {
  background-color: #ffffff;
  border: 1px solid #dbdbdb;
  border-radius: 8px;
  margin-bottom: 16px;
}

/* Stories */
.stories-container {
  padding: 16px;
  display: flex;
  gap: 16px;
  overflow-x: auto;
}

.story-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 66px;
  cursor: pointer;
}

.story-item span {
  font-size: 12px;
  color: #262626;
  max-width: 66px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.story-add {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background-color: #f8f8f8;
  border: 1px solid #dbdbdb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #737373;
}

.story-ring {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  padding: 2px;
  background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.story-ring img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 2px solid #ffffff;
  object-fit: cover;
}

/* Postagem */
.post-header {
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.post-user {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar-sm {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.post-user-info {
  display: flex;
  flex-direction: column;
}

.post-user-info strong {
  font-size: 14px;
}

.post-user-info span {
  font-size: 11px;
  color: #737373;
}

.post-more {
  font-weight: bold;
  cursor: pointer;
  color: #262626;
}

/* Imagem Abstrata da Postagem */
.post-image-gradient {
  width: 100%;
  height: 450px;
  background: 
    radial-gradient(circle at 20% 80%, #2dd4bf 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, #7c3aed 0%, transparent 55%),
    radial-gradient(circle at 30% 45%, #fb7185 0%, transparent 45%),
    linear-gradient(135deg, #8b5cf6 0%, #c084fc 40%, #38bdf8 100%);
}

/* Ações do Post */
.post-actions {
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.action-left {
  display: flex;
  gap: 16px;
}

.post-actions svg {
  cursor: pointer;
  transition: transform 0.15s;
}

.post-actions svg:active {
  transform: scale(1.2);
}

.liked {
  fill: #ed4956;
  stroke: #ed4956;
}

.saved {
  fill: #262626;
}

/* Barra Lateral Direita */
.profile-row, .suggestion-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.avatar-lg {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
}

.user-details {
  flex: 1;
  margin-left: 12px;
  display: flex;
  flex-direction: column;
}

.user-details strong {
  font-size: 14px;
}

.user-details span {
  font-size: 13px;
  color: #8e8e8e;
}

.btn-link {
  background: none;
  border: none;
  color: #0095f6;
  font-weight: 600;
  font-size: 12px;
  cursor: pointer;
}

.btn-link.following {
  color: #262626;
}

.suggestions-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 18px 0 14px;
}

.suggestions-header span {
  font-size: 14px;
  font-weight: 600;
  color: #8e8e8e;
}

.suggestions-header a {
  font-size: 12px;
  font-weight: 600;
  color: #262626;
  text-decoration: none;
}

.sidebar-footer {
  margin-top: 24px;
  font-size: 11px;
  color: #c7c7c7;
  line-height: 1.5;
}

.sidebar-footer .copyright {
  margin-top: 14px;
}

/* Responsividade */
@media (max-width: 820px) {
  .sidebar-column {
    display: none;
  }
  .main-container {
    justify-content: center;
  }
}

@media (max-width: 550px) {
  .search-box {
    display: none;
  }
}// 1. Renderiza Stories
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
});<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Instagram Clone</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- Barra Superior -->
  <header class="navbar">
    <div class="nav-content">
      <div class="logo">Instagram</div>

      <div class="search-box">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="text" placeholder="Pesquisar">
      </div>

      <div class="nav-icons">
        <!-- Ícone Home -->
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        </svg>
        <!-- Ícone Explorar/Lupa -->
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <!-- Ícone Novo Post (+) -->
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        <!-- Ícone Coração -->
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
        <!-- Avatar Gradiente -->
        <div class="nav-avatar"></div>
      </div>
    </div>
  </header>

  <!-- Container Principal (2 Colunas) -->
  <main class="main-container">
    
    <!-- Coluna Esquerda: Stories e Feed -->
    <section class="feed-column">
      
      <!-- Caixa de Stories -->
      <div class="card stories-container" id="stories-list">
        <div class="story-item">
          <div class="story-add">+</div>
          <span>seu_story</span>
        </div>
        <!-- Outros stories entram via JS -->
      </div>

      <!-- Lista de Posts (Preenchida via JS) -->
      <div id="posts-list"></div>

    </section>

    <!-- Coluna Direita: Perfil e Sugestões -->
    <aside class="sidebar-column">
      
      <!-- Perfil Atual -->
      <div class="profile-row">
        <img src="https://pravatar.cc" alt="Avatar" class="avatar-lg">
        <div class="user-details">
          <strong>seu_usuario</strong>
          <span>Seu Nome</span>
        </div>
        <button class="btn-link">Trocar</button>
      </div>

      <!-- Cabeçalho Sugestões -->
      <div class="suggestions-header">
        <span>Sugestões para você</span>
        <a href="#">Ver tudo</a>
      </div>

      <!-- Lista de Sugestões (Preenchida via JS) -->
      <div id="suggestions-list"></div>

      <!-- Rodapé -->
      <footer class="sidebar-footer">
        <p>Sobre • Ajuda • Imprensa • API • Carreiras • Privacidade • Termos • Localizações • Idioma</p>
        <p class="copyright">© 2024 INSTAGRAM CLONE - AULA TAILWIND</p>
      </footer>

    </aside>

  </main>

  <script src="script.js"></script>
</body>
</html>