
document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // CURTIR PUBLICAÇÕES
  // =========================
  document.querySelectorAll(".post").forEach((post) => {
    const likeButton = post.querySelector(".like-button");
    const likesLabel = post.querySelector(".likes");

    const initialLikes = Number(
      likesLabel.textContent.replace(/\D/g, "")
    ) || 0;

    let likes = initialLikes;

    likeButton.addEventListener("click", () => {
      const isLiked = likeButton.classList.toggle("liked");

      likes += isLiked ? 1 : -1;

      likesLabel.textContent =
        `${likes.toLocaleString("pt-BR")} curtidas`;

      const icon = likeButton.querySelector("i");

      icon.classList.toggle("bx-heart", !isLiked);
      icon.classList.toggle("bxs-heart", isLiked);

      likeButton.setAttribute("aria-pressed", String(isLiked));
    });

    // =========================
    // SALVAR PUBLICAÇÕES
    // =========================
    const saveButton = post.querySelector(".save-button");

    saveButton.addEventListener("click", () => {
      const saved = saveButton.classList.toggle("saved");

      const icon = saveButton.querySelector("i");

      icon.classList.toggle("bx-bookmark", !saved);
      icon.classList.toggle("bxs-bookmark", saved);

      saveButton.setAttribute("aria-pressed", String(saved));
    });

    // =========================
    // COMENTÁRIOS
    // =========================
    const commentsArea = post.querySelector(".comments-area");

    post.querySelectorAll(".comments-button").forEach((button) => {
      button.addEventListener("click", () => {
        commentsArea.classList.toggle("hidden");

        if (!commentsArea.dataset.initialized) {
          commentsArea.innerHTML = `
            <p class="comment">
              <strong>joao</strong> Muito legal! 😍
            </p>
          `;

          commentsArea.dataset.initialized = "true";
        }
      });
    });

    // =========================
    // PUBLICAR COMENTÁRIO
    // =========================
    const commentForm = post.querySelector(".quick-comment");

    commentForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const input = commentForm.querySelector("input");
      const message = input.value.trim();

      if (!message) return;

      const comment = document.createElement("p");
      comment.className = "comment";

      const username = document.createElement("strong");
      username.textContent = "Rainnnnnnnn";

      comment.append(
        username,
        document.createTextNode(` ${message}`)
      );

      commentsArea.appendChild(comment);

      commentsArea.classList.remove("hidden");
      commentsArea.dataset.initialized = "true";

      input.value = "";
    });

    // =========================
    // CURTIR COM DUPLO CLIQUE
    // =========================
    const postImage = post.querySelector(".post-image");

    postImage.addEventListener("dblclick", () => {
      if (!likeButton.classList.contains("liked")) {
        likeButton.click();
      }
    });

  });

  // =========================
  // SEGUIR / DEIXAR DE SEGUIR
  // =========================
  document.querySelectorAll(".follow-button").forEach((button) => {
    button.addEventListener("click", () => {
      const isFollowing =
        button.classList.toggle("following");

      button.textContent =
        isFollowing ? "Seguindo" : "Seguir";

      button.setAttribute(
        "aria-pressed",
        String(isFollowing)
      );
    });
  });

  // =========================
  // CAMPO DE PESQUISA
  // =========================
  const searchInput =
    document.querySelector(".search-box input");

  searchInput.addEventListener("keydown", (event) => {
    if (
      event.key === "Enter" &&
      searchInput.value.trim()
    ) {
      searchInput.blur();

      searchInput.setAttribute(
        "aria-label",
        `Pesquisa: ${searchInput.value.trim()}`
      );
    }
  });

});
