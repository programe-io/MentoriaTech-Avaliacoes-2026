const STORAGE_KEY = "instasocial_posts_v1";
const PROFILE_KEY = "instasocial_profile_v1";
let pendingImageData = "";

const postsContainer = document.getElementById("posts");
const createModal = document.getElementById("createModal");
const profileModal = document.getElementById("profileModal");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}
function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => closeModal(document.getElementById(button.dataset.close)));
});
document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) closeModal(backdrop);
  });
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") document.querySelectorAll(".modal-backdrop.open").forEach(closeModal);
});

function loadPosts() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function savePosts(posts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    return true;
  } catch {
    showToast("Não foi possível salvar. A imagem pode ser muito grande.");
    return false;
  }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}
function createPostElement(post) {
  const article = document.createElement("article");
  article.className = "post";
  article.dataset.postId = post.id;
  article.innerHTML = `
    <header class="post-header">
      <img class="avatar" src="${escapeHTML(post.avatar || "https://i.pravatar.cc/100?img=47")}" alt="Foto de perfil">
      <div class="user-details"><strong>${escapeHTML(post.username)}</strong><small>Publicado agora</small></div>
      <button class="more-post" aria-label="Mais opções">•••</button>
    </header>
    <img class="post-photo" src="${post.image}" alt="Imagem da publicação">
    <div class="post-actions">
      <div class="action-group">
        <button class="action like-button" aria-label="Curtir" aria-pressed="false">♡</button>
        <button class="action comment-focus" aria-label="Comentar">▢</button>
        <button class="action share-button" aria-label="Compartilhar">➤</button>
      </div>
      <button class="action save-button" aria-label="Salvar" aria-pressed="false">♧</button>
    </div>
    <div class="post-content">
      <strong class="like-count">0 curtidas</strong>
      <p><strong>${escapeHTML(post.username)}</strong> ${escapeHTML(post.caption || "")}</p>
      <button class="comments-toggle">Ver comentários</button>
      <div class="comments-list"></div>
      <small class="post-time">AGORA</small>
    </div>
    <form class="comment-form">
      <input type="text" placeholder="Adicione um comentário..." aria-label="Adicione um comentário" maxlength="180">
      <button type="submit">Publicar</button>
    </form>`;
  return article;
}
function renderSavedPosts() {
  loadPosts().forEach(post => postsContainer.prepend(createPostElement(post)));
}
renderSavedPosts();

// Abrir formulário de publicação
document.getElementById("openCreate").addEventListener("click", () => openModal(createModal));
document.getElementById("mobileCreate").addEventListener("click", () => openModal(createModal));
document.getElementById("addStory").addEventListener("click", () => showToast("A criação de stories é uma demonstração do protótipo."));

// Prévia e publicação de imagem
document.getElementById("postImage").addEventListener("change", event => {
  const file = event.target.files[0];
  pendingImageData = "";
  const preview = document.getElementById("imagePreview");
  preview.replaceChildren();
  if (!file) {
    preview.textContent = "Prévia da imagem";
    return;
  }
  if (!file.type.startsWith("image/")) {
    showToast("Escolha um arquivo de imagem.");
    event.target.value = "";
    preview.textContent = "Prévia da imagem";
    return;
  }
  if (file.size > 2 * 1024 * 1024) {
    showToast("Escolha uma imagem de até 2 MB para salvar no navegador.");
    event.target.value = "";
    preview.textContent = "Prévia da imagem";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    pendingImageData = reader.result;
    const img = document.createElement("img");
    img.src = pendingImageData;
    img.alt = "Prévia da publicação";
    preview.replaceChildren(img);
  };
  reader.readAsDataURL(file);
});
document.getElementById("createForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!pendingImageData) {
    showToast("Selecione uma foto antes de publicar.");
    return;
  }
  const profile = getProfile();
  const post = {
    id: `post-${Date.now()}`,
    username: profile.username,
    avatar: "https://i.pravatar.cc/100?img=47",
    image: pendingImageData,
    caption: document.getElementById("postCaption").value.trim()
  };
  const saved = loadPosts();
  saved.unshift(post);
  if (!savePosts(saved)) return;
  postsContainer.prepend(createPostElement(post));
  event.target.reset();
  pendingImageData = "";
  document.getElementById("imagePreview").textContent = "Prévia da imagem";
  closeModal(createModal);
  showToast("Publicação adicionada ao seu feed!");
});

