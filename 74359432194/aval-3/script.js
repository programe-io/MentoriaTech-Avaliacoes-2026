
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const W = canvas.width;
const H = canvas.height;

const $ = id => document.getElementById(id);

const themes = [
    { name: "Floresta", sky: "#83dafa", hill: "#53b96e", ground: "#86512e", top: "#4caf50", platform: "#b87942" },
    { name: "Deserto", sky: "#ffc978", hill: "#e9a34f", ground: "#b87936", top: "#e7b64f", platform: "#d99a4a" },
    { name: "Caverna", sky: "#4d527e", hill: "#34385e", ground: "#55536f", top: "#8984a8", platform: "#77728f" },
    { name: "Castelo", sky: "#65739b", hill: "#3d4667", ground: "#626174", top: "#a6a0b6", platform: "#89849e" },
    { name: "Chefão", sky: "#512f55", hill: "#38213f", ground: "#55415c", top: "#a64e59", platform: "#76516f" }
];

const levelSpecs = [
    {
        length: 2500,
        platforms: [[330,410,130],[570,350,120],[830,405,150],[1110,340,130],[1390,390,150],[1690,330,130],[1980,400,170]],
        enemies: [520,940,1300,1780,2200],
        coins: [370,420,610,870,1150,1430,1730,2020,2300]
    },
    {
        length: 2750,
        platforms: [[280,390,130],[530,330,140],[820,400,120],[1080,340,150],[1370,390,140],[1670,320,140],[1970,390,150],[2290,330,140]],
        enemies: [450,750,1190,1510,1870,2200,2500],
        coins: [320,570,860,1120,1410,1710,2010,2320,2600]
    },
    {
        length: 2900,
        platforms: [[350,390,120],[600,320,130],[880,390,140],[1160,315,120],[1430,390,150],[1740,310,130],[2020,380,150],[2370,320,130]],
        enemies: [480,790,1080,1510,1830,2150,2550],
        coins: [390,640,920,1190,1470,1780,2060,2400,2700]
    },
    {
        length: 3100,
        platforms: [[300,390,140],[590,320,120],[870,390,150],[1160,315,140],[1460,385,130],[1740,310,140],[2040,380,150],[2360,315,140],[2700,385,150]],
        enemies: [450,760,1050,1370,1640,1950,2260,2580,2900],
        coins: [340,630,910,1200,1500,1780,2080,2400,2740]
    },
    {
        length: 2200,
        platforms: [[350,390,140],[650,320,140],[960,390,140],[1260,320,140],[1580,390,140]],
        enemies: [520,850,1180,1500],
        coins: [400,700,1010,1310,1630,1900]
    }
];

let level = 0;
let score = 0;
let coins = 0;
let lives = 3;

let running = false;
let gameOver = false;
let won = false;

let camera = 0;
let world;
let player;
let boss;

let lastTime = 0;

const keys = {
    left: false,
    right: false
};

let jumpQueued = false;

function makeLevel(index) {
    const spec = levelSpecs[index];

    const platforms = [
        { x: 0, y: 480, w: spec.length, h: 60, ground: true }
    ];

    spec.platforms.forEach(([x,y,w]) => {
        platforms.push({ x, y, w, h: 18 });
    });

    return {
        length: spec.length,
        theme: themes[index],
        platforms,

        enemies: spec.enemies.map((x,i) => ({
            x,
            y: 448,
            w: 32,
            h: 32,
            vx: i % 2 ? -1.15 : 1.15,
            alive: true,
            min: x - 75,
            max: x + 75
        })),

        coins: spec.coins.map(x => ({
            x,
            y: 285,
            taken: false,
            bob: Math.random() * 6
        })),

        flagX: spec.length - 105
    };
}

function resetPlayer() {
    return {
        x: 65,
        y: 390,
        w: 30,
        h: 42,
        vx: 0,
        vy: 0,
        onGround: false,
        inv: 0,
        facing: 1
    };
}

function startLevel() {
    world = makeLevel(level);
    player = resetPlayer();
    camera = 0;

    boss = level === 4 ? {
        x: 1740,
        y: 390,
        w: 82,
        h: 90,
        hp: 5,
        maxHp: 5,
        vx: 1.25,
        alive: true,
        hitFlash: 0
    } : null;

    updateHud();
}

