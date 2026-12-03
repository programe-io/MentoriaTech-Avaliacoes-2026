
// Mensagem ao clicar nos links do menu
document.addEventListener("DOMContentLoaded", function() {

    console.log("Meu Blog carregado com sucesso!");

        // Seleciona todos os links do menu
            const links = document.querySelectorAll("nav a");

                links.forEach(function(link) {
                        link.addEventListener("click", function() {
                                    console.log("Você clicou em: " + link.textContent);
                                            });
                                                });

                                                });
                                                