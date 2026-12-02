/* =====================================
   1. VARIÁVEIS DO JOGO
   ===================================== */

let pontuacao = 0;
let energia = 100;
let rodada = 1;
let jogando = true;
let ocupado = false;

// Selecionando elementos HTML
const jogador = document.getElementById("player");
const adversario = document.getElementById("opponent");

const textoPontuacao = document.getElementById("score");
const textoEnergia = document.getElementById("energy");
const textoRodada = document.getElementById("round");
const mensagem = document.getElementById("message");


/* =====================================
   2. ATUALIZAR INFORMAÇÕES
   ===================================== */

function atualizarJogo() {

    textoPontuacao.textContent = pontuacao;
    textoEnergia.textContent = energia + "%";
    textoRodada.textContent = rodada;

\}


/* =====================================
   3. MOSTRAR MENSAGENS
   ===================================== */

function mostrarMensagem(texto) {

    mensagem.textContent = texto;

\}


/* =====================================
   4. MOVIMENTO DE GINGA
   ===================================== */

function ginga() {

    if (!jogando || ocupado) return;

    pontuacao += 2;

    energia = Math.min(100, energia + 8);

    jogador.style.left =
        (20 + Math.random() * 10) + "%";

    mostrarMensagem("Boa ginga! Continue no ritmo!");

    atualizarJogo();

\}


/* =====================================
   5. MOVIMENTO DE ATAQUE
   ===================================== */

function atacar() {

    if (!jogando || ocupado) return;

    if (energia < 12) {

        mostrarMensagem("Energia insuficiente!");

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
   6. MOVIMENTO DE ESQUIVA
   ===================================== */

function esquivar() {

    if (!jogando || ocupado) return;

    jogador.classList.add("dodge");

    energia = Math.min(100, energia + 4);

    mostrarMensagem("Esquiva realizada!");

    atualizarJogo();

    setTimeout(() => {

        jogador.classList.remove("dodge");

    \}, 400);

\}


/* =====================================
   7. SISTEMA DE RODADAS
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

    if (event.code === "ArrowUp") {

        event.preventDefault();

        esquivar();

    \}

    if (
        event.code === "ArrowLeft" ||
        event.code === "ArrowRight"
    ) {

        event.preventDefault();

        ginga();

    \}

    if (event.code === "Enter") {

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

    jogando = true;

    ocupado = false;

    jogador.className = "fighter player";

    adversario.className = "fighter opponent";

    jogador.style.left = "25%";

    atualizarJogo();

    mostrarMensagem("Nova partida! Entre na roda!");

\}


/* =====================================
   10. INICIALIZAÇÃO
   ===================================== */

atualizarJogo();

mostrarMensagem(
    "Bem-vindo ao GINGA! Prepare-se para jogar!"
);$0