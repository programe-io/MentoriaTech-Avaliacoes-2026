
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Meu Jogo - Corrida 2D</title>
<style>
* { box-sizing: border-box; }
body {
  margin: 0;
  background: #101820;
  color: white;
  font-family: Arial, sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
}
h1 { color: #ffd43b; margin: 15px 0 8px; }
#hud {
  display: flex;
  justify-content: space-around;
  width: min(420px, 100%);
  padding: 12px;
  background: #263746;
  font-weight: bold;
}
#game {
  display: block;
  width: min(420px, 100%);
  height: auto;
  background: #333;
  border: 3px solid #fff;
}
#menu {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%,-50%);
  width: min(340px, 90%);
  background: #172633;
  border: 2px solid #ffd43b;
  border-radius: 15px;
  padding: 25px;
  text-align: center;
  z-index: 2;
}
button {
  border: 0;
  border-radius: 9px;
  padding: 13px 22px;
  margin: 5px;
  background: #ffd43b;
  color: #172633;
  font-weight: bold;
  cursor: pointer;
  font-size: 16px;
}
#controls {
  display: flex;
  justify-content: center;
  gap: 35px;
  padding: 12px;
}
#controls button { width: 90px; font-size: 25px; }
#help { color: #cbd5e1; text-align: center; padding: 5px 15px; }
</style>
</head>
<body>

<h1>🏁 MEU JOGO</h1>

<div id="hud">
  <span>Pontos: <span id="score">0</span></span>
  <span>Recorde: <span id="record">0</span></span>
  <span>Velocidade: <span id="speed">1</span></span>
</div>

<div style="position:relative;width:min(420px,100%)">
  <canvas id="game" width="420" height="650"></canvas>
  <div id="menu">
    <h2 id="menuTitle">🏎️ MEU JOGO</h2>
    <p id="message">Desvie dos carros e faça a maior pontuação!</p>
    <button id="start">COMEÇAR</button>
  </div>
</div>

<div id="controls">
  <button id="left">⬅️</button>
  <button id="right">➡️</button>
</div>
<p id="help">Use ← → ou A e D para movimentar seu carro.</p>

<script>
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const recordEl = document.getElementById("record");
const speedEl = document.getElementById("speed");
const menu = document.getElementById("menu");
const startBtn = document.getElementById("start");

const lanes = [105, 210, 315];

let player = {
  lane: 1,
  x: lanes[1],
  y: 530,
  width: 48,
  height: 85
};

let enemies = [];
let score = 0;
let speed = 4;
let roadOffset = 0;
let running = false;
let animation;
let spawnTimer = 0;
let lastTime = 0;

let record = Number(localStorage.getItem("meuJogoRecord")) || 0;
recordEl.textContent = record;

function drawCar(x, y, color, isPlayer=false) {
  ctx.fillStyle = "#111";
  ctx.fillRect(x-24, y+10, 8, 22);
  ctx.fillRect(x+16, y+10, 8, 22);
  ctx.fillRect(x-24, y+55, 8, 22);
  ctx.fillRect(x+16, y+55, 8, 22);

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x-19, y, 38, 85, 9);
  ctx.fill();

  ctx.fillStyle = "#9eeaff";
  ctx.fillRect(x-14, y+15, 28, 22);
  ctx.fillStyle = "#172633";
  ctx.fillRect(x-14, y+48, 28, 17);

  ctx.fillStyle = isPlayer ? "#fff" : "#ffdf80";
  ctx.fillRect(x-16, y+3, 9, 5);
  ctx.fillRect(x+7, y+3, 9, 5);

  ctx.fillStyle = "#ff3030";
  ctx.fillRect(x-16, y+76, 9, 5);
  ctx.fillRect(x+7, y+76, 9, 5);
}

