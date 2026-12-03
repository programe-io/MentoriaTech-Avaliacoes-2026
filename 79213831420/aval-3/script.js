
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const AVATARS = {
  W: "avatar-w", T: "avatar-gold", P: "avatar-blue",
  N: "avatar-purple", S: "avatar-red", A: "avatar-green"
};

const defaultPosts = [
  {
    id: 1, user: "tonystark", letter: "T", verified: true,
    category: "iron",
    image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1000",
    caption: "O futuro não espera por ninguém. É hora de inovar! ⚡ #StarkIndustries",
    likes: 12840, comments: ["Tecnologia incrível!", "Gênio demais!"], liked: false, saved: false
  },
  {
    id: 2, user: "ironman_official", letter: "I", verified: true,
    category: "iron",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1000",
    caption: "Às vezes, a maior armadura é a coragem de continuar. ❤️‍🔥",
    likes: 8520, comments: ["Avante, Vingadores!", "Lendário!"], liked: false, saved: false
  },
  {
    id: 3, user: "starklabs", letter: "S", verified: false,
    category: "tech",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000",
    caption: "Construindo o amanhã, uma ideia de cada vez. 🚀",
    likes: 5630, comments: ["Quero conhecer esse laboratório!"], liked: false, saved: false
  },
  {
    id: 4, user: "avengers", letter: "A", verified: true,
    category: "marvel",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=1000",
    caption: "Grandes desafios exigem grandes equipes. 💥",
    likes: 23100, comments: ["Juntos somos mais fortes!"], liked: false, saved: false
  }
];

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

let posts = readStorage("iron_posts_v3", defaultPosts);
let profile = readStorage("iron_profile_v3", {
  username: "welbrt",
  name: "Welbrt ⚡",
  bio: "Apaixonado pelo universo Marvel ❤️‍🔥\nGênio, bilionário, playboy e filantropo.",
  link: "starkindustries.com",
  followers: 1248
});

let activePage = "home";
let profileTab = "posts";
let selectedImage = "";
let activeCategory = "all";
let currentConversation = "Tony Stark";
let toastTimer;

function saveAll() {
  localStorage.setItem("iron_posts_v3", JSON.stringify(posts));
  localStorage.setItem("iron_profile_v3", JSON.stringify(profile));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function getLetter(name) {
  return (String(name || "W").trim().replace(/^@/, "").charAt(0) || "W").toUpperCase();
}

function avatarClass(letter) {
  return AVATARS[letter] || "avatar-w";
}

function toast(message) {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove("show"), 2400);
}

function updateProfile() {
  const letter = getLetter(profile.username);
  const className = avatarClass(letter);

  ["#sideAvatar", "#rightAvatar", "#profileAvatar", "#modalAvatar", "#editLetter", "#storyLetter"].forEach(selector => {
    const element = $(selector);
    if (!element) return;
    element.textContent = letter;
    element.className = element.id === "profileAvatar"
      ? `avatar profile-avatar ${className}`
      : `avatar ${className}`;
  });

  $("#sideUsername").textContent = profile.username;
  $("#rightUsername").textContent = profile.username;
  $("#rightDisplayName").textContent = profile.name;
  $("#profileUsername").textContent = profile.username;
  $("#profileName").textContent = profile.name;
  $("#profileBio").textContent = profile.bio;
  $("#profileLink").textContent = profile.link;
  $("#profileLink").href = profile.link.startsWith("http")
    ? profile.link : "https://" + profile.link;

  $("#postCount").textContent = posts.filter(post => post.user === profile.username).length;
  $("#followerCount").textContent = Number(profile.followers || 0).toLocaleString("pt-BR");
}

function getAvatar(letter) {
  return `<div class="avatar ${avatarClass(letter)}">${escapeHTML(letter)}</div>`;
}

