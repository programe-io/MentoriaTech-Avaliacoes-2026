const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

const player = { x: 180, y: 350, width: 40, height: 20, speed: 6 };
const block = { x: Math.random() * 360, y: -20, width: 40, height: 20, speed: 3 };
const keys = {};
let score = 0;
let gameOver = false;

window.addEventListener("keydown", (e) => (keys[e.key] = true));
window.addEventListener("keyup", (e) => (keys[e.key] = false));

function update() {
  if (gameOver) return;

  if (keys["ArrowLeft"] && player.x > 0) player.x -= player.speed;
  if (keys["ArrowRight"] && player.x + player.width < canvas.width) {
    player.x += player.speed;
  }

  block.y += block.speed;
  if (block.y > canvas.height) {
    block.y = -20;
    block.x = Math.random() * (canvas.width - block.width);
    score += 1;
    scoreEl.textContent = score;
    block.speed += 0.2;
  }

  const hit =
    player.x < block.x + block.width &&
    player.x + player.width > block.x &&
    player.y < block.y + block.height &&
    player.y + player.height > block.y;

  if (hit) gameOver = true;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#22c55e";
  ctx.fillRect(player.x, player.y, player.width, player.height);

  ctx.fillStyle = "#ef4444";
  ctx.fillRect(block.x, block.y, block.width, block.height);

  if (gameOver) {
    ctx.fillStyle = "#ffffff";
    ctx.font = "24px Arial";
    ctx.fillText("Game Over", 135, 200);
  }
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();
