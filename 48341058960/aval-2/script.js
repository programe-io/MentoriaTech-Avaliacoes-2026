document.querySelectorAll(".btn-action").forEach((botao) => {
      botao.addEventListener("click", () => {
          botao.classList.toggle("curtido");
              if (botao.textContent.trim() === "Curtir") {
                    botao.textContent = "Curtido";
                        } else if (botao.textContent.trim() === "Curtido") {
                              botao.textContent = "Curtir";
                                  }
                                    });
                                    });

                                    const btnPublicar = document.getElementById("btn-publicar");
                                    if (btnPublicar) {
                                      btnPublicar.addEventListener("click", () => {
                                          alert("Área de nova publicação pronta para envio!");
                                            });
                                            }
})