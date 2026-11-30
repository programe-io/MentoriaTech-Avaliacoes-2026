
// VARIÁVEIS DO CONTROLE

let ligado = false;
let canalAtual = 1;
let volumeAtual = 10;
let volumeAnterior = 10;


// ATUALIZAR TELA

function atualizarTela() {

    document.getElementById("status").textContent =
        ligado ? "LIGADA" : "DESLIGADA";

    document.getElementById("canal").textContent =
        ligado ? "CANAL " + canalAtual : "TV";

    document.getElementById("volume").textContent =
        "Volume: " + volumeAtual;

    document.getElementById("status").style.color =
        ligado ? "#38e878" : "#ff5555";
}


// MOSTRAR MENSAGEM

function mensagem(texto) {
    document.getElementById("mensagem").textContent = texto;
}


// LIGAR E DESLIGAR

function ligarDesligar() {

    ligado = !ligado;

    atualizarTela();

    mensagem(
        ligado ? "Televisão ligada!" : "Televisão desligada!"
    );
}


// AUMENTAR VOLUME

function aumentarVolume() {

    if (!ligado) {
        mensagem("Ligue a televisão primeiro!");
        return;
    }

    if (volumeAtual < 100) {
        volumeAtual++;
    }

    atualizarTela();
    mensagem("Volume aumentado!");
}


// DIMINUIR VOLUME

function diminuirVolume() {

    if (!ligado) {
        mensagem("Ligue a televisão primeiro!");
        return;
    }

    if (volumeAtual > 0) {
        volumeAtual--;
    }

    atualizarTela();
    mensagem("Volume diminuído!");
}


// AUMENTAR CANAL

function aumentarCanal() {

    if (!ligado) {
        mensagem("Ligue a televisão primeiro!");
        return;
    }

    canalAtual++;

    if (canalAtual > 99) {
        canalAtual = 1;
    }

    atualizarTela();
    mensagem("Canal alterado!");
}


// DIMINUIR CANAL

function diminuirCanal() {

    if (!ligado) {
        mensagem("Ligue a televisão primeiro!");
        return;
    }

    canalAtual--;

    if (canalAtual < 1) {
        canalAtual = 99;
    }

    atualizarTela();
    mensagem("Canal alterado!");
}


// SELECIONAR CANAL

function selecionarCanal(numero) {

    if (!ligado) {
        mensagem("Ligue a televisão primeiro!");
        return;
    }

    canalAtual = numero;

    atualizarTela();

    mensagem("Canal " + numero + " selecionado!");
}


// SILENCIAR

function silenciar() {

    if (!ligado) {
        mensagem("Ligue a televisão primeiro!");
        return;
    }

    if (volumeAtual > 0) {

        volumeAnterior = volumeAtual;
        volumeAtual = 0;

        mensagem("Som silenciado!");

    } else {

        volumeAtual = volumeAnterior || 10;

        mensagem("Som restaurado!");

    }

    atualizarTela();
}


// REINICIAR CONTROLE

function reiniciar() {

    ligado = false;
    canalAtual = 1;
    volumeAtual = 10;
    volumeAnterior = 10;

    atualizarTela();

    mensagem("Controle reiniciado!");

}


// INICIALIZAR

atualizarTela();
