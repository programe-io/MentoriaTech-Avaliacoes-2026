const MAX_ATTEMPTS = 7;

let secretNumber = generateSecretNumber();
let usedAttempts = 0;

const form = document.getElementById("guess-form");
const input = document.getElementById("guess-input");
const submitBtn = form.querySelector("button[type='submit']");
const messageEl = document.getElementById("message");
const attemptsEl = document.getElementById("attempts");
const restartBtn = document.getElementById("restart-btn");

function generateSecretNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

function endGame(won) {
  input.disabled = true;
  submitBtn.disabled = true;
  restartBtn.classList.remove("hidden");

  if (!won) {
    messageEl.textContent = `Acabaram as tentativas! O número era ${secretNumber}.`;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const guess = Number(input.value);
  if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
    messageEl.textContent = "Digite um número inteiro entre 1 e 100.";
    return;
  }

  usedAttempts += 1;
  attemptsEl.textContent = `Tentativas usadas: ${usedAttempts} / ${MAX_ATTEMPTS}`;

  if (guess === secretNumber) {
    messageEl.textContent = `Acertou! O número secreto era ${secretNumber}.`;
    endGame(true);
  } else if (usedAttempts >= MAX_ATTEMPTS) {
    endGame(false);
  } else if (guess < secretNumber) {
    messageEl.textContent = "O número secreto é MAIOR.";
  } else {
    messageEl.textContent = "O número secreto é MENOR.";
  }

  input.value = "";
  input.focus();
});

restartBtn.addEventListener("click", () => {
  secretNumber = generateSecretNumber();
  usedAttempts = 0;
  input.disabled = false;
  submitBtn.disabled = false;
  input.value = "";
  messageEl.textContent = `Você tem ${MAX_ATTEMPTS} tentativas.`;
  attemptsEl.textContent = `Tentativas usadas: 0 / ${MAX_ATTEMPTS}`;
  restartBtn.classList.add("hidden");
  input.focus();
});
