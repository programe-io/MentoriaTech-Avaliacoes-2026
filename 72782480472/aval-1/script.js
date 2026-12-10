const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    const resultado = document.getElementById("resultado");

    resultado.textContent =
        "Obrigado, " + nome +
        "! Seu contato foi registrado nesta demonstração.";

    console.log("Nome:", nome);
    console.log("Email:", email);
    console.log("Mensagem:", mensagem);

    formulario.reset();
\});

// Efeito de boas-vindas
window.addEventListener("load", function() {
    console.log("Bem-vindo à NEXUS TECNOLOGIA!");
\});$0