function updateHud() {
    $("levelText").textContent = `${level+1}/5`;
    $("livesText").textContent = "❤️".repeat(Math.max(0,lives));
    $("coinsText").textContent = coins;
    $("scoreText").textContent = score;
}

function showOverlay(title,text,button="JOGAR NOVAMENTE") {
    $("overlayTitle").textContent = title;
    $("overlayText").textContent = text;
    $("startBtn").textContent = button;
    $("overlay").classList.remove("hidden");
}

function hideOverlay() {
    $("overlay").classList.add("hidden");
}

function beginGame() {
    if(gameOver || won) {
        level = 0;
        score = 0;
        coins = 0;
        lives = 3;
        gameOver = false;
        won = false;
    }

    startLevel();
    running = true;
    hideOverlay();
    lastTime = performance.now();
}

function loseLife() {
    if(player.inv > 0) return;

    lives--;
    updateHud();

    if(lives <= 0) {
        running = false;
        gameOver = true;

        showOverlay(
            "Fim de jogo!",
            `Você chegou à fase ${level+1}. Pontuação: ${score}.`,
            "RECOMEÇAR"
        );
    } else {
        player = resetPlayer();
        player.inv = 100;
        camera = 0;
    }
}

function nextLevel() {
    score += 500;

    if(level === 4) {
        running = false;
        won = true;

        showOverlay(
            "Você venceu!",
            `Parabéns! Você derrotou o chefão e concluiu as cinco fases. Pontuação final: ${score}.`,
            "JOGAR DE NOVO"
        );

        return;
    }

    level++;
    startLevel();
}

function rect(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x),Math.round(y),w,h);
}

function drawBackground() {
    const t = world.theme;

    rect(0,0,W,H,t.sky);

    ctx.fillStyle = "#ffffffaa";

    for(let i=0;i<6;i++) {
        const x = ((i*230-camera*.22)%(W+180)+W+180)%(W+180)-70;

        ctx.beginPath();
        ctx.arc(x,95+(i%3)*38,22,0,Math.PI*2);
        ctx.arc(x+25,87+(i%3)*38,28,0,Math.PI*2);
        ctx.arc(x+53,98+(i%3)*38,20,0,Math.PI*2);
        ctx.fill();
    }

    ctx.fillStyle = t.hill;

    for(let i=0;i<7;i++) {
        const x = ((i*210-camera*.42)%(W+240)+W+240)%(W+240)-100;

        ctx.beginPath();
        ctx.moveTo(x,480);
        ctx.quadraticCurveTo(x+75,260-(i%2)*45,x+190,480);
        ctx.fill();
    }

    if(level===0 || level===1) {
        for(let i=0;i<9;i++) {
            const x = ((i*145-camera*.65)%(W+160)+W+160)%(W+160)-60;

            rect(x,355,18,125,"#70462d");

            ctx.fillStyle = level===0 ? "#258b50" : "#c58a3c";

            ctx.beginPath();
            ctx.arc(x+8,345,43,0,Math.PI*2);
            ctx.fill();
        }
    }
}

function drawWorld() {
    const t = world.theme;

    world.platforms.forEach(p => {
        const x = p.x-camera;

        if(x+p.w<0 || x>W) return;

        rect(x,p.y,p.w,p.h,t.platform);
        rect(x,p.y,p.w,7,t.top);
    });

    world.coins.forEach(c => {
        if(c.taken) return;

        const x = c.x-camera;
        const y = c.y + Math.sin(performance.now()/220+c.bob)*5;

        ctx.fillStyle = "#ffca28";
        ctx.beginPath();
        ctx.ellipse(x,y,10,14,0,0,Math.PI*2);
        ctx.fill();

        ctx.strokeStyle = "#e18a16";
        ctx.lineWidth = 3;
        ctx.stroke();

        rect(x-2,y-7,4,14,"#fff0a0");
    });

    world.enemies.forEach(e => {
        if(e.alive) drawEnemy(e.x-camera,e.y,e.w,e.h);
    });

    const fx = world.flagX-camera;

    rect(fx,350,7,130,"#f5f5f5");
    rect(fx+7,350,48,30,"#31b96d");

    ctx.fillStyle = "#fff";
    ctx.font = "bold 12px Nunito";
    ctx.fillText("FIM",fx+12,370);
}

