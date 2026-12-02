const CURRENT_USER = "@voce.pulse";

const stories = [
  {
    id: 1,
    username: "@ana.clara",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=180&q=80",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    caption: "Brisa da manhã na praia.",
    viewed: false
  },
  {
    id: 2,
    username: "@lucas.dev",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=80",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
    caption: "Café pronto para começar o dia.",
    viewed: false
  },
  {
    id: 3,
    username: "@marina.foto",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=180&q=80",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    caption: "Trilha no pôr do sol.",
    viewed: false
  },
  {
    id: 4,
    username: "@pedro.rua",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=180&q=80",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80",
    caption: "Luzes da cidade à noite.",
    viewed: false
  }
];

const posts = [
  {
    id: 1,
    username: "@ana.clara",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=180&q=80",
    location: "Litoral • há 18 min",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    caption: "Dia de sol e mar calmo. Dê dois cliques na foto para curtir!",
    likes: 142,
    liked: false,
    shares: 9,
    comments: [
      { user: "@lucas.dev", text: "Foto linda demais!" }
    ]
  },
  {
    id: 2,
    username: "@marina.foto",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=180&q=80",
    location: "Serra • há 1 h",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
    caption: "Silêncio e vista panorâmica depois de 2 horas de caminhada.",
    likes: 219,
    liked: true,
    shares: 15,
    comments: [
      { user: "@pedro.rua", text: "Lugar surreal." },
      { user: "@ana.clara", text: "Quero ir na próxima!" }
    ]
  }
];

const reels = [
  {
    id: 101,
    username: "@lucas.dev",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=80",
    audio: "Som original • Café & Lo-Fi",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    caption: "Preparando o café antes de mais um sprint de código.",
    likes: 380,
    liked: false,
    shares: 24,
    comments: [
      { user: "@ana.clara", text: "Melhor rotina!" }
    ]
  },
  {
    id: 102,
    username: "@pedro.rua",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=180&q=80",
    audio: "Áudio em alta • Night Drive",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80",
    caption: "Tecnologia e movimento em alta velocidade.",
    likes: 512,
    liked: false,
    shares: 41,
    comments: []
  }
];

// Elementos da interface
const tabFeedBtn = document.getElementById("tab-feed");
const tabReelsBtn = document.getElementById("tab-reels");
const viewFeedEl = document.getElementById("view-feed");
const viewReelsEl = document.getElementById("view-reels");

const storiesListEl = document.getElementById("stories-list");
const feedListEl = document.getElementById("feed-list");
const reelsListEl = document.getElementById("reels-list");

const storyModalEl = document.getElementById("story-modal");
const storyAvatarEl = document.getElementById("story-avatar");
const storyUserLabelEl = document.getElementById("story-user-label");
const storyMediaEl = document.getElementById("story-media");
const storyCaptionEl = document.getElementById("story-caption");
const closeStoryBtn = document.getElementById("close-story-btn");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

// Alternar entre Feed e Reels
function switchTab(tab) {
  const isFeed = tab === "feed";
  tabFeedBtn.classList.toggle("active", isFeed);
  tabReelsBtn.classList.toggle("active", !isFeed);
  viewFeedEl.classList.toggle("active", isFeed);
  viewReelsEl.classList.toggle("active", !isFeed);
}

tabFeedBtn.addEventListener("click", () => switchTab("feed"));
tabReelsBtn.addEventListener("click", () => switchTab("reels"));

// Stories
function renderStories() {
  storiesListEl.innerHTML = stories
    .map(
      (story) => `
      <button class="story-btn" type="button" onclick="openStory(${story.id})">
        <span class="story-ring ${story.viewed ? "viewed" : ""}">
          <img src="${story.avatar}" alt="Perfil de ${story.username}" />
        </span>
        <span class="story-name">${story.username}</span>
      </button>
    `
    )
    .join("");
}

function openStory(storyId) {
  const story = stories.find((item) => item.id === storyId);
  if (!story) return;

  story.viewed = true;
  renderStories();

  storyAvatarEl.src = story.avatar;
  storyAvatarEl.alt = story.username;
  storyUserLabelEl.textContent = story.username;
  storyMediaEl.src = story.image;
  storyMediaEl.alt = story.caption;
  storyCaptionEl.textContent = story.caption;
  storyModalEl.hidden = false;
}

