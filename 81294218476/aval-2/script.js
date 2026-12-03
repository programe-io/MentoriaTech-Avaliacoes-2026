function showMessage(message) {
  const notice = document.getElementById("notice");
  notice.textContent = message;
  notice.style.display = "block";

  setTimeout(() => {
    notice.style.display = "none";
  }, 2500);
}

function likePost(button) {
  const post = button.closest(".post");
  const likes = post.querySelector(".likes");

  if (button.textContent === "♡") {
    button.textContent = "♥";
    button.style.color = "red";
    let count = parseInt(likes.textContent);
    likes.textContent = (count + 1) + " curtidas";
  } else {
    button.textContent = "♡";
    button.style.color = "white";
    let count = parseInt(likes.textContent);
    likes.textContent = (count - 1) + " curtidas";
  }
}

function follow() {
  const button = document.querySelectorAll(".action")[1];
  const followers = document.getElementById("followers");
  let count = parseInt(followers.textContent);

  if (button.textContent === "Seguir") {
    followers.textContent = count + 1;
    button.textContent = "Seguindo";
    showMessage("Você começou a seguir Wallace!");
  } else {
    followers.textContent = count - 1;
    button.textContent = "Seguir";
    showMessage("Você deixou de seguir Wallace.");
  }
}

function editProfile() {
  const name = prompt("Digite seu nome:", "Wallace Mendes");
  if (name) {
    document.getElementById("username").textContent = name;
    showMessage("Perfil atualizado!");
  }
}

function commentPost() {
  const comment = prompt("Digite seu comentário:");
  if (comment) {
    showMessage("Comentário adicionado: " + comment);
  }
}

function savePost(button) {
  button.textContent = "▣";
  showMessage("Publicação salva!");
}

function createPost() {
  const caption = prompt("Digite a legenda da publicação:");

  if (!caption) return;

  const feed = document.getElementById("feed");

  const post = document.createElement("article");
  post.className = "post";

  post.innerHTML = `
    <div class="post-header">
      <b>W Wallace</b>
      <span>•••</span>
    </div>
    <div class="post-image image-two">📸</div>
    <div class="post-actions">
      <button onclick="likePost(this)">♡</button>
      <button onclick="commentPost()">♧</button>
      <button onclick="showMessage('Compartilhar publicação')">➤</button>
    </div>
    <p><b class="likes">0 curtidas</b></p>
    <p><b>wallace_</b> ${caption.replace(/[&<>"]/g, "")}</p>
    <small>Agora</small>
  `;

  feed.prepend(post);

  const count = document.getElementById("postsCount");
  count.textContent = parseInt(count.textContent) + 1;

  showMessage("Publicação criada!");
}

function showTab(tab) {
  const feed = document.getElementById("feed");

  if (tab === "posts") {
    feed.style.display = "grid";
    showMessage("Publicações de Wallace");
  } else if (tab === "reels") {
    feed.style.display = "none";
    showMessage("Área de Reels");
  } else {
    feed.style.display = "none";
    showMessage("Área de publicações salvas");
  }
}