function drawEnemy(x,y,w,h) {
    rect(x+3,y+9,w-6,h-9,"#9b3f38");
    rect(x+7,y+2,w-14,17,"#e36a4e");

    rect(x+8,y+13,5,7,"#fff");
    rect(x+20,y+13,5,7,"#fff");

    rect(x+10,y+15,3,4,"#20243a");
    rect(x+22,y+15,3,4,"#20243a");

    rect(x+5,y+h-4,9,5,"#3a2a36");
    rect(x+w-14,y+h-4,9,5,"#3a2a36");
}

function drawPlayer() {
    if(player.inv>0 && Math.floor(player.inv/7)%2===0) return;

    const x = player.x-camera;
    const y = player.y;

    rect(x+6,y,19,9,"#6b3524");
    rect(x+4,y+6,23,7,"#f1b17c");

    rect(x+8,y+10,4,4,"#20243a");
    rect(x+20,y+10,4,4,"#20243a");

    rect(x+7,y+16,19,15,"#e84949");
    rect(x+3,y+18,7,12,"#f1b17c");
    rect(x+24,y+18,7,12,"#f1b17c");

    rect(x+8,y+30,8,10,"#3158b8");
    rect(x+18,y+30,8,10,"#3158b8");

    rect(x+5,y+38,12,4,"#4a2d27");
    rect(x+18,y+38,12,4,"#4a2d27");

    rect(x+2,y-3,27,6,"#e84949");
    rect(x+7,y-7,18,6,"#e84949");
    rect(x+5,y-2,22,3,"#fff");
}

function drawBoss() {
    if(!boss || !boss.alive) return;

    const x = boss.x-camera;
    const y = boss.y;

    const c = boss.hitFlash>0 ? "#fff" : "#8e344e";

    rect(x+12,y+18,58,68,c);
    rect(x+5,y+5,72,35,"#6b2947");

    rect(x+15,y,20,20,"#6b2947");
    rect(x+53,y,20,20,"#6b2947");

    rect(x+19,y+25,13,12,"#ffdf72");
    rect(x+51,y+25,13,12,"#ffdf72");

    rect(x+23,y+28,5,7,"#201b30");
    rect(x+55,y+28,5,7,"#201b30");

    rect(x+32,y+51,22,7,"#351d35");
    rect(x+16,y+83,18,8,"#35223b");
    rect(x+51,y+83,18,8,"#35223b");

    rect(x-8,y-25,98,12,"#291b31");
    rect(x-6,y-23,94*(boss.hp/boss.maxHp),8,"#f04458");

    ctx.fillStyle = "#fff";
    ctx.font = "bold 12px Nunito";
    ctx.fillText("CHEFÃO",x+12,y-31);
}

function draw() {
    drawBackground();
    drawWorld();
    drawBoss();
    drawPlayer();

    ctx.fillStyle = "#fff";
    ctx.font = "bold 15px Nunito";

    if(level===4 && boss?.alive) {
        ctx.fillText("Pule sobre o chefão 5 vezes para vencer!",18,28);
    } else {
        ctx.fillText(world.theme.name.toUpperCase(),18,28);
    }
}

function overlaps(a,b) {
    return a.x < b.x+b.w &&
           a.x+a.w > b.x &&
           a.y < b.y+b.h &&
           a.y+a.h > b.y;
}

