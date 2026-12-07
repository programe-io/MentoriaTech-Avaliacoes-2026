
// Lista de jogos competitivos
const jogos = [
    "Free Fire",
    "Valorant",
    "Counter-Strike 2",
    "League of Legends",
    "Fortnite",
    "Rocket League",
    "FIFA"
];

// Função para escolher um jogo aleatório
function escolherJogo() {
    const numero = Math.floor(Math.random() * jogos.length);

    const jogoEscolhido = jogos[numero];

    console.log("Seu desafio de hoje é: " + jogoEscolhido);

    return jogoEscolhido;
}

// Exibir o resultado
console.log("🎮 DESAFIO GAMER 🎮");
console.log("Prepare-se para competir!");

escolherJogo();
