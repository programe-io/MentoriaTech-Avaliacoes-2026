
// PONTUAÇÃO
let jogador = 0;
let computador = 0;

// OPÇÕES DO JOGO
const opcoes = ["pedra", "papel", "tesoura"];

// FUNÇÃO PRINCIPAL
function jogar(escolhaJogador) {

    const escolhaComputador =
        opcoes[Math.floor(Math.random() * opcoes.length)];

    let resultado = "";

    // VERIFICAR VENCEDOR
    if (escolhaJogador === escolhaComputador) {

        resultado = "🤝 Empate!";

    } else if (
        (escolhaJogador === "pedra" && escolhaComputador === "tesoura") ||
        (escolhaJogador === "papel" && escolhaComputador === "pedra") ||
        (escolhaJogador === "tesoura" && escolhaComputador === "papel")
    ) {

        resultado = "🎉 Você venceu!";
        jogador++;

    } else {

        resultado = "💻 O computador venceu!";
        computador++;

    }

    // MOSTRAR RESULTADO
    document.getElementById("resultado").innerText = resultado;

    document.getElementById("jogadas").innerText =
        "Você: " + escolhaJogador +
        " | Computador: " + escolhaComputador;

    // ATUALIZAR PLACAR
    document.getElementById("pontosJogador").innerText = jogador;

    document.getElementById("pontosComputador").innerText = computador;
}

// REINICIAR PARTIDA
function reiniciar() {

    jogador = 0;
    computador = 0;

    document.getElementById("pontosJogador").innerText = 0;

    document.getElementById("pontosComputador").innerText = 0;

    document.getElementById("resultado").innerText =
        "Faça sua escolha!";

    document.getElementById("jogadas").innerText = "";
}
