const STORAGE_KEY = "instagram_feed_state_v1";

const initialPostsData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    caption: "Café coado na hora antes de começar a editar as fotos da semana.",
    date: "3 de dezembro",
    likes: 184,
    liked: false,
    saved: false,
    comments: [
      { user: "ana.paula", text: "Essa luz da manhã deixa tudo mais calmo!" }
    ]
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    caption: "Pausa de 20 minutos para ler e organizar ideias soltas no caderno.",
    date: "29 de novembro",
    likes: 241,
    liked: true,
    saved: true,
    comments: [
      { user: "marcos.dev", text: "Melhor rotina possível antes de voltar ao código." }
    ]
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80",
    caption: "Arquitetura e movimento no fim da tarde.",
    date: "22 de novembro",
    likes: 319,
    liked: false,
    saved: false,
    comments: []
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
    caption: "Silêncio e horizonte no fim de semana.",
    date: "15 de novembro",
    likes: 412,
    liked: false,
    saved: true,
    comments: [
      { user: "bia.lima", text: "Que paisagem incrível!" }
    ]
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
    caption: "Marcando parágrafos que valem a pena reler.",
    date: "8 de novembro",
    likes: 156,
    liked: false,
    saved: false,
    comments: []
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    caption: "Linhas geométricas e contraste sob o sol forte.",
    date: "1 de novembro",
    likes: 208,
    liked: false,
    saved: false,
    comments: []
  }
];

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const persisted = loadSavedState();

