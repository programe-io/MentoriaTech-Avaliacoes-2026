// Dados iniciais
const storiesData = [
  { id: 1, user: 'ana.dev', avatar: 'https://picsum.photos/seed/u1/100', storyImg: 'https://picsum.photos/seed/st1/500/850', viewed: false },
  { id: 2, user: 'lucas_ui', avatar: 'https://picsum.photos/seed/u2/100', storyImg: 'https://picsum.photos/seed/st2/500/850', viewed: false },
  { id: 3, user: 'mari.code', avatar: 'https://picsum.photos/seed/u3/100', storyImg: 'https://picsum.photos/seed/st3/500/850', viewed: false },
  { id: 4, user: 'pedro.js', avatar: 'https://picsum.photos/seed/u4/100', storyImg: 'https://picsum.photos/seed/st4/500/850', viewed: false },
  { id: 5, user: 'carla.css', avatar: 'https://picsum.photos/seed/u5/100', storyImg: 'https://picsum.photos/seed/st5/500/850', viewed: false }
];

let postsData = [
  {
    id: 101,
    user: 'ana.dev',
    location: 'São Paulo, Brasil',
    avatar: 'https://picsum.photos/seed/u1/100',
    image: 'https://picsum.photos/seed/post1/650/520',
    likes: 148,
    liked: false,
    saved: false,
    caption: 'Finalizando o layout responsivo do novo projeto! ☕💻',
    time: 'Há 2 horas',
    comments: [
      { id: 1, user: 'lucas_ui', text: 'Ficou muito limpo esse design!' }
    ]
  },
  {
    id: 102,
    user: 'lucas_ui',
    location: 'Rio de Janeiro, Brasil',
    avatar: 'https://picsum.photos/seed/u2/100',
    image: 'https://picsum.photos/seed/post2/650/520',
    likes: 312,
    liked: false,
    saved: false,
    caption: 'Fim de tarde depois de entregar mais uma sprint. 🌅',
    time: 'Há 5 horas',
    comments: []
  }
];

let onlySaved = false;
let searchTerm = '';
let storyTimer = null;

// Elementos
const storiesContainer = document.getElementById('stories-container');
const postsContainer = document.getElementById('posts-container');
const searchInput = document.getElementById('search-input');
const feedStatus = document.getElementById('feed-status');
const feedStatusText = document.getElementById('feed-status-text');

// Renderizar Stories
function renderStories() {
  storiesContainer.innerHTML = storiesData.map((story) => `
    <div class="story-item ${story.viewed ? 'viewed' : ''}" data-story-id="${story.id}">
      <div class="story-ring">
        <img src="${story.avatar}" alt="${story.user}">
      </div>
      <span>${story.user}</span>
    </div>
  `).join('');
}

