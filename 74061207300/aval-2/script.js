
let gols = 0;
let chutes = 0;
let jogando = true;

function chutar(direcao) {
    if (!jogando || chutes >= 5) return;

    chutes++;

    const goleiro = document.getElementById("goleiro");
    const bola = document.getElementById("bola");
    const resultado = document.getElementById("resultado");

    const direcoes = ["esquerda", "centro", "direita"];

    const defesa = direcoes[
        Math.floor(Math.random() * 3)
    ];

    // Movimento do goleiro
    goleiro.style.left =
        defesa === "esquerda" ? "5%" :
        defesa === "centro" ? "43%" : "82%";

    // Movimento da bola
    bola.style.left =
        direcao === "esquerda" ? "15%" :
        direcao === "centro" ? "46%" : "78%";

    bola.style.bottom = "175px";

    // Resultado do chute
    if (direcao !== defesa) {
        gols++;
        resultado.innerHTML = "⚽ GOOOOOL!";
    } else {
        resultado.innerHTML = "🧤 DEFENDEU!";
    }

    document.getElementById("gols").innerText = gols;
    document.getElementById("chutes").innerText = chutes;

    // Final do jogo
    if (chutes === 5) {
        jogando = false;

        setTimeout(() => {
            resultado.innerHTML =
                "🏆 FIM DE JOGO! Você marcou " +
                gols + " gols!";
        }, 600);
    }

    // Preparar próximo chute
    setTimeout(() => {
        bola.style.bottom = "25px";
    }, 600);
}

function reiniciar() {
    gols = 0;
    chutes = 0;
    jogando = true;

    document.getElementById("gols").innerText = 0;
    document.getElementById("chutes").innerText = 0;

    document.getElementById("resultado").innerText =
        "Prepare-se para cobrar!";

    document.getElementById("goleiro").style.left = "43%";
    document.getElementById("bola").style.left = "46%";
    document.getElementById("bola").style.bottom = "25px";
}
