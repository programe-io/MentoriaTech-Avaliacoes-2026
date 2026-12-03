function like(button) {
  const post = button.closest(".post");
  const likes = post.querySelector(".likes");

  let count = Number(likes.dataset.count || 120);

  if (button.dataset.liked === "true") {
    count--;
    button.textContent = "♡";
    button.dataset.liked = "false";
  } else {
    count++;
    button.textContent = "❤️";
    button.dataset.liked = "true";
  }

  likes.dataset.count = count;
  likes.textContent = count + " curtidas";
}

function comment(button) {
  button.closest(".post")
    .querySelector(".comment-input").focus();
}

function addComment(button) {
  const post = button.closest(".post");
  const input = post.querySelector(".comment-input");
  const comments = post.querySelector(".comments");

  if (!input.value.trim()) return;

  const p = document.createElement("p");
  p.textContent = "Você: " + input.value;

  comments.appendChild(p);
  input.value = "";
}

function share() {
  if (navigator.share) {
    navigator.share({
      title: "Instagram Clone",
      text: "Confira esta publicação!"
    });
  } else {
    alert("Compartilhamento não disponível neste navegador.");
  }
}

function save(button) {
  button.textContent =
    button.textContent === "♧" ? "🔖" : "♧";
}

function follow(button) {
  button.textContent =
    button.textContent === "Seguir"
      ? "Seguindo"
      : "Seguir";
}

function publish() {
  const file = document.getElementById("photo").files[0];
  const caption = document.getElementById("caption").value;

  if (!file) {
    alert("Escolha uma foto!");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(event) {
    const post = document.createElement("article");
    post.className = "post";

    const header = document.createElement("div");
    header.className = "post-header";
    header.textContent = "seu_usuario";

    const img = document.createElement("img");
    img.className = "post-photo";
    img.src = event.target.result;

    const description = document.createElement("p");
    description.textContent = caption;

    post.append(header, img, description);

    document.querySelector(".feed").prepend(post);

    document.getElementById("photo").value = "";
    document.getElementById("caption").value = "";
    alert("Publicação criada!");
  };

  reader.readAsDataURL(file);
}

function sendMessage() {
  const input = document.getElementById("message");

  if (!input.value.trim()) return;

  const p = document.createElement("p");
  p.textContent = "Você: " + input.value;

  document.getElementById("chat").appendChild(p);
  input.value = "";
}