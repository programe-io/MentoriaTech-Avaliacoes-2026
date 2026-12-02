
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const recordText = document.getElementById("record");
const message = document.getElementById("message");
const startButton = document.getElementById("startButton");

const lanes = [107, 210, 313];

let player;
let enemies = [];
let score = 0;
let record = Number(localStorage.getItem("recordeCarro")) || 0;

let speed = 4;
let roadLines = 0;
let spawnTimer = 0;
let running = false;
let lastTime = 0;

recordText.textContent = record;

// Desenha um carro
function drawCar(x, y, color, enemy = false) {
    ctx.save();

    // Rodas
    ctx.fillStyle = "#111";
    ctx.fillRect(x - 6, y + 15, 9, 22);
    ctx.fillRect(x + 51, y + 15, 9, 22);
    ctx.fillRect(x - 6, y + 55, 9, 22);
    ctx.fillRect(x + 51, y + 55, 9, 22);

    // Carroceria
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, 54, 90, 10);
    ctx.fill();

    // Para-brisa
    ctx.fillStyle = "#9bd8ec";
    ctx.fillRect(x + 8, y + 16, 38, 19);

    // Vidro traseiro
    ctx.fillStyle = "#9bd8ec";
    ctx.fillRect(x + 8, y + 55, 38, 15);

    // Faróis
    ctx.fillStyle = enemy ? "#ff3333" : "#ffff99";
    ctx.fillRect(x + 5, y + 3, 10, 5);
    ctx.fillRect(x + 39, y + 3, 10, 5);

    // Detalhe central
    ctx.fillStyle = "#222";
    ctx.fillRect(x + 23, y + 38, 8, 8);

    ctx.restore();
}

// Desenha a estrada
function drawRoad() {
    ctx.fillStyle = "#286b36";
    ctx.fillRect(0, 0, 420, 650);

    ctx.fillStyle = "#383838";
    ctx.fillRect(55, 0, 310, 650);

    // Bordas
    ctx.fillStyle = "#eeeeee";
    ctx.fillRect(55, 0, 5, 650);
    ctx.fillRect(360, 0, 5, 650);

    // Linhas das faixas
    ctx.fillStyle = "#ffffff";

    for (let y = -50; y < 700; y += 100) {
        let position = (y + roadLines) % 700;

        ctx.fillRect(159, position, 5, 45);
        ctx.fillRect(262, position, 5, 45);
    }

    // Atualiza movimento das linhas
    if (running) {
        roadLines = (roadLines + speed) % 100;
    }
}

// Cria um obstáculo
function createEnemy() {
    const lane = Math.floor(Math.random() * 3);

    // Evita criar carros muito próximos na mesma faixa
    const blocked = enemies.some(
        enemy => enemy.lane === lane && enemy.y < 125
    );

    if (blocked) return;

    const colors = [
        "#e53935",
        "#2196f3",
        "#f5c518",
        "#9c27b0",
        "#eeeeee"
    ];

    enemies.push({
        lane: lane,
        x: lanes[lane] - 27,
        y: -100,
        color: colors[Math.floor(Math.random() * colors.length)]
    });
}

// Verifica colisões
function collision(a, b) {
    return (
        a.x + 8 < b.x + 46 &&
        a.x + 46 > b.x + 8 &&
        a.y + 10 < b.y + 80 &&
        a.y + 80 > b.y + 10
    );
}

// Movimenta o jogador
function movePlayer(direction) {
    if (!running) return;

    player.lane += direction;

    if (player.lane < 0) player.lane = 0;
    if (player.lane > 2) player.lane = 2;

    player.x = lanes[player.lane] - 27;
}

// Atualiza o jogo
function update(delta) {
    const factor = delta / 16.67;

    speed = Math.min(4 + score / 100, 11);

    spawnTimer += delta;

    const spawnInterval = Math.max(480, 1100 - score * 2);

    if (spawnTimer >= spawnInterval) {
        createEnemy();
        spawnTimer = 0;
    }

    // Move os carros inimigos
    enemies.forEach(enemy => {
        enemy.y += speed * factor;
    });

    // Verifica colisões
    for (const enemy of enemies) {
        if (collision(player, enemy)) {
            endGame();
            return;
        }
    }

    // Remove carros que saíram da tela
    enemies = enemies.filter(enemy => {
        if (enemy.y > 660) {
            score += 10;
            scoreText.textContent = score;
            return false;
        }

        return true;
    });
}

// Desenha tudo na tela
function render() {
    drawRoad();

    // Desenha inimigos
    enemies.forEach(enemy => {
        drawCar(enemy.x, enemy.y, enemy.color, true);
    });

    // Desenha jogador
    drawCar(player.x, player.y, "#00bfff");
}

// Loop principal
function gameLoop(timestamp) {
    if (!running) return;

    const delta = lastTime
        ? Math.min(timestamp - lastTime, 40)
        : 16.67;

    lastTime = timestamp;

    update(delta);
    render();

    if (running) {
        requestAnimationFrame(gameLoop);
    }
}

// Inicia a partida
function startGame() {
    player = {
        lane: 1,
        x: lanes[1] - 27,
        y: 530
    };

    enemies = [];
    score = 0;
    speed = 4;
    roadLines = 0;
    spawnTimer = 0;
    lastTime = 0;

    scoreText.textContent = score;

    running = true;
    message.style.display = "none";

    requestAnimationFrame(gameLoop);
}

// Finaliza a partida
function endGame() {
    running = false;

    if (score > record) {
        record = score;
        localStorage.setItem("recordeCarro", record);
        recordText.textContent = record;
    }

    message.innerHTML = `
        <h2>FIM DE JOGO!</h2>
        <p>Sua pontuação: ${score}</p>
        <p>Recorde: ${record}</p>
        <button id="restartButton">JOGAR NOVAMENTE</button>
    `;

    message.style.display = "flex";

    document.getElementById("restartButton")
        .addEventListener("click", startGame);
}

// Teclado
document.addEventListener("keydown", event => {
    if (
        ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]
        .includes(event.key)
    ) {
        event.preventDefault();
    }

    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        movePlayer(-1);
    }

    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
        movePlayer(1);
    }
});

// Botões de controle
document.getElementById("leftButton")
    .addEventListener("click", () => movePlayer(-1));

document.getElementById("rightButton")
    .addEventListener("click", () => movePlayer(1));

// Iniciar
startButton.addEventListener("click", startGame);

// Tela inicial
player = {
    lane: 1,
    x: lanes[1] - 27,
    y: 530
};

render();
