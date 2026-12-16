
const botao = document.getElementById("botao");

botao.addEventListener("click", function() {
    alert("Seja bem-vindo ao Meu Blog de Games!");
    });

    // Rolagem suave ao clicar no menu
    document.querySelectorAll("nav a").forEach(link => {
        link.addEventListener("click", function(event) {
                const destino = document.querySelector(
                            this.getAttribute("href")
                                    );

                                            if (destino) {
                                                        event.preventDefault();

                                                                    destino.scrollIntoView({
                                                                                    behavior: "smooth"
                                                                                                });
                                                                                                        }
                                                                                                            });
                                                                                                            });
                                                                                                            