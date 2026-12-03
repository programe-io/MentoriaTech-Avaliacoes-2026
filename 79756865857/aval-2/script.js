const stories = [
  { title: "Setup", emoji: "💻" },
  { title: "Café", emoji: "☕" },
  { title: "Livros", emoji: "📚" },
  { title: "Viagens", emoji: "🌿" },
  { title: "Projetos", emoji: "⚡" }
];

const mediaPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    caption: "Manhã produtiva ajustando layout e animações em CSS puro.",
    likes: 184,
    liked: false,
    saved: false,
    comments: ["Ficou bem limpo esse setup!", "CSS nativo resolve muita coisa."]
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    caption: "Pausa rápida para um café antes de revisar os commits do dia.",
    likes: 241,
    liked: false,
    saved: true,
    comments: ["Combinação clássica."]
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    caption: "Leitura da semana para desconectar das telas à noite.",
    likes: 129,
    liked: false,
    saved: false,
    comments: []
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    caption: "Testando componentes simples e acessíveis sem dependências pesadas.",
    likes: 312,
    liked: false,
    saved: false,
    comments: ["Muito bom ver código direto ao ponto."]
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    caption: "Fim de tarde para recarregar as energias.",
    likes: 276,
    liked: false,
    saved: false,
    comments: []
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    caption: "Refatorando funções para deixar a leitura do código mais clara.",
    likes: 195,
    liked: false,
    saved: false,
    comments: ["Clareza no código economiza horas depois."]
  }
];

let activeTab = "posts";
let activePostId = null;
let isFollowing = false;
let followers = 1248;

const feedGrid = document.getElementById("feedGrid");
const storiesRow = document.getElementById("storiesRow");
const modal = document.getElementById("postModal");
const themeToggle = document.getElementById("themeToggle");
const followBtn = document.getElementById("followBtn");
const followersCount = document.getElementById("followersCount");
const postsCount = document.getElementById("postsCount");
const tabPosts = document.getElementById("tabPosts");
const tabSaved = document.getElementById("tabSaved");

// Tema claro/escuro com persistência no localStorage
function applySavedTheme() {
  const savedTheme = localStorage.getItem("feed_theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Tema Claro";
  } else {
    themeToggle.textContent = "🌙 Tema Escuro";
  }
}

themeToggle.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem("feed_theme", dark ? "dark" : "light");
  themeToggle.textContent = dark ? "☀️ Tema Claro" : "🌙 Tema Escuro";
});

// Botão Seguir
followBtn.addEventListener("click", () => {
  isFollowing = !isFollowing;
  followers += isFollowing ? 1 : -1;
  followBtn.textContent = isFollowing ? "Seguindo" : "Seguir";
  followBtn.classList.toggle("following", isFollowing);
  followersCount.textContent = followers.toLocaleString("pt-BR");
});

// Renderizar Stories
function renderStories() {
  storiesRow.innerHTML = stories
    .map(
      (s) => `
      <div class="story-item">
        <div class="story-circle">
          <div class="story-inner">${s.emoji}</div>
        </div>
        <small>${s.title}</