// Curtidas, comentários, salvar e compartilhar (delegação de eventos)
postsContainer.addEventListener("click", async event => {
  const post = event.target.closest(".post");
  if (!post) return;
  if (event.target.closest(".like-button")) {
    const button = post.querySelector(".like-button");
    const liked = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(liked));
    button.classList.toggle("liked", liked);
    button.textContent = liked ? "♥" : "♡";
    const count = post.querySelector(".like-count");
    const number = Number((count.textContent.match(/[\d.]+/) || ["0"])[0].replaceAll(".", ""));
    count.textContent = `${Math.max(0, number + (liked ? 1 : -1)).toLocaleString("pt-BR")} curtidas`;
  }
  if (event.target.closest(".comment-focus")) {
    post.querySelector(".comment-form input").focus();
  }
  if (event.target.closest(".save-button")) {
    const button = post.querySelector(".save-button");
    const saved = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(saved));
    button.classList.toggle("saved", saved);
    button.textContent = saved ? "▣" : "♧";
    showToast(saved ? "Publicação salva neste protótipo." : "Publicação removida dos salvos.");
  }
  if (event.target.closest(".comments-toggle")) {
    const list = post.querySelector(".comments-list");
    list.hidden = !list.hidden;
    event.target.textContent = list.hidden ? "Ver comentários" : "Ocultar comentários";
  }
  if (event.target.closest(".share-button")) {
    try {
      if (navigator.share) await navigator.share({ title: "InstaSocial", text: "Veja esta publicação no InstaSocial." });
      else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(location.href);
        showToast("Link da página copiado!");
      } else showToast("Compartilhamento não disponível neste navegador.");
    } catch (error) {
      if (error.name !== "AbortError") showToast("Não foi possível compartilhar agora.");
    }
  }
  if (event.target.closest(".more-post")) showToast("Mais opções: recurso demonstrativo.");
});
postsContainer.addEventListener("submit", event => {
  if (!event.target.matches(".comment-form")) return;
  event.preventDefault();
  const input = event.target.querySelector("input");
  const message = input.value.trim();
  if (!message) return;
  const paragraph = document.createElement("p");
  const user = document.createElement("strong");
  user.textContent = getProfile().username + " ";
  paragraph.append(user, document.createTextNode(message));
  postComments(event.target.closest(".post"), paragraph);
  input.value = "";
});
function postComments(post, paragraph) {
  const list = post.querySelector(".comments-list");
  list.hidden = false;
  list.append(paragraph);
  post.querySelector(".comments-toggle").textContent = "Ocultar comentários";
}

// Sugestões de perfis
document.querySelectorAll(".follow-button").forEach(button => {
  button.addEventListener("click", () => {
    const following = button.dataset.following === "true";
    button.dataset.following = String(!following);
    button.textContent = following ? "Seguir" : "Seguindo";
    button.style.color = following ? "var(--blue)" : "var(--muted)";
    showToast(following ? "Você deixou de seguir este perfil." : "Agora você está seguindo este perfil.");
  });
});

// Perfil local
function getProfile() {
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY)) || { name: "Seu nome", username: "seu_perfil" }; }
  catch { return { name: "Seu nome", username: "seu_perfil" }; }
}
function updateProfileDisplay() {
  const profile = getProfile();
  document.getElementById("myUsername").textContent = profile.username;
  document.getElementById("myDisplayName").textContent = profile.name;
}
updateProfileDisplay();
function openProfileEditor() {
  const profile = getProfile();
  document.getElementById("profileName").value = profile.name;
  document.getElementById("profileUsername").value = profile.username;
  openModal(profileModal);
}
document.getElementById("editProfile").addEventListener("click", openProfileEditor);
document.getElementById("profileNav").addEventListener("click", event => {
  event.preventDefault();
  openProfileEditor();
});
document.getElementById("profileForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("profileName").value.trim();
  const username = document.getElementById("profileUsername").value.trim().replace(/\s+/g, "").replace(/^@/, "");
  if (!name || !/^[a-zA-Z0-9._]+$/.test(username)) {
    showToast("Preencha o nome e use um usuário sem espaços ou símbolos especiais.");
    return;
  }
  localStorage.setItem(PROFILE_KEY, JSON.stringify({ name, username }));
  updateProfileDisplay();
  closeModal(profileModal);
  showToast("Perfil atualizado neste navegador!");
});

// Links demonstrativos do menu
document.getElementById("searchNav").addEventListener("click", event => {
  event.preventDefault();
  const term = prompt("Digite o nome de usuário que deseja pesquisar:");
  if (term) showToast(`Pesquisa por “${term}” — demonstração do protótipo.`);
});
document.querySelectorAll('a[href="#explorar"], a[href="#reels"], a[href="#mensagens"], a[href="#notificacoes"]').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showToast(`${link.textContent.trim()} — área demonstrativa.`);
  });
});
document.getElementById("aboutButton").addEventListener("click", () => {
  showToast("InstaSocial é um projeto educacional feito com HTML, CSS e JavaScript.");
});
