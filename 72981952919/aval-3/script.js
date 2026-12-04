
const tamanho = 9;
const totalMinas = 10;

let tabuleiro = [];
let bandeiras = 0;
let reveladas = 0;
let terminou = false;
let minasCriadas = false;

const elementoTabuleiro =
    document.getElementById("tabuleiro");

function iniciarJogo() {

    tabuleiro = [];
    bandeiras = 0;
    reveladas = 0;
    terminou = false;
    minasCriadas = false;

    elementoTabuleiro.innerHTML = "";

    for (let l = 0; l < tamanho; l++) {

        tabuleiro[l] = [];

        for (let c = 0; c < tamanho; c++) {

            tabuleiro[l][c] = {
                mina: false,
                numero: 0,
                revelada: false,
                bandeira: false
            };

            const casa = document.createElement("button");

            casa.className = "casa";
            casa.dataset.linha = l;
            casa.dataset.coluna = c;

            casa.onclick = () => revelar(l, c);

            casa.oncontextmenu = (event) => {
                event.preventDefault();
                marcarBandeira(l, c);
            };

            elementoTabuleiro.appendChild(casa);
        }
    }

    atualizarPainel();

    document.getElementById("mensagem").innerText =
        "Encontre todas as casas seguras!";

}

function criarMinas(linhaSegura, colunaSegura) {

    let quantidade = 0;

    while (quantidade < totalMinas) {

        const l = Math.floor(Math.random() * tamanho);
        const c = Math.floor(Math.random() * tamanho);

        if (l === linhaSegura && c === colunaSegura) {
            continue;
        }

        if (!tabuleiro[l][c].mina) {
            tabuleiro[l][c].mina = true;
            quantidade++;
        }
    }

    for (let l = 0; l < tamanho; l++) {
        for (let c = 0; c < tamanho; c++) {

            if (!tabuleiro[l][c].mina) {
                tabuleiro[l][c].numero =
                    contarMinas(l, c);
            }
        }
    }

    minasCriadas = true;
}

function contarMinas(linha, coluna) {

    let total = 0;

    for (let dl = -1; dl <= 1; dl++) {
        for (let dc = -1; dc <= 1; dc++) {

            const l = linha + dl;
            const c = coluna + dc;

            if (
                l >= 0 && l < tamanho &&
                c >= 0 && c < tamanho &&
                tabuleiro[l][c].mina
            ) {
                total++;
            }
        }
    }

    return total;
}

function revelar(linha, coluna) {

    if (terminou) return;

    const casa = tabuleiro[linha][coluna];

    if (casa.revelada || casa.bandeira) return;

    if (!minasCriadas) {
        criarMinas(linha, coluna);
    }

    if (casa.mina) {

        terminou = true;

        revelarTodasMinas();

        document.getElementById("mensagem").innerText =
            "💥 GAME OVER! Você encontrou uma mina!";

        return;
    }

    revelarArea(linha, coluna);

    verificarVitoria();
    atualizarVisual();
}

function revelarArea(linha, coluna) {

    const fila = [[linha, coluna]];

    while (fila.length > 0) {

        const [l, c] = fila.shift();
        const casa = tabuleiro[l][c];

        if (
            l < 0 || l >= tamanho ||
            c < 0 || c >= tamanho ||
            casa.revelada || casa.bandeira ||
            casa.mina
        ) {
            continue;
        }

        casa.revelada = true;
        reveladas++;

        if (casa.numero === 0) {

            for (let dl = -1; dl <= 1; dl++) {
                for (let dc = -1; dc <= 1; dc++) {

                    if (dl === 0 && dc === 0) continue;

                    const nl = l + dl;
                    const nc = c + dc;

                    if (
                        nl >= 0 && nl < tamanho &&
                        nc >= 0 && nc < tamanho &&
                        !tabuleiro[nl][nc].revelada
                    ) {
                        fila.push([nl, nc]);
                    }
                }
            }
        }
    }
}

function marcarBandeira(linha, coluna) {

    if (terminou) return;

    const casa = tabuleiro[linha][coluna];

    if (casa.revelada) return;

    if (casa.bandeira) {

        casa.bandeira = false;
        bandeiras--;

    } else {

        if (bandeiras >= totalMinas) return;

        casa.bandeira = true;
        bandeiras++;
    }

    atualizarPainel();
    atualizarVisual();
}

function revelarTodasMinas() {

    for (let l = 0; l < tamanho; l++) {
        for (let c = 0; c < tamanho; c++) {

            if (tabuleiro[l][c].mina) {
                tabuleiro[l][c].revelada = true;
            }
        }
    }

    atualizarVisual();
}

function atualizarVisual() {

    const casas = document.querySelectorAll(".casa");

    casas.forEach((elemento, indice) => {

        const l = Math.floor(indice / tamanho);
        const c = indice % tamanho;

        const casa = tabuleiro[l][c];

        elemento.className = "casa";
        elemento.innerText = "";

        if (casa.bandeira && !casa.revelada) {

            elemento.innerText = "🚩";
            elemento.classList.add("bandeira");

        } else if (casa.revelada) {

            elemento.classList.add("revelada");

            if (casa.mina) {

                elemento.innerText = "💣";
                elemento.classList.add("mina");

            } else if (casa.numero > 0) {

                elemento.innerText = casa.numero;

            }
        }
    });
}

function atualizarPainel() {

    document.getElementById("minas").innerText =
        totalMinas - bandeiras;

    document.getElementById("bandeiras").innerText =
        bandeiras;
}

function verificarVitoria() {

    if (reveladas === tamanho * tamanho - totalMinas) {

        terminou = true;

        document.getElementById("mensagem").innerText =
            "🏆 PARABÉNS! VOCÊ VENCEU!";
    }
}

iniciarJogo();