let postsData = persisted?.postsData ?? initialPostsData;
let isFollowing = persisted?.isFollowing ?? false;
let followers = persisted?.followers ?? 1248;
let currentTab = "posts";
let activePostId = null;

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ postsData, isFollowing, followers })
    );
  } catch {
    // Ignora erros de armazenamento se o navegador bloquear localStorage
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const feedGrid = document.getElementById("feed-grid");
  const tabPosts = document.getElementById("tab-posts");
  const tabSaved = document.getElementById("tab-saved");
  const followBtn = document.getElementById("follow-btn");
  const followersEl = document.getElementById("followers-count");
  const postsCountEl = document.getElementById("posts-count");

  const modal = document.getElementById("post-modal");
  const modalImg = document.getElementById("modal-img");
  const modalComments = document.getElementById("modal-comments");
  const modalLikes = document.getElementById("modal-likes");
  const modalDate = document.getElementById("modal-date");
  const likeBtn = document.getElementById("like-btn");
  const saveBtn = document.getElementById("save-btn");
  const closeModalBtn = document.getElementById("close-modal");
  const commentForm = document.getElementById("comment-form");
  const commentInput = document.getElementById("comment-input");
  const focusCommentBtn = document.getElementById("focus-comment-btn");

  function syncFollowUI() {
    if (!followBtn || !followersEl) return;
    followBtn.textContent = isFollowing ? "Seguindo" : "Seguir";
    followBtn.classList.toggle("btn-primary", !isFollowing);
    followersEl.textContent = followers.toLocaleString("pt-BR");
  }

  function renderGrid() {
    if (!feedGrid) return;

    const items =
      currentTab === "posts"
        ? postsData
        : postsData.filter((post) => post.saved);

    feedGrid.innerHTML = "";

    if (items.length === 0) {
      feedGrid.innerHTML = `<div class="empty-tab">Nenhuma publicação salva ainda.</div>`;
      return;
    }

    items.forEach((post) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tile";
      button.setAttribute("aria-label", `Abrir publicação: ${post.caption}`);
      button.innerHTML = `
        <img src="${post.image}" alt="${post.caption}" loading="lazy" />
        <div class="tile-overlay">
          <span>♥ ${post.likes}</span>
          <span>💬 ${post.comments.length}</span>
        </div>
      `;
      button.addEventListener("click", () => openModal(post.id));
      feedGrid.appendChild(button);
    });
  }

  function openModal(postId) {
    activePostId = postId;
    renderModal();
    modal?.classList.add("open");
    modal?.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
    activePostId = null;
  }

  function renderModal() {
    const post = postsData.find((p) => p.id === activePostId);
    if (!post || !modalImg || !modalComments || !modalLikes || !modalDate) return;

    modalImg.src = post.image;
    modalImg.alt = post.caption;
    modalLikes.textContent = `${post.likes.toLocaleString("pt-BR")} curtidas`;
    modalDate.textContent = post.date;

    if (likeBtn) {
      likeBtn.textContent = post.liked ? "♥" : "♡";
      likeBtn.classList.toggle("liked", post.liked);
    }

    if (saveBtn) {
      saveBtn.textContent = post.saved ? "📌" : "🔖";
    }

    modalComments.innerHTML = `
      <div class="comment-item">
        <span>diario.visual</span>${post.caption}
      </div>
      ${post.comments
        .map(
          (c) => `
        <div class="comment-item">
          <span>${c.user}</span>${c.text}
        </div>
      `
        )
        .join("")}
    `;
  }

  likeBtn?.addEventListener("click", () => {
    const post = postsData.find((p) => p.id === activePostId);
    if (!post) return;
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    saveState();
    renderModal();
    renderGrid();
  });

  saveBtn?.addEventListener("click", () => {
    const post = postsData.find((p) => p.id === activePostId);
    if (!post) return;
    post.saved = !post.saved;
    saveState();
    renderModal();
    if (currentTab === "saved") renderGrid();
  });

  commentForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = commentInput?.value.trim() || "";
    const post = postsData.find((p) => p.id === activePostId);
    if (!text || !post) return;

    post.comments.push({ user: "voce", text });
    if (commentInput) commentInput.value = "";
    saveState();
    renderModal();
    renderGrid();
    modalComments.scrollTop = modalComments.scrollHeight;
  });

  focusCommentBtn?.addEventListener("click", () => commentInput?.focus());
  closeModalBtn?.addEventListener("click", closeModal);

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("open")) {
      closeModal();
    }
  });

  followBtn?.addEventListener("click", () => {
    isFollowing = !isFollowing;
    followers += isFollowing ? 1 : -1;
    saveState();
    syncFollowUI();
  });

  tabPosts?.addEventListener("click", () => {
    currentTab = "posts";
    tabPosts.classList.add("active");
    tabSaved?.classList.remove("active");
    renderGrid();
  });

  tabSaved?.addEventListener("click", () => {
    currentTab = "saved";
    tabSaved.classList.add("active");
    tabPosts?.classList.remove("active");
    renderGrid();
  });

  if (postsCountEl) postsCountEl.textContent = postsData.length;
  syncFollowUI();
  renderGrid();
});const STORAGE_KEY = "instagram_feed_state_v1";

const initialPostsData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    caption: "Café coado na hora antes de começar a editar as fotos da semana.",
    date: "3 de dezembro",
    likes: 184,
    liked: false,
    saved: false,
    comments: [
      { user: "ana.paula", text: "Essa luz da manhã deixa tudo mais calmo!" }
    ]
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    caption: "Pausa de 20 minutos para ler e organizar ideias soltas no caderno.",
    date: "29 de novembro",
    likes: 241,
    liked: true,
    saved: true,
    comments: [
      { user: "marcos.dev", text: "Melhor rotina possível antes de voltar ao código." }
    ]
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80",
    caption: "Arquitetura e movimento no fim da tarde.",
    date: "22 de novembro",
    likes: 319,
    liked: false,
    saved: false,
    comments: []
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
    caption: "Silêncio e horizonte no fim de semana.",
    date: "15 de novembro",
    likes: 412,
    liked: false,
    saved: true,
    comments: [
      { user: "bia.lima", text: "Que paisagem incrível!" }
    ]
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
    caption: "Marcando parágrafos que valem a pena reler.",
    date: "8 de novembro",
    likes: 156,
    liked: false,
    saved: false,
    comments: []
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    caption: "Linhas geométricas e contraste sob o sol forte.",
    date: "1 de novembro",
    likes: 208,
    liked: false,
    saved: false,
    comments: []
  }
];

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const persisted = loadSavedState();

