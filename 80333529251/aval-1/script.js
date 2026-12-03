
// Interação do botão Curtir
document.querySelectorAll(".like-button").forEach((button) => {
  button.addEventListener("click", () => {
      button.classList.toggle("liked");

          const icon = button.querySelector("i");
              const liked = button.classList.contains("liked");

                  icon.classList.toggle("bx-heart", !liked);
                      icon.classList.toggle("bxs-heart", liked);
                          button.setAttribute("aria-label", liked ? "Descurtir" : "Curtir");
                            });
                            });
                            