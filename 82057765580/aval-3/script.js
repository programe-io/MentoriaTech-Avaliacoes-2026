const themeToggle = document.getElementById("theme-toggle");
const likeBtn = document.querySelector(".like-btn");
const likesCount = document.querySelector(".likes-count");

let count = 12;

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "Modo Claro" : "Modo Escuro";
});

likeBtn.addEventListener("click", () => {
  const isLiked = likeBtn.dataset.liked === "true";

  if (isLiked) {
    count -= 1;
    likeBtn.dataset.liked = "false";
    likeBtn.classList.remove("liked");
    likeBtn.textContent = "♡ Curtir";
  } else {
    count += 1;
    likeBtn.dataset.liked = "true";
    likeBtn.classList.add("liked");
    likeBtn.textContent = "♥ Curtido";
  }

  likesCount.textContent = `${count} ${count === 1 ? "curtida" : "curtidas"}`;
});
