
// Mensagem ao carregar o site
document.addEventListener("DOMContentLoaded", function() {

    console.log("Meu Blog foi carregado com sucesso!");

        // Seleciona os links do menu
            const links = document.querySelectorAll("nav a");

                links.forEach(function(link) {

                        link.addEventListener("click", function() {
                                    console.log("Você clicou em: " + link.textContent);
                                            });

                                                });

                                                    // Mensagem de boas-vindas
                                                        alert("Bem-vindo ao Meu Blog!");

                                                        });
                                                        