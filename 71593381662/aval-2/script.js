
/* =====================================
   STREET RACING - JAVASCRIPT
===================================== */

// ELEMENTOS HTML
const player = document.getElementById("player");
const gameArea = document.getElementById("gameArea");
const road = document.getElementById("road");

const scoreDisplay = document.getElementById("score");
const recordDisplay = document.getElementById("record");
const speedDisplay = document.getElementById("speed");

const menu = document.getElementById("menu");
const gameOver = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");

// VARIÁVEIS DO JOGO
let playerLane = 1;
let enemies = [];
let lines = [];

let score = 0;
let speed = 5;

let running = false;
let animationId = null;

let lastTime = 0;
let spawnTimer = 0;

// CONFIGURAÇÕES
const lanePositions = [1 / 6, 1 / 2, 5 / 6];

let record = Number(localStorage.getItem("racingRecord")) || 0;

recordDisplay.textContent = record;


// =====================================
// POSICIONAMENTO DO JOGADOR
// =====================================

function positionPlayer() {

    const position =
        lanePositions[playerLane] * gameArea.clientWidth;

    player.style.left = position + "px";
}


// =====================================
// CRIAR LINHAS DA PISTA
// =====================================

function createLines() {

    road.querySelectorAll(".line").forEach(line => {
        line.remove();
    });

    lines = [];

    for (let i = 0; i < 6; i++) {

        const line = document.createElement("div");

        line.className = "line";

        line.style.top = (i * 110 - 50) + "px";

        road.appendChild(line);

        lines.push(line);
    }
}


// =====================================
// MOVIMENTAÇÃO DO JOGADOR
// =====================================

function moveLeft() {

    if (!running) return;

    if (playerLane > 0) {
        playerLane--;
        positionPlayer();
    }
}

function moveRight() {

    if (!running) return;

    if (playerLane < 2) {
        playerLane++;
        positionPlayer();
    }
}


// =====================================
// CONTROLES DO TECLADO
// =====================================

document.addEventListener("keydown", function(event) {

    if (
        event.key === "ArrowLeft" ||
        event.key.toLowerCase() === "a"
    ) {
        moveLeft();
    }

    if (
        event.key === "ArrowRight" ||
        event.key.toLowerCase() === "d"
    ) {
        moveRight();
    }
});


// =====================================
// CONTROLES DO CELULAR
// =====================================

function setupTouch(id, action) {

    const button = document.getElementById(id);

    button.addEventListener("pointerdown", function(event) {

        event.preventDefault();

        action();

    });
}

setupTouch("left", moveLeft);
setupTouch("right", moveRight);


// =====================================
// CRIAR CARROS INIMIGOS
// =====================================

function createEnemy() {

    const enemy = document.createElement("div");

    enemy.className = "enemy";

    const lane = Math.floor(Math.random() * 3);

    enemy.dataset.lane = lane;

    enemy.style.left =
        (lanePositions[lane] * gameArea.clientWidth) + "px";

    enemy.style.top = "-100px";

    gameArea.appendChild(enemy);

    enemies.push(enemy);
}


// =====================================
// SISTEMA DE COLISÃO
// =====================================

function collision(car1, car2) {

    const r1 = car1.getBoundingClientRect();
    const r2 = car2.getBoundingClientRect();

    return !(
        r1.right < r2.left + 5 ||
        r1.left > r2.right - 5 ||
        r1.bottom < r2.top + 8 ||
        r1.top > r2.bottom - 8
    );
}


// =====================================
// ATUALIZAR PONTUAÇÃO
// =====================================

function updateScore() {

    scoreDisplay.textContent = Math.floor(score);

    speedDisplay.textContent = (speed / 5).toFixed(1);
}


// =====================================
// FIM DE JOGO
// =====================================

function endGame() {

    if (!running) return;

    running = false;

    cancelAnimationFrame(animationId);

    const points = Math.floor(score);

    finalScore.textContent = points;

    // SALVAR RECORDE
    if (points > record) {

        record = points;

        localStorage.setItem("racingRecord", record);

        recordDisplay.textContent = record;
    }

    gameOver.classList.remove("hidden");
}


// =====================================
// LOOP PRINCIPAL DO JOGO
// =====================================

function update(time) {

    if (!running) return;

    const delta = Math.min(
        (time - lastTime) / 16.67,
        2
    );

    lastTime = time;

    // AUMENTAR PONTUAÇÃO
    score += delta * 0.5;

    // AUMENTAR VELOCIDADE
    speed = 5 + Math.floor(score / 100) * 0.6;

    updateScore();


    // MOVIMENTAR LINHAS DA PISTA

    lines.forEach(line => {

        let y = parseFloat(line.style.top);

        y += speed * delta;

        if (y > gameArea.clientHeight) {
            y = -55;
        }

        line.style.top = y + "px";

    });


    // CRIAR OBSTÁCULOS

    spawnTimer += delta;

    if (spawnTimer > Math.max(25, 75 - speed * 4)) {

        createEnemy();

        spawnTimer = 0;
    }


    // MOVIMENTAR INIMIGOS

    for (let i = enemies.length - 1; i >= 0; i--) {

        const enemy = enemies[i];

        let y = parseFloat(enemy.style.top);

        y += speed * delta;

        enemy.style.top = y + "px";


        // VERIFICAR COLISÃO

        if (collision(player, enemy)) {

            endGame();

            return;
        }


        // REMOVER CARROS QUE SAÍRAM DA TELA

        if (y > gameArea.clientHeight) {

            enemy.remove();

            enemies.splice(i, 1);

            score += 10;
        }
    }


    // CONTINUAR JOGO

    animationId = requestAnimationFrame(update);
}


// =====================================
// INICIAR OU REINICIAR JOGO
// =====================================

function startGame() {

    cancelAnimationFrame(animationId);

    // REMOVER CARROS ANTIGOS

    enemies.forEach(enemy => enemy.remove());

    enemies = [];

    // RESETAR VARIÁVEIS

    score = 0;

    speed = 5;

    spawnTimer = 0;

    playerLane = 1;

    lastTime = performance.now();

    // ATUALIZAR PLACAR

    scoreDisplay.textContent = "0";

    speedDisplay.textContent = "1.0";

    // ESCONDER TELAS

    menu.classList.add("hidden");

    gameOver.classList.add("hidden");

    // PREPARAR PISTA

    createLines();

    positionPlayer();

    // INICIAR

    running = true;

    animationId = requestAnimationFrame(update);
}


// =====================================
// REDIMENSIONAMENTO DA TELA
// =====================================

window.addEventListener("resize", function() {

    positionPlayer();

    enemies.forEach(enemy => {

        const lane = Number(enemy.dataset.lane);

        enemy.style.left =
            (lanePositions[lane] * gameArea.clientWidth) + "px";

    });

});


// =====================================
// INICIALIZAÇÃO
// =====================================

positionPlayer();

createLines();
