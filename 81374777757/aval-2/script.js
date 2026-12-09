const postForm = document.getElementById("post-form");
const postText = document.getElementById("post-text");
const postTag = document.getElementById("post-tag");
const charCounter = document.getElementById("char-counter");
const postsList = document.getElementById("posts-list");
const filterChips = document.querySelectorAll(".filter-chip");
const postCountEl = document.getElementById("post-count");
const likeTotalEl = document.getElementById("like-total");

let activeFilter = "Todas";

function updateStats() {
  const cards = postsList.querySelectorAll(".post-card");
  let totalLikes = 0;

  cards.forEach((card) => {
    const count = Number(card.querySelector(".like-count")?.textContent || 0);
    totalLikes += count;
  });

  if (postCountEl) postCountEl.textContent = String(cards.length);
  if (likeTotalEl) likeTotalEl.textContent = String(totalLikes);
}

function applyFilter() {
  const cards = postsList.querySelectorAll(".post-card");
  cards.forEach((card) => {
    const matches = activeFilter === "Todas" || card.dataset.tag === activeFilter;
    card.classList.toggle("is-hidden", !matches);
  });
}

function createPostElement(text, tag) {
  const article = document.createElement("article");
  article.className = "post-card";
  article.dataset.tag = tag;

  const header = document.createElement("div");
  header.className = "post-header";

  const author = document.createElement("div");
  author.className = "post-author";

  const avatar = document.createElement("span");
  avatar.className = "avatar-sm";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = "MT";

  const authorInfo = document.createElement("div");
  const h2 = document.createElement("h2");
  h2.textContent = "Dev Mentoria";

  const meta = document.createElement("span");
  meta.className = "post-meta";
  meta.textContent = "@dev.mentoria · agora mesmo";

  authorInfo.append(h2, meta);
  author.append(avatar, authorInfo);

  const badge = document.createElement("span");
  badge.className = "tag-badge";
  badge.textContent = tag;

  header.append(author, badge);

  const content = document.createElement("p");
  content.className = "post-content";
  content.textContent = text;

  const actions = document.createElement("div");
  actions.className = "post-actions";

  const likeBtn = document.createElement("button");
  likeBtn.className = "like-btn";
  likeBtn.type = "button";
  likeBtn.dataset.liked = "false";
  likeBtn.innerHTML = '♥ <span class="like-count">0</span>';

  actions.append(likeBtn);
  article.append(header, content, actions);

  return article;
}

if (postText && charCounter) {
  postText.addEventListener("input", () => {
    charCounter.textContent = `${postText.value.length}/280`;
  });
}

if (postForm && postText && postTag && postsList) {
  postForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = postText.value.trim();
    if (!text) return;

    const newPost = createPostElement(text, postTag.value);
    postsList.prepend(newPost);

    postText.value = "";
    charCounter.textContent = "0/280";

    applyFilter();
    updateStats();
  });
}

if (postsList) {
  postsList.addEventListener("click", (event) => {
    const likeBtn = event.target.closest(".like-btn");
    if (!likeBtn) return;

    const countSpan = likeBtn.querySelector(".like-count");
    let currentCount = Number(countSpan.textContent || 0);
    const isLiked = likeBtn.dataset.liked === "true";

    if (isLiked) {
      currentCount = Math.max(0, currentCount - 1);
      likeBtn.dataset.liked = "false";
      likeBtn.classList.remove("is-liked");
    } else {
      currentCount += 1;
      likeBtn.dataset.liked = "true";
      likeBtn.classList.add("is-liked");
    }

    countSpan.textContent = String(currentCount);
    updateStats();
  });
}

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    activeFilter = chip.dataset.filter;
    filterChips.forEach((btn) => btn.classList.toggle("is-active", btn === chip));
    applyFilter();
  });
});

updateStats();
