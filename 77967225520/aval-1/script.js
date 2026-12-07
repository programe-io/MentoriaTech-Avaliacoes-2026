// ==========================================
// DADOS INICIAIS (MOCK DATA)
// ==========================================
const storiesData = [
  { id: 1, username: "seu_story", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", isOwn: true },
  { id: 2, username: "maria_dev", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80", isOwn: false },
  { id: 3, username: "tailwind_fan", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", isOwn: false },
  { id: 4, username: "lucas.ui", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80", isOwn: false },
  { id: 5, username: "ana_code", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80", isOwn: false },
  { id: 6, username: "js_master", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80", isOwn: false }
];

let postsData = [
  {
    id: 101,
    username: "tailwind_fan",
    location: "São Paulo, Brasil",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80",
    likes: 1234,
    liked: false,
    saved: false,
    caption: "Construindo interfaces modernas e responsivas com Tailwind CSS! 🚀💻",
    timeAgo: "HÁ 2 HORAS",
    comments: [
      { user: "maria_dev", text: "Ficou muito limpo esse layout!" }
    ]
  },
  {
    id: 102,
    username: "maria_dev",
    location: "Rio de Janeiro, Brasil",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80",
    likes: 856,
    liked: true,
    saved: false,
    caption: "Café pronto e código em dia. Qual projeto vocês estão desenvolvendo hoje? ☕✨",
    timeAgo: "HÁ 5 HORAS",
    comments: []
  }
];

const suggestionsData = [
  { id: 201, username: "dev_maria", subtitle: "Sugerido para você", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80", following: false },
  { id: 202, username: "frontend_br", subtitle: "Segue você", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80", following: false },
  { id: 203, username: "design_system", subtitle: "Novo no Instagram", avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80", following: false }
];

// ==========================================
// RENDERIZAÇÃO DOS COMPONENTES
// ==========================================

function renderStories() {
  const container = document.getElementById("stories-container");
  container.innerHTML = storiesData.map(story => `
    <div class="flex flex-col items-center flex-shrink-0 cursor-pointer group">
      <div class="relative w-16 h-16 rounded-full ${story.isOwn ? 'p-0.5 bg-gray-200' : 'story-ring'}">
        <img 
          src="${story.avatar}" 
          alt="${story.username}" 
          class="w-full h-full rounded-full object-cover border-2 border-white group-hover:scale-95 transition-transform"
        />
        ${story.isOwn ? `
          <span class="absolute bottom-0 right-0 bg-blue-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs border-2 border-white font-bold">
            +
          </span>
        ` : ''}
      </div>
      <span class="text-xs mt-1.5 max-w-[70px] truncate ${story.isOwn ? 'text-muted' : 'text-gray-800'}">
        ${story.username}
      </span>
    </div>
  `).join("");
}

function renderPosts(filterText = "") {
  const container = document.getElementById("feed-container");
  const filteredPosts = postsData.filter(post =>
    post.username.toLowerCase().includes(filterText.toLowerCase()) ||
    post.caption.toLowerCase().includes(filterText.toLowerCase())
  );

  if (filteredPosts.length === 0) {
    container.innerHTML = `
      <div class="bg-card border border-border rounded-lg p-8 text-center text-muted text-sm">
        Nenhuma publicação encontrada para "${filterText}".
      </div>
    `;
    return;
  }

  container.innerHTML = filteredPosts.map(post => `
    <article class="bg-card border border-border rounded-lg mb-4 overflow-hidden">
      
      <!-- Header do Post -->
      <div class="flex justify-between items-center p-3.5">
        <div class="flex items-center gap-3">
          <img 
            src="${post.avatar}" 
            alt="${post.username}" 
            class="w-9 h-9 rounded-full object-cover border border-border"
          />
          <div>
            <p class="font-semibold text-sm leading-tight cursor-pointer hover:underline">${post.username}</p>
            ${post.location ? `<p class="text-xs text-muted">${post.location}</p>` : ''}
          </div>
        </div>
        <button aria-label="Mais opções" class="text-xl text-gray-700 hover:opacity-60 cursor-pointer">
          <i class='bx bx-dots-horizontal-rounded'></i>
        </button>
      </div>

      <!-- Imagem do Post (com duplo clique para curtir) -->
      <div class="relative bg-gray-100 select-none">
        <img 
          src="${post.image}" 
          alt="Post de ${post.username}" 
          ondblclick="toggleLike(${post.id}, true)"
          class="w-full max-h-[520px] object-cover cursor-pointer"
        />
      </div>

      <!-- Ações e Legenda -->
      <div class="p-4">
        <div class="flex justify-between items-center mb-2.5 text-2xl">
          <div class="flex items-center gap-4">
            <button onclick="toggleLike(${post.id})" aria-label="Curtir" class="cursor-pointer transition-transform active:scale-125">
              <i class='bx ${post.liked ? 'bxs-heart text-red-500 animate-like' : 'bx-heart hover:text-gray-500'}'></i>
            </button>
            <button onclick="focusComment(${post.id})" aria-label="Comentar" class="cursor-pointer hover:text-gray-500">
              <i class='bx bx-message-rounded'></i>
            </button>
            <button aria-label="Compartilhar" class="cursor-pointer hover:text-gray-500">
              <i class='bx bx-send'></i>
            </button>
          </div>
          <button onclick="toggleSave(${post.id})" aria-label="Salvar" class="cursor-pointer">
            <i class='bx ${post.saved ? 'bxs-bookmark text-gray-900' : 'bx-bookmark hover:text-gray-500'}'></i>
          </button>
        </div>

        <!-- Contador de Curtidas -->
        <p class="text-sm font-semibold mb-1.5">
          ${post.likes.toLocaleString('pt-BR')} curtidas
        </p>

        <!-- Legenda -->
        <p class="text-sm mb-2">
          <span class="font-semibold mr-1">${post.username}</span>
          <span>${post.caption}</span>
        </p>

        <!-- Comentários -->
        <div class="space-y-1 mb-2">
          ${post.comments.map(c => `
            <p class="text-sm">
              <span class="font-semibold mr-1">${c.user}</span>
              <span class="text-gray-800">${c.text}</span>
            </p>
          `).join("")}
        </div>

        <!-- Tempo -->
        <p class="text-[10px] text-muted uppercase tracking-wide mb-3">
          ${post.timeAgo}
        </p>

        <!-- Campo de Novo Comentário -->
        <form onsubmit="addComment(event, ${post.id})" class="flex items-center border-t border-border pt-3 gap-2">
          <input 
            id="comment-input-${post.id}"
            type="text" 
            placeholder="Adicione um comentário..." 
            class="text-sm flex-1 focus:outline-none bg-transparent"
          />
          <button type="submit" class="text-sm font-semibold text-blue-500 hover:text-blue-700 cursor-pointer">
            Publicar
          </button>
        </form>
      </div>

    </article>
  `).join("");
}

function renderSuggestions() {
  const container = document.getElementById("suggestions-container");
  container.innerHTML = suggestionsData.map(user => `
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <img 
          src="${user.avatar}" 
          alt="${user.username}" 
          class="w-9 h-9 rounded-full object-cover border border-border"
        />
        <div>
          <p class="font-semibold text-sm leading-tight">${user.username}</p>
          <p class="text-xs text-muted">${user.subtitle}</p>
        </div>
      </div>
      <button 
        onclick="toggleFollow(${user.id})" 
        class="text-xs font-semibold cursor-pointer ${user.following ? 'text-gray-700' : 'text-blue-500 hover:text-blue-700'}"
      >
        ${user.following ? 'Seguindo' : 'Seguir'}
      </button>
    </div>
  `).join("");
}

// ==========================================
// INTERAÇÕES DO USUÁRIO
// ==========================================

function toggleLike(postId, forceLike = false) {
  const post = postsData.find(p => p.id === postId);
  if (!post) return;

  if (forceLike && post.liked) return;

  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderPosts(document.getElementById("search-input").value);
}

function toggleSave(postId) {
  const post = postsData.find(p => p.id === postId);
  if (!post) return;

  post.saved = !post.saved;
  renderPosts(document.getElementById("search-input").value);
}

function toggleFollow(userId) {
  const user = suggestionsData.find(u => u.id === userId);
  if (!user) return;

  user.following = !user.following;
  renderSuggestions();
}

function focusComment(postId) {
  const input = document.getElementById(`comment-input-${postId}`);
  if (input) input.focus();
}

function addComment(event, postId) {
  event.preventDefault();
  const input = document.getElementById(`comment-input-${postId}`);
  const text = input.value.trim();
  if (!text) return;

  const post = postsData.find(p => p.id === postId);
  if (post) {
    post.comments.push({ user: "seu_usuario", text });
    renderPosts(document.getElementById("search-input").value);
  }
}

function createNewPost() {
  const caption = prompt("Digite a legenda da nova publicação:");
  if (!caption) return;

  const newPost = {
    id: Date.now(),
    username: "seu_usuario",
    location: "Brasil",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
    likes: 1,
    liked: true,
    saved: false,
    caption: caption,
    timeAgo: "AGORA MESMO",
    comments: []
  };

  postsData.unshift(newPost);
  renderPosts();
}

// ==========================================
// INICIALIZAÇÃO E EVENTOS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  renderStories();
  renderPosts();
  renderSuggestions();

  // Filtro de busca em tempo real
  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", (e) => {
    renderPosts(e.target.value);
  });

  // Botões de criar novo post (Desktop e Mobile)
  document.getElementById("btn-new-post").addEventListener("click", createNewPost);
  document.getElementById("btn-new-post-mobile").addEventListener("click", createNewPost);
});