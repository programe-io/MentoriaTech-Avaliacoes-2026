
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Meu Blog!");
    });

    // Selecionar todos os links "Leia mais"
    const links = document.querySelectorAll(".post a");

    links.forEach(function(link) {
        link.addEventListener("click", function(event) {
                event.preventDefault();

                        alert("Você clicou para ler mais sobre este artigo!");
                            });
                            });

                            // Mensagem ao clicar no menu
                            const menuLinks = document.querySelectorAll("nav a");

                            menuLinks.forEach(function(link) {
                                link.addEventListener("click", function() {
                                        console.log("Você clicou em: " + link.textContent);
                                            });
                                            });

                                            // Alterar a cor do cabeçalho
                                            const cabecalho = document.querySelector("header");

                                            cabecalho.addEventListener("click", function() {
                                                cabecalho.style.backgroundColor = "#4527a0";
                                                });

                                                // Mostrar a data atual no console
                                                const dataAtual = new Date();

                                                console.log("Data atual: " + dataAtual.toLocaleDateString("pt-BR"));
                                                