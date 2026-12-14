
const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach((botao) => {
  botao.addEventListener("click", () => {

      if (botao.textContent === "♡") {
            botao.textContent = "♥";
                  botao.style.color = "red";
                      } else {
                            botao.textContent = "♡";
                                  botao.style.color = "black";
                                      }

                                        });
                                        });

                                        // Botão de salvar
                                        const botoesSalvar = document.querySelectorAll(".salvar");

                                        botoesSalvar.forEach((botao) => {
                                          botao.addEventListener("click", () => {

                                              if (botao.textContent === "☆") {
                                                    botao.textContent = "★";
                                                        } else {
                                                              botao.textContent = "☆";
                                                                  }

                                                                    });
                                                                    });

                                                                    // Botão de comentar
                                                                    const botoesComentar = document.querySelectorAll(
                                                                      ".acoes button:nth-child(2)"
                                                                      );

                                                                      botoesComentar.forEach((botao) => {
                                                                        botao.addEventListener("click", () => {

                                                                            const comentario = prompt("Digite seu comentário:");

                                                                                if (comentario && comentario.trim() !== "") {
                                                                                      alert("Comentário enviado: " + comentario);
                                                                                          }

                                                                                            });
                                                                                            });
                                                                                            