
const themeToggle = document.getElementById("theme-toggle");
const publishButton = document.getElementById("publish-button");
const postInput = document.getElementById("post-input");
const feed = document.getElementById("feed");

// Alternar tema claro/escuro
function updateThemeButton() {
  themeToggle.textContent = document.body.classList.contains("dark-mode")
    ? "☀️"
    : "🌙";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const theme = document.body.classList.contains("dark-mode")
    ? "dark"
    : "light";

  localStorage.setItem("mini-feed-theme", theme);
  updateThemeButton();
});

// Carregar tema salvo
const savedTheme = localStorage.getItem("mini-feed-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

updateThemeButton();

// Curtidas
function setupLikeButton(button) {
  button.addEventListener("click", () => {
    const post = button.closest(".post");
    const likesText = post.querySelector(".likes");

    let likes = Number(post.dataset.likes || 0);
    const liked = button.classList.toggle("liked");

    if (liked) {
      likes++;
      button.textContent = "♥ Curtido";
    } else {
      likes--;
      button.textContent = "♡ Curtir";
    }

    post.dataset.likes = likes;
    likesText.textContent = `${likes} curtida${likes === 1 ? "" : "s"}`;
  });
}

document.querySelectorAll(".like-button").forEach(setupLikeButton);

// Comentários
function setupCommentButton(button) {
  button.addEventListener("click", () => {
    const post = button.closest(".post");
    const comments = post.querySelector(".comments");

    let inputArea = comments.querySelector(".comment-input");

    if (inputArea) {
      inputArea.remove();
      return;
    }

    inputArea = document.createElement("div");
    inputArea.className = "comment-input";

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Escreva um comentário... 💗";

    const sendButton = document.createElement("button");
    sendButton.textContent = "Enviar";

    function sendComment() {
      const text = input.value.trim();

      if (text === "") return;

      const comment = document.createElement("div");
      comment.className = "comment";

      const name = document.createElement("strong");
      name.textContent = "Você:";

      const message = document.createElement("span");
      message.textContent = text;

      comment.appendChild(name);
      comment.appendChild(message);

      comments.insertBefore(comment, inputArea);
      input.value = "";
    }

    sendButton.addEventListener("click", sendComment);

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        sendComment();
      }
    });

    inputArea.appendChild(input);
    inputArea.appendChild(sendButton);
    comments.appendChild(inputArea);

    input.focus();
  });
}

document.querySelectorAll(".comment-button").forEach(setupCommentButton);

// Publicar uma nova mensagem
publishButton.addEventListener("click", () => {
  const text = postInput.value.trim();

  if (text === "") {
    alert("Escreva alguma coisa fofinha antes de publicar! 💗");
    return;
  }

  const post = document.createElement("article");
  post.className = "post";
  post.dataset.likes = "0";

  const header = document.createElement("div");
  header.className = "post-header";

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = "♡";

  const user = document.createElement("div");
  user.className = "post-user";

  const name = document.createElement("strong");
  name.textContent = "Seu perfil";

  const time = document.createElement("span");
  time.textContent = "agora mesmo";

  user.appendChild(name);
  user.appendChild(time);

  const heart = document.createElement("span");
  heart.className = "post-heart";
  heart.textContent = "♡";

  header.appendChild(avatar);
  header.appendChild(user);
  header.appendChild(heart);

  const postText = document.createElement("p");
  postText.className = "post-text";
  postText.textContent = text;

  const actions = document.createElement("div");
  actions.className = "post-actions";

  const likeButton = document.createElement("button");
  likeButton.className = "action-button like-button";
  likeButton.textContent = "♡ Curtir";

  const commentButton = document.createElement("button");
  commentButton.className = "action-button comment-button";
  commentButton.textContent = "💬 Comentar";

  actions.appendChild(likeButton);
  actions.appendChild(commentButton);

  const likes = document.createElement("p");
  likes.className = "likes";
  likes.textContent = "0 curtidas";

  const comments = document.createElement("div");
  comments.className = "comments";

  post.appendChild(header);
  post.appendChild(postText);
  post.appendChild(actions);
  post.appendChild(likes);
  post.appendChild(comments);

  feed.prepend(post);

  setupLikeButton(likeButton);
  setupCommentButton(commentButton);

  postInput.value = "";
});
