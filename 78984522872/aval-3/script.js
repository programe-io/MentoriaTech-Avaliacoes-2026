const STORAGE_KEY = "vibra-social-v1";
const demoAccounts = [
  { id: "eu", name: "Você", handle: "seu.mundo", color: "#8875ee", isMe: true },
  { id: "bia", name: "Bia Monteiro", handle: "biacria", color: "#e88e9a" },
  { id: "caio", name: "Caio Nunes", handle: "caio.nunes", color: "#56b9a1" },
  { id: "luna", name: "Luna Azevedo", handle: "lunadepapel", color: "#efa94e" },
  { id: "duda", name: "Duda Campos", handle: "dudacampos", color: "#5a9de7" }
];

const demoPosts = [
  { id: "demo-1", accountId: "bia", caption: "Pequenas pausas também fazem parte do caminho 🌿", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85", likes: 128, time: "há 18 min", liked: false },
  { id: "demo-2", accountId: "caio", caption: "Uma paleta de cores que encontrei pelo caminho. Qual é a sua favorita? 🎨", art: "🎨", artBg: "linear-gradient(135deg,#92c6b1,#b7b2e3 55%,#f1bd9a)", likes: 86, time: "há 1 h", liked: false },
  { id: "demo-3", accountId: "luna", caption: "Domingo de leitura, café e nenhuma pressa ☕📚", image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85", likes: 203, time: "há 3 h", liked: false }
];

const demoStories = [
  { id: "story-bia", accountId: "bia", caption: "Um respiro no meio da semana 🌿", background: "linear-gradient(145deg,#d8bb9c,#789977 55%,#315b51)", art: "🌿" },
  { id: "story-caio", accountId: "caio", caption: "Deixando as ideias tomarem forma.", background: "linear-gradient(145deg,#e9aa81,#9c77c2 55%,#584d9d)", art: "🎨" },
  { id: "story-luna", accountId: "luna", caption: "Meu lugar favorito para desacelerar ☁️", background: "linear-gradient(145deg,#f6d29c,#ef9a9e 55%,#9f8bea)", art: "☁️" },
  { id: "story-duda", accountId: "duda", caption: "Colecionando dias bonitos ✨", background: "linear-gradient(145deg,#9ed5d1,#6ca9da 55%,#927be0)", art: "✨" }
];

const $ = (selector) => document.querySelector(selector);
const postForm = $("#post-form");
const postImageInput = $("#post-image");
const postPreview = $("#post-preview");
const postPreviewWrap = $("#post-preview-wrap");
const accountDialog = $("#account-dialog");
const storyDialog = $("#story-dialog");
const themeToggle = $("#theme-toggle");
let selectedColor = "#8875ee";
let toastTimer;

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Ativar modo diurno" : "Ativar modo noturno");
  themeToggle.title = isDark ? "Ativar modo diurno" : "Ativar modo noturno";
  themeToggle.querySelector("span").textContent = isDark ? "☀" : "☾";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#17151f" : "#ffffff";
}

let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("vibra-theme") === "dark" ? "dark" : "light";
} catch (error) {
  console.warn("Não foi possível carregar a preferência de tema.", error);
}
setTheme(savedTheme);
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  try {
    localStorage.setItem("vibra-theme", nextTheme);
  } catch (error) {
    console.warn("Não foi possível salvar a preferência de tema.", error);
    showToast("Não foi possível salvar sua preferência de tema.");
  }
});

function freshState() {
  return { accounts: demoAccounts, posts: demoPosts, stories: demoStories, activeAccountId: "eu" };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.accounts) && Array.isArray(saved.posts) && Array.isArray(saved.stories)) {
      return { ...freshState(), ...saved };
    }
  } catch (error) {
    console.warn("Não foi possível carregar as criações salvas.", error);
  }
  return freshState();
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Não foi possível salvar as criações no navegador.", error);
    showToast("Não foi possível salvar. Tente uma imagem menor.");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function getAccount(accountId) {
  return state.accounts.find((account) => account.id === accountId) || state.accounts[0];
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
}

function avatarMarkup(account, extraClass = "") {
  return `<span class="avatar ${extraClass}" style="background:${escapeHTML(account.color)}">${escapeHTML(initials(account.name))}</span>`;
}

