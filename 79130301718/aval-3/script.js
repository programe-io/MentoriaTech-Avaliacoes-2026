// Sistema de curtidas
document.querySelectorAll(".post").forEach(post => {
  const likeButton = post.querySelector(".like");
  const likesText = post.querySelector(".likes");

  let likes = parseInt(likesText.textContent);
  let liked = false;

  likeButton.addEventListener("click", () => {
    liked = !liked;

    if (liked) {
      likes++;
      likeButton.textContent = "♥️";
      likeButton.classList.add("active");
    } else {
      likes--;
      likeButton.textContent = "♡";
      likeButton.classList.remove("active");
    }

    likesText.textContent = likes + " curtidas";
  });
});

// Sistema de comentários
document.querySelectorAll(".comment-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();

    const input = form.querySelector("input");
    const text = input.value.trim();

    if (text === "") return;

    const comment = document.createElement("p");
    const username = document.createElement("strong");

    username.textContent = "Você ";
    comment.appendChild(username);
    comment.appendChild(document.createTextNode(text));

    form.parentElement.insertBefore(comment, form);

    input.value = "";
  });
});

// Botão de seguir
document.querySelectorAll(".follow").forEach(button => {
  button.addEventListener("click", () => {
    if (button.textContent === "Seguir") {
      button.textContent = "Seguindo";
      button.style.color = "#888";
    } else {
      button.textContent = "Seguir";
      button.style.color = "#0095f6";
    }
  });
});

// Botão de salvar
document.querySelectorAll(".save").forEach(button => {
  button.addEventListener("click", () => {
    button.textContent =
      button.textContent === "♧" ? "▣" : "♧";
  });
});