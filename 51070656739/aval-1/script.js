// Aguarda o carregamento completo do HTML
document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Funcionalidade de Curtir (Like)
  const likeBtn = document.querySelector(".bx-heart");
  const likesCountEl = document.querySelector(".post-likes") || document.querySelector("article p.font-bold");
  let isLiked = false;
  let likesCount = 1240;

  if (likeBtn && likesCountEl) {
    likeBtn.parentElement.addEventListener("click", () => {
      isLiked = !isLiked;

      if (isLiked) {
        likeBtn.classList.replace("bx-heart", "bxs-heart");
        likeBtn.classList.add("text-red-500");
        likeBtn.style.color = "#ef4444";
        likesCount++;
      } else {
        likeBtn.classList.replace("bxs-heart", "bx-heart");
        likeBtn.classList.remove("text-red-500");
        likeBtn.style.color = "";
        likesCount--;
      }

      likesCountEl.textContent = `${likesCount.toLocaleString("pt-BR")} curtidas`;
    });
  }

  // 2. Funcionalidade de Salvar Postagem (Bookmark)
  const bookmarkBtn = document.querySelector(".bx-bookmark");
  let isSaved = false;

  if (bookmarkBtn) {
    bookmarkBtn.parentElement.addEventListener("click", () => {
      isSaved = !isSaved;

      if (isSaved) {
        bookmarkBtn.classList.replace("bx-bookmark", "bxs-bookmark");
      } else {
        bookmarkBtn.classList.replace("bxs-bookmark", "bx-bookmark");
      }
    });
  }

  // 3. Funcionalidade de Seguir Sugestões na Barra Lateral
  const followButtons = document.querySelectorAll("aside button");

  followButtons.forEach((btn) => {
    if (btn.textContent.trim() === "Seguir") {
      btn.addEventListener("click", () => {
        if (btn.textContent.trim() === "Seguir") {
          btn.textContent = "Seguindo";
          btn.style.color = "#6b7280";
        } else {
          btn.textContent = "Seguir";
          btn.style.color = "#3b82f6";
        }
      });
    }
  });

  // 4. Funcionalidade do Botão de Menu Mobile (Alternar classe hidden)
  const mobileMenuBtn = document.querySelector(".bx-menu")?.parentElement;
  const mobileNav = document.querySelector("nav");

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("hidden");
    });
  }

  // 5. Duplo clique na foto da postagem para curtir (igual ao Instagram)
  const postImage = document.querySelector("article img[alt*='Setup']") || document.querySelector(".post-image");

  if (postImage && likeBtn) {
    postImage.addEventListener("dblclick", () => {
      if (!isLiked) {
        likeBtn.parentElement.click();
      }
    });
  }
});
