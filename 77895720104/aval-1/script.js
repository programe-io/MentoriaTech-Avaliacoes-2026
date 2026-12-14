
// 🎀 POPPY PLAYTIME - JAVASCRIPT

// Personagens do jogo
const personagens = [
    "Huggy Wuggy 💙",
    "Kissy Missy 💗",
    "Poppy 🎀",
    "CatNap 💜",
    "Mommy Long Legs 💖"
];

// Mensagens misteriosas
const mensagens = [
    "Huggy Wuggy está observando você...",
    "Você ouviu esse barulho? 👀",
    "A fábrica esconde muitos segredos!",
    "Cuidado! Tem alguém atrás de você!",
    "Nunca confie nos brinquedos..."
];

// Apresentar personagem aleatório
function personagemAleatorio() {
    const numero = Math.floor(
        Math.random() * personagens.length
    );

    document.getElementById("resultado").innerText =
        "Seu personagem é: " + personagens[numero];
}

// Mostrar mensagem assustadora
function mensagemMisteriosa() {
    const numero = Math.floor(
        Math.random() * mensagens.length
    );

    document.getElementById("resultado").innerText =
        "⚠️ " + mensagens[numero];
}

// Iniciar aventura
function iniciarJogo() {
    document.getElementById("resultado").innerText =
        "🚪 Você entrou na Playtime Co.! Boa sorte!";
}

// Efeito de surpresa
function susto() {
    document.body.style.backgroundColor = "#8b0000";

    document.getElementById("resultado").innerText =
        "AAAAH! HUGGY WUGGY APARECEU! 💙";

    setTimeout(function() {
        document.body.style.backgroundColor = "";
    }, 1500);
}

// Mensagem de boas-vindas
console.log("🎀 Bem-vindo ao mundo de Poppy Playtime!");
