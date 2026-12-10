function mostrarMensagem() {
    alert("Bem-vindo à AMNENSE! Vamos inovar juntos.");
\}

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    document.getElementById("resposta").textContent =
        "Obrigado, " + nome +
        "! Sua mensagem foi preenchida com sucesso.";

    console.log("Nome:", nome);
    console.log("Email:", email);
    console.log("Mensagem:", mensagem);

    formulario.reset();
\});

$0