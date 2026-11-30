
// FUNÇÃO DO BOTÃO
function mostrarMensagem() {
    const mensagem = document.getElementById("mensagem");

    mensagem.innerHTML =
        "🏆 Parabéns, Renan! Você é o orgulho da sala! Sua inteligência não tem limites! 🧠";

}

// MENSAGEM NO CONSOLE
console.log("Bem-vindo ao site do Renan!");

// CARREGAMENTO DO SITE
window.addEventListener("load", function() {
    console.log("Site carregado com sucesso!");
});
