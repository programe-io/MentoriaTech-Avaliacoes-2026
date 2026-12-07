// Mudar tema claro / escuro
document.getElementById("botaoTema").addEventListener("click", function() {
  document.body.classList.toggle("escuro");
  });

  // Filtrar mentores por área
  function filtrar(categoria) {
    let mentores = document.querySelectorAll(".mentor");
      mentores.forEach(function(m) {
          if (categoria === "todos" || m.classList.contains(categoria)) {
                m.style.display = "block";
                    } else {
                          m.style.display = "none";
                              }
                                });
                                }

                                // Agendar mentoria
                                function agendar(nomeMentor) {
                                  alert("Mentoria com " + nomeMentor + " solicitada com sucesso! ✅\nTe chamaremos no WhatsApp para confirmar o horário.");
                                  }

                                  // Enviar formulário
                                  document.getElementById("botaoEnviar").addEventListener("click", function() {
                                    let nome = document.getElementById("nome").value;
                                      let area = document.getElementById("area").value;
                                        let mensagem = document.getElementById("mensagem");

                                          if (nome === "") {
                                              mensagem.textContent = "Por favor, digite seu nome!";
                                                  mensagem.style.color = "red";
                                                    } else {
                                                        mensagem.textContent = "Obrigado, " + nome + "! Sua solicitação de mentoria em " + area + " foi enviada. 🚀";
                                                            mensagem.style.color = "green";
                                                              }
                                                              });