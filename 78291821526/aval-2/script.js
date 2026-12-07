
document.addEventListener("DOMContentLoaded", function () {

  // Selecionar os elementos
    const container = document.querySelector(".container");
      const foto = document.querySelector(".profile");
        const titulo = document.querySelector("h1");
          const botoes = document.querySelectorAll(".links a");

            // Animação de entrada
              if (container) {
                  container.style.opacity = "0";
                      container.style.transform = "translateY(20px)";
                          container.style.transition = "opacity 0.8s, transform 0.8s";

                              setTimeout(() => {
                                    container.style.opacity = "1";
                                          container.style.transform = "translateY(0)";
                                              }, 100);
                                                }

                                                  // Efeito na foto
                                                    if (foto) {
                                                        foto.addEventListener("click", function () {
                                                              foto.style.transform = "scale(1.08)";

                                                                    setTimeout(() => {
                                                                            foto.style.transform = "scale(1)";
                                                                                  }, 250);
                                                                                      });

                                                                                          foto.style.transition = "transform 0.3s";
                                                                                            }

                                                                                              // Efeito nos botões
                                                                                                botoes.forEach((botao) => {
                                                                                                    botao.addEventListener("click", function () {
                                                                                                          botao.style.opacity = "0.7";

                                                                                                                setTimeout(() => {
                                                                                                                        botao.style.opacity = "1";
                                                                                                                              }, 200);
                                                                                                                                  });
                                                                                                                                    });

                                                                                                                                      // Mensagem no console
                                                                                                                                        console.log("Linktree da Gerliene carregado com sucesso! 💗");

                                                                                                                                        });
                                                                                                                                        