function renderPost(post) {
  const article = document.createElement("article");
  article.className = "post";
  article.dataset.id = post.id;

  article.innerHTML = `
    <div class="post-header">
      ${getAvatar(post.letter || getLetter(post.user))}
      <div class="post-identity">
        <strong>${escapeHTML(post.user)} ${post.verified ? '<i class="fa-solid fa-circle-check verified"></i>' : ""}</strong>
        <small>Stark Network · Publicação</small>
      </div>
      <button class="post-menu" aria-label="Mais opções"><i class="fa-solid fa-ellipsis"></i></button>
    </div>

    <div class="post-image-wrap">
      <img class="post-image" src="${escapeHTML(post.image)}" alt="Imagem da publicação" loading="lazy">
      <div class="double-tap-heart"><i class="fa-solid fa-heart"></i></div>
    </div>

    <div class="post-actions">
      <button class="action-btn like-btn ${post.liked ? "liked" : ""}" aria-label="Curtir">
        <i class="${post.liked ? "fa-solid" : "fa-regular"} fa-heart"></i>
      </button>
      <button class="action-btn comment-btn" aria-label="Comentar"><i class="fa-regular fa-comment"></i></button>
      <button class="action-btn share-btn" aria-label="Compartilhar"><i class="fa-regular fa-paper-plane"></i></button>
      <button class="action-btn bookmark save-btn ${post.saved ? "saved" : ""}" aria-label="Salvar">
        <i class="${post.saved ? "fa-solid" : "fa-regular"} fa-bookmark"></i>
      </button>
    </div>

    <div class="post-body">
      <div class="like-count">${Number(post.likes).toLocaleString("pt-BR")} curtidas</div>
      <div class="post-caption"><strong>${escapeHTML(post.user)}</strong>${escapeHTML(post.caption)}</div>
      <div class="comment-list">
        ${post.comments.map(comment => `<p>${escapeHTML(comment)}</p>`).join("")}
      </div>
      <span class="post-time">${post.comments.length} comentários · Ver publicação</span>
    </div>

    <form class="comment-form">
      <input placeholder="Adicione um comentário..." maxlength="180" aria-label="Novo comentário">
      <button type="submit">Publicar</button>
    </form>
  `;

  const likeButton = article.querySelector(".like-btn");
  const saveButton = article.querySelector(".save-btn");
  const commentInput = article.querySelector(".comment-form input");

  function toggleLike() {
    post.liked = !post.liked;
    post.likes = Math.max(0, Number(post.likes) + (post.liked ? 1 : -1));
    saveAll();
    renderFeed($("#searchInput").value);
  }

  likeButton.addEventListener("click", toggleLike);

  // Curtir com dois cliques na imagem
  let lastTap = 0;
  article.querySelector(".post-image-wrap").addEventListener("click", () => {
    const now = Date.now();
    if (now - lastTap < 350 && !post.liked) {
      toggleLike();
      const heart = article.querySelector(".double-tap-heart");
      heart.classList.remove("pop");
      void heart.offsetWidth;
      heart.classList.add("pop");
    }
    lastTap = now;
  });

  saveButton.addEventListener("click", () => {
    post.saved = !post.saved;
    saveAll();
    renderFeed($("#searchInput").value);
    toast(post.saved ? "Adicionado aos seus salvos!" : "Removido dos salvos.");
  });

  article.querySelector(".comment-btn").addEventListener("click", () => commentInput.focus());

  article.querySelector(".comment-form").addEventListener("submit", event => {
    event.preventDefault();
    const comment = commentInput.value.trim();
    if (!comment) return;

    post.comments.push(`${profile.username}: ${comment}`);
    saveAll();
    renderFeed($("#searchInput").value);
    toast("Comentário publicado!");
  });

  article.querySelector(".share-btn").addEventListener("click", async () => {
    const shareText = `Confira esta publicação de ${post.user} no IronGram!`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "IronGram", text: shareText, url: location.href });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText + " " + location.href);
        toast("Texto de compartilhamento copiado!");
      } else {
        toast("Compartilhamento não disponível neste navegador.");
      }
    } catch (error) {
      if (error.name !== "AbortError") toast("Não foi possível compartilhar.");
    }
  });

  article.querySelector(".post-menu").addEventListener("click", () => {
    if (post.user === profile.username) {
      if (confirm("Deseja excluir esta publicação?")) {
        posts = posts.filter(item => item.id !== post.id);
        saveAll();
        renderFeed($("#searchInput").value);
        updateProfile();
        toast("Publicação excluída.");
      }
    } else {
      toast("Publicação do perfil @" + post.user);
    }
  });

  return article;
}

