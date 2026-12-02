const board = document.getElementById("game-board");
const player = document.getElementById("player");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

const step = 16;
let x = 180;
let y = 130;
let score = 0;

function render() {
  const maxX = board.clientWidth - player.offsetWidth;
  const maxY = board.clientHeight - player.offsetHeight;

  x = Math.max(0, Math.min(x, maxX));
  y = Math.max(0, Math.min(y, maxY));

  player.style.left = `${x}px`;
  player.style.top = `${y}px`;
  scoreEl.textContent = score;
}

function handleKeyDown(event) {
  switch (event.key) {
    case "ArrowUp":
    case "w":
      y -= step;
      score += 1;
      break;
    case "ArrowDown":
    case "s":
      y += step;
      score += 1;
      break;
    case "ArrowLeft":
    case "a":
      x -= step;
      score += 1;
      break;
    case "ArrowRight":
    case "d":
      x += step;
      score += 1;
      break;
    default:
      return;
  }
  render();
}

function resetGame() {
  x = 180;
  y = 130;
  score = 0;
  render();
}

document.addEventListener("keydown", handleKeyDown);
restartBtn.addEventListener("click", resetGame);

render();
