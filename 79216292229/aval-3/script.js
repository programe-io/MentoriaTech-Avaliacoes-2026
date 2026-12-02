
const birdPhotos = [
  "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=900",
  "https://images.unsplash.com/photo-1549608276-5786777e6587?w=900",
  "https://images.unsplash.com/photo-1555169062-013468b47731?w=900",
  "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=900",
  "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=900",
  "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900"
];

const initialPosts = [
  {id: 1, user: "Evellyn Máh", avatar: "E", location: "Floresta tropical", image: birdPhotos[0], text: "A natureza sempre encontra uma maneira de surpreender! 💙🦜", likes: 128, liked: false, comments: []},
  {id: 2, user: "Mundo das Aves", avatar: "M", location: "Brasil", image: birdPhotos[1], text: "As cores das aves são verdadeiras obras de arte da natureza! ✨", likes: 95, liked: false, comments: []},
  {id: 3, user: "Natureza Viva", avatar: "N", location: "Pantanal", image: birdPhotos[2], text: "Preservar a natureza é cuidar do nosso futuro. 🌿", likes: 204, liked: false, comments: []}
];

let posts = JSON.parse(localStorage.getItem("bluebird_posts")) || initialPosts;
let profile = JSON.parse(localStorage.getItem("bluebird_profile")) || {
  name: "Evellyn Máh",
  bio: "💙 Apaixonada por pássaros e pela natureza!"
};

let stories = [
  {name: "Araras", image: birdPhotos[0]},
  {name: "Pássaros", image: birdPhotos[1]},
  {name: "Natureza", image: birdPhotos[2]},
  {name: "Floresta", image: birdPhotos[3]},
  {name: "Aves lindas", image: birdPhotos[4]}
];

const $ = id => document.getElementById(id);

function save() {
  localStorage.setItem("bluebird_posts", JSON.stringify(posts));
  localStorage.setItem("bluebird_profile", JSON.stringify(profile));
}

function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2400);
}

function avatar(letter) {
  return `<div class="avatar">${letter}</div>`;
}

function renderStories() {
  $("stories").innerHTML = stories.map((story, index) => `
    <div class="story" onclick="openStory(${index})">
      <div class="story-ring">
        <img src="${story.image}" alt="${story.name}">
      </div>
      <small>${story.name}</small>
    </div>
  `).join("");
}

function renderPosts(list = posts, target = "posts") {
  $(target).innerHTML = list.length ? list.map(post => `
    <article class="post">
      <div class="post-header">
        ${avatar(post.avatar)}
        <div class="post-user">
          <strong>${escapeHTML(post.user)}</strong>
          <small>📍 ${escapeHTML(post.location || "Brasil")}</small>
        </div>
        <button class="action" onclick="deletePost(${post.id})" title="Excluir publicação">⋯</button>
      </div>

      <img class="post-image" src="${post.image}" alt="Publicação sobre pássaros" loading="lazy" onerror="this.src='${birdPhotos[0]}'">

      <div class="post-actions">
        <button class="action ${post.liked ? "liked" : ""}" onclick="toggleLike(${post.id})">${post.liked ? "♥" : "♡"}</button>
        <button class="action" onclick="focusComment(${post.id})">💬</button>
        <button class="action" onclick="sharePost(${post.id})">↗</button>
        <button class="action" style="margin-left:auto" onclick="savePost(${post.id})">🔖</button>
      </div>

      <div class="post-content">
        <div class="likes">${post.likes} curtidas</div>
        <p><strong>${escapeHTML(post.user)}</strong> ${escapeHTML(post.text)}</p>
        <div class="comment-list">
          ${(post.comments || []).map(c => `<p><strong>${escapeHTML(c.user)}:</strong> ${escapeHTML(c.text)}</p>`).join("")}
        </div>
      </div>

      <div class="comment-input">
        <input id="comment-${post.id}" placeholder="Adicione um comentário...">
        <button onclick="addComment(${post.id})">Enviar</button>
      </div>
    </article>
  `).join("") : "<p>Nenhuma publicação encontrada.</p>";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function toggleLike(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  save();
  renderPosts();
  renderProfile();
}

function addComment(id) {
  const input = $(`comment-${id}`);
  const text = input.value.trim();
  if (!text) return toast("Digite um comentário primeiro!");
  const post = posts.find(p => p.id === id);
  post.comments.push({user: profile.name, text});
  save();
  renderPosts();
  renderProfile();
  toast("Comentário publicado! 💙");
}

function focusComment(id) {
  const input = $(`comment-${id}`);
  if (input) {
    input.focus();
    input.scrollIntoView({behavior: "smooth", block: "center"});
  }
}

function deletePost(id) {
  const post = posts.find(p => p.id === id);
  if (!post || post.user !== profile.name) {
    return toast("Você só pode excluir suas próprias publicações.");
  }
  if (!confirm("Deseja excluir esta publicação?")) return;
  posts = posts.filter(p => p.id !== id);
  save();
  renderPosts();
  renderProfile();
  toast("Publicação excluída.");
}

function savePost(id) {
  let saved = JSON.parse(localStorage.getItem("bluebird_saved")) || [];
  if (saved.includes(id)) {
    saved = saved.filter(item => item !== id);
    toast("Publicação removida dos salvos.");
  } else {
    saved.push(id);
    toast("Publicação salva! 🔖");
  }
  localStorage.setItem("bluebird_saved", JSON.stringify(saved));
}

function sharePost(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  const text = `${post.text} — BlueBird`;
  if (navigator.share) {
    navigator.share({title: "BlueBird", text}).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text);
    toast("Texto copiado para compartilhar!");
  } else {
    toast("Compartilhamento não disponível neste navegador.");
  }
}

