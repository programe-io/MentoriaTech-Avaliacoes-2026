const defaultPosts = [
  {
    id: 1,
    title: "Por que comecei a escrever este blog",
    category: "Pessoal",
    date: "05 Dez 2026",
    readTime: "3 min",
    excerpt: "Escrever ajuda a organizar os pensamentos e registrar a evolução ao longo do tempo.",
    content: "Manter um blog pessoal na internet ainda é uma das melhores formas de construir um jardim digital.\n\nDiferente das redes sociais, onde o conteúdo desaparece em poucas horas, aqui posso aprofundar ideias, documentar projetos e revisitar o que eu pensava anos atrás."
  },
  {
    id: 2,
    title: "Dominando JavaScript moderno sem frameworks",
    category: "Tecnologia",
    date: "01 Dez 2026",
    readTime: "5 min",
    excerpt: "Entender a base da web torna qualquer biblioteca muito mais fácil de aprender.",
    content: "Antes de pular direto para ferramentas complexas, dominar manipulação de DOM, Fetch API, eventos e armazenamento local (localStorage) dá uma base sólida.\n\nEste próprio blog foi construído sem nenhuma dependência externa!"
  },
  {
    id: 3,
    title: "Minha rotina matinal para foco profundo",
    category: "Produtividade",
    date: "24 Nov 2026",
    readTime: "4 min",
    excerpt: "Pequenos hábitos antes de abrir o e-mail que mudaram meu rendimento diário.",
    content: "Evitar telas nos primeiros 30 minutos do dia e definir apenas 3 prioridades principais antes de começar a trabalhar reduziu minha ansiedade e aumentou minhas entregas."
  }
];

let posts = JSON.parse(localStorage.getItem("meu_blog_posts")) || defaultPosts;
let currentCategory = "Todos";
let searchQuery = "";

const postsGrid = document.getElementById("posts-grid");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const categoryButtons = document.querySelectorAll(".chip");

// Renderizar posts
function renderPosts() {
  const filtered = posts.filter((post) => {
    const matchCat = currentCategory === "Todos" || post.category === currentCategory;
    const matchSearch =
      post.title.toLowerCase().includes(searchQuery) ||
      post.excerpt.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  postsGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filtered.forEach((post) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div>
        <span class="badge">${post.category}</span>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
      </div>
      <div class="card-footer">
        <span>${post.date} · ${post.readTime}</span>
        <button class="read-link" onclick="openPost(${post.id})">Ler artigo →</button>
      </div>
    `;
    postsGrid.appendChild(card);
  });
}

// Abrir modal de leitura
window.openPost = function (id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;

  document.getElementById("modal-category").textContent = post.category;
  document.getElementById("modal-title").textContent = post.title;
  document.getElementById("modal-meta").textContent = `Publicado em ${post.date} · Leitura de ${post.readTime}`;
  document.getElementById("modal-body").textContent = post.content;

  document.getElementById("read-modal").classList.remove("hidden");
};

// Filtros e Busca
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.toLowerCase();
  renderPosts();
});

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.cat;
    renderPosts();
  });
});

// Modal de criação de post
const createModal = document.getElementById("create-modal");
document.getElementById("btn-new-post").addEventListener("click", () => {
  createModal.classList.remove("hidden");
});

document.getElementById("close-create").addEventListener("click", () => {
  createModal.classList.add("hidden");
});

document.getElementById("close-read").addEventListener("click", () => {
  document.getElementById("read-modal").classList.add("hidden");
});

document.getElementById("post-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("post-title").value.trim();
  const category = document.getElementById("post-category").value;
  const excerpt = document.getElementById("post-excerpt").value.trim();
  const content = document.getElementById("post-content").value.trim();

  const words = content.split(/\s+/).length;
  const readTime = `${Math.max(1, Math.ceil(words / 200))} min`;
  const today = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  const newPost = {
    id: Date.now(),
    title,
    category,
    date: today,
    readTime,
    excerpt,
    content
  };

  posts.unshift(newPost);
  localStorage.setItem("meu_blog_posts", JSON.stringify(posts));

  e.target.reset();
  createModal.classList.add("hidden");
  renderPosts();
});

// Tema Escuro / Claro
const btnTheme = document.getElementById("btn-theme");
if (localStorage.getItem("blog_theme") === "dark") {
  document.body.classList.add("dark");
  btnTheme.textContent = "☀️";
}

btnTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  btnTheme.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("blog_theme", isDark ? "dark" : "light");
});

// Inicializar
renderPosts();
