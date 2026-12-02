// Clone do Instagram — Criado por Simão Pedro

const CREATOR_NAME = "Simão Pedro";
const CREATOR_HANDLE = "simaopedro";

const storiesData = [
  { id: "s1", user: "simaopedro", name: "Simão Pedro", time: "2 h", seen: false, avatar: "https://picsum.photos/seed/simao-perfil/100/100", photo: "https://picsum.photos/seed/story-simao/600/900" \},
  { id: "s2", user: "camila.s", name: "Camila", time: "3 h", seen: false, avatar: "https://picsum.photos/seed/camila/100/100", photo: "https://picsum.photos/seed/story-camila/600/900" \},
  { id: "s3", user: "rafael.ui", name: "Rafael", time: "5 h", seen: false, avatar: "https://picsum.photos/seed/rafael/100/100", photo: "https://picsum.photos/seed/story-rafael/600/900" \},
  { id: "s4", user: "bia.travel", name: "Bia", time: "8 h", seen: false, avatar: "https://picsum.photos/seed/bia/100/100", photo: "https://picsum.photos/seed/story-bia/600/900" \},
  { id: "s5", user: "pedro.fotografia", name: "Pedro", time: "12 h", seen: false, avatar: "https://picsum.photos/seed/pedrofoto/100/100", photo: "https://picsum.photos/seed/story-pedro/600/900" \}
];

const suggestionsData = [
  { handle: "camila.s", subtitle: "Seguido por simaopedro", avatar: "https://picsum.photos/seed/camila/100/100", following: false \},
  { handle: "rafael.ui", subtitle: "Novo no Instagram", avatar: "https://picsum.photos/seed/rafael/100/100", following: false \},
  { handle: "bia.travel", subtitle: "Sugestão para você", avatar: "https://picsum.photos/seed/bia/100/100", following: false \},
  { handle: "pedro.fotografia", subtitle: "Seguido por simaopedro", avatar: "https://picsum.photos/seed/pedrofoto/100/100", following: false \}
];

const initialPosts = [
  {
    id: 1,
    username: CREATOR_HANDLE,
    time: "há 2 horas",
    avatar: "https://picsum.photos/seed/simao-perfil/100/100",
    image: "https://picsum.photos/seed/ig-post-1/800/1000",
    caption: `Clone do Instagram com layout clássico desenvolvido por \${CREATOR_NAME\}. Dê dois cliques na foto para curtir!`,
    likes: 128,
    liked: false,
    saved: false,
    comments: [
      { user: "camila.s", text: "Ficou muito parecido com o feed real!" \}
    ]
  \},
  {
    id: 2,
    username: "camila.s",
    time: "há 4 horas",
    avatar: "https://picsum.photos/seed/camila/100/100",
    image: "https://picsum.photos/seed/ig-post-2/800/1000",
    caption: "Luz perfeita para fechar o dia.",
    likes: 245,
    liked: false,
    saved: false,
    comments: []
  \}
];

let posts = [...initialPosts];
let onlySaved = false;
let searchTerm = "";

const storiesBar = document.getElementById("storiesBar");
const feedList = document.getElementById("feedList");
const suggestionsList = document.getElementById("suggestionsList");
const filterBanner = document.getElementById("filterBanner");
const searchBarWrap = document.getElementById("searchBarWrap");
const searchInput = document.getElementById("searchInput");

function renderStories() {
  storiesBar.innerHTML = "";
  storiesData.forEach((story) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `story-item \${story.seen ? "seen" : ""\}`;
    btn.innerHTML = `
      <div class="story-ring">
        <img src="\${story.avatar\}" alt="\${story.name\}" />
      </div>
      <span>\${story.user\}</span>
    `;
    btn.addEventListener("click", () => openStory(story));
    storiesBar.appendChild(btn);
  \});
\}

