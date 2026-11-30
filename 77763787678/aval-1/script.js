
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Abrir e fechar menu mobile
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

        menuBtn.textContent = navLinks.classList.contains("active")
                ? "✕"
                        : "☰";
                        });

                        // Fechar menu ao clicar em um link
                        document.querySelectorAll(".nav-links a").forEach(link => {
                            link.addEventListener("click", () => {
                                    navLinks.classList.remove("active");
                                            menuBtn.textContent = "☰";
                                                });
                                                });

                                                // Formulário de e-mail
                                                const form = document.getElementById("newsletterForm");
                                                const email = document.getElementById("email");
                                                const message = document.getElementById("message");

                                                form.addEventListener("submit", (event) => {
                                                    event.preventDefault();

                                                        const emailValue = email.value.trim();

                                                            if (!emailValue || !email.checkValidity()) {
                                                                    message.textContent = "Digite um e-mail válido.";
                                                                            return;
                                                                                }

                                                                                    message.textContent =
                                                                                            "Obrigado! Seu interesse foi registrado nesta demonstração.";

                                                                                                message.style.color = "#20d58a";

                                                                                                    form.reset();
                                                                                                    });
                                                                                                    