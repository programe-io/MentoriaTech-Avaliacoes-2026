/* =====================================
   1. VARIÁVEIS DO JOGO
===================================== */

let pontuacao = 0;
let energia = 100;
let rodada = 1;
let ocupado = false;

// Selecionando elementos HTML

const jogador = document.getElementById("player");
const adversario = document.getElementById("opponent");

const score = document.getElementById("score");
const energy = document.getElementById("energy");
const round = document.getElementById("round");

const mensagem = document.getElementById("message");


/* =====================================
   2. ATUALIZAR PLACAR
===================================== */

function atualizarJogo() {

    score.textContent = pontuacao;

    energy.textContent = energia + "%";

    round.textContent = rodada;

\}


/* =====================================
   3. EXIBIR MENSAGENS
===================================== */

function mostrarMensagem(texto) {

    mensagem.textContent = texto;

\}


/* =====================================
   4. SISTEMA DE GINGA
===================================== */

function ginga() {

    if (ocupado) return;

    ocupado = true;

    pontuacao += 2;

    energia = Math.min(100, energia + 8);

    jogador.style.transform = "rotate(15deg)";

    mostrarMensagem("Boa ginga! +2 pontos!");

    atualizarJogo();

    setTimeout(() => {

        jogador.style.transform = "";

        ocupado = false;

    \}, 350);

    verificarRodada();

\}


/* =====================================
   5. SISTEMA DE GOLPES
===================================== */

function atacar() {

    if (ocupado) return;

    if (energia < 12) {

        mostrarMensagem("Você está sem energia!");

        return;

    \}

    ocupado = true;

    energia -= 12;

    jogador.classList.add("kick");

    mostrarMensagem("Aplicando meia-lua!");

    setTimeout(() => {

        jogador.classList.remove("kick");

        adversario.classList.add("hit");

        pontuacao += 10;

        mostrarMensagem("Golpe certeiro! +10 pontos!");

        atualizarJogo();

    \}, 200);

    setTimeout(() => {

        adversario.classList.remove("hit");

        ocupado = false;

        verificarRodada();

    \}, 700);

\}


/* =====================================
   6. SISTEMA DE ESQUIVA
===================================== */

function esquivar() {

    if (ocupado) return;

    ocupado = true;

    jogador.classList.add("dodge");

    energia = Math.min(100, energia + 4);

    mostrarMensagem("Esquiva realizada!");

    atualizarJogo();

    setTimeout(() => {

        jogador.classList.remove("dodge");

        ocupado = false;

    \}, 450);

\}


/* =====================================
   7. EVOLUÇÃO DAS RODADAS
===================================== */

function verificarRodada() {

    if (pontuacao >= rodada * 50) {

        rodada++;

        mostrarMensagem(
            "Parabéns! Você avançou para a rodada " + rodada
        );

        atualizarJogo();

    \}

\}


/* =====================================
   8. CONTROLES DO TECLADO
===================================== */

document.addEventListener("keydown", function(event) {

    if (event.code === "Space") {

        event.preventDefault();

        atacar();

    \}

    else if (event.code === "ArrowUp") {

        event.preventDefault();

        esquivar();

    \}

    else if (
        event.code === "ArrowLeft" ||
        event.code === "ArrowRight"
    ) {

        event.preventDefault();

        ginga();

    \}

    else if (event.code === "Enter") {

        reiniciarJogo();

    \}

\});


/* =====================================
   9. REINICIAR PARTIDA
===================================== */

function reiniciarJogo() {

    pontuacao = 0;

    energia = 100;

    rodada = 1;

    ocupado = false;

    jogador.className = "fighter player";

    adversario.className = "fighter opponent";

    jogador.style.left = "25%";

    jogador.style.transform = "";

    adversario.style.opacity = "1";

    atualizarJogo();

    mostrarMensagem("Nova partida! Entre na roda!");

\}


/* =====================================
   10. INICIALIZAR JOGO
===================================== */

atualizarJogo();

mostrarMensagem(
    "Bem-vindo ao GINGA! Prepare-se para jogar!"
);$0