
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const topBtn = document.getElementById("topBtn");

// Menu para celular
menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");

        menuBtn.textContent =
                menu.classList.contains("active") ? "✕" : "☰";
                });

                // Fechar menu ao selecionar uma seção
                document.querySelectorAll("#menu a").forEach(link => {
                    link.addEventListener("click", () => {
                            menu.classList.remove("active");
                                    menuBtn.textContent = "☰";
                                        });
                                        });

                                        // Botão voltar ao topo
                                        window.addEventListener("scroll", () => {
                                            topBtn.style.display =
                                                    window.scrollY > 400 ? "block" : "none";
                                                    });

                                                    topBtn.addEventListener("click", () => {
                                                        window.scrollTo({
                                                                top: 0,
                                                                        behavior: "smooth"
                                                                            });
                                                                            });

                                                                            // Animações das seções
                                                                            const observer = new IntersectionObserver(entries => {
                                                                                entries.forEach(entry => {
                                                                                        if (entry.isIntersecting) {
                                                                                                    entry.target.classList.add("show");
                                                                                                                observer.unobserve(entry.target);
                                                                                                                        }
                                                                                                                            });
                                                                                                                            }, {
                                                                                                                                threshold: 0.12
                                                                                                                                });

                                                                                                                                document.querySelectorAll(
                                                                                                                                    ".section, .timeline-item, .legacy-card"
                                                                                                                                    ).forEach(element => {
                                                                                                                                        element.classList.add("reveal");
                                                                                                                                            observer.observe(element);
                                                                                                                                            });

                                                                                                                                            // Verificar imagens que não carregaram
                                                                                                                                            document.querySelectorAll("img").forEach(img => {
                                                                                                                                                img.addEventListener("error", () => {
                                                                                                                                                        img.classList.add("image-failed");
                                                                                                                                                            });
                                                                                                                                                            });
                                                                                                                                                            