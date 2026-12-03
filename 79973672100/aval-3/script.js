
const player = document.getElementById("player");
const objects = document.getElementById("objects");

const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");
const recordText = document.getElementById("record");

const game = document.getElementById("game");

let score = 0;
let lives = 3;
let playerX = 70;
let playerY = 0;
let velocityY = 0;
let jumping = false;
let running = false;
let movingLeft = false;
let movingRight = false;
let items = [];
let lastSpawn = 0;
let animation;
let speed = 4;

let record = Number(localStorage.getItem("superRecord")) || 0;
recordText.textContent = record;

const startScreen = document.getElementById("start-screen");
const gameOver = document.getElementById("game-over");

function startGame() {
    score = 0;
    lives = 3;
    playerX = 70;
    playerY = 0;
    velocityY = 0;
    speed = 4;
    jumping = false;
    running = true;
    items = [];
    lastSpawn = 0;

    objects.innerHTML = "";
    player.style.left = playerX + "px";
    player.style.bottom = "65px";

    scoreText.textContent = score;
    livesText.textContent = lives;

    startScreen.classList.add("hidden");
    gameOver.classList.add("hidden");

    cancelAnimationFrame(animation);
    animation = requestAnimationFrame(loop);
}

function jump() {
    if (running && !jumping) {
        velocityY = 14;
        jumping = true;
    }
}

function createObject() {
    const isCoin = Math.random() > 0.35;

    const element = document.createElement("div");
    element.className = "object";
    element.textContent = isCoin ? "🪙" : "👾";

    const item = {
        element,
        x: game.clientWidth + 20,
        y: 0,
        type: isCoin ? "coin" : "enemy",
        hit: false
    };

    if (isCoin && Math.random() > 0.5) {
        item.y = 85;
    }

    element.style.left = item.x + "px";
    element.style.bottom = (65 + item.y) + "px";

    objects.appendChild(element);
    items.push(item);
}

function endGame() {
    running = false;

    document.getElementById("final-score").textContent = score;

    if (score > record) {
        record = score;
        localStorage.setItem("superRecord", record);
        recordText.textContent = record;
    }

    gameOver.classList.remove("hidden");
}

function loop(timestamp) {
    if (!running) return;

    const width = game.clientWidth;

    if (movingLeft) playerX -= 5;
    if (movingRight) playerX += 5;

    playerX = Math.max(0, Math.min(width - 50, playerX));

    velocityY -= 0.7;
    playerY += velocityY;

    if (playerY <= 0) {
        playerY = 0;
        velocityY = 0;
        jumping = false;
    }

    player.style.left = playerX + "px";
    player.style.bottom = (65 + playerY) + "px";

    if (timestamp - lastSpawn > Math.max(650, 1400 - score * 3)) {
        createObject();
        lastSpawn = timestamp;
    }

    items.forEach(item => {
        item.x -= speed;
        item.element.style.left = item.x + "px";

        const playerLeft = playerX;
        const playerRight = playerX + 45;
        const itemLeft = item.x;
        const itemRight = item.x + 30;

        const playerBottom = 65 + playerY;
        const playerTop = playerBottom + 50;

        const itemBottom = 65 + item.y;
        const itemTop = itemBottom + 30;

        const collision =
            playerRight > itemLeft &&
            playerLeft < itemRight &&
            playerTop > itemBottom &&
            playerBottom < itemTop;

        if (collision && !item.hit) {
            item.hit = true;

            if (item.type === "coin") {
                score += 10;
                scoreText.textContent = score;
            } else {
                lives--;
                livesText.textContent = lives;

                if (lives <= 0) {
                    endGame();
                }
            }

            item.element.remove();
        }

        if (item.x < -50) {
            item.element.remove();
        }
    });

    items = items.filter(item => !item.hit && item.x > -50);

    speed = 4 + Math.min(score / 100, 5);

    if (running) {
        animation = requestAnimationFrame(loop);
    }
}

document.addEventListener("keydown", event => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(event.key)) {
        event.preventDefault();
    }

    if (event.key === "ArrowLeft") movingLeft = true;
    if (event.key === "ArrowRight") movingRight = true;
    if (event.key === " " || event.key === "ArrowUp") jump();
});

document.addEventListener("keyup", event => {
    if (event.key === "ArrowLeft") movingLeft = false;
    if (event.key === "ArrowRight") movingRight = false;
});

function holdButton(id, direction) {
    const button = document.getElementById(id);

    button.addEventListener("pointerdown", event => {
        event.preventDefault();
        if (direction === "left") movingLeft = true;
        if (direction === "right") movingRight = true;
        if (direction === "jump") jump();
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(type => {
        button.addEventListener(type, () => {
            if (direction === "left") movingLeft = false;
            if (direction === "right") movingRight = false;
        });
    });
}

holdButton("left", "left");
holdButton("right", "right");
holdButton("jump", "jump");

document.getElementById("start-button")
    .addEventListener("click", startGame);

document.getElementById("restart-button")
    .addEventListener("click", startGame);