// Renderizar Feed
function renderPosts() {
  const filtered = postsData.filter((post) => {
    const matchSaved = onlySaved ? post.saved : true;
    const matchSearch =
      post.user.toLowerCase().includes(searchTerm) ||
      post.caption.toLowerCase().includes(searchTerm);
    return matchSaved && matchSearch;
  });

  if (onlySaved || searchTerm) {
    feedStatus.hidden = false;
    feedStatusText.textContent = onlySaved
      ? `Exibindo posts salvos (${filtered.length})`
      : `Resultados para "${searchTerm}" (${filtered.length})`;
  } else {
    feedStatus.hidden = true;
  }

  if (filtered.length === 0) {
    postsContainer.innerHTML = `
      <div class="post-card" style="padding: 28px; text-align: center; color: var(--muted);">
        Nenhuma publicação encontrada.
      </div>
    `;
    return;
  }

  postsContainer.innerHTML = filtered.map((post) => `
    <article class="post-card" data-post-id="${post.id}">
      <div class="post-header">
        <div class="post-author">
          <img src="${post.avatar}" alt="${post.user}">
          <div class="post-author-meta">
            <strong>${post.user}</strong>
            <small>${post.location}</small>
          </div>
        </div>
        <span>•••</span>
      </div>

      <div class="post-media" title="Clique duas vezes para curtir">
        <img src="${post.image}" alt="Publicação de ${post.user}">
        <span class="heart-burst">❤️</span>
      </div>

      <div class="post-actions">
        <div class="actions-left">
          <button class="btn-like">${post.liked ? '❤️' : '🤍'}</button>
          <button class="btn-comment-focus">💬</button>
          <button class="btn-share" title="Copiar link">✈️</button>
        </div>
        <button class="btn-save ${post.saved ? 'saved' : ''}">${post.saved ? '📌' : '🔖'}</button>
      </div>

      <div class="post-body">
        <p class="likes-line"><strong>${post.likes} curtidas</strong></p>
        <p class="caption-line"><strong>${post.user}</strong> ${post.caption}</p>

        <div class="comments-box">
          ${post.comments.map((c) => `
            <div class="comment-row" data-comment-id="${c.id}">
              <span><strong>${c.user}</strong> ${c.text}</span>
              ${c.user === 'seu.perfil' ? '<button class="btn-delete-comment" title="Excluir">✕</button>' : ''}
            </div>
          `).join('')}
        </div>

        <span class="post-time">${post.time}</span>
      </div>

      <form class="comment-form">
        <input type="text" placeholder="Adicione um comentário..." required>
        <button type="submit">Publicar</button>
      </form>
    </article>
  `).join('');
}

// Eventos delegados nos Posts
postsContainer.addEventListener('click', (e) => {
  const card = e.target.closest('.post-card');
  if (!card) return;
  const post = postsData.find((p) => p.id === Number(card.dataset.postId));

  // Curtir no botão
  if (e.target.closest('.btn-like')) {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    renderPosts();
  }

  // Salvar post
  if (e.target.closest('.btn-save')) {
    post.saved = !post.saved;
    renderPosts();
  }

  // Focar no input de comentário
  if (e.target.closest('.btn-comment-focus')) {
    card.querySelector('.comment-form input').focus();
  }

  // Compartilhar (feedback visual)
  if (e.target.closest('.btn-share')) {
    const btn = e.target.closest('.btn-share');
    btn.textContent = '✅';
    setTimeout(() => { btn.textContent = '✈️'; }, 1000);
  }

  // Excluir comentário próprio
  if (e.target.closest('.btn-delete-comment')) {
    const commentId = Number(e.target.closest('.comment-row').dataset.commentId);
    post.comments = post.comments.filter((c) => c.id !== commentId);
    renderPosts();
  }
});

// Duplo clique na foto para curtir com animação
postsContainer.addEventListener('dblclick', (e) => {
  const media = e.target.closest('.post-media');
  if (!media) return;
  const card = media.closest('.post-card');
  const post = postsData.find((p) => p.id === Number(card.dataset.postId));

  if (!post.liked) {
    post.liked = true;
    post.likes += 1;
    renderPosts();
  }

  const updatedCard = postsContainer.querySelector(`[data-post-id="${post.id}"]`);
  const heart = updatedCard.querySelector('.heart-burst');
  heart.classList.remove('animate');
  void heart.offsetWidth;
  heart.classList.add('animate');
});

// Enviar novo comentário
postsContainer.addEventListener('submit', (e) => {
  if (!e.target.classList.contains('comment-form')) return;
  e.preventDefault();
  const card = e.target.closest('.post-card');
  const input = e.target.querySelector('input');
  const text = input.value.trim();
  if (!text) return;

  const post = postsData.find((p) => p.id === Number(card.dataset.postId));
  post.comments.push({ id: Date.now(), user: 'seu.perfil', text });
  renderPosts();
});

