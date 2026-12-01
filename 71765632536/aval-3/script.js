const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    if (nome.trim() === "" || email.trim() === "") {
        document.getElementById("mensagem").textContent =
            "Por favor, preencha todos os campos.";
        return;$0 \}

    document.getElementById("mensagem").textContent =
        "Obrigado, " + nome + "! Sua solicitação foi recebida.";

    formulario.reset();
\});$0