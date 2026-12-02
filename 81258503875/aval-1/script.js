const arena = document.getElementById("arena");
const target = document.getElementById("target");
const scoreEl = document.getElementById("score");

let score = 0;

function moveTarget() {
  const maxX = arena.clientWidth - target.offsetWidth;
  const maxY = arena.clientHeight - target.offsetHeight;

  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);

  target.style.left = `${x}px`;
  target.style.top = `${y}px`;
}

target.addEventListener("click", () => {
  score += 1;
  scoreEl.textContent = score;
  moveTarget();
});

moveTarget();