function renderFeed(search = "") {
  const feed = $("#feed");
  const term = search.trim().toLowerCase();
  let list = posts.filter(post =>
    post.caption.toLowerCase().includes(term) ||
    post.user.toLowerCase().includes(term)
  );

  if ($("#feedFilter").value === "popular") {
    list.sort((a, b) => b.likes - a.likes);
  } else {
    list.sort((a, b) => Number(b.id) - Number(a.id));
  }

  feed.innerHTML = "";

  if (!list.length) {
    feed.innerHTML = `<div class="reels-placeholder"><i class="fa-solid fa-magnifying-glass"></i><h3>Nenhuma publicação encontrada</h3><p>Tente pesquisar outro nome ou assunto.</p></div>`;
    return;
  }

  list.forEach(post => feed.appendChild(renderPost(post)));
}

function renderProfileGrid() {
  const grid = $("#profileGrid");
  let list = [];

  if (profileTab === "posts") {
    list = posts.filter(post => post.user === profile.username);
  } else if (profileTab === "saved") {
    list = posts.filter(post => post.saved);
  }

  grid.innerHTML = "";

  if (profileTab === "tagged") {
    grid.innerHTML = `<div class="reels-placeholder" style="grid-column:1/-1"><i class="fa-regular fa-user"></i><h3>Nenhuma marcação ainda</h3><p>Quando marcarem você, as publicações aparecerão aqui.</p></div>`;
    return;
  }

  if (!list.length) {
    grid.innerHTML = `<div class="reels-placeholder" style="grid-column:1/-1"><i class="fa-regular fa-images"></i><h3>${profileTab === "saved" ? "Nenhum post salvo" : "Ainda não há publicações"}</h3><p>${profileTab === "saved" ? "Salve posts no feed para encontrá-los aqui." : "Compartilhe sua primeira imagem com o mundo."}</p></div>`;
    return;
  }

  list.forEach(post => {
    const item = document.createElement("div");
    item.className = "grid-item";
    item.innerHTML = `
      <img src="${escapeHTML(post.image)}" alt="Publicação" loading="lazy">
      <div class="grid-overlay">
        <span><i class="fa-solid fa-heart"></i> ${Number(post.likes).toLocaleString("pt-BR")}</span>
        <span><i class="fa-solid fa-comment"></i> ${post.comments.length}</span>
      </div>
    `;
    item.addEventListener("click", () => openDetails(post));
    grid.appendChild(item);
  });
}

function renderExplore() {
  const grid = $("#exploreGrid");
  const list = posts.filter(post => activeCategory === "all" || post.category === activeCategory);
  grid.innerHTML = "";

  list.forEach(post => {
    const item = document.createElement("div");
    item.className = "grid-item";
    item.innerHTML = `<img src="${escapeHTML(post.image)}" alt="Publicação"><div class="grid-overlay"><span><i class="fa-solid fa-heart"></i> ${post.likes.toLocaleString("pt-BR")}</span></div>`;
    item.addEventListener("click", () => openDetails(post));
    grid.appendChild(item);
  });

  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:var(--muted);padding:25px;font-size:12px">Nenhuma publicação nesta categoria.</p>`;
  }
}

