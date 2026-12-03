
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const mensagem = document.getElementById("mensagem").value;

    document.getElementById("resposta").textContent =
        `Obrigada pela mensagem, ${nome}! 💜`;

    formulario.reset();
});
