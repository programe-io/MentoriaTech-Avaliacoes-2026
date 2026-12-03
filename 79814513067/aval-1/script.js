
const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreText = document.getElementById("score");

let x = 140;
let score = 0;
let running = false;
let enemies = [];
let timer;

function move(amount) {
    if (!running) return;

    x = Math.max(0, Math.min(game.clientWidth - 40, x + amount));
    player.style.left = x + "px";
}

// Movimentação pelo teclado
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "a") {
        move(-25);
    }

    if (event.key === "ArrowRight" || event.key === "d") {
        move(25);
    }
});

// Criar obstáculos
function createEnemy() {
    const enemy = document.createElement("div");
    enemy.className = "enemy";

    enemy.style.left =
        Math.floor(Math.random() * (game.clientWidth - 40)) + "px";

    enemy.style.top = "-40px";

    game.appendChild(enemy);

    enemies.push({
        element: enemy,
        y: -40
    });
}

// Atualizar o jogo
function update() {
    if (Math.random() < 0.025) {
        createEnemy();
    }

    enemies.forEach((enemy, index) => {
        enemy.y += 4 + Math.floor(score / 10);
        enemy.element.style.top = enemy.y + "px";

        const ex = parseFloat(enemy.element.style.left);

        // Verificar colisão
        if (
            enemy.y + 40 > game.clientHeight - 55 &&
            enemy.y < game.clientHeight - 15 &&
            ex < x + 40 &&
            ex + 40 > x
        ) {
            gameOver();
            return;
        }

        // Remover obstáculos
        if (enemy.y > game.clientHeight) {
            enemy.element.remove();
            enemies.splice(index, 1);

            score++;
            scoreText.textContent = "Pontos: " + score;
        }
    });
}

// Iniciar o jogo
function startGame() {
    clearInterval(timer);

    enemies.forEach(enemy => enemy.element.remove());
    enemies = [];

    x = 140;
    score = 0;
    running = true;

    player.style.left = x + "px";
    scoreText.textContent = "Pontos: 0";

    timer = setInterval(update, 25);
}

// Finalizar o jogo
function gameOver() {
    if (!running) return;

    running = false;
    clearInterval(timer);

    alert("GAME OVER! Sua pontuação: " + score);
}