function openStory(index) {
  const story = stories[index];
  $("storyImage").src = story.image;
  $("storyTitle").textContent = story.name;
  openModal("storyModal");
}

function renderProfile() {
  $("profileName").textContent = profile.name;
  $("profileName").nextElementSibling.nextElementSibling.textContent = profile.bio;
  $("postCount").textContent = posts.filter(p => p.user === profile.name).length;

  const mine = posts.filter(p => p.user === profile.name);
  $("profileGrid").innerHTML = mine.map(p =>
    `<img src="${p.image}" alt="Minha publicação" loading="lazy">`
  ).join("") || "<p>Você ainda não publicou nada.</p>";
}

function showPage(page) {
  ["homePage", "searchPage", "profilePage"].forEach(id => $(id).classList.add("hidden"));
  $(`${page}Page`).classList.remove("hidden");
  $("pageTitle").textContent = {
    home: "Início", search: "Explorar", profile: "Meu perfil"
  }[page];

  document.querySelectorAll(".menu-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });

  if (page === "profile") renderProfile();
  if (page === "home") renderPosts();
}

function openModal(id) {
  $(id).classList.remove("hidden");
}

function closeModal(id) {
  $(id).classList.add("hidden");
}

document.querySelectorAll("[data-page]").forEach(btn => {
  btn.addEventListener("click", () => showPage(btn.dataset.page));
});

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

["postModal", "storyModal", "editModal", "notificationModal"].forEach(id => {
  $(id).addEventListener("click", event => {
    if (event.target === $(id)) closeModal(id);
  });
});

$("newPostBtn").onclick = () => openModal("postModal");
$("topCreateBtn").onclick = () => openModal("postModal");
$("notificationsBtn").onclick = () => openModal("notificationModal");

$("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("bluebird_dark", dark);
  $("themeBtn").textContent = dark ? "☀️ Modo claro" : "🌙 Modo escuro";
};

$("editProfileBtn").onclick = () => {
  $("editName").value = profile.name;
  $("editBio").value = profile.bio;
  openModal("editModal");
};

$("saveProfileBtn").onclick = () => {
  const name = $("editName").value.trim();
  const bio = $("editBio").value.trim();
  if (!name) return toast("Digite seu nome.");
  const oldName = profile.name;
  profile.name = name;
  profile.bio = bio;
  posts.forEach(p => {
    if (p.user === oldName) p.user = name;
  });
  save();
  renderProfile();
  renderPosts();
  closeModal("editModal");
  toast("Perfil atualizado! 💙");
};

$("publishBtn").onclick = async () => {
  const text = $("postText").value.trim();
  const url = $("postImage").value.trim();
  const file = $("postFile").files[0];

  if (!text) return toast("Escreva algo para publicar.");

  let image = url || birdPhotos[Math.floor(Math.random() * birdPhotos.length)];

  if (file) {
    if (!file.type.startsWith("image/")) return toast("Escolha um arquivo de imagem.");
    if (file.size > 5 * 1024 * 1024) return toast("Escolha uma imagem de até 5 MB.");
    image = await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = e => resolve(e.target.result);
      reader.readAsDataURL(file);
    });
  }

  posts.unshift({
    id: Date.now(),
    user: profile.name,
    avatar: profile.name.charAt(0).toUpperCase(),
    location: "Minha publicação",
    image,
    text,
    likes: 0,
    liked: false,
    comments: []
  });

  save();
  renderPosts();
  renderProfile();

  $("postText").value = "";
  $("postImage").value = "";
  $("postFile").value = "";
  closeModal("postModal");
  showPage("home");
  toast("Sua publicação foi compartilhada! 🦜");
};

$("searchInput").addEventListener("input", event => {
  const term = event.target.value.toLowerCase().trim();
  const results = posts.filter(p =>
    p.text.toLowerCase().includes(term) ||
    p.user.toLowerCase().includes(term) ||
    (p.location || "").toLowerCase().includes(term)
  );
  renderPosts(results, "searchResults");
});

if (localStorage.getItem("bluebird_dark") === "true") {
  document.body.classList.add("dark");
  $("themeBtn").textContent = "☀️ Modo claro";
}

renderStories();
renderPosts();
renderProfile();
