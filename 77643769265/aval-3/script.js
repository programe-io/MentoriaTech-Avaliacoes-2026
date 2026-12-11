
// Interações simples do clone do Instagram

// Curtir e descurtir publicações
document.querySelectorAll(".like-button").forEach((button) => {
  button.addEventListener("click", () => {
    const post = button.closest(".post");
    const likesText = post.querySelector(".likes");
    const currentLikes = Number(likesText.textContent.replace(/[^0-9]/g, ""));
    const liked = button.classList.toggle("liked");

    const newLikes = liked ? currentLikes + 1 : currentLikes - 1;
    likesText.textContent = newLikes.toLocaleString("pt-BR") + " curtidas";

    const icon = button.querySelector("i");
    icon.classList.toggle("bx-heart", !liked);
    icon.classList.toggle("bxs-heart", liked);
  });
});

// Salvar e remover dos salvos
document.querySelectorAll(".save-button").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.classList.toggle("saved");
    const icon = button.querySelector("i");
    icon.classList.toggle("bx-bookmark", !saved);
    icon.classList.toggle("bxs-bookmark", saved);
  });
});

// Abrir/fechar comentários e enviar um comentário de demonstração
document.querySelectorAll(".comments-button").forEach((button) => {
  button.addEventListener("click", () => {
    const post = button.closest(".post");
    const area = post.querySelector(".comments-area");
    area.classList.toggle("hidden");

    if (area.dataset.created !== "true") {
      area.innerHTML = `
        <p class="comment"><strong>joao</strong> Muito legal! 😍</p>
        <form class="comment-form flex gap-2 mt-2">
          <input class="comment-input flex-1 border border-gray-200 rounded px-2 py-1"
                 type="text" placeholder="Adicione um comentário..." required>
          <button class="text-blue-500 font-semibold" type="submit">Enviar</button>
        </form>
      `;
      area.dataset.created = "true";

      area.querySelector(".comment-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const input = area.querySelector(".comment-input");
        const text = input.value.trim();

        if (text !== "") {
          const comment = document.createElement("p");
          comment.className = "comment";
          const username = document.createElement("strong");
          username.textContent = "voce ";
          comment.appendChild(username);
          comment.appendChild(document.createTextNode(text));
          area.insertBefore(comment, area.querySelector(".comment-form"));
          input.value = "";
        }
      });
    }
  });
});

// Botão seguir/deixar de seguir
document.querySelectorAll(".follow-button").forEach((button) => {
  button.addEventListener("click", () => {
    const following = button.classList.toggle("following");
    button.textContent = following ? "Seguindo" : "Seguir";
  });
});
