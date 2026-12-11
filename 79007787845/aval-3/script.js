// 1. Preenche o Menu de Navegação
const nav = document.getElementById('menu-navegacao');
const linksMenu = ['Inicio', 'Pagina 2', 'Pagina 3', 'Pagina 4'];

linksMenu.forEach(texto => {
  const link = document.createElement('a');
  link.href = '#';
  link.textContent = texto;
  nav.appendChild(link);
});

// 2. Preenche as 3 imagens da Galeria na barra lateral
const galeriaContainer = document.getElementById('galeria-container');

for (let i = 0; i < 3; i++) {
  const imgBox = document.createElement('div');
  imgBox.className = 'fake-img img-gallery';
  imgBox.textContent = 'Imagem';
  galeriaContainer.appendChild(imgBox);
}

// 3. Dados e criação das Postagens principais
const postagensContainer = document.getElementById('postagens-container');

const postagens = [
  {
    titulo: 'TITULO DA POSTAGEM',
    data: 'Jonathan, Jun 22, 2023',
    resumo: 'Algum texto...',
    conteudo: 'Sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.'
  },
  {
    titulo: 'TITULO HEADING 2',
    data: 'Jonathan, Dec 7, 2017',
    resumo: 'Algum texto...',
    conteudo: 'Sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.'
  }
];

postagens.forEach(post => {
  const article = document.createElement('article');
  article.className = 'post';

  article.innerHTML = `
    <h2>${post.titulo}</h2>
    <h5>${post.data}</h5>
    <div class="fake-img img-post">Imagem</div>
    <p>${post.resumo}</p>
    <p>${post.conteudo}</p>
  `;

  postagensContainer.appendChild(article);
});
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
});
