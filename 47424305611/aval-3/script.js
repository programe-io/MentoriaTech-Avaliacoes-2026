// MENU MOBILE

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
    });

    // FECHAR MENU AO CLICAR EM UM LINK

    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", () => {
                nav.classList.remove("active");
                    });
                    });

                    // EFEITO DE ENTRADA AO ROLAR A PÁGINA

                    const sections = document.querySelectorAll(
                        ".history, .track, .cars"
                        );

                        const observer = new IntersectionObserver(
                            (entries) => {
                                    entries.forEach(entry => {
                                                if (entry.isIntersecting) {
                                                                entry.target.classList.add("visible");
                                                                            }
                                                                                    });
                                                                                        },
                                                                                            {
                                                                                                    threshold: 0.15
                                                                                                        }
                                                                                                        );

                                                                                                        sections.forEach(section => {
                                                                                                            observer.observe(section);
                                                                                                            });