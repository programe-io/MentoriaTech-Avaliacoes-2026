const newPostSection = document.querySelector(".new-post");
const publishButton = newPostSection.querySelector("button");
const mainFeed = document.querySelector("main");

function attachLikeEvent(button) {
  let likes = 0;
  let liked = false;

  button.addEventListener("click", () => {
    liked = !liked;
    likes += liked ? 1 : -1;
    button.textContent = liked ? `Curtido (${likes})` : "Curtir";
  });
}

document.querySelectorAll(".post").forEach((post) => {
  const actions = post.querySelectorAll(".post-actions button");
  if (actions[0]) {
    attachLikeEvent(actions[0]);
  }
});

publishButton.addEventListener("click", () => {
  const text = prompt("Escreva sua publicação para o Mini Feed:");
  if (!text || !text.trim()) return;

  const userName =
    newPostSection.querySelector(".user-info strong")?.textContent || "Usuário";
  const avatarLetter =
    newPostSection.querySelector(".avatar")?.textContent || "U";

  const article = document.createElement("article");
  article.className = "post";
  article.innerHTML = `
    <div class="post-header">
      <div class="avatar">${avatarLetter}</div>
      <div class="user-info">
        <strong>${userName}</strong>
        <span>Agora mesmo</span>
      </div>
    </div>
    <p class="post-text"></p>
    <div class="post-actions">
      <button type="button">Curtir</button>
      <button type="button">Comentar</button>
    </div>
  `;

  article.querySelector(".post-text").textContent = text.trim();
  attachLikeEvent(article.querySelector(".post-actions button"));

  newPostSection.insertAdjacentElement("afterend", article);
});
