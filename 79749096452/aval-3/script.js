
function mostrar(id) {
  const elemento = document.getElementById(id);

    if (elemento.style.display === "block") {
        elemento.style.display = "none";
          } else {
              elemento.style.display = "block";
                }
                }

                // Sistema de pesquisa de jogos
                const busca = document.getElementById("busca");
                const jogos = document.querySelectorAll(".game");

                busca.addEventListener("input", function() {
                  const pesquisa = busca.value.toLowerCase();

                    jogos.forEach(function(jogo) {
                        const nome = jogo.querySelector("h3")
                              .textContent.toLowerCase();

                                  jogo.style.display = nome.includes(pesquisa)
                                        ? "block"
                                              : "none";
                                                });
                                                });

                                                console.log("GAMERS HUB iniciado!");
                                                