let postsData = persisted?.postsData ?? initialPostsData;
let isFollowing = persisted?.isFollowing ?? false;
let followers = persisted?.followers ?? 1248;
let currentTab = "posts";
let activePostId = null;

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ postsData, isFollowing, followers })
    );
  } catch {
    // Ignora erros de armazenamento se o navegador bloquear localStorage
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const feedGrid = document.getElementById("feed-grid");
  const tabPosts = document.getElementById("tab-posts");
  const tabSaved = document.getElementById("tab-saved");
  const followBtn = document.getElementById("follow-btn");
  const followersEl = document.getElementById("followers-count");
  const postsCountEl = document.getElementById("posts-count");

  const modal = document.getElementById("post-modal");
  const modalImg = document.getElementById("modal-img");
  const modalComments = document.getElementById("modal-comments");
  const modalLikes = document.getElementById("modal-likes");
  const modalDate = document.getElementById("modal-date");
  const likeBtn = document.getElementById("like-btn");
  const saveBtn = document.getElementById("save-btn");
  const closeModalBtn = document.getElementById("close-modal");
  const commentForm = document.getElementById("comment-form");
  const commentInput = document.getElementById("comment-input");
  const focusCommentBtn = document.getElementById("focus-comment-btn");

  function syncFollowUI() {
    if (!followBtn || !followersEl) return;
    followBtn.textContent = isFollowing ? "Seguindo" : "Seguir";
    followBtn.classList.toggle("btn-primary", !isFollowing);
    followersEl.textContent = followers.toLocaleString("pt-BR");
  }

  function renderGrid() {
    if (!feedGrid) return;

    const items =
      currentTab === "posts"
        ? postsData
        : postsData.filter((post) => post.saved);

    feedGrid.innerHTML = "";

    if (items.length === 0) {
      feedGrid.innerHTML = `<div class="empty-tab">Nenhuma publicação salva ainda.</div>`;
      return;
    }

    items.forEach((post) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tile";
      button.setAttribute("aria-label", `Abrir publicação: ${post.caption}`);
      button.innerHTML = `
        <img src="${post.image}" alt="${post.caption}" loading="lazy" />
        <div class="tile-overlay">
          <span>♥ ${post.likes}</span>
          <span>💬 ${post.comments.length}</span>
        </div>
      `;
      button.addEventListener("click", () => openModal(post.id));
      feedGrid.appendChild(button);
    });
  }

  function openModal(postId) {
    activePostId = postId;
    renderModal();
    modal?.classList.add("open");
    modal?.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
    activePostId = null;
  }

  function renderModal() {
    const post = postsData.find((p) => p.id === activePostId);
    if (!post || !modalImg || !modalComments || !modalLikes || !modalDate) return;

    modalImg.src = post.image;
    modalImg.alt = post.caption;
    modalLikes.textContent = `${post.likes.toLocaleString("pt-BR")} curtidas`;
    modalDate.textContent = post.date;

    if (likeBtn) {
      likeBtn.textContent = post.liked ? "♥" : "♡";
      likeBtn.classList.toggle("liked", post.liked);
    }

    if (saveBtn) {
      saveBtn.textContent = post.saved ? "📌" : "🔖";
    }

    modalComments.innerHTML = `
      <div class="comment-item">
        <span>diario.visual</span>${post.caption}
      </div>
      ${post.comments
        .map(
          (c) => `
        <div class="comment-item">
          <span>${c.user}</span>${c.text}
        </div>
      `
        )
        .join("")}
    `;
  }

  likeBtn?.addEventListener("click", () => {
    const post = postsData.find((p) => p.id === activePostId);
    if (!post) return;
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    saveState();
    renderModal();
    renderGrid();
  });

  saveBtn?.addEventListener("click", () => {
    const post = postsData.find((p) => p.id === activePostId);
    if (!post) return;
    post.saved = !post.saved;
    saveState();
    renderModal();
    if (currentTab === "saved") renderGrid();
  });

  commentForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = commentInput?.value.trim() || "";
    const post = postsData.find((p) => p.id === activePostId);
    if (!text || !post) return;

    post.comments.push({ user: "voce", text });
    if (commentInput) commentInput.value = "";
    saveState();
    renderModal();
    renderGrid();
    modalComments.scrollTop = modalComments.scrollHeight;
  });

  focusCommentBtn?.addEventListener("click", () => commentInput?.focus());
  closeModalBtn?.addEventListener("click", closeModal);

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("open")) {
      closeModal();
    }
  });

  followBtn?.addEventListener("click", () => {
    isFollowing = !isFollowing;
    followers += isFollowing ? 1 : -1;
    saveState();
    syncFollowUI();
  });

  tabPosts?.addEventListener("click", () => {
    currentTab = "posts";
    tabPosts.classList.add("active");
    tabSaved?.classList.remove("active");
    renderGrid();
  });

  tabSaved?.addEventListener("click", () => {
    currentTab = "saved";
    tabSaved.classList.add("active");
    tabPosts?.classList.remove("active");
    renderGrid();
  });

  if (postsCountEl) postsCountEl.textContent = postsData.length;
  syncFollowUI();
  renderGrid();
});const STORAGE_KEY = "instagram_feed_state_v1";

