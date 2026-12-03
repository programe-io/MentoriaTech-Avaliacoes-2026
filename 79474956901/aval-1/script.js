
// Mensagem de boas-vindas
window.addEventListener("load", function() {
    console.log("Bem-vindo ao Meu Blog!");
    });

    // Mostrar mensagem ao clicar no menu
    const links = document.querySelectorAll("nav a");

    links.forEach(function(link) {
        link.addEventListener("click", function(event) {
                event.preventDefault();
                        alert("Você clicou em: " + link.textContent);
                            });
                            });

                            // Alterar a cor do cabeçalho
                            const header = document.querySelector("header");

                            header.addEventListener("click", function() {
                                header.style.backgroundColor =
                                        header.style.backgroundColor === "rgb(23, 105, 170)"
                                                ? "#333333"
                                                        : "#1769aa";
                                                        });

                                                        // Botão para mostrar a data
                                                        const botao = document.createElement("button");

                                                        botao.textContent = "Mostrar data";
                                                        botao.style.padding = "10px";
                                                        botao.style.margin = "15px";
                                                        botao.style.cursor = "pointer";

                                                        document.querySelector("footer").appendChild(botao);

                                                        botao.addEventListener("click", function() {
                                                            alert("Hoje é: " + new Date().toLocaleDateString("pt-BR"));
                                                            });
                                                            