function renderSaved() {
  const grid = $("#savedGrid");
  const list = posts.filter(post => post.saved);
  grid.innerHTML = "";

  if (!list.length) {
    grid.innerHTML = `<div class="reels-placeholder" style="grid-column:1/-1"><i class="fa-regular fa-bookmark"></i><h3>Sua coleção está vazia</h3><p>Use o ícone de marcador nas publicações para salvá-las.</p></div>`;
    return;
  }

  list.forEach(post => {
    const item = document.createElement("div");
    item.className = "grid-item";
    item.innerHTML = `<img src="${escapeHTML(post.image)}" alt="Post salvo">`;
    item.addEventListener("click", () => openDetails(post));
    grid.appendChild(item);
  });
}

function openDetails(post) {
  $("#detailImage").src = post.image;
  $("#detailUser").textContent = "@" + post.user;
  $("#detailCaption").textContent = post.caption;
  $("#detailLikes").textContent = post.likes.toLocaleString("pt-BR") + " curtidas";
  $("#detailModal").classList.remove("hidden");
}

function showPage(page) {
  activePage = page;

  const pages = {
    home: "#homePage",
    profile: "#profilePage",
    explore: "#explorePage",
    saved: "#savedPage",
    messages: "#messagesPage",
    notifications: "#notificationsPage",
    reels: "#reelsPage"
  };

  Object.values(pages).forEach(selector => $(selector).classList.add("hidden"));
  $(pages[page]).classList.remove("hidden");

  $("#storiesPanel").classList.toggle("hidden", !["home", "explore"].includes(page));
  $("#searchPanel").classList.toggle("hidden", !["home", "explore"].includes(page));

  const titles = {
    home: "Seu feed",
    profile: "Meu perfil",
    explore: "Explorar",
    saved: "Salvos",
    messages: "Mensagens",
    notifications: "Notificações",
    reels: "Reels"
  };
  $("#pageTitle").textContent = titles[page];

  $$(".nav-item[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  if (page === "home") renderFeed($("#searchInput").value);
  if (page === "profile") {
    updateProfile();
    renderProfileGrid();
  }
  if (page === "explore") renderExplore();
  if (page === "saved") renderSaved();
}

$$(".nav-item[data-page]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

// Pesquisa
$("#searchInput").addEventListener("input", event => {
  $("#clearSearch").style.display = event.target.value ? "block" : "none";
  if (activePage === "explore") {
    const term = event.target.value.toLowerCase();
    $$("#exploreGrid .grid-item").forEach(item => {
      item.style.display = item.textContent.toLowerCase().includes(term) ? "" : "";
    });
  } else {
    showPage("home");
    renderFeed(event.target.value);
  }
});

$("#clearSearch").addEventListener("click", () => {
  $("#searchInput").value = "";
  $("#clearSearch").style.display = "none";
  renderFeed();
});

$("#topSearch").addEventListener("click", () => {
  $("#searchInput").focus();
  $("#searchPanel").scrollIntoView({ behavior: "smooth", block: "center" });
});

$("#topNotifications").addEventListener("click", () => showPage("notifications"));
$("#rightProfile").addEventListener("click", () => showPage("profile"));

// Filtro do feed
$("#feedFilter").addEventListener("change", () => renderFeed($("#searchInput").value));

// Categorias de explorar
$$(".chip").forEach(button => {
  button.addEventListener("click", () => {
    $$(".chip").forEach(chip => chip.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderExplore();
  });
});

// Modais
function openModal(id) {
  $("#" + id).classList.remove("hidden");
}
function closeModal(id) {
  $("#" + id).classList.add("hidden");
}

$$("[data-close]").forEach(button => {
  button.addEventListener("click", () => closeModal(button.dataset.close));
});

$("#createButton").addEventListener("click", openCreate);
$("#mobileCreate").addEventListener("click", openCreate);
$("#reelsCreate").addEventListener("click", openCreate);

function openCreate() {
  selectedImage = "";
  $("#imagePreview").src = "";
  $("#imagePreview").classList.add("hidden");
  $("#imageFile").value = "";
  $("#postCaption").value = "";
  $("#captionCounter").textContent = "0 / 500";
  updateProfile();
  openModal("postModal");
}

$("#selectImage").addEventListener("click", () => $("#imageFile").click());

$("#imageFile").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    toast("Selecione um arquivo de imagem.");
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    toast("A imagem deve ter no máximo 5 MB.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    selectedImage = reader.result;
    $("#imagePreview").src = selectedImage;
    $("#imagePreview").classList.remove("hidden");
  };
  reader.readAsDataURL(file);
});

$("#postCaption").addEventListener("input", event => {
  $("#captionCounter").textContent = `${event.target.value.length} / 500`;
});

$("#publishPost").addEventListener("click", () => {
  if (!selectedImage) {
    toast("Escolha uma imagem antes de publicar.");
    return;
  }

  const post = {
    id: Date.now(),
    user: profile.username,
    letter: getLetter(profile.username),
    verified: false,
    category: "iron",
    image: selectedImage,
    caption: $("#postCaption").value.trim(),
    likes: 0,
    comments: [],
    liked: false,
    saved: false
  };

  posts.unshift(post);
  saveAll();
  closeModal("postModal");
  $("#searchInput").value = "";
  $("#clearSearch").style.display = "none";
  showPage("home");
  updateProfile();
  toast("Publicação compartilhada com sucesso! ⚡");
});

// Edição do perfil
$("#editProfile").addEventListener("click", () => {
  $("#editUsername").value = profile.username;
  $("#editName").value = profile.name;
  $("#editBio").value = profile.bio;
  $("#editLink").value = profile.link;
  $("#editLetter").textContent = getLetter(profile.username);
  openModal("editModal");
});

$("#saveProfile").addEventListener("click", () => {
  const oldUsername = profile.username;
  const username = $("#editUsername").value.trim().replace(/^@/, "").replace(/\s/g, "");

  if (!username) {
    toast("Digite um nome de usuário.");
    return;
  }

  if (!/^[a-zA-Z0-9._]+$/.test(username)) {
    toast("Use apenas letras, números, ponto ou underline.");
    return;
  }

  profile.username = username;
  profile.name = $("#editName").value.trim() || username;
  profile.bio = $("#editBio").value.trim();
  profile.link = $("#editLink").value.trim();

  posts.forEach(post => {
    if (post.user === oldUsername) {
      post.user = username;
      post.letter = getLetter(username);
    }
  });

  saveAll();
  updateProfile();
  renderFeed();
  renderProfileGrid();
  closeModal("editModal");
  toast("Seu perfil foi atualizado!");
});

$("#profileOptions").addEventListener("click", () => {
  toast("Dica: use Editar perfil para alterar suas informações.");
});

// Abas do perfil
$$("[data-profile-tab]").forEach(button => {
  button.addEventListener("click", () => {
    profileTab = button.dataset.profileTab;
    $$("[data-profile-tab]").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
    renderProfileGrid();
  });
});

// Tema claro e escuro
$("#themeButton").addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("iron_theme_v3", document.body.classList.contains("light") ? "light" : "dark");
  toast(document.body.classList.contains("light") ? "Tema claro ativado." : "Tema escuro ativado.");
});

