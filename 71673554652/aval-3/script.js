
function saibaMais() {
    document.getElementById("sobre").scrollIntoView({
        behavior: "smooth"
    });
}

function enviarMensagem() {

    let nome = document.getElementById("nome").value;

    let resposta = document.getElementById("resposta");

    if (nome.trim() === "") {
        resposta.style.color = "red";
        resposta.innerHTML = "Por favor, digite seu nome!";
    } else {
        resposta.style.color = "green";
        resposta.innerHTML =
            "Olá, " + nome + "! Obrigado por entrar em contato.";
    }

}
