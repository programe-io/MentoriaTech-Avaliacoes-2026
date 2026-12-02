const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = { x: 180, y: 450, width: 40, height: 40, speed: 6 };
const obstacle = { x: 180, y: -40, width: 40, height: 40, speed: 4 };
const keys = {};
let score = 0;
let gameOver = false;

document.addEventListener("keydown", (e) => (keys[e.key] = true));
document.addEventListener("keyup", (e) => (keys[e.key] = false));

function resetObstacle() {
  obstacle.x = Math.random() * (canvas.width - obstacle.width);
  obstacle.y = -obstacle.height;
  obstacle.speed += 0.25;
  score += 1;
}

function checkCollision(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function update() {
  if (gameOver) return;

  if (keys["ArrowLeft"] && player.x > 0) player.x -= player.speed;
  if (keys["ArrowRight"] && player.x + player.width < canvas.width) {
    player.x += player.speed;
  }

  obstacle.y += obstacle.speed;
  if (obstacle.y > canvas.height) {
    resetObstacle();
  }

  if (checkCollision(player, obstacle)) {
    gameOver = true;
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#4caf50";
  ctx.fillRect(player.x, player.y, player.width, player.height);

  ctx.fillStyle = "#f44336";
  ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);

  ctx.fillStyle = "#fff";
  ctx.font = "18px Arial";
  ctx.fillText(`Pontos: ${score}`, 12, 28);

  if (gameOver) {
    ctx.fillStyle = "#fff";
    ctx.font = "28px Arial";
    ctx.fillText("Game Over!", 125, 250);
  }
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