if (localStorage.getItem("iron_theme_v3") === "light") {
  document.body.classList.add("light");
}

// Seguir perfis
$$(".follow-btn").forEach(button => {
  button.addEventListener("click", () => {
    const following = button.classList.toggle("following");
    button.textContent = following ? "Seguindo" : "Seguir";
    toast(following ? "Agora você está seguindo esse perfil!" : "Você deixou de seguir esse perfil.");
  });
});

$("#refreshSuggestions").addEventListener("click", () => {
  toast("Você está vendo as sugestões disponíveis.");
});

// Stories
const storyData = {
  T: { name: "tonystark", text: "A próxima geração da tecnologia começa agora.", class: "avatar-gold" },
  P: { name: "spidey", text: "Mais um dia protegendo a cidade! 🕸️", class: "avatar-blue" },
  N: { name: "natasha", text: "Missão cumprida. Até a próxima.", class: "avatar-purple" },
  S: { name: "starklabs", text: "Novos projetos chegando ao laboratório.", class: "avatar-red" },
  A: { name: "avengers", text: "Juntos somos mais fortes! 💥", class: "avatar-green" }
};

function openStory(letter) {
  const data = storyData[letter] || {
    name: profile.username,
    text: "Bem-vindo ao seu espaço no IronGram! ⚡",
    class: avatarClass(getLetter(profile.username))
  };

  $("#storyLetter").textContent = letter || getLetter(profile.username);
  $("#storyLetter").className = `avatar story-viewer-avatar ${data.class}`;
  $("#storyText").textContent = data.name + " · " + data.text;
  openModal("storyModal");
}

