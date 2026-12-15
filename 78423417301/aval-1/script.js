// Pegamos todos os posts
const posts = document.querySelectorAll(".post");

posts.forEach(post => {
  // Criamos o botão
    const botao = document.createElement("button");
      botao.textContent = "Mostrar / Ocultar texto";
        botao.style.marginTop = "12px";

          // Pegamos o parágrafo com o conteúdo
            const conteudo = post.querySelector("p:nth-child(3)");

              // Ação ao clicar
                botao.addEventListener("click", () => {
                    if (conteudo.style.display === "none") {
                          conteudo.style.display = "block";
                              } else {
                                    conteudo.style.display = "none";Raylanne de oliveira da silva
                                        }
                                          });

                                            post.appendChild(botao);
                                            });
