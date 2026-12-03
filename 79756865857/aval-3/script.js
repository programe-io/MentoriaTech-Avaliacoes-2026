const STORAGE_KEY = "insta_completo_posts_v1";
const THEME_KEY = "insta_completo_theme_v1";

const stories = [
  { title: "Setup", emoji: "💻", text: "Organizando a mesa e o teclado antes de começar o dia." },
  { title: "Café", emoji: "☕", text: "Café coado na hora acompanhando a revisão de código." },
  { title: "Livros", emoji: "📚", text: "Separando leituras curtas para o fim da tarde." },
  { title: "Código", emoji: "⚡", text: "Pequenas melhorias de performance e acessibilidade." }
];

const defaultPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    category: "Setup",
    caption: "Manhã produtiva ajustando layout e animações em CSS puro.",
    likes: 184,
    liked: false,
    saved: false,
    comments: ["Ficou bem limpo esse setup!", "CSS nativo resolve muita coisa."]
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    category: "Café",
    caption: "Pausa rápida para um café antes de revisar os commits do dia.",
    likes: 241,
    liked: false,
    saved: true,
    comments: ["Combinação clássica."]
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    category: "Livros",
    caption: "Leitura da semana para desconectar das telas à noite.",
    likes: 129,
    liked: false,
    saved: false,
    comments: []
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    category: "Código",
    caption: "Testando componentes simples e acessíveis sem dependências pesadas.",
    likes: 312,
    liked: false,
    saved: false,
    comments: ["Muito bom ver código direto ao ponto."]
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    category: "Setup",
    caption: "Fim de tarde para recarregar as energias fora da tela.",
    likes: 276,
    liked: false,
    saved: false,
    comments: []
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    category: "Código",
    caption: "Refatorando funções para deixar a leitura do código mais clara.",
    likes: 195,
    liked: false,
    saved: false,
    comments: ["Clareza no código economiza horas depois."]
  }
];

function loadPosts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (err) {
    console.error("Erro ao carregar publicações:", err);
  }
  return defaultPosts;
}

let posts = loadPosts();
let activeTab = "posts";
let searchQuery = "";
let activePostId = null;
let isFollowing = false;
let followers = 1248;
let storyTimer = null;

// Elementos do DOM
const feedGrid = document.getElementById("feedGrid");
const storiesRow = document.getElementById("storiesRow");
const postModal = document.getElementById("postModal");
const createModal = document.getElementById("createModal");
const storyModal = document.getElementById("storyModal");
const themeToggle = document.getElementById("themeToggle");
const followBtn = document.getElementById("followBtn");

// Tema claro/escuro
function applySavedTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const dark = savedTheme === "dark";
  document.body.classList.toggle("dark", dark);
  themeToggle.textContent = dark ? "☀️ Claro" : "🌙 Escuro";
}

themeToggle.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  themeToggle.textContent = dark ? "☀️ Claro" : "🌙 Escuro";