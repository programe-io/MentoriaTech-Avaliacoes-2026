<div class="container">
  <!-- Formulário de Novo Post -->
  <div class="post-box">
    <input type="text" id="author" placeholder="Seu nome" value="Usuário">
    <textarea id="content" placeholder="No que você está pensando?"></textarea>
    <button onclick="addPost()">Publicar</button>
  </div>

  <!-- Lista de Posts -->
  <div id="feed"></div>
</div>

<script>
  // Dados iniciais (simulação)
  let posts = [
    { id: 1, author: 'Maria Silva', content: 'Bem-vindo ao meu mini feed! 🚀', likes: 3, liked: false, time: 'Agora mesmo' },
    { id: 2, author: 'João Pedro', content: 'Testando a funcionalidade de curtidas e criação de posts.', likes: 1, liked: true, time: 'Há 10 min' }
  ];

  function renderFeed() {
    const feed = document.getElementById('feed');
    feed.innerHTML = '';

    posts.forEach(post => {
      const postEl = document.createElement('div');
      postEl.className = 'post';
      postEl.innerHTML = `
        <div class="post-header">
          <span class="author">${escapeHTML(post.author)}</span>
          <span class="time">${post.time}</span>
        </div>
        <div class="content">${escapeHTML(post.content)}</div>
        <div class="actions">
          <button class="btn-action ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
            ${post.liked ? '❤️' : '🤍'} Curtir (${post.likes})
          </button>
          <button class="btn-action btn-delete" onclick="deletePost(${post.id})">Excluir</button>
        </div>
      `;
      feed.appendChild(postEl);
    });
  }

  function addPost() {
    const authorInput = document.getElementById('author');
    const contentInput = document.getElementById('content');
    
    const author = authorInput.value.trim() || 'Anônimo';
    const content = contentInput.value.trim();

    if (!content) return alert('Escreva algo antes de publicar!');

    const newPost = {
      id: Date.now(),
      author,
      content,
      likes: 0,
      liked: false,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    posts.unshift(newPost); // Adiciona no topo do feed
    contentInput.value = '';
    renderFeed();
  }

  function toggleLike(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
      post.liked = !post.liked;
      post.likes += post.liked ? 1 : -1;
      renderFeed();
    }
  }

  function deletePost(id) {
    posts = posts.filter(p => p.id !== id);
    renderFeed();
  }

  // Evita injeção de código HTML malicioso (XSS)
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag]));
  }

  // Inicializa o feed
  renderFeed();
</script>

</body>
</html>