// Abrir Story
storiesContainer.addEventListener('click', (e) => {
  const item = e.target.closest('.story-item');
  if (!item) return;
  const story = storiesData.find((s) => s.id === Number(item.dataset.storyId));
  story.viewed = true;
  renderStories();

  const modal = document.getElementById('modal-story');
  const bar = document.getElementById('story-progress-bar');
  document.getElementById('story-viewer-avatar').src = story.avatar;
  document.getElementById('story-viewer-username').textContent = story.user;
  document.getElementById('story-viewer-image').src = story.storyImg;

  modal.hidden = false;
  clearInterval(storyTimer);
  let progress = 0;
  bar.style.width = '0%';

  storyTimer = setInterval(() => {
    progress += 2;
    bar.style.width = `${progress}%`;
    if (progress >= 100) {
      closeStoryModal();
    }
  }, 70);
});

function closeStoryModal() {
  clearInterval(storyTimer);
  document.getElementById('modal-story').hidden = true;
}

document.getElementById('btn-close-story').addEventListener('click', closeStoryModal);

// Modal de Nova Publicação
const modalPost = document.getElementById('modal-post');
document.getElementById('btn-new-post').addEventListener('click', () => { modalPost.hidden = false; });
document.getElementById('btn-sidebar-post').addEventListener('click', () => { modalPost.hidden = false; });
document.querySelector('[data-close="modal-post"]').addEventListener('click', () => { modalPost.hidden = true; });

document.getElementById('form-new-post').addEventListener('submit', (e) => {
  e.preventDefault();
  const fileInput = document.getElementById('post-file');
  const urlInput = document.getElementById('post-url');
  const caption = document.getElementById('post-caption').value.trim();

  const publish = (imgSrc) => {
    postsData.unshift({
      id: Date.now(),
      user: 'seu.perfil',
      location: 'Brasil',
      avatar: 'https://picsum.photos/seed/meu-perfil/100',
      image: imgSrc,
      likes: 0,
      liked: false,
      saved: false,
      caption,
      time: 'Agora mesmo',
      comments: []
    });
    e.target.reset();
    modalPost.hidden = true;
    onlySaved = false;
    updateNavState();
    renderPosts();
  };

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = (ev) => publish(ev.target.result);
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    const fallback = `https://picsum.photos/seed/${Date.now()}/650/520`;
    publish(urlInput.value.trim() || fallback);
  }
});

// Busca, Abas e Tema
searchInput.addEventListener('input', (e) => {
  searchTerm = e.target.value.trim().toLowerCase();
  renderPosts();
});

function updateNavState() {
  document.getElementById('tab-feed').classList.toggle('active', !onlySaved);
  document.getElementById('tab-saved').classList.toggle('active', onlySaved);
}

document.getElementById('tab-saved').addEventListener('click', () => {
  onlySaved = !onlySaved;
  updateNavState();
  renderPosts();
});

document.getElementById('tab-feed').addEventListener('click', () => {
  onlySaved = false;
  searchTerm = '';
  searchInput.value = '';
  updateNavState();
  renderPosts();
});

document.getElementById('btn-home').addEventListener('click', () => {
  onlySaved = false;
  searchTerm = '';
  searchInput.value = '';
  updateNavState();
  renderPosts();
});

document.getElementById('btn-reset-filter').addEventListener('click', () => {
  onlySaved = false;
  searchTerm = '';
  searchInput.value = '';
  updateNavState();
  renderPosts();
});

document.getElementById('btn-theme').addEventListener('click', (e) => {
  document.body.classList.toggle('dark');
  e.target.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Seguir / Seguindo na barra lateral
document.querySelectorAll('.btn-follow').forEach((btn) => {
  btn.addEventListener('click', () => {
    const following = btn.dataset.following === 'true';
    btn.dataset.following = following ? 'false' : 'true';
    btn.textContent = following ? 'Seguir' : 'Seguindo';
    btn.classList.toggle('following', !following);
  });
});

// Inicialização
renderStories();
renderPosts();