
document.addEventListener("DOMContentLoaded", () => {

  // CURTIR PUBLICAÇÃO
  document.querySelectorAll(".like-btn").forEach(button => {

    button.addEventListener("click", () => {

      const post = button.closest(".post");
      const likes = post.querySelector(".likes");

      const liked = button.classList.toggle("liked");

      if (liked) {
        button.classList.remove("fa-regular");
        button.classList.add("fa-solid");

        likes.textContent =
          Number(likes.textContent.replace(".", "")) + 1;
      } else {
        button.classList.remove("fa-solid");
        button.classList.add("fa-regular");

        likes.textContent =
          Number(likes.textContent.replace(".", "")) - 1;
      }

    });

  });

  // SALVAR PUBLICAÇÃO
  document.querySelectorAll(".save-btn").forEach(button => {

    button.addEventListener("click", () => {

      const saved = button.classList.toggle("saved");

      button.classList.toggle("fa-regular", !saved);
      button.classList.toggle("fa-solid", saved);

    });

  });

  // PUBLICAR COMENTÁRIO
  document.querySelectorAll(".publish-btn").forEach(button => {

    button.addEventListener("click", () => {

      const post = button.closest(".post");
      const input = post.querySelector(".comment-input");

      if (input.value.trim() === "") return;

      const comment = document.createElement("p");

      comment.className = "text-sm mt-2";
      
      const username = document.createElement("strong");
      username.textContent = "voce ";
      
      comment.appendChild(username);
      comment.appendChild(
        document.createTextNode(input.value)
      );

      const description = post.querySelector(".p-3");

      description.appendChild(comment);

      input.value = "";

    });

  });

  // DUPLO CLIQUE PARA CURTIR
  document.querySelectorAll(".post-image").forEach(image => {

    image.addEventListener("dblclick", () => {

      const post = image.closest(".post");
      const likeButton = post.querySelector(".like-btn");

      if (!likeButton.classList.contains("liked")) {
        likeButton.click();
      }

    });

  });

});
