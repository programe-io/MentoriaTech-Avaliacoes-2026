const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const arenaEl = document.getElementById("arena");
const targetEl = document.getElementById("target");
const restartBtn = document.getElementById("restart-btn");

let score = 0;
let timeLeft = 15;
let playing = true;
let countdownId = null;

function moveTarget() {
  if (!playing) return;

  const maxX = arenaEl.clientWidth - targetEl.offsetWidth;
  const maxY = arenaEl.clientHeight - targetEl.offsetHeight;

  const randomX = Math.max(0, Math.floor(Math.random() * maxX));
  const randomY = Math.max(0, Math.floor(Math.random() * maxY));

  targetEl.style.left = `${randomX}px`;
  targetEl.style.top = `${randomY}px`;
}

function startTimer() {
  clearInterval(countdownId);
  timeLeft = 15;
  timeEl.textContent = timeLeft;

  countdownId = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(countdownId);
      playing = false;
      targetEl.disabled = true;
      alert(`Fim de jogo! Você fez ${score} pontos.`);
    }
  }, 1000);
}

function resetGame() {
  score = 0;
  playing = true;
  scoreEl.textContent = score;
  targetEl.disabled = false;
  moveTarget();
  startTimer();
}

targetEl.addEventListener("click", () => {
  if (!playing) return;
  score++;
  scoreEl.textContent = score;
  moveTarget();
});

restartBtn.addEventListener("click", resetGame);

moveTarget();
startTimer();
