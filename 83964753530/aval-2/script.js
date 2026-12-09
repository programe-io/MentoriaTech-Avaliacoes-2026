
// Selecionar os botões
const links = document.querySelectorAll(".link");

// Efeito ao clicar nos botões
links.forEach(function(link) {

    link.addEventListener("click", function() {

            console.log(
                        "Acessando: " + link.textContent.trim()
                                );

                                    });

                                    });


                                    // Animação de entrada
                                    const container = document.querySelector(".container");

                                    container.style.opacity = "0";
                                    container.style.transition = "opacity 1s";

                                    window.addEventListener("load", function() {

                                        container.style.opacity = "1";

                                        });


                                        // Atualizar o rodapé automaticamente
                                        const rodape = document.querySelector(".rodape");

                                        rodape.innerHTML =
                                            "Feito com carinho 🌷 | Laissa © " +
                                                new Date().getFullYear();


                                                // Mensagem no console
                                                console.log("Bem-vinda ao Linktree da Laissa!");
                                                