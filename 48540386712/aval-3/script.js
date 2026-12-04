// Curtir a postagem quando clicar no coração
const coracao = document.querySelector(".bx-heart");

coracao.addEventListener("click", function() {
  coracao.classList.toggle("bxs-heart");
    coracao.classList.toggle("curtido");

      if (coracao.classList.contains("curtido")) {
          alert("Você curtiu a postagem!");
            }
            });

            // Clicar no story abre um aviso
            const stories = document.querySelectorAll("section img");

            stories.forEach(function(story) {
              story.addEventListener("click", function() {
                  alert("Abrindo story de " + story.alt);
                    });
                    });

                    // Clicar no menu
                    const menu = document.querySelector(".bx-menu");
                    menu.addEventListener("click", function() {
                      alert("Menu clicado!");
                      });