function update(dt) {
    const step = dt/16.67;

    if(keys.left) {
        player.vx = -3.3;
        player.facing = -1;
    } else if(keys.right) {
        player.vx = 3.3;
        player.facing = 1;
    } else {
        player.vx *= .78;
    }

    if(jumpQueued && player.onGround) {
        player.vy = -12.2;
        player.onGround = false;
    }

    jumpQueued = false;

    player.vy += .58*step;

    if(player.vy>13) player.vy=13;

    player.x += player.vx*step;
    player.x = Math.max(0,Math.min(world.length-player.w,player.x));

    const oldY = player.y;

    player.y += player.vy*step;
    player.onGround = false;

    world.platforms.forEach(p => {
        if(
            player.x+player.w>p.x &&
            player.x<p.x+p.w &&
            oldY+player.h<=p.y+5 &&
            player.y+player.h>=p.y &&
            player.vy>=0
        ) {
            player.y = p.y-player.h;
            player.vy = 0;
            player.onGround = true;
        }
    });

    if(player.y>H+70) {
        loseLife();
        return;
    }

    if(player.inv>0) player.inv-=step;

    world.coins.forEach(c => {
        if(!c.taken && overlaps(player,{
            x:c.x-10,
            y:c.y-14,
            w:20,
            h:28
        })) {
            c.taken = true;
            coins++;
            score += 100;
            updateHud();
        }
    });

    world.enemies.forEach(e => {
        if(!e.alive) return;

        e.x += e.vx*step;

        if(e.x<e.min || e.x>e.max) {
            e.vx *= -1;
        }

        if(overlaps(player,e)) {
            if(player.vy>1 && player.y+player.h-e.y<19) {
                e.alive = false;
                player.vy = -8;
                score += 200;
                updateHud();
            } else {
                loseLife();
            }
        }
    });

    if(boss?.alive) {
        boss.x += boss.vx*step;

        if(boss.x<1550 || boss.x>1960) {
            boss.vx *= -1;
        }

        if(boss.hitFlash>0) boss.hitFlash-=step;

        if(overlaps(player,boss)) {
            if(
                player.vy>1 &&
                player.y+player.h-boss.y<25 &&
                boss.hitFlash<=0
            ) {
                boss.hp--;
                boss.hitFlash=35;
                player.vy=-10;
                score+=300;
                updateHud();

                if(boss.hp<=0) {
                    boss.alive=false;
                    score+=1000;
                    updateHud();
                }
            } else if(boss.hitFlash<=0) {
                loseLife();
            }
        }
    }

    camera = Math.max(
        0,
        Math.min(world.length-W,player.x-W*.36)
    );

    if(player.x>world.flagX && (level!==4 || !boss.alive)) {
        nextLevel();
    }
}

function loop(now) {
    const dt = Math.min(34,now-lastTime||16);

    lastTime = now;

    if(running) update(dt);

    draw();

    requestAnimationFrame(loop);
}

// CONTROLES DO TECLADO

window.addEventListener("keydown",e => {
    if([
        "ArrowLeft","ArrowRight","ArrowUp",
        " ","a","A","d","D","w","W"
    ].includes(e.key)) {
        e.preventDefault();
    }

    if(e.key==="ArrowLeft" || e.key==="a" || e.key==="A") {
        keys.left=true;
    }

    if(e.key==="ArrowRight" || e.key==="d" || e.key==="D") {
        keys.right=true;
    }

    if(
        (e.key===" " || e.key==="ArrowUp" ||
        e.key==="w" || e.key==="W") && !e.repeat
    ) {
        jumpQueued=true;
    }
});

window.addEventListener("keyup",e => {
    if(e.key==="ArrowLeft" || e.key==="a" || e.key==="A") {
        keys.left=false;
    }

    if(e.key==="ArrowRight" || e.key==="d" || e.key==="D") {
        keys.right=false;
    }
});

// CONTROLES PARA CELULAR

document.querySelectorAll(".control-btn").forEach(btn => {
    const k = btn.dataset.key;

    const down = e => {
        e.preventDefault();
        btn.classList.add("pressed");

        if(k==="jump") {
            jumpQueued=true;
        } else {
            keys[k]=true;
        }
    };

    const up = e => {
        e.preventDefault();
        btn.classList.remove("pressed");

        if(k!=="jump") {
            keys[k]=false;
        }
    };

    btn.addEventListener("pointerdown",down);

    ["pointerup","pointercancel","pointerleave"].forEach(ev => {
        btn.addEventListener(ev,up);
    });
});

// BOTÕES

$("startBtn").addEventListener("click",beginGame);

$("restartBtn").addEventListener("click",() => {
    level=0;
    score=0;
    coins=0;
    lives=3;
    gameOver=false;
    won=false;

    beginGame();
});

// INICIAR

startLevel();

showOverlay(
    "Prepare-se para jogar!",
    "Atravesse cinco mundos, pegue moedas e vença o chefão final.",
    "JOGAR"
);

requestAnimationFrame(loop);
