document.addEventListener("DOMContentLoaded", () => {
        const linksSumario = document.querySelectorAll(".sumario a");

            linksSumario.forEach(link => {
                    link.addEventListener("click", (evento) => {
                                const idDestino = link.getAttribute("href");
                                            const secaoDestino = document.querySelector(idDestino);

                                                        if (secaoDestino) {
                                                                        evento.preventDefault();
                                                                                        secaoDestino.scrollIntoView({ behavior: "smooth" });

                                                                                                        secaoDestino.style.backgroundColor = "#f3f4f6";
                                                                                                                        secaoDestino.style.transition = "background-color 0.4s ease";

                                                                                                                                        setTimeout(() => {
                                                                                                                                                            secaoDestino.style.backgroundColor = "transparent";
                                                                                                                                                                            }, 1200);
                                                                                                                                                                                        }
                                                                                                                                                                                                });
                                                                                                                                                                                                    });
                                                                                                                                                                                                    });
                                                                                                                                                                                                    
})