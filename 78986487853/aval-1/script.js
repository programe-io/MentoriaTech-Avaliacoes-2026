let pontos = 0;

let resposta = prompt("Qual é o jogo famoso que tem blocos e construção?");

if (resposta.toLowerCase() === "minecraft") {
    alert("Parabéns! Você acertou!");
    pontos++;
} else {
    alert("Resposta incorreta! A resposta era Minecraft.");
}

alert("Sua pontuação foi: " + pontos + " ponto(s)!");