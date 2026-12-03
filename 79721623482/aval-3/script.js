const STORAGE_KEY = "instaclone_full_v1";

const defaultState = {
  following: ["cafecultura"],
  stories: [
    {
      id: 1,
      user: "cafecultura",
      avatar: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=180&q=80",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80",
      caption: "Manhã tranquila com espresso duplo.",
      seen: false
    },
    {
      id: 2,
      user: "rotas.livres",
      avatar: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=180&q=80",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=700&q=80",
      caption: "Estrada aberta no fim da tarde.",
      seen: false
    },
    {
      id: 3,
      user: "pagina.aberta",
      avatar: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=180&q=80",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80",
      caption: "Sublinhando ideias para o próximo texto.",
      seen: false
    }
  ],
  posts: [
    {
      id: 1,
      author: "cafecultura",
      location: "Teresina, PI",
      category: "Rotina",
      avatar: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=180&q=80",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
      caption: "Começando o dia com calma antes de abrir as abas de trabalho.",
      likes: 142,
      liked: false,
      saved: false,
      comments: [{ user: "voce.diario", text: "Nada supera esse ritual matinal." }]
    },
    {
      id: 2,
      author: "rotas.livres",
      location: "Serra & Horizonte",
      category: "Viagem",
      avatar: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=180&q=80",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
      caption: "Desligar o celular por duas horas muda o ritmo de qualquer semana.",
      likes: 328,
      liked: true,
      saved: true,
      comments: []
    },
    {
      id: 3,
      author: "pagina.aberta",
      location: "Biblioteca do Bairro",
      category: "Cultura",
      avatar: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=180&q=80",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
      caption: "Leituras curtas à noite ajudam a desacelerar a mente.",
      likes: 97,
      liked: false,
      saved: false,
      comments: []
    }
  ]
};

function cloneDefaultState() {
  if (typeof structuredClone === "function") {
    return structuredClone(defaultState);
  }
  return JSON.parse(JSON.stringify(defaultState));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : cloneDefaultState();
  } catch {
    return cloneDefaultState();
  }
}

const state = loadState();
let activePostId = null;
let searchTerm = "";
let selectedCategory = "todas";

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignora caso o armazenamento local esteja indisponível
  }
}

function normalize(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

document.addEventListener("DOMContentLoaded", () => {
  const navButtons = Array.from(document.querySelectorAll(".nav-btn[data-view]"));
  const viewFeed = document.getElementById("view-feed");
  const viewExplore = document.getElementById("view-explore");
  const viewProfile = document.getElementById("view-profile");

  const storiesBar = document.getElementById("stories-bar");
  const storyModal = document.getElementById("story-modal");
  const storyUser = document.getElementById("story-user");
  const storyImg = document.getElementById("story-img");
  const storyCaption = document.getElementById("story-caption");
  const closeStoryBtn = document.getElementById("close-story");

  const feedList = document.getElementById("feed-list");
  const feedSearch = document.getElementById("feed-search");
  const feedCategory = document.getElementById("feed-category");

  const postModal = document.getElementById("post-modal");
  const detailImg = document.getElementById("detail-img");
  const detailAuthor = document.getElementById("detail-author");
  const detailComments = document.getElementById("detail-comments");
  const detailLikes = document.getElementById("detail-likes");
  const detailLikeBtn = document.getElementById("detail-like");
  const detailSaveBtn = document.getElementById("detail-save");
  const detailFocusBtn = document.getElementById("detail-focus");
  const detailCommentForm = document.getElementById("detail-comment-form");
  const detailCommentInput = document.getElementById("detail-comment-input");
  const closeDetailBtn = document.getElementById("close-detail");

  const createModal = document.getElementById("create-modal");
  const openCreateBtn = document.getElementById("open-create-btn");
  const closeCreateBtn = document.getElementById("close-create");
  const createPostForm = document.getElementById("create-post-form");

  const exploreGrid = document.getElementById("explore-grid");
  const profileGrid = document.getElementById("profile-grid");
  const profilePostsCount = document.getElementById("profile-posts-count");
  const profileFollowingCount = document.getElementById("profile-following-count");
  const profileSavedCount = document.getElementById("profile-saved-count");

  function setActiveView(view) {
    navButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    if (viewFeed) viewFeed.style.display = view === "feed" ? "block" : "none";
    if (viewExplore) viewExplore.style.display = view === "explore" ? "block" : "none";
    if (viewProfile) viewProfile.style.display = view === "profile" ? "block" : "none";

    if (view === "explore") renderExplore();
    if (view === "profile") renderProfile();
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("