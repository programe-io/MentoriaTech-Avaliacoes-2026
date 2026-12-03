
function mostrarMensagem() {
    alert("Olá! Seja muito bem-vindo(a) ao meu blog! 💗");
}

function enviarMensagem() {
    let nome = prompt("Qual é o seu nome?");

    if (nome) {
        alert("Obrigada pela visita, " + nome + "! Volte sempre! 🌷");
    } else {
        alert("Espero que tenha gostado do meu blog! 💕");
    }
}
