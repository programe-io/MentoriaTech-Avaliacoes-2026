
// Selecionar o botão do menu
const menu = document.querySelector(".menu");

// Mostrar mensagem ao clicar no menu
menu.addEventListener("click", function() {
    alert("Menu do Instagram");
    });

    // Selecionar os stories
    const stories = document.querySelectorAll(".story");

    // Clicar nos stories
    stories.forEach(function(story) {
        story.addEventListener("click", function() {
                const nome = story.querySelector("span").textContent;

                        alert("Você clicou no story de " + nome);
                            });
                            });

                            // Curtir postagem
                            const curtida = document.querySelector(".curtir");

                            if (curtida) {
                                curtida.addEventListener("click", function() {
                                        curtida.classList.toggle("ativo");

                                                if (curtida.classList.contains("ativo")) {
                                                            curtida.style.color = "red";
                                                                    } else {
                                                                                curtida.style.color = "black";
                                                                                        }
                                                                                            });
                                                                                            }
                                                                                            