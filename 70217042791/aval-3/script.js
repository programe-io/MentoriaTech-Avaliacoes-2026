v
const formulario = document.getElementById("formulario");
const resposta = document.getElementById("resposta");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || email === "" || mensagem === "") {
        resposta.textContent = "Por favor, preencha todos os campos.";
        return;
    }

    resposta.textContent =
        "Olá, " + nome + "! Sua mensagem foi recebida. Obrigado pelo contato! 💚";

    formulario.reset();
});