$("#myStory").addEventListener("click", () => openStory("W"));
$$(".story[data-story]").forEach(button => {
  button.addEventListener("click", () => openStory(button.dataset.story));
});

// Notificações demonstrativas
const notificationData = [
  { letter: "T", class: "avatar-gold", text: "<strong>tonystark</strong> curtiu uma publicação sua.", time: "há 5 minutos" },
  { letter: "P", class: "avatar-blue", text: "<strong>spidey</strong> começou a seguir você.", time: "há 20 minutos" },
  { letter: "N", class: "avatar-purple", text: "<strong>natasha</strong> comentou em uma publicação.", time: "há 1 hora" },
  { letter: "A", class: "avatar-green", text: "<strong>avengers</strong> publicou uma novidade.", time: "ontem" }
];

function renderNotifications() {
  $("#notificationList").innerHTML = notificationData.map(item => `
    <div class="notification-item">
      <div class="avatar ${item.class}">${item.letter}</div>
      <p>${item.text}</p>
      <small>${item.time}</small>
    </div>
  `).join("");
}

// Conversas demonstrativas
const chatHistory = {
  "Tony Stark": [{ type: "received", text: "Temos trabalho a fazer! ⚡" }, { type: "sent", text: "Sempre pronto para a missão!" }],
  "Peter Parker": [{ type: "received", text: "Valeu pela ajuda!" }, { type: "sent", text: "Pode contar comigo!" }],
  "Natasha": [{ type: "received", text: "Até mais." }, { type: "sent", text: "Até a próxima missão!" }]
};

function renderChat() {
  $("#chatMessages").innerHTML = (chatHistory[currentConversation] || []).map(message =>
    `<div class="bubble ${message.type}">${escapeHTML(message.text)}</div>`
  ).join("");
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
}

$$(".conversation").forEach(item => {
  item.addEventListener("click", () => {
    $$(".conversation").forEach(conversation => conversation.classList.remove("active"));
    item.classList.add("active");
    currentConversation = item.dataset.person;
    const letter = currentConversation === "Tony Stark" ? "T" : currentConversation === "Peter Parker" ? "P" : "N";
    $("#chatName").textContent = currentConversation;
    $("#chatAvatar").textContent = letter;
    $("#chatAvatar").className = `avatar ${avatarClass(letter)}`;
    renderChat();
  });
});

$("#chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#chatInput");
  const message = input.value.trim();
  if (!message) return;

  chatHistory[currentConversation].push({ type: "sent", text: message });
  input.value = "";
  renderChat();
  toast("Mensagem adicionada à conversa demonstrativa.");
});

// Fechar modais clicando no fundo e usando Escape
$$(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) modal.classList.add("hidden");
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    $$(".modal").forEach(modal => modal.classList.add("hidden"));
  }
});

// Inicialização
updateProfile();
renderFeed();
renderNotifications();
renderExplore();
renderSaved();
