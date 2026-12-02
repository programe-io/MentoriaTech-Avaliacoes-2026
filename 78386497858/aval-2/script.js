// --- NAVEGAÇÃO ENTRE ABAS ---
const tabButtons = document.querySelectorAll(".tab-btn");
const sections = document.querySelectorAll(".game-section");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    sections.forEach((s) => s.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.game).classList.add("active");
    if (btn.dataset.game === "snake") snakePaused = false;
  });
});

// =========================================================
// 1. COBRINHA (SNAKE)
// =========================================================
const canvas = document.getElementById("snake-canvas");
const ctx = canvas.getContext("2d");
const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake, dir, nextDir, food, score, snakePaused, snakeGameOver;
let bestScore = Number(localStorage.getItem("snakeBest") || 0);
document.getElementById("snake-best").textContent = bestScore;

function randomFood() {
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount),
    };
  } while (snake.some((seg) => seg.x === pos.x && seg.y === pos.y));
  return pos;
}

function initSnake() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  dir = { x: 1, y: 0 };
  nextDir = { x: 1, y: 0 };
  score = 0;
  snakePaused = false;
  snakeGameOver = false;
  food = randomFood();
  document.getElementById("snake-score").textContent = score;
  document.getElementById("snake-pause").textContent = "Pausar";
}

function updateSnake() {
  if (!document.getElementById("snake").classList.contains("active")) return;
  if (snakePaused || snakeGameOver) return;

  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  const hitWall = head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount;
  const hitSelf = snake.some((seg) => seg.x === head.x && seg.y === head.y);

  if (hitWall || hitSelf) {
    snakeGameOver = true;
    drawSnakeOverlay("Fim de Jogo!");
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 10;
    document.getElementById("snake-score").textContent = score;
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem("snakeBest", bestScore);
      document.getElementById("snake-best").textContent = bestScore;
    }
    food = randomFood();
  } else {
    snake.pop();
  }
}

function drawSnakeOverlay(text) {
  ctx.fillStyle = "rgba(2, 6, 23, 0.72)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 26px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 - 6);
  ctx.font = "15px system-ui, sans-serif";
  ctx.fillStyle = "#94a3b8";
  ctx.fillText(`Pontuação final: ${score}`, canvas.width / 2, canvas.height / 2 + 24);
}

function drawSnake() {
  if (!document.getElementById("snake").classList.contains("active")) return;

  ctx.fillStyle = "#090d16";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.arc(
    food.x * gridSize + gridSize / 2,
    food.y * gridSize + gridSize / 2,
    gridSize / 2 - 2,
    0,
    Math.PI * 2
  );
  ctx.fill();

  snake.forEach((seg, idx) => {
    ctx.fillStyle = idx === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(seg.x * gridSize + 1, seg.y * gridSize + 1, gridSize - 2, gridSize - 2);
  });

  if (snakeGameOver) drawSnakeOverlay("Fim de Jogo!");
  else if (snakePaused) drawSnakeOverlay("Pausado");
}

window.addEventListener("keydown", (e) => {
  if (!document.getElementById("snake").classList.contains("active")) return;
  const key = e.key.toLowerCase();

  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
    e.preventDefault();
  }

  if (key === "p" && !snakeGameOver) {
    snakePaused = !snakePaused;
    document.getElementById("snake-pause").textContent = snakePaused ? "Continuar" : "Pausar";
    return;
  }

  if ((key === "arrowup" || key === "w") && dir.y !== 1) nextDir = { x: 0, y: -1 };
  else if ((key === "arrowdown" || key === "s") && dir.y !== -1) nextDir = { x: 0, y: 1 };
  else if ((key === "arrowleft" || key === "a") && dir.x !== 1) nextDir = { x: -1, y: 0 };
  else if ((key === "arrowright" || key === "d") && dir.x !== -1) nextDir = { x: 1, y: 0 };
});

document.getElementById("snake-restart").addEventListener("click", initSnake);
document.getElementById("snake-pause").addEventListener("click", () => {
  if (snakeGameOver) return;
  snakePaused = !snakePaused;
  document.getElementById("snake-pause").textContent = snakePaused ? "Continuar" : "Pausar";
});

initSnake();
setInterval(() => {
  updateSnake();
  drawSnake();
}, 110);

// =========================================================
// 2. CAMPO MINADO (MINESWEEPER)
// =========================================================
const msSize = 9;
const msMineCount = 10;
const msBoardEl = document.getElementById("ms-board");
const msStatusEl = document.getElementById("ms-status");
const msMinesEl = document.getElementById("ms-mines");

let msGrid, msOver, msFlags;

function initMinesweeper() {
  msOver = false;
  msFlags = 0;
  msMinesEl.textContent = msMineCount;
  msStatusEl.textContent = "Jogando";
  msBoardEl.innerHTML = "";

  msGrid = Array.from({ length: msSize }, (_, r) =>
    Array.from({ length: msSize }, (_, c) => ({
      r, c, mine: false, revealed: false, flagged: false, count: 0, el: null
    }))
  );

  let placed = 0;
  while (placed < msMineCount) {
    const r = Math.floor(Math.random() * msSize);
    const c = Math.floor(Math.random() * msSize);
    if (!msGrid[r][c].mine) {
      msGrid[r][c].mine = true;
      placed++;
    }
  }

  for (let r = 0; r < msSize; r++) {
    for (let c = 0; c < msSize; c++) {
      if (msGrid[r][c].mine) continue;
      let total = 0;
      forNeighbors(r, c, (nr, nc) => {
        if (msGrid[nr][nc].mine) total++;
      });
      msGrid[r][c].count = total;
    }
  }

  for (let r = 0; r < msSize; r++) {
    for (let c = 0; c < msSize; c++) {
      const btn = document.createElement("button");
      btn.className = "ms-cell";
      btn.addEventListener("click", () => revealCell(r, c));
      btn.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        toggleFlag(r, c);
      });
      msGrid[r][c].el = btn;
      msBoardEl.appendChild(btn);
    }
  }
}

