/**
 * =========================================================
 * TOONFEED JS - Mini Feed Social Estilo Desenho Animado
 * Desenvolvido por: Felipe Vieira
 * =========================================================
 */

// Configuração do Usuário Principal
const CURRENT_USER = {
  name: "Felipe Vieira",
  avatar: "😎",
  avatarBg: "#38B6FF"
};

// Estado inicial do Feed
let posts = [
  {
    id: 1,
    author: CURRENT_USER.name,
    avatar: CURRENT_USER.avatar,
    avatarBg: CURRENT_USER.avatarBg,
    time: "Agora mesmo",
    tag: "🚀 Aventura",
    content: "Acabei de organizar meu mini feed estilo desenho animado com HTML, CSS e JavaScript separados! 🔥✏️",
    likes: 15,
    liked: true,
    comments: [
      { user: "Léo Rabisco", text: "Arquitetura limpa, Felipe Vieira! Ficou show!" }
    ]
  },
  {
    id: 2,
    author: "Mila Pixel",
    avatar: "🦊",
    avatarBg: "#FF5757",
    time: "Há 18 minutos",
    tag: "🎨 Rabiscando",
    content: "Alguém mais toma 3 xícaras de café antes de começar a animar um personagem novo? ☕😵‍💫",
    likes: 24,
    liked: false,
    comments: []
  },
  {
    id: 3,
    author: "Capitão Trovão",
    avatar: "🤖",
    avatarBg: "#7ED957",
    time: "Há 1 hora",
    tag: "😂 Comédia",
    content: "Hoje tentei pular um penhasco sem olhar para baixo. Spoiler: a gravidade só funciona quando você percebe! 💥",
    likes: 42,
    liked: false,
    comments: [
      { user: CURRENT_USER.name, text: "Regra número 1 dos desenhos: nunca olhe para baixo!" }
    ]
  }
];

let selectedTag = "⚡ Ideia Genial";

// Inicialização quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", () => {
  initUserProfile();
  initMoodSelector();
  initPublishButton();
  renderFeed();
});

// Preenche o nome e avatar de Felipe Vieira na interface
function initUserProfile() {
  const headerName = document.getElementById("headerUserName");
  const createName = document.getElementById("createUserName");
  const postInput = document.getElementById("postText");

  if (headerName) headerName.textContent = CURRENT_USER.name;
  if (createName) createName.textContent = CURRENT_USER.name;
  if (postInput) {
    postInput.placeholder = `O que está acontecendo no seu universo animado, ${CURRENT_USER.name}?`;
  }
}

// Configura os botões de humor/categoria
function initMoodSelector() {
  const moodButtons = document.querySelectorAll(".mood-btn");
  moodButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      moodButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedTag = btn.getAttribute("data-tag");
    });
  });
}

// Configura o botão de publicar e atalho Ctrl+Enter
function initPublishButton() {
  const publishBtn = document.getElementById("publishBtn");
  const postInput = document.getElementById("postText");

  if (publishBtn) {
    publishBtn.addEventListener("click", publishPost);
  }

  if (postInput) {
    postInput.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.key === "Enter") {
        publishPost();
      }
    });
  }
}

// Previne injeção de HTML malicioso (XSS)
function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Renderiza todas as postagens no Feed
function renderFeed(isNew = false) {
  const feedEl = document.getElementById("feed");
  if (!feedEl) return;

  feedEl.innerHTML = "";

  posts.forEach((post, index) => {
    const animClass = isNew && index === 0 ? "new-post-anim" : "";
    const likedClass = post.liked ? "liked" : "";

    const commentsHTML = post.comments
      .map(
        (c) => `
        <div class="comment-item">
          <strong>${escapeHTML(c.user)}:</strong> ${escapeHTML(c.text)}
        </div>
      `
      )
      .join("");

    const postCard = document.createElement("div");
    postCard.className = `toon-card ${animClass}`;
    postCard.innerHTML = `
      <div class="post-header">
        <div class="post-author-info">
          <div class="avatar-large" style="background-color: ${post.avatarBg};">${post.avatar}</div>
          <div>
            <span class="author-name">${escapeHTML(post.author)}</span>
            <span class="post-time">${post.time}</span>
          </div>
        </div>
        <span class="post-badge">${post.tag}</span>
      </div>

      <div class="post-content">${escapeHTML(post.content)}</div>

      <div class="post-actions">
        <button class="action-btn ${likedClass}" data-action="like" data-id="${post.id}">
          ❤️ <span>${post.likes}</span>
        </button>
        <button class="action-btn" data-action="toggle-comments" data-id="${post.id}">
          💬 <span>${post.comments.length} Comentar</span>
        </button>
      </div>

      <div class="comments-section" id="comments-${post.id}">
        <div id="comment-list-${post.id}">${commentsHTML}</div>
        <div class="comment-input-group">
          <input type="text" id="input-${post.id}" placeholder="Comentar como ${CURRENT_USER.name}...">
          <button class="toon-btn" style="padding: 6px 14px;" data-action="add-comment" data-id="${post.id}">Enviar</button>
        </div>
      </div>
    `;

    feedEl.appendChild(postCard);
  });

  bindPostEvents();
}

// Vincula eventos de clique nos botões de cada post
function bindPostEvents() {
  document.querySelectorAll('[data-action="like"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      toggleLike(id);
    });
  });

  document.querySelectorAll('[data-action="toggle-comments"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      toggleComments(id);
    });
  });

  document.querySelectorAll('[data-action="add-comment"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      addComment(id);
    });
  });
}

// Cria e publica um novo post como Felipe Vieira
function publishPost() {
  const textarea = document.getElementById("postText");
  const text = textarea.value.trim();

  if (!text) {
    alert(`Ei ${CURRENT_USER.name}! Escreva algo antes de publicar! ✏️`);
    return;
  }

  const newPost = {
    id: Date.now(),
    author: CURRENT_USER.name,
    avatar: CURRENT_USER.avatar,
    avatarBg: CURRENT_USER.avatarBg,
    time: "Agora mesmo",
    tag: selectedTag,
    content: text,
    likes: 1,
    liked: true,
    comments: []
  };

  posts.unshift(newPost);
  textarea.value = "";
  renderFeed(true);
}

// Alterna curtida
function toggleLike(id) {
  const post = posts.find((p) => p.id === id);
  if (post) {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    renderFeed();
  }
}

// Abre ou fecha a caixa de comentários
function toggleComments(id) {
  const section = document.getElementById(`comments-${id}`);
  if (section) {
    section.classList.toggle("open");
  }
}

// Adiciona comentário como Felipe Vieira
function addComment(id) {
  const input = document.getElementById(`input-${id}`);
  const text = input.value.trim();
  if (!text) return;

  const post = posts.find((p) => p.id === id);
  if (post) {
    post.comments.push({
      user: CURRENT_USER.name,
      text: text
    });
    renderFeed();
    const section = document.getElementById(`comments-${id}`);
    if (section) section.classList.add("open");
  }
}
