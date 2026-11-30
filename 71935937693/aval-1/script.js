
// FUNÇÃO DO BOTÃO
function mostrarMensagem() {
    const mensagem = document.getElementById("mensagem");

    mensagem.innerHTML =
        "🥊 Nunca desista! No boxe, a disciplina e a determinação fazem o campeão! 🏆";
}

// MENSAGEM NO CONSOLE
console.log("Bem-vindo ao Mundo do Boxe!");

// CARREGAMENTO DO SITE
window.addEventListener("load", function() {
    console.log("Site carregado com sucesso!");
});
