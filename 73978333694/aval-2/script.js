
const botaoExplorar = document.querySelector(".btn");
const botoesComprar = document.querySelectorAll(".buy");

// Botão explorar jogos
botaoExplorar.addEventListener("click", function() {
    document.querySelector(".titulo").scrollIntoView({
            behavior: "smooth"
                });
                });

                // Botões comprar
                botoesComprar.forEach(function(botao) {
                    botao.addEventListener("click", function() {
                            const nomeJogo = this.parentElement.querySelector("h2").textContent;

                                    alert("Você selecionou o jogo: " + nomeJogo);
                                        });
                                        });
                                        