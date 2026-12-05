const stories = [
  ["Seu story", "https://i.pravatar.cc/120?img=12", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80", true],
  ["fernanda", "https://i.pravatar.cc/120?img=47", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80"],
  ["lucas.r", "https://i.pravatar.cc/120?img=11", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"],
  ["bia_travel", "https://i.pravatar.cc/120?img=32", "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80"],
  ["chef.maria", "https://i.pravatar.cc/120?img=44", "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80"],
  ["pedro_foto", "https://i.pravatar.cc/120?img=15", "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80"],
  ["ana.costa", "https://i.pravatar.cc/120?img=25", "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=80"],
  ["designhub", "https://i.pravatar.cc/120?img=5", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80"]
];

const posts = [
  {
    user: "bia_travel",
    avatar: "https://i.pravatar.cc/80?img=32",
    time: "2 h",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=88",
    likes: "12.846",
    caption: "Um lugar que parece de outro mundo. 🌄",
    comments: "Ver todos os 184 comentários"
  },
  {
    user: "chef.maria",
    avatar: "https://i.pravatar.cc/80?img=44",
    time: "5 h",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=88",
    likes: "8.231",
    caption: "Receita nova no menu. Quem quer provar?",
    comments: "Ver todos os 92 comentários"
  },
  {
    user: "designhub",
    avatar: "https://i.pravatar.cc/80?img=5",
    time: "8 h",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=88",
    likes: "23.509",
    caption: "O espaço certo muda a forma como criamos.",
    comments: "Ver todos os 316 comentários"
  }
];

const suggestions = [
  ["bruno.lima", "Instagram recomendado", "https://i.pravatar.cc/80?img=8"],
  ["camila.silva", "Segue você", "https://i.pravatar.cc/80?img=49"],
  ["rafael.photos", "Novo no Instagram", "https://i.pravatar.cc/80?img=13"],
  ["studio.nova", "Instagram recomendado", "https://i.pravatar.cc/80?img=20"],
  ["joao.pedro", "Segue você", "https://i.pravatar.cc/80?img=33"]
];

const heartIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.4 5.4 0 0 0-7.7 0L12 5.7l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7l1.1 1.1L12 21l7.7-7.6 1.1-1.1a5.4 5.4 0 0 0 0-7.7z"></path></svg>`;
const commentIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9.7 9.7 0 0 1-4-.9L3 21l1.8-5A8.5 8.5 0 1 1 21 11.5z"></path></svg>`;
const shareIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"></path><path d="M22 2 11 13"></path></svg>`;
const saveIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18l-7-5-7 5z"></path></svg>`;

document.getElementById("stories").innerHTML = stories.map((story, index) =>
  `<button class="story" type="button" data-index="${index}" aria-label="Abrir story de ${story[0]}">
    <span class="story-ring ${story[3] ? "seen" : ""}">
      <img src="${story[1]}" alt="" />
    </span>
    <span class="story-name">${story[0]}</span>
  </button>`
).join("");

document.getElementById("posts").innerHTML = posts.map((post, index) => `
  <article class="post">
    <header class="post-header">
      <img class="post-avatar" src="${post.avatar}" alt="" />
      <span class="post-user">${post.user}</span>
      <span class="post-time">· ${post.time}</span>
      <button class="post-options" type="button" aria-label="Opções">•••</button>
    </header>
    <img class="post-image" src="${post.image}" alt="Publicação de ${post.user}" />
    <div class="post-actions">
      <button class="icon-button like" type="button" aria-label="Curtir">${heartIcon}</button>
      <button class="icon-button" type="button" aria-label="Comentar">${commentIcon}</button>
      <button class="icon-button" type="button" aria-label="Compartilhar">${shareIcon}</button>
      <button class="icon-button save" type="button" aria-label="Salvar">${saveIcon}</button>
    </div>
    <div class="post-body">
      <span class="likes">${post.likes} curtidas</span>
      <div class="caption"><strong>${post.user}</strong>${post.caption}</div>
      <button class="comments-link" type="button">${post.comments}</button>
      <div class="comment-row">
        <input type="text" placeholder="Adicione um comentário..." aria-label="Adicionar comentário" />
        <button type="button">Publicar</button>
      </div>
    </div>
  </article>
`).join("");

document.getElementById("suggestions").innerHTML = suggestions.map((item) => `
  <div class="suggestion-row">
    <img src="${item[2]}" alt="" />
    <div><strong>${item[0]}</strong><span>${item[1]}</span></div>
    <button type="button">Seguir</button>
  </div>
`).join("");

document.querySelectorAll(".nav-item[data-nav]").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
  });
});

document.querySelectorAll(".post").forEach((post) => {
  const like = post.querySelector(".like");
  const save = post.querySelector(".save");
  const commentInput = post.querySelector(".comment-row input");
  const publish = post.querySelector(".comment-row button");

  like.addEventListener("click", () => like.classList.toggle("active"));
  post.querySelector(".post-image").addEventListener("dblclick", () => like.classList.add("active"));
  save.addEventListener("click", () => save.classList.toggle("active"));
  commentInput.addEventListener("input", () => {
    publish.style.opacity = commentInput.value.trim() ? "1" : ".5";
  });
  publish.addEventListener("click", () => {
    if (!commentInput.value.trim()) return;
    commentInput.value = "";
    publish.style.opacity = ".5";
  });
});

document.querySelectorAll(".suggestion-row button").forEach((button) => {
  button.addEventListener("click", () => {
    button.textContent = button.textContent === "Seguir" ? "Seguindo" : "Seguir";
  });
});

const modal = document.getElementById("story-modal");
document.querySelectorAll(".story").forEach((story) => {
  story.addEventListener("click", () => {
    const data = stories[Number(story.dataset.index)];
    document.getElementById("story-modal-avatar").src = data[1];
    document.getElementById("story-modal-name").textContent = data[0];
    document.getElementById("story-modal-image").src = data[2];
    modal.classList.add("open");
  });
});

document.querySelector(".story-close").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.classList.remove("open");
});
