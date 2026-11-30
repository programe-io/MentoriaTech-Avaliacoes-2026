
// MENU RESPONSIVO

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

        menuBtn.textContent =
                navLinks.classList.contains("active") ? "✕" : "☰";

                });

                // FECHAR MENU AO CLICAR NOS LINKS

                document.querySelectorAll(".nav-links a").forEach(link => {

                    link.addEventListener("click", () => {

                            navLinks.classList.remove("active");
                                    menuBtn.textContent = "☰";

                                        });

                                        });

                                        // FORMULÁRIO DE CONTATO

                                        const contactForm = document.getElementById("contactForm");
                                        const email = document.getElementById("email");
                                        const message = document.getElementById("message");

                                        contactForm.addEventListener("submit", (event) => {

                                            event.preventDefault();

                                                if (!email.checkValidity() || email.value.trim() === "") {

                                                        message.textContent = "Por favor, informe um e-mail válido.";
                                                                message.style.color = "#ff7070";

                                                                        return;

                                                                            }

                                                                                message.textContent =
                                                                                        "Obrigado! Seu interesse foi registrado nesta demonstração.";

                                                                                            message.style.color = "#a78bfa";

                                                                                                contactForm.reset();

                                                                                                });
                                                                                                