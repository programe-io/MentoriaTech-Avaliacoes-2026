JavaScript
document.addEventListener("DOMContentLoaded", () => {
  const btnPublicar = document.getElementById("btn-publicar");
  const composer = document.getElementById("composer");
  const postInput = document.getElementById("post-input");
  const btnEnviarPost = document.getElementById("btn-enviar-post");
  const feed = document.getElementById("feed");

  // Abre/foca o campo de nova publicação ao clicar em "Publicar"
  btnPublicar.addEventListener("click", () => {
    composer.classList.toggle("active");
    if (composer.classList.contains("active")) {
      postInput.focus();
    }
  });

  // Cria uma nova postagem no topo do feed
  btnEnviarPost.addEventListener("click", () => {
    const texto = postInput.value.trim();
    if (!texto) {
      postInput.focus();
      return;
    }

    const article = document.createElement("article");
    article.className = "post";
    article.innerHTML = `
      <div class="post-header">
        <div class="avatar" aria-hidden="true">J</div>
        <div class="post-meta">
          <strong>Jackson Curtis</strong>
          <span>agora mesmo</span>
        </div>
      </div>
      <div class="post-text">
        <p></p>
      </div>
      <img
        src="https://cdn.hswstatic.com/gif/nanocrystals-1-original.jpg"
        alt="Nuvem de cinzas vulcânicas sobre a paisagem"
      />
      <div class="post-actions">
        <button type="button" class="btn-like" data-likes="1">Curtir (1)</button>
        <button type="button" class="btn-comment">Comentar</button>
      </div>
      <div class="comments-box" hidden>
        <ul class="comments-list"></ul>
        <form class="comment-form">
          <input type="text" placeholder="Escreva um comentário..." required />
          <button type="submit">Responder</button>
        </form>
      </div>
    `;

    article.querySelector(".post-text p").textContent = texto;
    feed.prepend(article);

    postInput.value = "";
    composer.classList.remove("active");
  });

  // Delegação de eventos para Curtir, Comentar e enviar comentários
  feed.addEventListener("click", (event) => {
    const likeBtn = event.target.closest(".btn-like");
    if (likeBtn) {
      const currentLikes = Number(likeBtn.dataset.likes || 0);
      const isLiked = likeBtn.classList.toggle("liked");
      const nextLikes = isLiked ? currentLikes + 1 : Math.max(0, currentLikes - 1);
      likeBtn.dataset.likes = String(nextLikes);
      likeBtn.textContent = `Curtir (${nextLikes})`;
      return;
    }

    const commentBtn = event.target.closest(".btn-comment");
    if (commentBtn) {
      const post = commentBtn.closest(".post");
      const commentsBox = post.querySelector(".comments-box");
      const isHidden = commentsBox.hasAttribute("hidden");
      if (isHidden) {
        commentsBox.removeAttribute("hidden");
        commentsBox.querySelector("input").focus();
      } else {
        commentsBox.setAttribute("hidden", "");
      }
    }
  });

  feed.addEventListener("submit", (event) => {
    const form = event.target.closest(".comment-form");
    if (!form) return;
    event.preventDefault();

    const input = form.querySelector("input");
    const commentText = input.value.trim();
    if (!commentText) return;

    const list = form.closest(".comments-box").querySelector(".comments-list");
    const li = document.createElement("li");
    const author = document.createElement("strong");
    author.textContent = "Você: ";
    li.appendChild(author);
    li.append(commentText);
    list.appendChild(li);

    input.value = "";
  });
});