function renderAccounts() {
  const active = getAccount(state.activeAccountId);
  $("#top-profile").textContent = initials(active.name);
  $("#top-profile").style.background = active.color;
  $("#post-account").innerHTML = state.accounts.map((account) =>
    `<option value="${escapeHTML(account.id)}" ${account.id === state.activeAccountId ? "selected" : ""}>${escapeHTML(account.name)} (@${escapeHTML(account.handle)})</option>`
  ).join("");

  $("#account-list").innerHTML = state.accounts.map((account) =>
    `<div class="account-row" role="button" tabindex="0" data-account-id="${escapeHTML(account.id)}" aria-label="Usar perfil ${escapeHTML(account.name)}">
      ${avatarMarkup(account)}
      <div class="account-info"><strong>${escapeHTML(account.name)}</strong><span>@${escapeHTML(account.handle)}</span></div>
      ${account.id === state.activeAccountId ? '<span class="active-check" aria-label="Perfil ativo">✓</span>' : ""}
    </div>`
  ).join("");

  $("#suggestions-list").innerHTML = state.accounts.filter((account) => account.id !== "eu").slice(0, 3).map((account) =>
    `<div class="suggestion-row">${avatarMarkup(account)}<div><strong>${escapeHTML(account.name)}</strong><span>@${escapeHTML(account.handle)}</span></div><span class="suggestion-tag">NO SEU ELENCO</span></div>`
  ).join("");
  $("#account-list").querySelectorAll(".account-row").forEach((row) => {
    row.addEventListener("click", () => selectAccount(row.dataset.accountId));
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectAccount(row.dataset.accountId);
      }
    });
  });
}

function selectAccount(accountId) {
  state.activeAccountId = accountId;
  saveState();
  renderAccounts();
  showToast(`Perfil ativo: ${getAccount(accountId).name}`);
}

function renderStories() {
  const ownStory = state.stories.find((story) => story.accountId === state.activeAccountId);
  const peopleStories = state.stories.filter((story) => story.accountId !== state.activeAccountId);
  const addButton = `<button class="story-item add-story" type="button" id="add-story-button">
    <span class="story-ring"><span class="avatar">＋</span></span><span class="story-name">Seu story</span>
  </button>`;
  const ownButton = ownStory ? storyButton(ownStory, true) : "";
  $("#stories-list").innerHTML = addButton + ownButton + peopleStories.map((story) => storyButton(story, false)).join("");
  $("#add-story-button").addEventListener("click", createStory);
  $("#stories-list").querySelectorAll("[data-story-id]").forEach((button) => {
    button.addEventListener("click", () => openStory(button.dataset.storyId));
  });
}

function storyButton(story, isOwn) {
  const account = getAccount(story.accountId);
  return `<button class="story-item" type="button" data-story-id="${escapeHTML(story.id)}">
    <span class="story-ring ${story.seen ? "seen" : ""}">${avatarMarkup(account)}</span>
    <span class="story-name">${isOwn ? "Seu story" : escapeHTML(account.name.split(" ")[0])}</span>
  </button>`;
}

function renderPosts() {
  const query = $("#search-input").value.trim().toLocaleLowerCase("pt-BR");
  const posts = [...state.posts].reverse().filter((post) => {
    const account = getAccount(post.accountId);
    return `${post.caption} ${account.name} ${account.handle}`.toLocaleLowerCase("pt-BR").includes(query);
  });
  $("#empty-search").hidden = posts.length !== 0;
  $("#feed-list").innerHTML = posts.map(postMarkup).join("");
  $("#feed-list").querySelectorAll("[data-like-id]").forEach((button) => button.addEventListener("click", () => toggleLike(button.dataset.likeId)));
}

function postMarkup(post) {
  const account = getAccount(post.accountId);
  const media = post.image
    ? `<img class="post-image" src="${escapeHTML(post.image)}" alt="Imagem publicada por ${escapeHTML(account.name)}">`
    : `<div class="post-art" style="--art-bg:${escapeHTML(post.artBg || "linear-gradient(135deg,#f7bb8e,#e88ba2 55%,#907cea)")}"><span>${escapeHTML(post.art || "✦")}</span></div>`;
  return `<article class="post-card">
    <div class="post-header">${avatarMarkup(account)}<div class="post-author"><strong>${escapeHTML(account.name)}</strong><span>@${escapeHTML(account.handle)} · ${escapeHTML(post.time || "agora")}</span></div><button class="post-more" aria-label="Mais opções">···</button></div>
    ${media}
    <div class="post-body"><div class="post-actions"><button class="post-action ${post.liked ? "liked" : ""}" type="button" data-like-id="${escapeHTML(post.id)}" aria-label="${post.liked ? "Descurtir" : "Curtir"} publicação">${post.liked ? "♥" : "♡"}</button><button class="post-action" type="button" aria-label="Comentar">◯</button><button class="post-action" type="button" aria-label="Compartilhar">↗</button><button class="post-action save" type="button" aria-label="Salvar">♧</button></div>
    <p class="like-count">${post.likes} curtidas</p><p class="post-caption"><strong>${escapeHTML(account.handle)}</strong>${escapeHTML(post.caption)}</p><span class="post-time">${escapeHTML(post.time || "agora")}</span></div>
  </article>`;
}

