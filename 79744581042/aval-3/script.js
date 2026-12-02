
// Selecionar os stories
const stories = document.querySelectorAll(".story");

// Adicionar interação aos stories
stories.forEach((story) => {
    story.addEventListener("click", () => {
            const nome = story.querySelector("span");

                    if (nome) {
                                alert("Você selecionou o story de " + nome.textContent);
                                        }
                                            });
                                            });

                                            // Botão do menu
                                            const menu = document.querySelector("header button");

                                            menu.addEventListener("click", () => {
                                                alert("Menu do Instagram");
                                                });

                                                // Curtir publicação
                                                const curtidas = document.querySelectorAll(".curtir");

                                                curtidas.forEach((botao) => {
                                                    botao.addEventListener("click", () => {
                                                            botao.classList.toggle("curtido");

                                                                    if (botao.classList.contains("curtido")) {
                                                                                botao.textContent = "❤️ Curtido";
                                                                                        } else {
                                                                                                    botao.textContent = "🤍 Curtir";
                                                                                                            }
                                                                                                                });
                                                                                                                });
                                                                                                                