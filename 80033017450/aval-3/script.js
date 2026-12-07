const storiesData = [
  { user: "seu_story", avatar: "https://pravatar.cc", seen: false },
  { user: "ana.codes", avatar: "https://pravatar.cc", seen: false },
  { user: "lucas_design", avatar: "https://pravatar.cc", seen: false },
  { user: "mari.viagens", avatar: "https://pravatar.cc", seen: false },
  { user: "pedro.tech", avatar: "https://pravatar.cc", seen: true },
  { user: "cafe_diario", avatar: "https://pravatar.cc", seen: true }
];

const defaultPosts = [
  {
    id: 1,
    username: "mari.viagens",
    avatar: "https://pravatar.cc",
    location: "Piauí, Brasil",
    image: "https://unsplash.com",
    likes: 248,
    liked: false,
    saved: false,
    caption: "Fim de tarde perfeito para recarregar as energias 🌊☀️",
    time: "Há 2 horas",
    comments: [
      { user: "ana.codes", text: "Que lugar incrível!" },
      { user: "lucas_design", text: "Fotografia impecável 👏" }
    ]
  },
  {
    id: 2,
    username: "ana.codes",
    avatar: "https://pravatar.cc",
    location: "Home Office",
    image: "https://unsplash.com",
    likes: 132,
    liked: true,
    saved: false,
    caption: "Café passado, código limpo e foco total no projeto novo ☕💻",
    time: "Há 5 horas",
    comments: []
  }
];

let posts = JSON.parse(localStorage.getItem("insta_feed_posts")) || defaultPosts;

const storiesBar = document.getElementById("stories-bar");
const feedEl = document.getElementById("feed");

function savePosts() {
  localStorage.setItem("insta_feed_posts", JSON.stringify(posts));
}

// Renderizar Stories
function renderStories() {
  storiesBar.innerHTML = storiesData
    .map(
      (s, idx) => `
      <div class="story" onclick="toggleStory(${idx})">
        <div class="story-ring ${s.seen ? "seen" : ""}">
          <img src="${s.avatar}" alt="${s.user}" />
        </div>
        <span>${s.user}</span>
      </div>
    `
    )
    .join("");
}

window.toggleStory = function (idx) {
  storiesData[idx].seen = true;
  renderStories();
};

// Renderizar Feed
function renderFeed() {
  feedEl.innerHTML = "";

  posts.forEach((post) => {
    const article = document.createElement("article");
    article.className = "post";

    const commentsHtml = post.comments
      .map(
        (c) =>
          `<div class="comment-item"><strong>${c.user}</strong> ${c.text}</div>`
      )
      .join("");

    article.innerHTML = `
      <div class="post-header">
        <div class="post-user">
          <img src="${post.avatar}" alt="${post.username}" />
          <div class="post-user-info">
            <strong>${post.username}</strong>
            ${post.location ? `<span>${post.location}</span>` : ""}
          </div>
        </div>
        <button class="icon-btn" title="Opções">•••</button>
      </div>

      <div class="post-media" ondblclick="doubleClickLike(${post.id}, this)">
        <img src="${post.image}" alt="Post de ${post.username}" />
        <div class="heart-burst">❤️</div>
      </div>

      <div class="post-actions">
        <div class="actions-left">
          <button class="action-btn" onclick="toggleLike(${post.id})">
            ${post.liked ? "❤️" : "🤍"}
          </button>
          <button class="action-btn" onclick="focusComment(${post.id})">💬</button>
          <button class="action-btn">✈️</button>
        </div>
        <button class="action-btn" onclick="toggleSave(${post.id})">
          ${post.saved ? "🔖" : "📑"}
        </button>
      </div>

      <div class="post-body">
        <div class="likes-count">${post.likes} curtidas</div>
        <div class="caption"><strong>${post.username}</strong> ${post.caption}</div>
        <div class="comments-list">${commentsHtml}</div>
        <span class="post-time">${post.time}</span>
      </div>

      <form class="comment-form" onsubmit="addComment(event, ${post.id})">
        <input type="text" id="comment-input-${post.id}" placeholder="Adicione um comentário..." required />
        <button type="submit">Publicar</button>
      </form>
    `;

    feedEl.appendChild(article);
  });
}

// Curtir pelo botão
window.toggleLike = function (id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  savePosts();
  renderFeed();
};

// Curtir com duplo clique na foto
window.doubleClickLike = function (id, container) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;

  const heart = container.querySelector(".heart-burst");
  heart.classList.add("active");
  setTimeout(() => heart.classList.remove("active"), 700);

  if (!post.liked) {
    post.liked = true;
    post.likes += 1;
    savePosts();
    setTimeout(renderFeed, 500);
  }
};

// Salvar post
window.toggleSave = function (id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;
  post.saved = !post.saved;
  savePosts();
  renderFeed();
};

// Focar no campo de comentário
window.focusComment = function (id) {
  document.getElementById(`comment-input-${id}`).focus();
};

// Adicionar comentário
window.addComment = function (e, id) {
  e.preventDefault();
  const input = document.getElementById(`comment-input-${id}`);
  const text = input.value.trim();
  if (!text) return;

  const post = posts.find((p) => p.id === id);
  post.comments.push({ user: "voce", text });
  savePosts();
  renderFeed();
};

// Modal de Nova Publicação
const modal = document.getElementById("post-modal");
document.getElementById("btn-open-post").addEventListener("click", () => {
  modal.classList.remove("hidden");
});
document.getElementById("btn-close-modal").addEventListener("click", () => {
  modal.classList.add("hidden");
});

document.getElementById("new-post-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const image = document.getElementById("img-url").value.trim();
  const location = document.getElementById("post-location").value.trim();
  const caption = document.getElementById("post-caption").value.trim();

  posts.unshift({
    id: Date.now(),
    username: "voce",
    avatar: "https://pravatar.cc",
    location,
    image,
    likes: 0,
    liked: false,
    saved: false,
    caption,
    time: "Agora mesmo",
    comments: []
  });

  savePosts();
  e.target.reset();
  modal.classList.add("hidden");
  renderFeed();
});

// Tema Escuro
const btnTheme = document.getElementById("btn-theme");
if (localStorage.getItem("insta_theme") === "dark") {
  document.body.classList.add("dark");
  btnTheme.textContent = "☀️";
}

btnTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  btnTheme.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("insta_theme", isDark ? "dark" : "light");
});

// Inicializar
renderStories();
renderFeed();
