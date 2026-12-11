
const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreText = document.getElementById("score");
const recordText = document.getElementById("record");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");

let playerX = 50;
let score = 0;
let record = Number(localStorage.getItem("record")) || 0;
let playing = false;
let speed = 4;
let obstacles = [];
let animation;
let spawnTimer;

recordText.textContent = record;

function move(direction) {
    if (!playing) return;

    playerX += direction * 7;
    playerX = Math.max(10, Math.min(90, playerX));

    player.style.left = playerX + "%";
}

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "a") {
        move(-1);
    }

    if (event.key === "ArrowRight" || event.key === "d") {
        move(1);
    }
});

document.getElementById("leftBtn").addEventListener("click", () => move(-1));
document.getElementById("rightBtn").addEventListener("click", () => move(1));

function createObstacle() {
    if (!playing) return;

    const obstacle = document.createElement("div");
    obstacle.className = "obstacle";
    obstacle.textContent = "🚙";

    const position = Math.floor(Math.random() * 80) + 10;
    obstacle.style.left = position + "%";

    game.appendChild(obstacle);

    obstacles.push({
        element: obstacle,
        x: position,
        y: -50
    });
}

function updateGame() {
    if (!playing) return;

    obstacles.forEach((obstacle, index) => {
        obstacle.y += speed;
        obstacle.element.style.top = obstacle.y + "px";

        const collisionX = Math.abs(obstacle.x - playerX) < 11;
        const collisionY = obstacle.y > 405 && obstacle.y < 490;

        if (collisionX && collisionY) {
            endGame();
        }

        if (obstacle.y > 510) {
            obstacle.element.remove();
            obstacles.splice(index, 1);

            score += 10;
            scoreText.textContent = score;

            if (score % 100 === 0) {
                speed += 0.5;
            }
        }
    });

    animation = requestAnimationFrame(updateGame);
}

function startGame() {
    if (playing) return;

    obstacles.forEach(o => o.element.remove());
    obstacles = [];

    score = 0;
    speed = 4;
    playerX = 50;

    scoreText.textContent = score;
    player.style.left = "50%";

    message.innerHTML = "";
    playing = true;

    spawnTimer = setInterval(createObstacle, 1200);
    updateGame();
}

function endGame() {
    if (!playing) return;

    playing = false;

    clearInterval(spawnTimer);
    cancelAnimationFrame(animation);

    if (score > record) {
        record = score;
        localStorage.setItem("record", record);
        recordText.textContent = record;
    }

    message.innerHTML = `
        <h2>💥 Fim de jogo!</h2>
        <p>Sua pontuação: ${score}</p>
        <button onclick="startGame()">JOGAR NOVAMENTE</button>
    `;
}

startBtn.addEventListener("click", startGame);
