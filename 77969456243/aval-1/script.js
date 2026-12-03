
// =====================================
// A JORNADA DO HERÓI - JAVASCRIPT
// =====================================

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const W = canvas.width;
const H = canvas.height;

let score = 0;
let lives = 3;
let camera = 0;
let gameOver = false;
let victory = false;

const worldWidth = 2400;

const player = {
    x: 50,
    y: 300,
    w: 32,
    h: 42,
    vx: 0,
    vy: 0,
    speed: 4,
    jump: -12,
    grounded: false
};

// =====================================
// PLATAFORMAS
// =====================================

const platforms = [
    {x:0, y:420, w:480, h:60},
    {x:540, y:365, w:170, h:22},
    {x:780, y:310, w:170, h:22},
    {x:1030, y:370, w:180, h:22},
    {x:1300, y:310, w:180, h:22},
    {x:1570, y:355, w:170, h:22},
    {x:1830, y:300, w:190, h:22},
    {x:2100, y:420, w:300, h:60}
];

// =====================================
// MOEDAS
// =====================================

const coins = [
    {x:190,y:365,taken:false},
    {x:590,y:315,taken:false},
    {x:835,y:260,taken:false},
    {x:1090,y:320,taken:false},
    {x:1360,y:260,taken:false},
    {x:1620,y:305,taken:false},
    {x:1900,y:250,taken:false},
    {x:2220,y:365,taken:false}
];

// =====================================
// OBSTÁCULOS
// =====================================

const spikes = [
    {x:350,y:394,w:35,h:26},
    {x:900,y:284,w:35,h:26},
    {x:1450,y:284,w:35,h:26},
    {x:1960,y:274,w:35,h:26}
];

const portal = {
    x:2300,
    y:350,
    w:45,
    h:70
};

// =====================================
// CONTROLES
// =====================================

const keys = {};

document.addEventListener("keydown", e => {
    if (["ArrowLeft","ArrowRight","ArrowUp"," "].includes(e.key)) {
        e.preventDefault();
    }

    keys[e.key] = true;
});

document.addEventListener("keyup", e => {
    keys[e.key] = false;
});

// =====================================
// COLISÕES
// =====================================

function collide(a, b) {
    return (
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y
    );
}

// =====================================
// DESENHAR CENÁRIO
// =====================================

function drawBackground() {
    ctx.fillStyle = "#79d7ff";
    ctx.fillRect(0, 0, W, H);

    // Sol
    ctx.fillStyle = "#ffe066";
    ctx.beginPath();
    ctx.arc(760, 85, 42, 0, Math.PI * 2);
    ctx.fill();

    // Nuvens
    for (let i = 0; i < 7; i++) {
        let x = ((i * 190 - camera * 0.25) % (W + 200) + W + 200) % (W + 200) - 80;
        let y = 70 + (i % 3) * 55;

        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.arc(x + 25, y - 10, 28, 0, Math.PI * 2);
        ctx.arc(x + 50, y, 20, 0, Math.PI * 2);
        ctx.fill();
    }

    // Montanhas
    ctx.fillStyle = "#7bb9a0";

    for (let i = 0; i < 6; i++) {
        let x = i * 250 - camera * 0.4;

        ctx.beginPath();
        ctx.moveTo(x, 420);
        ctx.lineTo(x + 130, 180);
        ctx.lineTo(x + 280, 420);
        ctx.fill();
    }
}

// =====================================
// DESENHAR PLATAFORMAS
// =====================================

function drawPlatforms() {
    platforms.forEach(p => {
        let x = p.x - camera;

        if (x + p.w < 0 || x > W) return;

        ctx.fillStyle = "#754c24";
        ctx.fillRect(x, p.y, p.w, p.h);

        ctx.fillStyle = "#39b54a";
        ctx.fillRect(x, p.y, p.w, 10);

        ctx.fillStyle = "#267b35";

        for (let i = 0; i < p.w; i += 25) {
            ctx.fillRect(x + i, p.y + 12, 10, 5);
        }
    });
}

// =====================================
// DESENHAR PERSONAGEM
// =====================================

function drawPlayer() {
    const x = player.x - camera;
    const y = player.y;

    // Corpo
    ctx.fillStyle = "#273cdb";
    ctx.fillRect(x, y + 12, 32, 30);

    // Cabeça
    ctx.fillStyle = "#ffcc99";
    ctx.fillRect(x + 4, y, 24, 22);

    // Cabelo
    ctx.fillStyle = "#452b19";
    ctx.fillRect(x + 3, y, 26, 7);

    // Olho
    ctx.fillStyle = "#111";
    ctx.fillRect(x + 20, y + 9, 4, 4);

    // Pernas
    ctx.fillStyle = "#f5f5f5";
    ctx.fillRect(x + 5, y + 39, 9, 5);
    ctx.fillRect(x + 20, y + 39, 9, 5);

    // Capa
    ctx.fillStyle = "#e63946";
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 14);
    ctx.lineTo(x - 5, y + 38);
    ctx.lineTo(x + 8, y + 35);
    ctx.fill();
}

// =====================================
// DESENHAR MOEDAS
// =====================================

