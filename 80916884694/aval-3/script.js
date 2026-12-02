const arena = document.getElementById("arena");
const target = document.getElementById("target");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart");

let score = 0;

function moveTarget() {
  const maxX = arena.clientWidth - target.offsetWidth;
  const maxY = arena.clientHeight - target.offsetHeight;

  const randomX = Math.max(0, Math.floor(Math.random() * (maxX + 1)));
  const randomY = Math.max(0, Math.floor(Math.random() * (maxY + 1)));

  target.style.left = `${randomX}px`;
  target.style.top = `${randomY}px`;
}

target.addEventListener("click", () => {
  score += 1;
  scoreEl.textContent = score;
  moveTarget();
});

restartBtn.addEventListener("click", () => {
  score = 0;
  scoreEl.textContent = score;
  moveTarget();
});
