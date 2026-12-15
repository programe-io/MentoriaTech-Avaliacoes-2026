JAVASCRIPT


document.addEventListener("DOMContentLoaded", function() {

    // Mensagem de boas-vindas
        console.log("Bem-vindo ao Fornada! 🧁");

            // Seleciona os botões
                const botoes = document.querySelectorAll(".link");

                    // Animação ao passar o mouse
                        botoes.forEach(function(botao) {

                                botao.addEventListener("click", function() {

                                            console.log(
                                                            "Você acessou: " +
                                                                            botao.querySelector("strong").textContent
                                                                                        );

                                                                                                });

                                                                                                    });

                                                                                                    });