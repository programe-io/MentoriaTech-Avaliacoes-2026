document.addEventListener("DOMContentLoaded", () => {
  const postCards = document.querySelectorAll(".post-card");

  postCards.forEach((card) => {
    const likeBtn = card.querySelector(".like-btn");
    const heartIcon = likeBtn.querySelector("i");
    const likesText = card.querySelector(".likes-text");
    const postImage = card.querySelector(".post-image");
    const saveBtn = card.querySelector(".save-btn");
    const saveIcon = saveBtn.querySelector("i");
    const commentBtn = card.querySelector(".comment-btn");

    let isLiked = false;
    let isSaved = false;

    // 1. Função para Curtir / Descurtir
    const toggleLike = (forceLike = false) => {
      if (forceLike && isLiked) return;
      isLiked = !isLiked;

      if (isLiked) {
        heartIcon.classList.remove("bx-heart");
        heartIcon.classList.add("bxs-heart", "liked");
        likesText.textContent = "Curtido por você e mil e poucas pessoas";
      } else {
        heartIcon.classList.remove("bxs-heart", "liked");
        heartIcon.classList.add("bx-heart");
        likesText.textContent = "mil e poucas curtidas";
      }
    };

    likeBtn.addEventListener("click", () => toggleLike());
    postImage.addEventListener("dblclick", () => toggleLike(true));

    // 2. Função para Favoritar (Bookmark)
    saveBtn.addEventListener("click", () => {
      isSaved = !isSaved;
      if (isSaved) {
        saveIcon.classList.remove("bx-bookmark");
        saveIcon.classList.add("bxs-bookmark");
      } else {
        saveIcon.classList.remove("bxs-bookmark");
        saveIcon.classList.add("bx-bookmark");
      }
    });

    // 3. Simulação de Comentário rápido
    if (commentBtn) {
      commentBtn.addEventListener("click", () => {
        const comment = prompt("Escreva um comentário para frojo_dev:");
        if (comment && comment.trim() !== "") {
          const newComment = document.createElement("p");
          newComment.className = "post-caption";
          newComment.style.marginTop = "4px";
          newComment.innerHTML = `<span class="caption-user">você</span> <span class="caption-text">${comment}</span>`;
          card.querySelector(".post-body").insertBefore(
            newComment,
            card.querySelector(".view-comments-btn")
          );
        }
      });
    }
  });

  // 4. Botões "Seguir" na Barra Lateral
  const followButtons = document.querySelectorAll(".follow-btn");
  followButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.textContent.trim() === "Seguir") {
        btn.textContent = "Seguindo";
        btn.classList.add("following");
      } else {
        btn.textContent = "Seguir";
        btn.classList.remove("following");
      }
    });
  });

  // 5. Filtro de Pesquisa em tempo real (Desktop)
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase();
      postCards.forEach((card) => {
        const content = card.textContent.toLowerCase();
        card.style.display = content.includes(term) ? "block" : "none";
      });
    });
  }
});