const authorInput = document.getElementById('authorInput');
const contentInput = document.getElementById('contentInput');
const publishBtn = document.getElementById('publishBtn');
const feedContainer = document.getElementById('feedContainer');

// Carrega posts salvos no navegador ou inicia com um exemplo
let posts = JSON.parse(localStorage.getItem('miniFeedPosts')) || [
  {
    id: 1,
    author: 'Admin',
    content: 'Bem-vindo ao Mini Feed! Escreva algo acima para testar.',
    time: 'Agora mesmo',
    likes: 2
  }
];

function savePosts() {
  localStorage.setItem('miniFeedPosts', JSON.stringify(posts));
}

function renderFeed() {
  feedContainer.innerHTML = '';

  posts.forEach(post => {
    const postElement = document.createElement('article');
    postElement.classList.add('post-card');

    postElement.innerHTML = `
      <div class="post-header">
        <span class="post-author">${post.author}</span>
        <span class="post-time">${post.time}</span>
      </div>
      <p class="post-content">${post.content}</p>
      <div class="post-actions">
        <button class="btn-action" onclick="likePost(${post.id})">
          ❤️ Curtir (${post.likes})
        </button>
        <button class="btn-action btn-delete" onclick="deletePost(${post.id})">
          🗑️ Excluir
        </button>
      </div>
    `;

    feedContainer.appendChild(postElement);
  });
}

function addPost() {
  const author = authorInput.value.trim();
  const content = contentInput.value.trim();

  if (!author || !content) {
    alert('Por favor, preencha seu nome e a mensagem.');
    return;
  }

  const now = new Date();
  const timeString = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const newPost = {
    id: Date.now(),
    author,
    content,
    time: `Hoje às ${timeString}`,
    likes: 0
  };

  posts.unshift(newPost); // Adiciona no topo do feed
  savePosts();
  renderFeed();

  contentInput.value = ''; // Limpa apenas o campo de texto
}

function likePost(id) {
  const post = posts.find(p => p.id === id);
  if (post) {
    post.likes += 1;
    savePosts();
    renderFeed();
  }
}

function deletePost(id) {
  posts = posts.filter(p => p.id !== id);
  savePosts();
  renderFeed();
}

publishBtn.addEventListener('click', addPost);

// Inicializa o feed na tela
renderFeed();
