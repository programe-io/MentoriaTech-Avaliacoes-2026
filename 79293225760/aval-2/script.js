const STORAGE_KEY = "mini_feed_social_v1";

const postsIniciais = [
  {
    id: 1,
    autor: "Lucas Dev",
    horario: "Há 15 min",
    texto: "Finalizando meu Mini Feed Social com JavaScript puro! Separar o estado em array e renderizar com funções deixa tudo bem organizado.",
    imagem: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
    curtidas: 12,
    curtiu: false,
    comentarios: [
      { autor: "Mariana", texto: "Ficou muito limpo! Próximo passo é testar filtros." }
    ]
  },
  {
    id: 2,
    autor: "Camila Tech",
    horario: "Há 1 hora",
    texto: "Dica rápida de CSS: use gap no Flexbox e no Grid em vez de margens manuais nos itens filhos. Evita vários bugs de espaçamento.",
    imagem: "",
    curtidas: 24,
    curtiu: true,
    comentarios: []
  }
];

function carregarPosts() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (!salvo) return structuredClone(postsIniciais);
    const parsed = JSON.parse(salvo);
    return Array.isArray(parsed) ? parsed : structuredClone(postsIniciais);
  } catch {
    return structuredClone(postsIniciais);
  }
}

let posts = carregarPosts();

function salvarPosts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function iniciais(nome) {
  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase() || "")
    .join("") || "U";
}

function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

const feedList = document.getElementById("feedList");
const postForm = document.getElementById("postForm");
const authorInput = document.getElementById("authorInput");
const imageInput = document.getElementById("imageInput");
const contentInput = document.getElementById("contentInput");
const resetFeedBtn = document.getElementById("resetFeedBtn");

function renderFeed() {
  if (!posts.length) {
    feedList.innerHTML = `
      <div class="post" style="text-align:center; color: var(--muted);">
        Nenhuma postagem por aqui ainda. Crie a primeira acima!
      </div>
    `;
    return;
  }

  feedList.innerHTML = posts
    .map((post) => {
      const comentariosHTML = post.comentarios
        .map(
          (c) => `
          <div class="comment-item">
            <span class="comment-author">${escaparHTML(c.autor)}:</span>
            <span>${escaparHTML(c.texto)}</span>
          </div>
        `
        )
        .join("");

      return `
        <article class="post" data-id="${post.id}">
          <div class="post-header">
            <div class="author-box">
              <div class="avatar">${escaparHTML(iniciais(post.autor))}</div>
              <div>
                <div class="author-name">${escaparHTML(post.autor)}</div>
                <div class="post-time">${escaparHTML(post.horario)}</div>
              </div>
            </div>
            <button class="btn-delete" type="button" onclick="excluirPost(${post.id})" title="Excluir post">
              Excluir
            </button>
          </div>

          <p class="post-text">${escaparHTML(post.texto)}</p>

          ${
            post.imagem
              ? `<img class="post-image" src="${escaparHTML(post.imagem)}" alt="Imagem de ${escaparHTML(post.autor)}" />`
              : ""
          }

          <div class="post-actions">
            <button
              class="action-btn ${post.curtiu ? "liked" : ""}"
              type="button"
              onclick="alternarCurtida(${post.id})"
            >
              <span>${post.curtiu ? "♥" : "♡"}</span>
              <span>Curtir (${post.curtidas})</span>
            </button>
            <span class="action-btn" style="cursor: default;">
              <span>💬</span>
              <span>${post.comentarios.length} comentário(s)</span>
            </span>
          </div>

          <div class="comments-section">
            ${comentariosHTML || `<div class="post-time">Sem comentários ainda. Seja o primeiro!</div>`}
            <form class="comment-form" onsubmit="adicionarComentario(event, ${post.id})">
              <input
                type="text"
                name="comentario"
                placeholder="Escreva um comentário..."
                required
              />
              <button class="btn-comment" type="submit">Comentar</button>
            </form>
          </div>
        </article>
      `;
    })
    .join("");
}

postForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const autor = authorInput.value.trim();
  const texto = contentInput.value.trim();
  const imagem = imageInput.value.trim();

  if (!autor || !texto) return;

  const novoPost = {
    id: Date.now(),
    autor,
    horario: "Agora mesmo",
    texto,
    imagem,
    curtidas: 0,
    curtiu: false,
    comentarios: []
  };

  posts.unshift(novoPost);
  salvarPosts();
  renderFeed();

  contentInput.value = "";
  imageInput.value = "";
  contentInput.focus();
});

function alternarCurtida(id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;
  post.curtiu = !post.curtiu;
  post.curtidas += post.curtiu ? 1 : -1;
  salvarPosts();
  renderFeed();
}

function adicionarComentario(event, postId) {
  event.preventDefault();
  const input = event.target.elements.comentario;
  const texto = input.value.trim();
  if (!texto) return;

  const post = posts.find((p) => p.id === postId);
  if (!post) return;

  const autorComentario = authorInput.value.trim() || "Visitante";
  post.comentarios.push({ autor: autorComentario, texto });
  salvarPosts();
  renderFeed();
}

function excluirPost(id) {
  posts = posts.filter((p) => p.id !== id);
  salvarPosts();
  renderFeed();
}

resetFeedBtn.addEventListener("click", () => {
  posts = structuredClone(postsIniciais);
  salvarPosts();
  renderFeed();
});

renderFeed();