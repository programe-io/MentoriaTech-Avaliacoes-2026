const IMAGE_PATH = "./OIP.webp";
const THEME_KEY = "mini_feed_theme";

const posts = [
  {
    id: 1,
    name: "Utilizador Anime",
    handle: "@mini_feed · agora",
    text: "A testar o mini feed com tema claro/escuro e botão de apagar no VS Code!",
    image: IMAGE_PATH,
    likes: 12,
    liked: false,
    comments: ["Ficou muito fixe!"]
  }
];

const postsContainer = document.getElementById("postsContainer");
const postInput = document.getElementById("postInput");
const publishBtn = document.getElementById("publishBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  themeToggleBtn.textContent = theme === "dark" ? "☀️ Tema claro" : "🌙 Tema escuro";
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(savedTheme);
}

function renderPosts() {
  postsContainer.innerHTML = "";

  if (posts.length === 0) {
    postsContainer.innerHTML = `
      <div class="empty-state">
        Ainda não há publicações no feed. Escreve algo acima para começar!
      </div>
    `;
    return;
  }

  posts.forEach((post) => {
    const article = document.createElement("article");
    article.className = "post";

    const commentsHtml = post.comments
      .map((c) => `<div class="comment-item">${escapeHtml(c)}</div>`)
      .join("");

    article.innerHTML = `
      <div class="post-header">
        <div class="post-author">
          <img src="${post.image}" alt="Avatar" class="avatar" />
          <div class="user-info">
            <div class="name">${escapeHtml(post.name)}</div>
            <div class="handle">${escapeHtml(post.handle)}</div>
          </div>
        </div>
        <button
          type="button"
          class="delete-btn"
          onclick="deletePost(${post.id})"
          title="Excluir publicação"
        >
          🗑️ Excluir
        </button>
      </div>

      <p class="post-text">${escapeHtml(post.text)}</p>
      <img src="${post.image}" alt="Imagem da publicação" class="post-image" />

      <div class="post-actions">
        <button type="button" class="action-btn ${post.liked ? "liked" : ""}" onclick="toggleLike(${post.id})">
          ${post.liked ? "♥" : "♡"} <span>${post.likes}</span>
        </button>
        <button type="button" class="action-btn" onclick="toggleComments(${post.id})">
          💬 <span>${post.comments.length}</span>
        </button>
      </div>

      <div class="comments-box" id="comments-${post.id}">
        ${commentsHtml}
        <form class="comment-form" onsubmit="addComment(event, ${post.id})">
          <input type="text" placeholder="Escreve um comentário..." required />
          <button type="submit">Enviar</button>
        </form>
      </div>
    `;

    postsContainer.appendChild(article);
  });
}

function toggleLike(id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderPosts();
}

function toggleComments(id) {
  const box = document.getElementById(`comments-${id}`);
  if (box) box.classList.toggle("open");
}

function deletePost(id) {
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return;
  posts.splice(index, 1);
  renderPosts();
}

function addComment(event, id) {
  event.preventDefault();
  const input = event.target.querySelector("input");
  const text = input.value.trim();
  if (!text) return;

  const post = posts.find((p) => p.id === id);
  if (!post) return;

  post.comments.push(text);
  renderPosts();
  document.getElementById(`comments-${id}`)?.classList.add("open");
}

publishBtn.addEventListener("click", () => {
  const text = postInput.value.trim();
  if (!text) return;

  posts.unshift({
    id: Date.now(),
    name: "Tu",
    handle: "@tu · agora",
    text,
    image: IMAGE_PATH,
    likes: 0,
    liked: false,
    comments: []
  });

  postInput.value = "";
  renderPosts();
});

themeToggleBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

initTheme();
renderPosts();