function toggleLike(postId) {
  const post = state.posts.find((item) => item.id === postId);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  saveState();
  renderPosts();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Escolha um arquivo de imagem."));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      reject(new Error("A imagem deve ter no máximo 5 MB."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxDimension = 1440;
        const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.naturalWidth * scale);
        canvas.height = Math.round(image.naturalHeight * scale);
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Não foi possível preparar essa imagem."));
          return;
        }
        context.fillStyle = "#fff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      image.onerror = () => reject(new Error("Não foi possível abrir essa imagem."));
      image.src = reader.result;
    };
    reader.onerror = () => reject(new Error("Não foi possível ler essa imagem."));
    reader.readAsDataURL(file);
  });
}

postImageInput.addEventListener("change", async () => {
  const file = postImageInput.files[0];
  if (!file) return;
  try {
    postPreview.src = await readImage(file);
    postPreviewWrap.hidden = false;
    $("#post-file-name").textContent = file.name;
  } catch (error) {
    showToast(error.message);
    postImageInput.value = "";
  }
});

$("#remove-post-image").addEventListener("click", () => {
  postImageInput.value = "";
  postPreview.src = "";
  postPreviewWrap.hidden = true;
  $("#post-file-name").textContent = "JPG, PNG ou WEBP";
});

postForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const caption = $("#post-caption").value.trim();
  const file = postImageInput.files[0];
  if (!caption && !file) {
    showToast("Escreva uma legenda ou escolha uma foto.");
    return;
  }
  let image;
  if (file) {
    try {
      image = await readImage(file);
    } catch (error) {
      showToast(error.message);
      return;
    }
  }
  state.posts.push({
    id: `post-${Date.now()}`,
    accountId: $("#post-account").value,
    caption,
    image,
    art: image ? undefined : "✦",
    likes: 0,
    time: "agora",
    liked: false
  });
  saveState();
  postForm.reset();
  $("#post-account").value = state.activeAccountId;
  $("#remove-post-image").click();
  renderPosts();
  showToast("Publicação adicionada ao seu feed!");
});

function createStory() {
  const account = getAccount(state.activeAccountId);
  const picker = document.createElement("input");
  picker.type = "file";
  picker.accept = "image/*";
  picker.addEventListener("change", async () => {
    const file = picker.files[0];
    if (!file) return;
    try {
      const image = await readImage(file);
      const caption = window.prompt("Escreva uma frase para o story:", "Um momento do meu mundo ✨");
      if (caption === null) return;
      state.stories = state.stories.filter((story) => story.accountId !== account.id);
      state.stories.push({ id: `story-${Date.now()}`, accountId: account.id, caption: caption.trim(), image, background: "" });
      saveState();
      renderStories();
      showToast("Story criado para @" + account.handle);
    } catch (error) {
      showToast(error.message);
    }
  });
  picker.click();
}

function openStory(storyId) {
  const story = state.stories.find((item) => item.id === storyId);
  if (!story) return;
  const account = getAccount(story.accountId);
  const view = $("#story-view");
  view.style.backgroundImage = story.image
    ? `linear-gradient(#1b173333,#1b173333), url("${story.image}")`
    : story.background;
  view.innerHTML = `<div class="story-byline">${avatarMarkup(account)}<div><strong>${escapeHTML(account.name)}</strong><br><span>@${escapeHTML(account.handle)}</span></div></div><div class="story-caption">${escapeHTML(story.caption || story.art || "")}</div>`;
  story.seen = true;
  saveState();
  renderStories();
  storyDialog.showModal();
}

$("#close-story").addEventListener("click", () => storyDialog.close());
storyDialog.addEventListener("click", (event) => {
  if (event.target === storyDialog) storyDialog.close();
});

$("#add-account").addEventListener("click", () => accountDialog.showModal());
$("#manage-accounts").addEventListener("click", () => accountDialog.showModal());
document.querySelectorAll(".color-choice").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".color-choice.selected").classList.remove("selected");
    button.classList.add("selected");
    selectedColor = button.dataset.color;
  });
});
$("#account-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#account-name").value.trim();
  const handle = $("#account-handle").value.trim().replace(/^@/, "");
  const error = $("#account-error");
  if (state.accounts.some((account) => account.handle.toLocaleLowerCase() === handle.toLocaleLowerCase())) {
    error.textContent = "Esse nome de usuário já está no seu elenco.";
    return;
  }
  const account = { id: `account-${Date.now()}`, name, handle, color: selectedColor };
  state.accounts.push(account);
  state.activeAccountId = account.id;
  saveState();
  renderAccounts();
  renderStories();
  $("#account-form").reset();
  error.textContent = "";
  accountDialog.close();
  showToast(`Perfil @${handle} criado!`);
});
accountDialog.addEventListener("close", () => {
  $("#account-form").reset();
  $("#account-error").textContent = "";
});

$("#search-input").addEventListener("input", renderPosts);
$("#all-stories").addEventListener("click", () => {
  const firstStory = state.stories[0];
  if (firstStory) openStory(firstStory.id);
  else showToast("Ainda não há stories. Crie o primeiro!");
});
$("#feed-filter").addEventListener("click", () => showToast("Você está vendo todas as publicações."));

renderAccounts();
renderStories();
renderPosts();
