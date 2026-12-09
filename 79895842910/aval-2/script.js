
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const speedEl = document.getElementById("speed");
const recordEl = document.getElementById("record");
const overlay = document.getElementById("overlay");

const W = canvas.width;
const H = canvas.height;

let player;
let enemies = [];
let particles = [];

let score = 0;
let speed = 4;
let roadLine = 0;
let playing = false;
let frame = 0;

let keys = {
    left: false,
    right: false
};

let record = Number(localStorage.getItem("neonRecord")) || 0;

recordEl.textContent = record;

function reset() {
    player = {
        x: 175,
        y: 480,
        width: 50,
        height: 85
    };

    enemies = [];
    particles = [];

    score = 0;
    speed = 4;
    frame = 0;
    roadLine = 0;

    scoreEl.textContent = "0";
    speedEl.textContent = "1";
}

function roundedRect(x, y, w, h, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
}

function drawRoad() {

    ctx.fillStyle = "#102b25";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#242a36";
    ctx.fillRect(45, 0, 310, H);

    ctx.fillStyle = "#00d9ff";
    ctx.fillRect(42, 0, 3, H);
    ctx.fillRect(355, 0, 3, H);

    ctx.fillStyle = "#ffffff";

    for (let y = -50; y < H; y += 60) {

        let pos = (y + roadLine) % (H + 60);

        ctx.fillRect(49, pos, 5, 30);
        ctx.fillRect(346, pos, 5, 30);
    }

    ctx.fillStyle = "#ffffffaa";

    for (let y = -80; y < H; y += 100) {

        let pos = (y + roadLine) % (H + 100);

        ctx.fillRect(145, pos, 5, 48);
        ctx.fillRect(250, pos, 5, 48);
    }

    roadLine += speed;
}

function drawCar(x, y, color, isPlayer = false) {

    const w = 50;
    const h = 85;

    ctx.shadowBlur = isPlayer ? 18 : 8;
    ctx.shadowColor = color;

    // Rodas
    roundedRect(x - 5, y + 13, 9, 23, 3, "#090b10");
    roundedRect(x + w - 4, y + 13, 9, 23, 3, "#090b10");
    roundedRect(x - 5, y + 53, 9, 23, 3, "#090b10");
    roundedRect(x + w - 4, y + 53, 9, 23, 3, "#090b10");

    // Carroceria
    roundedRect(x, y, w, h, 11, color);

    ctx.shadowBlur = 0;

    // Vidros
    roundedRect(x + 7, y + 16, 36, 22, 5, "#152638");
    roundedRect(x + 7, y + 46, 36, 17, 5, "#152638");

    // Luzes
    if (isPlayer) {

        roundedRect(x + 5, y + 3, 10, 5, 2, "#ffffff");
        roundedRect(x + 35, y + 3, 10, 5, 2, "#ffffff");

    } else {

        roundedRect(x + 5, y + 76, 10, 5, 2, "#ff334f");
        roundedRect(x + 35, y + 76, 10, 5, 2, "#ff334f");
    }

    ctx.fillStyle = "#ffffff55";
    ctx.fillRect(x + 23, y + 40, 4, 8);
}

function spawnEnemy() {

    const lanes = [72, 125, 180, 230, 280];

    const colors = [
        "#ff375f",
        "#ffc400",
        "#a855f7",
        "#22c55e",
        "#ff7733"
    ];

    let lane = lanes[Math.floor(Math.random() * lanes.length)];

    enemies.push({
        x: lane,
        y: -100,
        color: colors[Math.floor(Math.random() * colors.length)],
        passed: false
    });
}

function collision(a, b) {

    return (
        a.x + 7 < b.x + 43 &&
        a.x + 43 > b.x + 7 &&
        a.y + 8 < b.y + 77 &&
        a.y + 77 > b.y + 8
    );
}

function update() {

    if (!playing) return;

    frame++;

    speed = Math.min(4 + score / 350, 12);

    if (keys.left) player.x -= 6;
    if (keys.right) player.x += 6;

    player.x = Math.max(53, Math.min(297, player.x));

    if (frame % Math.max(22, 65 - speed * 4) === 0) {
        spawnEnemy();
    }

    enemies.forEach((enemy, i) => {

        enemy.y += speed;

        if (!enemy.passed && enemy.y > player.y + 85) {
            enemy.passed = true;
            score += 10;
        }

        if (collision(player, {
            x: enemy.x,
            y: enemy.y
        })) {
            gameOver();
        }

        if (enemy.y > H + 100) {
            enemies.splice(i, 1);
        }

    });

    score += 0.04 * speed;

    scoreEl.textContent = Math.floor(score);
    speedEl.textContent = (speed / 2).toFixed(1) + "x";

    updateParticles();
}

function drawParticles() {

    particles.forEach(p => {

        ctx.globalAlpha = p.life / 30;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 4, 4);
        ctx.globalAlpha = 1;

    });
}

function updateParticles() {

    particles.forEach((p, i) => {

        p.x += p.dx;
        p.y += p.dy;
        p.life--;

        if (p.life <= 0) {
            particles.splice(i, 1);
        }

    });
}

function draw() {

    drawRoad();

    enemies.forEach(enemy => {
        drawCar(enemy.x, enemy.y, enemy.color);
    });

    if (player) {
        drawCar(player.x, player.y, "#00d9ff", true);
    }

    drawParticles();
}

function gameOver() {

    if (!playing) return;

    playing = false;

    if (Math.floor(score) > record) {

        record = Math.floor(score);

        localStorage.setItem("neonRecord", record);

        recordEl.textContent = record;
    }

    document.getElementById("title").textContent = "FIM DE JOGO!";

    document.getElementById("message").innerHTML =
        "Sua pontuação: <strong style='color:#00eaff'>" +
        Math.floor(score) +
        "</strong><br>Recorde: " + record;

    document.getElementById("start").textContent =
        "JOGAR NOVAMENTE";

    overlay.classList.remove("hidden");
}

function startGame() {

    reset();

    playing = true;

    overlay.classList.add("hidden");
}

// Botão iniciar
document.getElementById("start")
    .addEventListener("click", startGame);

// Teclado
document.addEventListener("keydown", e => {

    if ([
        "ArrowLeft",
        "ArrowRight",
        "a",
        "d",
        "A",
        "D"
    ].includes(e.key)) {
        e.preventDefault();
    }

    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        keys.left = true;
    }

    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        keys.right = true;
    }

});

document.addEventListener("keyup", e => {

    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        keys.left = false;
    }

    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        keys.right = false;
    }

});

// Controles para celular
function bindButton(id, direction) {

    const btn = document.getElementById(id);

    btn.addEventListener("pointerdown", e => {
        e.preventDefault();
        keys[direction] = true;
    });

    btn.addEventListener("pointerup", () => {
        keys[direction] = false;
    });

    btn.addEventListener("pointerleave", () => {
        keys[direction] = false;
    });

    btn.addEventListener("pointercancel", () => {
        keys[direction] = false;
    });
}

bindButton("left", "left");
bindButton("right", "right");

// Loop principal
function loop() {

    update();
    draw();

    requestAnimationFrame(loop);
}

reset();
draw();
loop();
