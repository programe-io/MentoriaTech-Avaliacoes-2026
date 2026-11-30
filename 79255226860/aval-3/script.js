
// =================================
// CONTROLE DO CARRINHO REMOTO
// =================================

let posicaoX = 0;
let posicaoY = 0;

let velocidade = 5;

let direcaoAtual = "Parado";


// ELEMENTOS DA TELA

const carrinho = document.getElementById("carrinho");

const status = document.getElementById("status");

const mensagem = document.getElementById("mensagem");


// =================================
// ATUALIZAR POSIÇÃO
// =================================

function atualizarCarrinho() {

    carrinho.style.transform =
        `translate(${posicaoX}px, ${posicaoY}px)`;

}


// =================================
// MOVIMENTAR CARRINHO
// =================================

function mover(direcao) {

    const movimento = velocidade * 5;

    switch(direcao) {

        case "frente":

            posicaoY -= movimento;
            break;

        case "tras":

            posicaoY += movimento;
            break;

        case "esquerda":

            posicaoX -= movimento;
            break;

        case "direita":

            posicaoX += movimento;
            break;

    }

    // LIMITAR MOVIMENTO NA PISTA

    posicaoX = Math.max(-100, Math.min(100, posicaoX));

    posicaoY = Math.max(-100, Math.min(100, posicaoY));

    direcaoAtual = direcao;

    atualizarCarrinho();

    status.textContent =
        "Status: Movendo para " + direcao;

    mensagem.textContent =
        "Comando executado: " + direcao;

}


// =================================
// PARAR CARRINHO
// =================================

function parar() {

    direcaoAtual = "Parado";

    status.textContent = "Status: Parado";

    mensagem.textContent =
        "Carrinho parado com sucesso!";

}


// =================================
// ALTERAR VELOCIDADE
// =================================

function alterarVelocidade() {

    velocidade = Number(
        document.getElementById("velocidade").value
    );

    document.getElementById("valorVelocidade")
        .textContent = velocidade;

    mensagem.textContent =
        "Velocidade ajustada para " + velocidade;

}


// =================================
// BUZINA
// =================================

function buzinar() {

    mensagem.textContent =
        "📢 BIP! BIP!";

    // SOM SIMPLES DA BUZINA

    const audio = new AudioContext();

    const oscilador = audio.createOscillator();

    const volume = audio.createGain();

    oscilador.connect(volume);

    volume.connect(audio.destination);

    oscilador.frequency.value = 600;

    volume.gain.value = 0.2;

    oscilador.start();

    volume.gain.setValueAtTime(0.2, audio.currentTime);

    volume.gain.exponentialRampToValueAtTime(
        0.001,
        audio.currentTime + 0.3
    );

    oscilador.stop(audio.currentTime + 0.3);

    oscilador.onended = () => audio.close();

}


// =================================
// REINICIAR CARRINHO
// =================================

function resetar() {

    posicaoX = 0;
    posicaoY = 0;

    velocidade = 5;

    document.getElementById("velocidade").value = 5;

    document.getElementById("valorVelocidade")
        .textContent = 5;

    direcaoAtual = "Parado";

    atualizarCarrinho();

    status.textContent = "Status: Parado";

    mensagem.textContent =
        "Carrinho reiniciado!";

}


// =================================
// INICIALIZAÇÃO
// =================================

atualizarCarrinho();
