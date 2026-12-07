
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

        const email = document.getElementById("email").value;

            const mensagem = document.getElementById("mensagem");

                if (email.trim() === "") {

                        mensagem.textContent = "Digite um e-mail válido.";

                                return;
                                    }

                                        mensagem.textContent =
                                                "Obrigado! Seu e-mail foi recebido nesta demonstração.";

                                                    formulario.reset();

                                                    });
                                                    