const initialPostsData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    caption: "Café coado na hora antes de começar a editar as fotos da semana.",
    date: "3 de dezembro",
    likes: 184,
    liked: false,
    saved: false,
    comments: [
      { user: "ana.paula", text: "Essa luz da manhã deixa tudo mais calmo!" }
    ]
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    caption: "Pausa de 20 minutos para ler e organizar ideias soltas no caderno.",
    date: "29 de novembro",
    likes: 241,
    liked: true,
    saved: true,
    comments: [
      { user: "marcos.dev", text: "Melhor rotina possível antes de voltar ao código." }
    ]
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80",
    caption: "Arquitetura e movimento no fim da tarde.",
    date: "22 de novembro",
    likes: 319,
    liked: false,
    saved: false,
    comments: []
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
    caption: "Silêncio e horizonte no fim de semana.",
    date: "15 de novembro",
    likes: 412,
    liked: false,
    saved: true,
    comments: [
      { user: "bia.lima", text: "Que paisagem incrível!" }
    ]
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
    caption: "Marcando parágrafos que valem a pena reler.",
    date: "8 de novembro",
    likes: 156,
    liked: false,
    saved: false,
    comments: []
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    caption: "Linhas geométricas e contraste sob o sol forte.",
    date: "1 de novembro",
    likes: 208,
    liked: false,
    saved: false,
    comments: []
  }
];

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const persisted = loadSavedState();

