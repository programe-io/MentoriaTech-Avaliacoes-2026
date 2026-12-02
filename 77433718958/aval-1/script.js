
// Capturando o formulário
const formulario = document.getElementById("formContato");

// Capturando o elemento de resposta
const resposta = document.getElementById("resposta");

// Evento de envio do formulário
formulario.addEventListener("submit", function(event) {

    // Impede o recarregamento da página
    event.preventDefault();

    // Capturando os valores
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    // Verificando os campos
    if (
        nome.trim() === "" ||
        email.trim() === "" ||
        mensagem.trim() === ""
    ) {
        resposta.textContent = "Preencha todos os campos!";
        return;
    }

    // Exibindo mensagem de sucesso
    resposta.textContent =
        "Obrigado, " + nome + "! Sua mensagem foi recebida.";

    // Limpando o formulário
    formulario.reset();

});
