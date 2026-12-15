document.addEventListener("DOMContentLoaded", () => {
      const itensSumario = document.querySelectorAll("#lista-sumario li");
        const statusTexto = document.getElementById("status-leitura");

          itensSumario.forEach((item) => {
              item.addEventListener("click", (evento) => {
                    evento.preventDefault();
                          item.classList.toggle("lido");

                                const total = itensSumario.length;
                                      const concluidos = document.querySelectorAll("#lista-sumario li.lido").length;

                                            statusTexto.textContent = `Progresso: ${concluidos} de ${total} tópicos concluídos.`;
                                                });
                                                  });
                                                  });
                                                  
})