function renderSuggestions() {
  suggestionsList.innerHTML = "";
  suggestionsData.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "suggestion-item";
    li.innerHTML = `
      <div class="suggestion-user">
        <img src="\${item.avatar\}" alt="\${item.handle\}" />
        <div>
          <strong>\${item.handle\}</strong>
          <small>\${item.subtitle\}</small>
        </div>
      </div>
      <button type="button" class="link-btn \${item.following ? "following" : ""\}" data-index="\${index\}">
        \${item.following ? "Seguindo" : "Seguir"\}
      </button>
    `;
    li.querySelector("button").addEventListener("click", () => {
      suggestionsData[index].following = !suggestionsData[index].following;
      renderSuggestions();
    \});
    suggestionsList.appendChild(li);
  \});
\}

function renderFeed() {
  feedList.innerHTML = "";
  filterBanner.hidden = !onlySaved;

  const filtered = posts.filter((post) => {
    if (onlySaved && !post.saved) return false;
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      post.username.toLowerCase().includes(q) ||
      post.caption.toLowerCase().includes(q)
    );
  \});

  if (filtered.length === 0) {
    feedList.innerHTML = `<p style="text-align:center;color:#737373;padding:32px 0;">Nenhuma publicação encontrada.</p>`;
    return;
  \}

  filtered.forEach((post) => {
    const article = document.createElement("article");
    article.className = "post-card";

    const commentsHtml = post.comments
      .map((c) => `<p class="comment-item"><strong>\${c.user\}</strong>\${c.text\}</p>`)
      .join("");

    article.innerHTML = `
      <div class="post-top">
        <div class="post-author">
          <img src="\${post.avatar\}" alt="\${post.username\}" />
          <div class="post-author-info">
            <span class="post-username">\${post.username\}</span>
            <span class="post-time">\${post.time\}</span>
          </div>
        </div>
        \${post.username !== CREATOR_HANDLE ? `<button type="button" class="follow-inline-btn">Seguir</button>` : ""\}
      </div>

      <div class="post-photo-box" data-id="\${post.id\}" title="Dê dois cliques para curtir">
        <img src="\${post.image\}" alt="Publicação de \${post.username\}" />
        <span class="big-heart" aria-hidden="true">♥</span>
      </div>

      <div class="post-bar">
        <div class="post-bar-left">
          <button type="button" class="action-icon-btn like-action \${post.liked ? "liked" : ""\}" data-id="\${post.id\}" aria-label="Curtir">
            <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="\${post.liked ? "currentColor" : "none"\}" stroke="currentColor" stroke-width="2"/></svg>
          </button>
          <button type="button" class="action-icon-btn comment-focus-btn" data-id="\${post.id\}" aria-label="Comentar">
            <svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>
          </button>
        </div>
        <button type="button" class="action-icon-btn save-action" data-id="\${post.id\}" aria-label="Salvar">
          <svg viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z" fill="\${post.saved ? "currentColor" : "none"\}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>
        </button>
      </div>

      <p class="likes-line">\${post.likes\} curtidas</p>
      <p class="caption-line"><strong>\${post.username\}</strong>\${post.caption\}</p>

      <div class="comments-section">\${commentsHtml\}</div>

      <form class="add-comment-form" data-id="\${post.id\}">
        <input type="text" placeholder="Adicione um comentário..." required />
        <button type="submit">Publicar</button>
      </form>
    `;

    feedList.appendChild(article);
  \});

  attachPostEvents();
\}

function toggleLike(postId, showOverlay = false) {
  const post = posts.find((p) => p.id === postId);
  if (!post) return;

  if (showOverlay) {
    if (!post.liked) {
      post.liked = true;
      post.likes += 1;
    \}
    renderFeed();
    const heart = feedList.querySelector(`.post-photo-box[data-id="\${postId\}"] .big-heart`);
    if (heart) {
      heart.classList.add("show");
      setTimeout(() => heart.classList.remove("show"), 600);
    \}
  \} else {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    renderFeed();
  \}
\}

