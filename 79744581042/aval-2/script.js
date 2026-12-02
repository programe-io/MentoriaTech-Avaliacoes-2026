
// Atualizar o ano automaticamente no rodapé
const rodape = document.querySelector("footer p");

const anoAtual = new Date().getFullYear();

rodape.innerHTML = `&copy; ${anoAtual} - Meu Blog. Todos os direitos reservados.`;

// Rolagem suave ao clicar nos links do menu
const links = document.querySelectorAll('nav a');

links.forEach(function(link) {
    link.addEventListener("click", function(event) {
            const destino = document.querySelector(link.getAttribute("href"));

                    if (destino) {
                                event.preventDefault();

                                            destino.scrollIntoView({
                                                            behavior: "smooth"
                                                                        });
                                                                                }
                                                                                    });
                                                                                    });

                                                                                    console.log("Meu Blog carregado com sucesso!");
                                                                                    