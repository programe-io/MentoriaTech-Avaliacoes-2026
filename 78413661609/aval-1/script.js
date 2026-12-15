
// Função do botão Saiba Mais

function mostrarMensagem() {
    alert("Seja bem-vindo ao nosso projeto de Desenvolvimento Web!");
}

// Função do formulário de contato

function enviarMensagem() {

    const nome = document.getElementById("nome").value;
    const resultado = document.getElementById("resultado");

    if (nome.trim() === "") {

        resultado.textContent = "Por favor, digite seu nome.";

        resultado.style.color = "red";

    } else {

        resultado.textContent = "Olá, " + nome +
        "! Sua mensagem foi recebida com sucesso.";

        resultado.style.color = "green";

        document.getElementById("nome").value = "";
    }
}