function drawCoins() {
    coins.forEach(c => {
        if (c.taken) return;

        const x = c.x - camera;

        if (x < -30 || x > W + 30) return;

        ctx.fillStyle = "#ffbe0b";
        ctx.beginPath();
        ctx.arc(x, c.y, 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#fff2a6";
        ctx.lineWidth = 3;
        ctx.stroke();
    });
}

// =====================================
// DESENHAR ESPINHOS
// =====================================

function drawSpikes() {
    spikes.forEach(s => {
        const x = s.x - camera;

        ctx.fillStyle = "#e63946";
        ctx.beginPath();
        ctx.moveTo(x, s.y + s.h);
        ctx.lineTo(x + s.w / 2, s.y);
        ctx.lineTo(x + s.w, s.y + s.h);
        ctx.fill();
    });
}

// =====================================
// PORTAL
// =====================================

function drawPortal() {
    const x = portal.x - camera;

    ctx.fillStyle = "#7209b7";
    ctx.fillRect(x, portal.y, portal.w, portal.h);

    ctx.fillStyle = "#c77dff";
    ctx.beginPath();
    ctx.ellipse(
        x + portal.w / 2,
        portal.y + 35,
        14,
        29,
        0,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

// =====================================
// PERDER VIDA
// =====================================

function hurt() {
    if (gameOver || victory) return;

    lives--;

    document.getElementById("lives").textContent = lives;

    if (lives <= 0) {
        gameOver = true;

        document.getElementById("message").textContent =
            "💀 FIM DE JOGO! Tente novamente.";
    } else {
        player.x = Math.max(40, player.x - 100);
        player.y = 250;
        player.vx = 0;
        player.vy = 0;

        document.getElementById("message").textContent =
            "Cuidado! Você perdeu uma vida!";
    }
}

// =====================================
// ATUALIZAR JOGO
// =====================================

function update() {
    if (gameOver || victory) return;

    player.vx = 0;

    // Movimentação
    if (keys["ArrowLeft"] || keys["a"] || keys["A"]) {
        player.vx = -player.speed;
    }

    if (keys["ArrowRight"] || keys["d"] || keys["D"]) {
        player.vx = player.speed;
    }

    // Pulo
    if (
        (keys[" "] || keys["ArrowUp"] || keys["w"] || keys["W"]) &&
        player.grounded
    ) {
        player.vy = player.jump;
        player.grounded = false;
    }

    player.x += player.vx;

    player.x = Math.max(
        0,
        Math.min(worldWidth - player.w, player.x)
    );

    // Gravidade
    player.vy += 0.55;

    if (player.vy > 14) {
        player.vy = 14;
    }

    player.y += player.vy;
    player.grounded = false;

    // Colisão com plataformas
    platforms.forEach(p => {
        if (
            player.x + player.w > p.x &&
            player.x < p.x + p.w &&
            player.y + player.h >= p.y &&
            player.y + player.h - player.vy <= p.y &&
            player.vy >= 0
        ) {
            player.y = p.y - player.h;
            player.vy = 0;
            player.grounded = true;
        }
    });

    // Coletar moedas
    coins.forEach(c => {
        if (
            !c.taken &&
            collide(player, {
                x: c.x - 12,
                y: c.y - 12,
                w: 24,
                h: 24
            })
        ) {
            c.taken = true;
            score++;

            document.getElementById("score").textContent = score;
        }
    });

    // Espinhos
    spikes.forEach(s => {
        if (collide(player, s)) {
            hurt();
        }
    });

    // Cair do mapa
    if (player.y > H + 100) {
        hurt();
    }

    // Chegar ao portal
    if (collide(player, portal)) {
        victory = true;

        document.getElementById("message").textContent =
            "🏆 PARABÉNS! VOCÊ CONCLUIU A JORNADA!";
    }

    // Câmera
    camera = player.x - W * 0.4;

    camera = Math.max(
        0,
        Math.min(worldWidth - W, camera)
    );
}

// =====================================
// DESENHAR TUDO
// =====================================

function draw() {
    drawBackground();
    drawPlatforms();
    drawCoins();
    drawSpikes();
    drawPortal();
    drawPlayer();

    if (gameOver || victory) {
        ctx.fillStyle = "rgba(10,15,35,.75)";
        ctx.fillRect(0, 0, W, H);

        ctx.textAlign = "center";
        ctx.fillStyle = "#ffd166";
        ctx.font = "bold 38px Arial";

        ctx.fillText(
            victory ? "VOCÊ VENCEU!" : "FIM DE JOGO",
            W / 2,
            H / 2
        );

        ctx.textAlign = "left";
    }
}

// =====================================
// RECOMEÇAR
// =====================================

function restart() {
    player.x = 50;
    player.y = 300;
    player.vx = 0;
    player.vy = 0;

    score = 0;
    lives = 3;
    camera = 0;

    gameOver = false;
    victory = false;

    coins.forEach(c => c.taken = false);

    document.getElementById("score").textContent = 0;
    document.getElementById("lives").textContent = 3;

    document.getElementById("message").textContent =
        "Colete as moedas e encontre o portal!";
}

// =====================================
// CONTROLES PARA CELULAR
// =====================================

function mobileButton(id, key) {
    const btn = document.getElementById(id);

    btn.addEventListener("pointerdown", e => {
        e.preventDefault();
        keys[key] = true;
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(event => {
        btn.addEventListener(event, () => {
            keys[key] = false;
        });
    });
}

mobileButton("left", "ArrowLeft");
mobileButton("right", "ArrowRight");
mobileButton("jump", " ");

// =====================================
// LOOP PRINCIPAL
// =====================================

function loop() {
    update();
    draw();

    requestAnimationFrame(loop);
}

loop();
