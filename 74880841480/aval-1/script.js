
const formulario = document.getElementById("contact-form");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

        const nome = document.getElementById("nome").value;
            const feedback = document.getElementById("feedback");

                feedback.textContent = "Obrigado pela mensagem, " + nome + "!";

                    formulario.reset();
                    });
                    