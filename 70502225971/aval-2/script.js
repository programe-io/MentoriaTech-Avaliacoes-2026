
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;

    document.getElementById("mensagem").textContent =
        "Obrigado, " + nome + "! Seu interesse foi registrado.";

    formulario.reset();
});
