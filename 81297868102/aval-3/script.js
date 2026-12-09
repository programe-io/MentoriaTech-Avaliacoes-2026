lucide.createIcons();

// Função de curtir publicação
function likePost(button) {

  const icon = button.querySelector("svg");
  const post = button.closest("article");
  const likes = post.querySelector(".likes");

  let quantidade = Number(likes.textContent.replace(".", ""));

  if (button.classList.contains("liked")) {

    button.classList.remove("liked");
    icon.setAttribute("fill", "none");
    icon.style.color = "black";

    quantidade--;

  } else {

    button.classList.add("liked");
    icon.setAttribute("fill", "red");
    icon.style.color = "red";

    quantidade++;

  }

  likes.textContent = quantidade.toLocaleString("pt-BR");
}