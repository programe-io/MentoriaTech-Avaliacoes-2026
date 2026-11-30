
// Formulário de cadastro
const form = document.getElementById("newsletterForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

    const email = document.getElementById("email").value;
      const mensagem = document.getElementById("mensagem");

        if (email.trim() !== "") {
            mensagem.textContent =
                  "Cadastro realizado com sucesso! ⚽";

                      mensagem.style.color = "#00e676";

                          form.reset();
                            }
                            });

                            // Efeito de navegação
                            document.querySelectorAll("nav a").forEach(link => {
                              link.addEventListener("click", function() {
                                  console.log("Você acessou: " + this.textContent);
                                    });
                                    });

                                    // Animação dos cards
                                    const cards = document.querySelectorAll(".sport, .news-card");

                                    cards.forEach(card => {
                                      card.addEventListener("mouseenter", () => {
                                          card.style.transition = "0.3s";
                                            });
                                            });
                                            