function drawRoad(delta) {
  ctx.fillStyle = "#247a3b";
  ctx.fillRect(0,0,420,650);

  ctx.fillStyle = "#343a40";
  ctx.fillRect(55,0,310,650);

  ctx.fillStyle = "#fff";
  ctx.fillRect(55,0,5,650);
  ctx.fillRect(360,0,5,650);

  roadOffset = (roadOffset + speed * delta / 16.67) % 80;

  ctx.fillStyle = "#fff";
  for(let y=-80+roadOffset; y<650; y+=80) {
    ctx.fillRect(157,y,6,43);
    ctx.fillRect(257,y,6,43);
  }
}

function spawnEnemy() {
  const lane = Math.floor(Math.random()*3);
  const colors = ["#e63946","#f4a261","#9b5de5","#00b4d8"];
  enemies.push({
    x: lanes[lane],
    y: -100,
    color: colors[Math.floor(Math.random()*colors.length)],
    passed: false
  });
}

function collision(a,b) {
  return Math.abs(a.x-b.x) < 34 &&
         Math.abs(a.y-b.y) < 72;
}

function update(delta) {
  const factor = delta / 16.67;

  player.x += (lanes[player.lane]-player.x)*0.25*factor;

  spawnTimer += delta;
  if(spawnTimer > Math.max(450, 1100-score*2)) {
    spawnEnemy();
    spawnTimer = 0;
  }

  enemies.forEach(enemy => {
    enemy.y += speed*factor;

    if(collision(player,enemy)) {
      gameOver();
    }

    if(!enemy.passed && enemy.y > player.y+85) {
      enemy.passed = true;
      score += 10;
    }
  });

  enemies = enemies.filter(e=>e.y<750);

  speed = Math.min(12, 4+score/250);
  score += delta/1000;

  scoreEl.textContent = Math.floor(score);
  speedEl.textContent = speed.toFixed(1);
}

function draw() {
  drawRoad(16.67);

  enemies.forEach(e=>drawCar(e.x,e.y,e.color));
  drawCar(player.x,player.y,"#00c853",true);
}

function loop(time) {
  if(!running) return;

  const delta = Math.min(time-lastTime || 16.67, 40);
  lastTime = time;

  drawRoad(delta);
  update(delta);
  enemies.forEach(e=>drawCar(e.x,e.y,e.color));
  drawCar(player.x,player.y,"#00c853",true);

  animation = requestAnimationFrame(loop);
}

function startGame() {
  cancelAnimationFrame(animation);

  score = 0;
  speed = 4;
  enemies = [];
  spawnTimer = 0;
  roadOffset = 0;
  player.lane = 1;
  player.x = lanes[1];
  running = true;
  lastTime = performance.now();

  menu.style.display = "none";
  scoreEl.textContent = "0";

  animation = requestAnimationFrame(loop);
}

function gameOver() {
  running = false;
  cancelAnimationFrame(animation);

  const finalScore = Math.floor(score);

  if(finalScore > record) {
    record = finalScore;
    localStorage.setItem("meuJogoRecord",record);
    recordEl.textContent = record;
  }

  document.getElementById("menuTitle").textContent = "💥 GAME OVER";
  document.getElementById("message").textContent =
    "Sua pontuação: "+finalScore+" pontos!";

  startBtn.textContent = "JOGAR NOVAMENTE";
  menu.style.display = "block";
}

function move(direction) {
  if(!running) return;
  player.lane = Math.max(0,Math.min(2,player.lane+direction));
}

document.addEventListener("keydown", e=>{
  if(["ArrowLeft","ArrowRight","a","d","A","D"].includes(e.key))
    e.preventDefault();

  if(e.key==="ArrowLeft" || e.key.toLowerCase()==="a")
    move(-1);

  if(e.key==="ArrowRight" || e.key.toLowerCase()==="d")
    move(1);
});

document.getElementById("left").addEventListener("click",()=>move(-1));
document.getElementById("right").addEventListener("click",()=>move(1));

startBtn.addEventListener("click",startGame);

// Renderização inicial
drawRoad(0);
drawCar(player.x,player.y,"#00c853",true);
</script>
</body>
</html>
