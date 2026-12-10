
const canvas = document.getElementById("jogo");
const ctx = canvas.getContext("2d");

const pontosTexto = document.getElementById("pontos");
const recordeTexto = document.getElementById("recorde");
const botao = document.getElementById("iniciar");

let nave = {
    x: 180,
    y: 470,
    largura: 40,
    altura: 45,
    velocidade: 6
\};

let meteoros = [];
let pontos = 0;
let recorde = Number(localStorage.getItem("recorde")) || 0;
let teclas = {\};
let ativo = false;
let animacao;

recordeTexto.textContent = recorde;

document.addEventListener("keydown", (e) => {
    teclas[e.key] = true;
\});

document.addEventListener("keyup", (e) => {
    teclas[e.key] = false;
\});

function desenharNave() {
    ctx.font = "40px Arial";
    ctx.fillText("🚀", nave.x, nave.y + 35);
\}

function criarMeteoro() {
    meteoros.push({
        x: Math.random() * 360,
        y: -40,
        tamanho: 30,
        velocidade: 3 + Math.random() * 3
    \});
\}

function desenharMeteoros() {
    meteoros.forEach(m => {
        ctx.font = "30px Arial";
        ctx.fillText("☄️", m.x, m.y);

        m.y += m.velocidade;
    \});

    meteoros = meteoros.filter(m => m.y < 600);
\}

function moverNave() {
    if (teclas["ArrowLeft"] && nave.x > 0) {
        nave.x -= nave.velocidade;
    \}

    if (teclas["ArrowRight"] &&
        nave.x < canvas.width - nave.largura) {
        nave.x += nave.velocidade;
    \}
\}

function verificarColisao() {
    for (let m of meteoros) {
        if (
            nave.x < m.x + 30 &&
            nave.x + nave.largura > m.x &&
            nave.y < m.y + 30 &&
            nave.y + nave.altura > m.y - 30
        ) {
            finalizarJogo();
            return;
        \}
    \}
\}

function atualizar() {
    if (!ativo) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    moverNave();
    desenharNave();
    desenharMeteoros();
    verificarColisao();

    pontos++;
    pontosTexto.textContent = Math.floor(pontos / 10);

    if (pontos % 45 === 0) {
        criarMeteoro();
    \}

    animacao = requestAnimationFrame(atualizar);
\}

function iniciarJogo() {
    cancelAnimationFrame(animacao);

    nave.x = 180;
    meteoros = [];
    pontos = 0;
    ativo = true;

    pontosTexto.textContent = "0";
    botao.textContent = "REINICIAR JOGO";

    atualizar();
\}

function finalizarJogo() {
    ativo = false;
    cancelAnimationFrame(animacao);

    let pontuacaoFinal = Math.floor(pontos / 10);

    if (pontuacaoFinal > recorde) {
        recorde = pontuacaoFinal;
        localStorage.setItem("recorde", recorde);
        recordeTexto.textContent = recorde;
    \}

    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff4444";
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "center";
    ctx.fillText("FIM DE JOGO!", 200, 250);

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText(
        "Pontuação: " + pontuacaoFinal,
        200,
        290
    