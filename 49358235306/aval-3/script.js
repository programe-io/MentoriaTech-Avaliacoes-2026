const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const menu = document.getElementById("menu");
const hud = document.getElementById("hud");

const healthText = document.getElementById("health");
const ammoText = document.getElementById("ammo");
const killsText = document.getElementById("kills");

let player;
let zombies = [];
let bullets = [];
let keys = {};

let health = 100;
let ammo = 30;
let kills = 0;
let gameRunning = false;
let animationId;
let lastSpawn = 0;

function startGame() {
    cancelAnimationFrame(animationId);

    menu.style.display = "none";
    hud.style.display = "block";
    canvas.style.display = "block";

    health = 100;
    ammo = 30;
    kills = 0;

    zombies = [];
    bullets = [];
    keys = {};

    player = {
        x: canvas.width / 2,
        y: canvas.height / 2,
        size: 18,
        speed: 3
    };

    gameRunning = true;
    updateHUD();
    gameLoop();
}

document.addEventListener("keydown", (event) => {
    keys[event.key.toLowerCase()] = true;

    if (
        [" ", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(
            event.key.toLowerCase()
        )
    ) {
        event.preventDefault();
    }

    if (event.code === "Space") {
        shoot();
    }

    if (event.key.toLowerCase() === "r" && gameRunning) {
        reload();
    }

    if (event.key.toLowerCase() === "enter" && !gameRunning && health <= 0) {
        startGame();
    }
});

document.addEventListener("keyup", (event) => {
    keys[event.key.toLowerCase()] = false;
});

function shoot() {
    if (!gameRunning || ammo <= 0) return;

    if (zombies.length === 0) return;

    let target = null;
    let closestDistance = Infinity;

    zombies.forEach((zombie) => {
        const distance = Math.hypot(
            zombie.x - player.x,
            zombie.y - player.y
        );

        if (distance < closestDistance) {
            closestDistance = distance;
            target = zombie;
        }
    });

    if (!target) return;

    const angle = Math.atan2(
        target.y - player.y,
        target.x - player.x
    );

    bullets.push({
        x: player.x,
        y: player.y,
        dx: Math.cos(angle) * 8,
        dy: Math.sin(angle) * 8,
        size: 5
    });

    ammo--;
    updateHUD();
}

function reload() {
    if (ammo === 0) {
        ammo = 30;
        updateHUD();
    }
}

function spawnZombie() {
    const side = Math.floor(Math.random() * 4);

    let x, y;

    if (side === 0) {
        x = Math.random() * canvas.width;
        y = -20;
    } else if (side === 1) {
        x = canvas.width + 20;
        y = Math.random() * canvas.height;
    } else if (side === 2) {
        x = Math.random() * canvas.width;
        y = canvas.height + 20;
    } else {
        x = -20;
        y = Math.random() * canvas.height;
    }

    zombies.push({
        x,
        y,
        size: 20,
        speed: 0.7 + Math.random() * 0.5
    });
}

function updatePlayer() {
    if (keys["w"] || keys["arrowup"]) player.y -= player.speed;
    if (keys["s"] || keys["arrowdown"]) player.y += player.speed;
    if (keys["a"] || keys["arrowleft"]) player.x -= player.speed;
    if (keys["d"] || keys["arrowright"]) player.x += player.speed;

    player.x = Math.max(player.size, Math.min(canvas.width - player.size, player.x));
    player.y = Math.max(player.size, Math.min(canvas.height - player.size, player.y));
}

function updateZombies() {
    zombies.forEach((zombie) => {
        const angle = Math.atan2(
            player.y - zombie.y,
            player.x - zombie.x
        );

        zombie.x += Math.cos(angle) * zombie.speed;
        zombie.y += Math.sin(angle) * zombie.speed;

        const distance = Math.hypot(
            player.x - zombie.x,
            player.y - zombie.y
        );

        if (distance < player.size + zombie.size - 5) {
            health -= 0.3;

            if (health <= 0) {
                health = 0;
                gameOver();
            }

            updateHUD();
        }
    });
}

function updateBullets() {
    bullets.forEach((bullet, bulletIndex) => {
        bullet.x += bullet.dx;
        bullet.y += bullet.dy;

        if (
            bullet.x < 0 ||
            bullet.x > canvas.width ||
            bullet.y < 0 ||
            bullet.y > canvas.height
        ) {
            bullets.splice(bulletIndex, 1);
            return;
        }

        zombies.forEach((zombie, zombieIndex) => {
            const distance = Math.hypot(
                bullet.x - zombie.x,
                bullet.y - zombie.y
            );

            if (distance < zombie.size + bullet.size) {
                zombies.splice(zombieIndex, 1);
                bullets.splice(bulletIndex, 1);
                kills++;
                updateHUD();
            }
        });
    });
}

function drawPlayer() {
    ctx.fillStyle = "#d6d6d6";
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.size, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#222";
    ctx.fillRect(player.x - 5, player.y - 5, 10, 10);
}

function drawZombies() {
    zombies.forEach((zombie) => {
        ctx.fillStyle = "#53734a";
        ctx.beginPath();
        ctx.arc(zombie.x, zombie.y, zombie.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#a51d1d";
        ctx.fillRect(zombie.x - 7, zombie.y - 5, 4, 4);
        ctx.fillRect(zombie.x + 3, zombie.y - 5, 4, 4);
    });
}

function drawBullets() {
    ctx.fillStyle = "#ffd966";

    bullets.forEach((bullet) => {
        ctx.beginPath();
        ctx.arc(bullet.x, bullet.y, bullet.size, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawBackground() {
    ctx.fillStyle = "#202820";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;

    for (let x = 0; x < canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }

    for (let y = 0; y < canvas.height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

function updateHUD() {
    healthText.textContent = Math.ceil(health);
    ammoText.textContent = ammo;
    killsText.textContent = kills;
}

function gameOver() {
    gameRunning = false;

    ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
    ctx.fillStyle = "#b51e1e";
    ctx.font = "bold 48px Arial";
    ctx.fillText("VOCÊ MORREU", canvas.width / 2, canvas.height / 2);

    ctx.fillStyle = "#fff";
    ctx.font = "18px Arial";
    ctx.fillText(
        "Pressione ENTER para tentar novamente",
        canvas.width / 2,
        canvas.height / 2 + 45
    );
}

function gameLoop(timestamp = 0) {
    if (!gameRunning) return;

    drawBackground();

    updatePlayer();
    updateZombies();
    updateBullets();

    if (timestamp - lastSpawn > 1800) {
        spawnZombie();
        lastSpawn = timestamp;
    }

    drawBullets();
    drawZombies();
    drawPlayer();

    animationId = requestAnimationFrame(gameLoop);
}