function forNeighbors(r, c, fn) {
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < msSize && nc >= 0 && nc < msSize) fn(nr, nc);
    }
  }
}

function toggleFlag(r, c) {
  if (msOver) return;
  const cell = msGrid[r][c];
  if (cell.revealed) return;

  cell.flagged = !cell.flagged;
  msFlags += cell.flagged ? 1 : -1;
  cell.el.textContent = cell.flagged ? "🚩" : "";
  msMinesEl.textContent = Math.max(0, msMineCount - msFlags);
}

function revealCell(r, c) {
  if (msOver) return;
  const cell = msGrid[r][c];
  if (cell.revealed || cell.flagged) return;

  cell.revealed = true;
  cell.el.classList.add("revealed");

  if (cell.mine) {
    msOver = true;
    cell.el.classList.add("mine");
    cell.el.textContent = "💣";
    msStatusEl.textContent = "Explodiu! 💥";
    msGrid.flat().forEach((item) => {
      if (item.mine && !item.revealed) {
        item.el.classList.add("revealed", "mine");
        item.el.textContent = "💣";
      }
    });
    return;
  }

  if (cell.count > 0) {
    cell.el.textContent = cell.count;
    cell.el.classList.add(`n${cell.count}`);
  } else {
    forNeighbors(r, c, (nr, nc) => revealCell(nr, nc));
  }

  checkMsWin();
}

function checkMsWin() {
  const safeTotal = msSize * msSize - msMineCount;
  const revealedSafe = msGrid.flat().filter((c) => !c.mine && c.revealed).length;
  if (revealedSafe === safeTotal) {
    msOver = true;
    msStatusEl.textContent = "Vitória! 🎉";
  }
}

document.getElementById("ms-restart").addEventListener("click", initMinesweeper);
initMinesweeper();

// =========================================================
// 3. JOGO DA VELHA (TIC-TAC-TOE)
// =========================================================
const tttBoardEl = document.getElementById("ttt-board");
const tttStatusEl = document.getElementById("ttt-status");
const tttModeBtn = document.getElementById("ttt-mode");

let tttCells, tttTurn, tttOver, vsAI = true;

const winLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function initTTT() {
  tttCells = Array(9).fill(null);
  tttTurn = "X";
  tttOver = false;
  tttStatusEl.textContent = "Vez do X";
  tttBoardEl.innerHTML = "";

  for (let i = 0; i < 9; i++) {
    const btn = document.createElement("button");
    btn.className = "ttt-cell";
    btn.addEventListener("click", () => handleTTTMove(i));
    tttBoardEl.appendChild(btn);
  }
}

function evaluateBoard(board) {
  for (const [a, b, c] of winLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  if (board.every(Boolean)) return { winner: "draw", line: null };
  return null;
}

function renderTTT(highlightLine = null) {
  const buttons = tttBoardEl.querySelectorAll(".ttt-cell");
  tttCells.forEach((val, idx) => {
    const btn = buttons[idx];
    btn.textContent = val || "";
    btn.classList.remove("x", "o", "win");
    if (val) btn.classList.add(val.toLowerCase());
    if (highlightLine && highlightLine.includes(idx)) btn.classList.add("win");
    btn.disabled = Boolean(val) || tttOver;
  });
}

function handleTTTMove(idx) {
  if (tttOver || tttCells[idx]) return;
  tttCells[idx] = tttTurn;

  const result = evaluateBoard(tttCells);
  if (result) {
    tttOver = true;
    renderTTT(result.line);
    tttStatusEl.textContent = result.winner === "draw"
      ? "Empate! 🤝"
      : `Jogador ${result.winner} venceu! 🎉`;
    return;
  }

  tttTurn = tttTurn === "X" ? "O" : "X";
  tttStatusEl.textContent = `Vez do ${tttTurn}`;
  renderTTT();

  if (vsAI && tttTurn === "O" && !tttOver) {
    const aiIdx = bestAIMove(tttCells);
    if (aiIdx !== -1) handleTTTMove(aiIdx);
  }
}

function minimax(board, isMaximizing) {
  const res = evaluateBoard(board);
  if (res) {
    if (res.winner === "O") return 10;
    if (res.winner === "X") return -10;
    return 0;
  }

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = "O";
        best = Math.max(best, minimax(board, false));
        board[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = "X";
        best = Math.min(best, minimax(board, true));
        board[i] = null;
      }
    }
    return best;
  }
}

function bestAIMove(board) {
  let bestScore = -Infinity;
  let move = -1;
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = "O";
      const score = minimax(board, false);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

tttModeBtn.addEventListener("click", () => {
  vsAI = !vsAI;
  tttModeBtn.textContent = vsAI ? "Modo: vs IA" : "Modo: 2 Jogadores";
  initTTT();
});

document.getElementById("ttt-restart").addEventListener("click", initTTT);
initTTT();