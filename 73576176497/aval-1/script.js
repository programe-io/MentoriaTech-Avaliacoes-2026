document.addEventListener("DOMContentLoaded", () => {
      const form = document.getElementById("pedido-form");
        const statusMsg = document.getElementById("status-msg");
          let timeoutId;

            if (!form || !statusMsg) return;

              form.addEventListener("submit", (event) => {
                  event.preventDefault();

                      const nome = form.nome.value.trim();
                          const pedido = form.pedido.value.trim();

                              if (!nome || !pedido) {
                                    statusMsg.style.color = "#b42318";
                                          statusMsg.textContent = "Por favor, preencha seu nome e o pedido.";
                                                return;
                                                    }

                                                        statusMsg.style.color = "var(--success, #1f6e3a)";
                                                            statusMsg.textContent = `Pedido registrado para ${nome}! Já vamos preparar: "${pedido}".`;

                                                                form.reset();

                                                                    clearTimeout(timeoutId);
                                                                        timeoutId = setTimeout(() => {
                                                                              statusMsg.textContent = "";
                                                                                  }, 6000);
                                                                                    });
                                                                                    });
                                                                                    
})