let postsData = persisted?.postsData ?? initialPostsData;
let isFollowing = persisted?.isFollowing ?? false;
let followers = persisted?.followers ?? 1248;
let currentTab = "posts";
let activePostId = null;

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ postsData, isFollowing, followers })
    );
  } catch {
    // Ignora erros de armazenamento se o navegador bloquear localStorage
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const feedGrid = document.getElementById("feed-grid");
  const tabPosts = document.getElementById("tab-posts");
  const tabSaved = document.getElementById("tab-saved");
  const followBtn = document.getElementById("follow-btn");
  const followersEl = document.getElementById("followers-count");
  const postsCountEl = document.getElementById("posts-count");

  const modal = document.getElementById("post-modal");
  const modalImg = document.getElementById("modal-img");
  const modalComments = document.getElementById("modal-comments");
  const modalLikes = document.getElementById("modal-likes");
  const modalDate = document.getElementById("modal-date");
  const likeBtn = document.getElementById("like-btn");
  const saveBtn = document.getElementById("save-btn");
  const closeModalBtn = document.getElementById("close-modal");
  const commentForm = document.getElementById("comment-form");
  const commentInput = document.getElementById("comment-input");
  const focusCommentBtn = document.getElementById("focus-comment-btn");

  function syncFollowUI() {
    if (!followBtn || !followersEl) return;
    followBtn.textContent = isFollowing ? "Seguindo" : "Seguir";
    followBtn.classList.toggle("btn-primary", !isFollowing);
    followersEl.textContent = followers.toLocaleString("pt-BR");
  }

  function renderGrid() {
    if (!feedGrid) return;

    const items =
      currentTab === "posts"
        ? postsData
        : postsData.filter((post) => post.saved);

    feedGrid.innerHTML = "";

    if (items.length === 0) {
      feedGrid.innerHTML = `<div class="empty-tab">Nenhuma publicação salva ainda.</div>`;
      return;
    }

    items.forEach((post) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tile";
      button.setAttribute("aria-label", `Abrir publicação: ${post.caption}`);
      button.innerHTML = `
        <img src="${post.image}" alt="${post.caption}" loading="lazy" />
        <div class="tile-overlay">
          <span>♥ ${post.likes}</span>
          <span>💬 ${post.comments.length}</span>
        </div>
      `;
      button.addEventListener("click", () => openModal(post.id));
      feedGrid.appendChild(button);
    });
  }

  function openModal(postId) {
    activePostId = postId;
    renderModal();
    modal?.classList.add("open");
    modal?.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
    activePostId = null;
  }

  function renderModal() {
    const post = postsData.find((p) => p.id === activePostId);
    if (!post || !modalImg || !modalComments || !modalLikes || !modalDate) return;

    modalImg.src = post.image;
    modalImg.alt = post.caption;
    modalLikes.textContent = `${post.likes.toLocaleString("pt-BR")} curtidas`;
    modalDate.textContent = post.date;

    if (likeBtn) {
      likeBtn.textContent = post.liked ? "♥" : "♡";
      likeBtn.classList.toggle("liked", post.liked);
    }

    if (saveBtn) {
      saveBtn.textContent = post.saved ? "📌" : "🔖";
    }

    modalComments.innerHTML = `
      <div class="comment-item">
        <span>diario.visual</span>${post.caption}
      </div>
      ${post.comments
        .map(
          (c) => `
        <div class="comment-item">
          <span>${c.user}</span>${c.text}
        </div>
      `
        )
        .join("")}
    `;
  }

  likeBtn?.addEventListener("click", () => {
    const post = postsData.find((p) => p.id === activePostId);
    if (!post) return;
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    saveState();
    renderModal();
    renderGrid();
  });

  saveBtn?.addEventListener("click", () => {
    const post = postsData.find((p) => p.id === activePostId);
    if (!post) return;
    post.saved = !post.saved;
    saveState();
    renderModal();
    if (currentTab === "saved") renderGrid();
  });

  commentForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = commentInput?.value.trim() || "";
    const post = postsData.find((p) => p.id === activePostId);
    if (!text || !post) return;

    post.comments.push({ user: "voce", text });
    if (commentInput) commentInput.value = "";
    saveState();
    renderModal();
    renderGrid();
    modalComments.scrollTop = modalComments.scrollHeight;
  });

  focusCommentBtn?.addEventListener("click", () => commentInput?.focus());
  closeModalBtn?.addEventListener("click", closeModal);

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("open")) {
      closeModal();
    }
  });

  followBtn?.addEventListener("click", () => {
    isFollowing = !isFollowing;
    followers += isFollowing ? 1 : -1;
    saveState();
    syncFollowUI();
  });

  tabPosts?.addEventListener("click", () => {
    currentTab = "posts";
    tabPosts.classList.add("active");
    tabSaved?.classList.remove("active");
    renderGrid();
  });

  tabSaved?.addEventListener("click", () => {
    currentTab = "saved";
    tabSaved.classList.add("active");
    tabPosts?.classList.remove("active");
    renderGrid();
  });

  if (postsCountEl) postsCountEl.textContent = postsData.length;
  syncFollowUI();
  renderGrid();
});