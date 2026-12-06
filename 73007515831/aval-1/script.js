
function toggleMenu() {
    const menu = document.getElementById("menu");
        menu.classList.toggle("active");
        }

        // Atualiza o ano automaticamente
        document.getElementById("year").textContent =
            new Date().getFullYear();

            // Fecha o menu ao clicar em um link
            document.querySelectorAll("#menu a").forEach(link => {
                link.addEventListener("click", () => {
                        document.getElementById("menu")
                                    .classList.remove("active");
                                        });
                                        });
                                        