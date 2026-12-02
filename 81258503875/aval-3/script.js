const scoreEl = document.getElementById("score");
const arenaEl = document.getElementById("arena");
const targetEl = document.getElementById("target");

let score = 0;

function moveTarget() {
  const maxX = arenaEl.clientWidth - targetEl.clientWidth;
  const maxY = arenaEl.clientHeight - targetEl.clientHeight;

  const randomX = Math.floor(Math.random() * Math.max(0, maxX));
  const randomY = Math.floor(Math.random() * Math.max(0, maxY));

  targetEl.style.left = `${randomX}px`;
  targetEl.style.top = `${randomY}px`;
}

targetEl.addEventListener("click", () => {
  score += 1;
  scoreEl.textContent = score;
  moveTarget();
});
