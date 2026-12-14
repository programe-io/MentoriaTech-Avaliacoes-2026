
const postText = document.getElementById("postText");
const postImage = document.getElementById("postImage");
const publishButton = document.getElementById("publishButton");
const postsList = document.getElementById("postsList");
const composerMessage = document.getElementById("composerMessage");
const imagePreview = document.getElementById("imagePreview");
const previewImg = document.getElementById("previewImg");
const imageName = document.getElementById("imageName");
const feedSearch = document.getElementById("feedSearch");

let selectedImageData = "";

// SELECIONAR FOTO

postImage.addEventListener("change", () => {
  const file = postImage.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    composerMessage.textContent = "Escolha uma imagem válida.";
    postImage.value = "";
    return;
  }

  if (file.size > 3 * 1024 * 1024) {
    composerMessage.textContent = "A imagem deve ter no máximo 3 MB.";
    postImage.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    selectedImageData = reader.result;
    previewImg.src = selectedImageData;
    imagePreview.hidden = false;
    imageName.textContent = file.name;
    composerMessage.textContent = "";
  };

  reader.readAsDataURL(file);
});

// REMOVER FOTO

document.getElementById("removeImage").addEventListener("click", () => {
  selectedImageData = "";
  postImage.value = "";
  imagePreview.hidden = true;
  previewImg.removeAttribute("src");
  imageName.textContent = "Até 500 caracteres";
});

// CRIAR PUBLICAÇÃO

function createPost(text, imageData = "") {
  const article = document.createElement("article");
  article.className = "post card";

  const head = document.createElement("div");
  head.className = "post-head";

  const avatar = document.createElement("div");
  avatar.className = "avatar-small";
  avatar.textContent = "BG";

  const identity = document.createElement("div");

  const name = document.createElement("strong");
  name.textContent = "Beauty Glow";

  const handle = document.createElement("span");
  handle.textContent = "@beautyconnect · agora";

  identity.append(name, handle);

  const more = document.createElement("button");
  more.className = "more-button";
  more.type = "button";
  more.textContent = "•••";

  head.append(avatar, identity, more);

  const paragraph = document.createElement("p");
  paragraph.className = "post-text";
  paragraph.textContent = text;

  article.append(head, paragraph);

  if (imageData) {
    const image = document.createElement("img");
    image.className = "post-image";
    image.src = imageData;
    image.alt = "Imagem da publicação";

    article.append(image);
  }

  // AÇÕES

  const actions = document.createElement("div");
  actions.className = "post-actions";

  const like = document.createElement("button");
  like.className = "like-button";
  like.type = "button";
  like.setAttribute("aria-pressed", "false");
  like.innerHTML = '♡ <span>0</span>';

  const comment = document.createElement("button");
  comment.className = "comment-toggle";
  comment.type = "button";
  comment.innerHTML = '▢ <span>Comentar</span>';

  const share = document.createElement("button");
  share.className = "share-button";
  share.type = "button";
  share.innerHTML = '↗ <span>Compartilhar</span>';

  actions.append(like, comment, share);
  article.append(actions);

  // ÁREA DE COMENTÁRIOS

  const commentsArea = document.createElement("div");
  commentsArea.className = "comments-area";
  commentsArea.hidden = true;

  const commentsList = document.createElement("div");
  commentsList.className = "comments-list";

  const form = document.createElement("form");
  form.className = "comment-form";

  const input = document.createElement("input");
  input.type = "text";
  input.maxLength = 180;
  input.placeholder = "Escreva um comentário...";
  input.required = true;

  const send = document.createElement("button");
  send.type = "submit";
  send.textContent = "Enviar";

  form.append(input, send);
  commentsArea.append(commentsList, form);
  article.append(commentsArea);

  return article;
}

// PUBLICAR

publishButton.addEventListener("click", () => {
  const text = postText.value.trim();

  if (!text && !selectedImageData) {
    composerMessage.textContent =
      "Escreva algo ou adicione uma foto antes de publicar.";
    return;
  }

  const newPost = createPost(text, selectedImageData);

  postsList.prepend(newPost);

  postText.value = "";
  selectedImageData = "";
  postImage.value = "";

  imagePreview.hidden = true;
  previewImg.removeAttribute("src");

  imageName.textContent = "Até 500 caracteres";

  composerMessage.textContent =
    "Sua publicação foi adicionada ao feed! 💗";

  updatePostCount();
  filterPosts();
});

// CURTIR, COMENTAR E COMPARTILHAR

postsList.addEventListener("click", async (event) => {

  const likeButton = event.target.closest(".like-button");
  const commentButton = event.target.closest(".comment-toggle");
  const shareButton = event.target.closest(".share-button");

  // CURTIR

  if (likeButton) {
    const count = likeButton.querySelector("span");

    const liked = likeButton.classList.toggle("liked");

    count.textContent =
      Number(count.textContent) + (liked ? 1 : -1);

    likeButton.setAttribute("aria-pressed", String(liked));

    likeButton.firstChild.textContent = liked ? "♥ " : "♡ ";
  }

  // ABRIR COMENTÁRIOS

  if (commentButton) {
    const area = commentButton
      .closest(".post")
      .querySelector(".comments-area");

    area.hidden = !area.hidden;

    if (!area.hidden) {
      area.querySelector("input").focus();
    }
  }

  // COMPARTILHAR

  if (shareButton) {
    const post = shareButton.closest(".post");

    const text =
      post.querySelector(".post-text")?.textContent ||
      "Confira esta publicação!";

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Beauty Connect",
          text: text,
          url: location.href
        });

      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(
          text + " " + location.href
        );

        shareButton.querySelector("span").textContent =
          "Copiado!";

      } else {
        shareButton.querySelector("span").textContent =
          "Copie o link do navegador";
      }

    } catch (error) {
      if (error.name !== "AbortError") {
        shareButton.querySelector("span").textContent =
          "Não foi possível compartilhar";
      }
    }
  }

});

// ENVIAR COMENTÁRIOS

postsList.addEventListener("submit", (event) => {

  if (!event.target.matches(".comment-form")) return;

  event.preventDefault();

  const form = event.target;
  const input = form.querySelector("input");

  const text = input.value.trim();

  if (!text) return;

  const item = document.createElement("div");
  item.className = "comment-item";

  const author = document.createElement("strong");
  author.textContent = "Você";

  const message = document.createElement("span");
  message.textContent = text;

  item.append(author, message);

  form.previousElementSibling.append(item);

  input.value = "";

});

// PESQUISAR PUBLICAÇÕES

function filterPosts() {

  const query = feedSearch.value
    .trim()
    .toLocaleLowerCase("pt-BR");

  let visible = 0;

  postsList.querySelectorAll(".post").forEach(post => {

    const matches = post.innerText
      .toLocaleLowerCase("pt-BR")
      .includes(query);

    post.hidden = !matches;

    if (matches) visible++;
  });

  document.getElementById("noResults").hidden =
    visible !== 0;
}

feedSearch.addEventListener("input", filterPosts);

// CONTADOR DE PUBLICAÇÕES

function updatePostCount() {

  document.getElementById("postCount").textContent =
    postsList.querySelectorAll(".post").length;

}

// COPIAR LINK

document.getElementById("copyPageLink")
  .addEventListener("click", async () => {

    const message = document.getElementById("copyMessage");

    try {
      await navigator.clipboard.writeText(location.href);

      message.textContent = "Link copiado! 💗";

    } catch {
      message.textContent =
        "Copie o endereço pela barra do navegador.";
    }

});

// ANO AUTOMÁTICO

document.getElementById("year").textContent =
  new Date().getFullYear();
