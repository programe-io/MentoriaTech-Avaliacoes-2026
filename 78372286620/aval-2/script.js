
function abrirMenu() {
    const nav = document.querySelector("nav");
        nav.classList.toggle("ativo");
        }

        // Fechar menu ao clicar em um link
        document.querySelectorAll("nav a").forEach(link => {
            link.addEventListener("click", () => {
                    document.querySelector("nav").classList.remove("ativo");
                        });
                        });

                        // Animação de entrada das seções
                        const observer = new IntersectionObserver((entries) => {
                            entries.forEach(entry => {
                                    if (entry.isIntersecting) {
                                                entry.target.classList.add("aparecer");
                                                        }
                                                            });
                                                            }, { threshold: 0.15 });

                                                            document.querySelectorAll("section").forEach(secao => {
                                                                observer.observe(secao);
                                                                });
                                                                