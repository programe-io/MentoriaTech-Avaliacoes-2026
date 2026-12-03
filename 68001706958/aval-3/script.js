
const feed = document.getElementById("feed");

// Curtidas
document.addEventListener("click", event => {
  const button = event.target.closest(".like");

  if (button) {
    const post = button.closest(".post");
    const likes = post.querySelector(".likes");
    const liked = button.classList.toggle("liked");

    button.textContent = liked ? "♥" : "♡";
    likes.dataset.count ??= "1250";

    const count = Number(likes.dataset.count) + (liked ? 1 : -1);

    likes.dataset.count = count;
    likes.textContent = count.toLocaleString("pt-BR") + " curtidas";
  }
});

// Curtir com duplo clique na foto
feed.addEventListener("dblclick", event => {
  const img = event.target.closest(".post-image img");

  if (!img) return;

  const post = img.closest(".post");
  const button = post.querySelector(".like");

  if (!button.classList.contains("liked")) {
    button.click();
  }
});

// Comentários
document.querySelectorAll(".comment-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();

    const input = form.querySelector("input");
    const text = input.value.trim();

    if (!text) return;

    const comment = document.createElement("p");
    const username = document.createElement("strong");

    username.textContent = "seu_usuario ";
    comment.append(username, document.createTextNode(text));

    form.before(comment);
    input.value = "";
  });
});

// Seguir usuários
document.querySelectorAll(".follow").forEach(button => {
  button.addEventListener("click", () => {
    const following = button.textContent === "Seguir";

    button.textContent = following ? "Seguindo" : "Seguir";
    button.style.color = following ? "#737373" : "#0095f6";
  });
});

// Modal de publicação
const modal = document.getElementById("post-modal");

document.getElementById("new-post").addEventListener("click", event => {
  event.preventDefault();
  modal.classList.add("show");
});

document.getElementById("close-modal").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

// Criar publicação
document.getElementById("upload-form").addEventListener("submit", event => {
  event.preventDefault();

  const url = document.getElementById("post-image-url").value.trim();
  const caption = document.getElementById("post-caption").value.trim();

  try {
    const parsed = new URL(url);

    if (!["http:", "https:"].includes(parsed.protocol)) {
      throw new Error("URL inválida");
    }

    const post = document.createElement("article");
    post.className = "post";

    const header = document.createElement("header");
    header.className = "post-header";

    const avatar = document.createElement("img");
    avatar.src = "https://i.pravatar.cc/100?img=12";
    avatar.alt = "Perfil";

    const user = document.createElement("div");
    const username = document.createElement("strong");
    username.textContent = "seu_usuario";

    user.append(username);
    header.append(avatar, user);

    const imageContainer = document.createElement("div");
    imageContainer.className = "post-image";

    const image = document.createElement("img");
    image.src = parsed.href;
    image.alt = caption || "Nova publicação";

    imageContainer.append(image);

    const actions = document.createElement("div");
    actions.className = "post-actions";
    actions.innerHTML = `
      <button class="like">♡</button>
      <button class="comment-button">♧</button>
      <button class="share">➤</button>
      <button class="save">♧</button>
    `;

    const info = document.createElement("div");
    info.className = "post-info";

    const likes = document.createElement("strong");
    likes.className = "likes";
    likes.dataset.count = "0";
    likes.textContent = "0 curtidas";

    const description = document.createElement("p");
    const bold = document.createElement("strong");
    bold.textContent = "seu_usuario ";
    description.append(bold, document.createTextNode(caption));

    info.append(likes, description);

    post.append(header, imageContainer, actions, info);
    feed.prepend(post);

    modal.classList.remove("show");
    event.target.reset();

  } catch {
    alert("Informe um endereço de imagem válido.");
  }
});
