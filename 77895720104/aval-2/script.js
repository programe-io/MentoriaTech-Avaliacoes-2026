
// 🎀 POPPY PLAYTIME - SITE INTERATIVO

const personagens = [
    "💙 Huggy Wuggy",
    "💗 Kissy Missy",
    "🎀 Poppy",
    "💜 CatNap",
    "💖 Mommy Long Legs"
];

const mensagens = [
    "Huggy Wuggy está observando você!",
    "Não confie nos brinquedos...",
    "A fábrica esconde muitos segredos!",
    "Cuidado! CatNap está chegando!",
    "Poppy está esperando por você!",
    "Você ouviu esse barulho?"
];

// ENTRAR NA FÁBRICA
function iniciarJogo() {
    document.getElementById("resultado").innerText =
        "🚪 Você entrou na Playtime Co.! Boa sorte!";
    
    document.getElementById("jogo").scrollIntoView({
        behavior: "smooth"
    });
}

// PERSONAGEM ALEATÓRIO
function personagemAleatorio() {
    const numero = Math.floor(
        Math.random() * personagens.length
    );

    document.getElementById("resultado").innerText =
        "Seu personagem é: " + personagens[numero];
}

// MENSAGEM MISTERIOSA
function mensagemMisteriosa() {
    const numero = Math.floor(
        Math.random() * mensagens.length
    );

    document.getElementById("resultado").innerText =
        "⚠️ " + mensagens[numero];
}

// SURPRESA
function susto() {
    const corpo = document.body;

    corpo.classList.add("susto");

    document.getElementById("resultado").innerText =
        "😱 AAAAH! HUGGY WUGGY APARECEU! 💙";

    setTimeout(function() {
        corpo.classList.remove("susto");
    }, 1200);
}

console.log("🎀 Bem-vindo ao mundo de Poppy Playtime!");