function attachPostEvents() {
  feedList.querySelectorAll(".like-action").forEach((btn) => {
    btn.addEventListener("click", () => toggleLike(Number(btn.dataset.id), false));
  \});

  feedList.querySelectorAll(".post-photo-box").forEach((box) => {
    box.addEventListener("dblclick", () => toggleLike(Number(box.dataset.id), true));
  \});

  feedList.querySelectorAll(".save-action").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const post = posts.find((p) => p.id === id);
      if (!post) return;
      post.saved = !post.saved;
      renderFeed();
    \});
  \});

  feedList.querySelectorAll(".comment-focus-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const form = feedList.querySelector(`.add-comment-form[data-id="\${btn.dataset.id\}"]`);
      form?.querySelector("input")?.focus();
    \});
  \});

  feedList.querySelectorAll(".add-comment-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const text = input.value.trim();
      if (!text) return;
      const post = posts.find((p) => p.id === Number(form.dataset.id));
      if (!post) return;
      post.comments.push({ user: CREATOR_HANDLE, text \});
      input.value = "";
      renderFeed();
    \});
  \});

  feedList.querySelectorAll(".follow-inline-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isFollowing = btn.classList.toggle("following");
      btn.textContent = isFollowing ? "Seguindo" : "Seguir";
    \});
  \});
\}

/* Modal de Story */
const storyModal = document.getElementById("storyModal");
function openStory(story) {
  story.seen = true;
  renderStories();
  document.getElementById("storyModalAvatar").src = story.avatar;
  document.getElementById("storyModalUser").textContent = story.user;
  document.getElementById("storyModalTime").textContent = story.time;
  document.getElementById("storyModalImage").src = story.photo;
  storyModal.hidden = false;
\}
document.getElementById("closeStoryModal").addEventListener("click", () => {
  storyModal.hidden = true;
\});
storyModal.addEventListener("click", (e) => {
  if (e.target === storyModal) storyModal.hidden = true;
\});

/* Modal de Nova Publicação */
const createModal = document.getElementById("createModal");
function openCreateModal() {
  createModal.hidden = false;
\}
function closeCreateModal() {
  createModal.hidden = true;
\}
document.getElementById("openCreateModalBtn").addEventListener("click", openCreateModal);
document.getElementById("openCreateFromRight").addEventListener("click", openCreateModal);
document.getElementById("closeCreateModal").addEventListener("click", closeCreateModal);
createModal.addEventListener("click", (e) => {
  if (e.target === createModal) closeCreateModal();
\});

document.querySelectorAll(".chip-btn").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.getElementById("newPostImage").value = chip.dataset.img;
  \});
\});

document.getElementById("createPostForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const imageUrl = document.getElementById("newPostImage").value.trim();
  const captionText = document.getElementById("newPostCaption").value.trim() || `Postagem de \${CREATOR_NAME\}`;
  if (!imageUrl) return;

  posts.unshift({
    id: Date.now(),
    username: CREATOR_HANDLE,
    time: "agora",
    avatar: "https://picsum.photos/seed/simao-perfil/100/100",
    image: imageUrl,
    caption: captionText,
    likes: 1,
    liked: true,
    saved: false,
    comments: []
  \});

  e.target.reset();
  onlySaved = false;
  closeCreateModal();
  renderFeed();
\});

/* Busca e Filtro de Salvos */
document.getElementById("focusSearchBtn").addEventListener("click", () => {
  searchBarWrap.hidden = !searchBarWrap.hidden;
  if (!searchBarWrap.hidden) searchInput.focus();
\});

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderFeed();
\});

document.getElementById("showSavedFilterBtn").addEventListener("click", () => {
  onlySaved = true;
  renderFeed();
\});

document.getElementById("clearFilterBtn").addEventListener("click", () => {
  onlySaved = false;
  renderFeed();
\});

renderStories();
renderSuggestions();
renderFeed();$0