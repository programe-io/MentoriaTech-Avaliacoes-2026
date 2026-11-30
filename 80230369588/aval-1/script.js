// ================================
// MENU MOBILE
// ================================

const menuButton = document.getElementById("menu-btn");
const nav = document.querySelector(".navbar nav");

menuButton.addEventListener("click", () => {
    nav.classList.toggle("mobile-active");
    });


    // ================================
    // FECHAR MENU AO CLICAR
    // ================================

    const links = document.querySelectorAll(".navbar nav a");

    links.forEach(link => {

        link.addEventListener("click", () => {

                nav.classList.remove("mobile-active");

                    });

                    });


                    // ================================
                    // MODAL DAS TÉCNICAS
                    // ================================

                    const modal = document.getElementById("modal");

                    const modalTitle = document.getElementById("modal-title");

                    const modalText = document.getElementById("modal-text");

                    const closeModal = document.getElementById("close-modal");

                    const buttons = document.querySelectorAll(".learn-more");


                    buttons.forEach(button => {

                        button.addEventListener("click", () => {

                                const title = button.dataset.title;

                                        const text = button.dataset.text;

                                                modalTitle.textContent = title;

                                                        modalText.textContent = text;

                                                                modal.classList.add("active");

                                                                    });

                                                                    });


                                                                    // ================================
                                                                    // FECHAR MODAL
                                                                    // ================================

                                                                    closeModal.addEventListener("click", () => {

                                                                        modal.classList.remove("active");

                                                                        });


                                                                        modal.addEventListener("click", (event) => {

                                                                            if (event.target === modal) {

                                                                                    modal.classList.remove("active");

                                                                                        }

                                                                                        });


                                                                                        document.addEventListener("keydown", (event) => {

                                                                                            if (event.key === "Escape") {

                                                                                                    modal.classList.remove("active");

                                                                                                        }

                                                                                                        });


                                                                                                        // ================================
                                                                                                        // ANIMAÇÃO AO ENTRAR NA TELA
                                                                                                        // ================================

                                                                                                        const elements = document.querySelectorAll(
                                                                                                            ".card, .fact, .values-grid > div, .belt"
                                                                                                            );


                                                                                                            const observer = new IntersectionObserver(
                                                                                                                (entries) => {

                                                                                                                        entries.forEach(entry => {

                                                                                                                                    if (entry.isIntersecting) {

                                                                                                                                                    entry.target.style.opacity = "1";

                                                                                                                                                                    entry.target.style.transform =
                                                                                                                                                                                        "translateY(0)";

                                                                                                                                                                                                    }

                                                                                                                                                                                                            });

                                                                                                                                                                                                                },
                                                                                                                                                                                                                    {
                                                                                                                                                                                                                            threshold: 0.15
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                );


                                                                                                                                                                                                                                elements.forEach(element => {

                                                                                                                                                                                                                                    element.style.opacity = "0";

                                                                                                                                                                                                                                        element.style.transform =
                                                                                                                                                                                                                                                "translateY(30px)";

                                                                                                                                                                                                                                                    element.style.transition =
                                                                                                                                                                                                                                                            "opacity 0.6s ease, transform 0.6s ease";

                                                                                                                                                                                                                                                                observer.observe(element);

                                                                                                                                                                                                                                                                });