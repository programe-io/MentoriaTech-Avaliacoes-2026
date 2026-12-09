
const botao = document.getElementById("botao");

const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function() {

    mensagem.textContent =
            "🎮 Sua aventura começou! Explore os jogos e divirta-se!";

                document.getElementById("jogos").scrollIntoView({
                        behavior: "smooth"
                            });

                                botao.textContent = "Aventura iniciada!";
                                });
                                