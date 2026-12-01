
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function(event) {
            const destino = document.querySelector(
                        link.getAttribute("href")
                                );

                                        if (destino) {
                                                    event.preventDefault();

                                                                destino.scrollIntoView({
                                                                                behavior: "smooth"
                                                                                            });
                                                                                                    }
                                                                                                        });
                                                                                                        });
                                                                                                        