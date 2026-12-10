
function mensagem() {
    alert("💕 Seja bem-vindo ao mundo da Mônica Rosa! 🌸");
}

const titulo = document.querySelector("header h1");

titulo.addEventListener("click", function() {
    alert("Você ama a cor rosa? 💗");
});

const coracoes = document.querySelector(".coracoes");

coracoes.addEventListener("click", function() {
    coracoes.textContent = "💗💕💖🌸🎀🌷";
});
