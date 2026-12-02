document.addEventListener("DOMContentLoaded", () => {
        const linksSumario = document.querySelectorAll(".sumario a");

            linksSumario.forEach(link => {
                    link.addEventListener("click", (evento) => {
                                const idDestino = link.getAttribute("href");
                                            const secaoDestino = document.querySelector(idDestino);

                                                        if (secaoDestino) {
                                                                        evento.preventDefault();
                                                                                        secaoDestino.scrollIntoView({ behavior: "smooth" });

                                                                                                        // Destaca suavemente a seção selecionada
                                                                                                                        secaoDestino.style.backgroundColor = "#f0f7ff";
                                                                                                                                        secaoDestino.style.transition = "background-color 0.5s ease";

                                                                                                                                                        setTimeout(() => {
                                                                                                                                                                            secaoDestino.style.backgroundColor = "transparent";
                                                                                                                                                                                            }, 1200);
                                                                                                                                                                                                        }
                                                                                                                                                                                                                });
                                                                                                                                                                                                                    });
                                                                                                                                                                                                                    });
                                                                                                                                                                                                                    
})