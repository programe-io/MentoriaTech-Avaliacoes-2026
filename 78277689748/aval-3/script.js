
// Interação do botão Seguir
const followButton = document.querySelector("button");

followButton.addEventListener("click", () => {
  if (followButton.textContent.trim() === "Seguir") {
    followButton.textContent = "Seguindo";
    followButton.classList.replace("bg-blue-600", "bg-gray-700");
  } else {
    followButton.textContent = "Seguir";
    followButton.classList.replace("bg-gray-700", "bg-blue-600");
  }
});