function closeStory() {
  storyModalEl.hidden = true;
  storyMediaEl.src = "";
}

closeStoryBtn.addEventListener("click", closeStory);
storyModalEl.addEventListener("click", (e) => {
  if (e.target === storyModalEl) closeStory();
});

// Helper genérico para Feed e Reels
function getCollection(type) {
  return type === "reel" ? reels : posts;
}

function renderCollection(type) {
  const items = getCollection(type);
  const isReel = type === "reel";

  return items
    .map(
      (item) => `
      <article class="${isReel ? "reel-card" : "post-card"}">
        <div class="${isReel ? "reel-header" : "post-header"}">
          <div class="user-info">
            <img src="${item.avatar}" alt="Foto de perfil de ${item.username}" class="avatar-sm" />
            <div>
              <div class="username">${item.username}</div>
              <div class="subtext">${isReel ? item.audio : item.location}</div>
            </div>
          </div>
        </div>

        <div class="${isReel ? "reel-media-box" : "post-photo-wrap"}">
          ${isReel ? `<span class="reel-badge">REELS</span>` : ""}
          <img
            src="${item.image}"
            alt="Publicação de ${item.username}"
            class="${isReel ? "reel-media" : "post-photo"}"
            ondblclick="doubleClickLike('${type}', ${item.id})"
          />
        </div>

        <div class="action-bar">
          <button
            type="button"
            class="action-btn ${item.liked ? "liked" : ""}"
            onclick="toggleLike('${type}', ${item.id})"
          >
            ${item.liked ? "♥" : "♡"} <span>${item.likes}</span>
          </button>

          <button
            type="button"
            class="action-btn"
            onclick="focusCommentInput('${type}', ${item.id})"
          >
            💬 <span>${item.comments.length}</span>
          </button>

          <button
            type="button"
            class="action-btn"
            onclick="shareItem('${type}', ${item.id})"
          >
            ↗ Compartilhar <span>(${item.shares})</span>
          </button>
        </div>

        <div class="${isReel ? "reel-footer" : "post-body"}">
          <p class="caption">
            <strong>${item.username}</strong>${item.caption}
          </p>

          <div class="comments-box">
            ${item.comments
              .map(
                (c) => `
              <div class="comment-line">
                <strong>${c.user}</strong><span>${c.text}</span>
              </div>
            `
              )
              .join("")}
          </div>

          <form class="comment-form" onsubmit="submitComment(event, '${type}', ${item.id})">
            <input
              id="comment-${type}-${item.id}"
              type="text"
              class="comment-input"
              placeholder="Escreva um comentário..."
              required
            />
            <button type="submit" class="comment-submit">Comentar</button>
          </form>
        </div>
      </article>
    `
    )
    .join("");
}

function renderAll() {
  renderStories();
  feedListEl.innerHTML = renderCollection("post");
  reelsListEl.innerHTML = renderCollection("reel");
}

// Comandos: Curtir, Comentar e Compartilhar
function toggleLike(type, id) {
  const item = getCollection(type).find((entry) => entry.id === id);
  if (!item) return;

  item.liked = !item.liked;
  item.likes += item.liked ? 1 : -1;
  renderAll();
}

function doubleClickLike(type, id) {
  const item = getCollection(type).find((entry) => entry.id === id);
  if (!item || item.liked) return;

  item.liked = true;
  item.likes += 1;
  renderAll();
  showToast(`Você curtiu a publicação de ${item.username}`);
}

function focusCommentInput(type, id) {
  const input = document.getElementById(`comment-${type}-${id}`);
  if (input) input.focus();
}

function submitComment(event, type, id) {
  event.preventDefault();
  const input = document.getElementById(`comment-${type}-${id}`);
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  const item = getCollection(type).find((entry) => entry.id === id);
  if (!item) return;

  item.comments.push({ user: CURRENT_USER, text });
  renderAll();
}

function shareItem(type, id) {
  const item = getCollection(type).find((entry) => entry.id === id);
  if (!item) return;

  item.shares += 1;
  renderAll();

  const label = type === "reel" ? "Reel" : "foto";
  const shareText = `Confira este ${label} de ${item.username} no PulseGram!`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareText).catch(() => {});
  }

  showToast(`Link do ${label} de ${item.username} copiado e compartilhado!`);
}

renderAll();