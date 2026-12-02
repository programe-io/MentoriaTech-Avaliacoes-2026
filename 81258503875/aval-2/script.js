const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("start-btn");
const arena = document.getElementById("arena");
const target = document.getElementById("target");

let score = 0;
let timeLeft = 15;
let timerId = null;
let playing = false;

function moveTarget() {
  const maxX = arena.clientWidth - target.clientWidth;
  const maxY = arena.clientHeight - target.clientHeight;
  const x = Math.floor(Math.random() * (maxX + 1));
  const y = Math.floor(Math.random() * (maxY + 1));
  target.style.left = `${x}px`;
  target.style.top = `${y}px`;
}

function startGame() {
  score = 0;
  timeLeft = 15;
  playing = true;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  startBtn.disabled = true;
  target.style.display = "block";
  moveTarget();

  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft -= 1;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  playing = false;
  clearInterval(timerId);
  target.style.display = "none";
  startBtn.disabled = false;
  alert(`Fim de jogo! Sua pontuação: ${score}`);
}

target.addEventListener("click", () => {
  if (!playing) return;
  score += 1;
  scoreEl.textContent = score;
  moveTarget();
});

startBtn.addEventListener("click", startGame);
