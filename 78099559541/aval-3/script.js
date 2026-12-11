const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
    toast.classList.add("show");
      clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
        }

        document.querySelector(".like").addEventListener("click", (event) => {
          const button = event.currentTarget;
            button.classList.toggle("liked");
              button.textContent = button.classList.contains("liked") ? "♥" : "♡";
                showToast(button.classList.contains("liked") ? "Você curtiu a publicação!" : "Curtida removida.");
                });

                document.querySelector(".comment-focus").addEventListener("click", () => {
                  document.querySelector(".comment-form input").focus();
                  });

                  document.querySelector(".comments-toggle").addEventListener("click", () => {
                    document.querySelector(".comments").classList.toggle("show");
                    });

                    document.querySelector(".comment-form").addEventListener("submit", (event) => {
                      event.preventDefault();
                        const input = event.currentTarget.querySelector("input");
                          const value = input.value.trim();
                            if (!value) return;
                              const comment = document.createElement("p");
                                const username = document.createElement("strong");
                                  username.textContent = "maria.eduarda ";
                                    comment.append(username, document.createTextNode(value));
                                      document.querySelector(".comments").appendChild(comment);
                                        document.querySelector(".comments").classList.add("show");
                                          input.value = "";
                                            showToast("Comentário publicado!");
                                            });


                                            document.querySelectorAll(".story").forEach((story) => {
                                              story.addEventListener("click", () => showToast("Story de " + story.dataset.story));
                                              });

                                              document.querySelector(".save").addEventListener("click", () => showToast("Publicação salva!"));
                                              document.querySelector(".more").addEventListener("click", () => showToast("Mais opções da publicação"));

                                              // FUNÇÃO DE SEGUIR PESSOAS

                                              document.addEventListener("click", function(event) {
                                                const botao = event.target.closest(".follow");

                                                  if (!botao) return;

                                                    const seguindo = botao.classList.toggle("following");

                                                      botao.textContent = seguindo ? "Seguindo" : "Seguir";
                                                      });
                                                      // FUNÇÃO DE SEGUIR PESSOAS

                                                      document.addEventListener("click", function(event) {
                                                        const botao = event.target.closest(".follow");

                                                          if (!botao) return;

                                                            const seguindo = botao.classList.toggle("following");

                                                              botao.textContent = seguindo ? "Seguindo" : "Seguir";
                                                                showToast(seguindo ? "Agora você está seguindo!" : "Você deixou de seguir.");
                                                                });