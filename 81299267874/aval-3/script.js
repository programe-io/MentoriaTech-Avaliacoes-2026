document.addEventListener("DOMContentLoaded", () => {

  // CURTIR PUBLICAÇÕES
  document.querySelectorAll(".like-btn").forEach(button => {

    button.addEventListener("click", () => {

      const post = button.closest(".post");
      const likes = post.querySelector(".likes");
      const isLiked = button.classList.toggle("liked");

      let count = parseInt(
        likes.textContent.replace(/\D/g, "")
      );

      count = isLiked ? count + 1 : count - 1;

      likes.textContent = count.toLocaleString("pt-BR") + " curtidas";

    });

  });


  // SALVAR PUBLICAÇÃO
  document.querySelectorAll(".save-btn").forEach(button => {

    button.addEventListener("click", () => {
      button.classList.toggle("saved");
    });

  });


  // SEGUIR PESSOAS
  document.querySelectorAll(".follow-btn").forEach(button => {

    button.addEventListener("click", () => {

      const following = button.classList.toggle("following");

      button.textContent = following ? "Seguindo" : "Seguir";

    });

  });


  // COMENTÁRIOS
  document.querySelectorAll(".post").forEach(post => {

    const input = post.querySelector(".comment-input");
    const publish = post.querySelector(".publish-comment");
    const comments = post.querySelector(".comments");

    if (!input || !publish || !comments) return;

    function addComment() {

      const message = input.value.trim();

      if (message === "") return;

      const comment = document.createElement("div");

      comment.className = "comment";

      const username = document.createElement("strong");
      username.textContent = "meu_perfil ";

      const text = document.createElement("span");
      text.textContent = message;

      comment.appendChild(username);
      comment.appendChild(text);

      comments.appendChild(comment);

      input.value = "";

    }

    publish.addEventListener("click", addComment);

    input.addEventListener("keydown", event => {

      if (event.key === "Enter") {
        addComment();
      }

    });

  });

});