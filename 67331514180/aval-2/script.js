DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Contador Interativo</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="card">
    <h1>Contador</h1>
    <p id="valor" class="numero">0</p>

    <div class="acoes">
      <button id="btn-menos" type="button">-</button>
      <button id="btn-reset" type="button">Zerar</button>
      <button id="btn-mais" type="button">+</button>
    </div>
  </main>

  <script src="script.js"></script>
</body>
</html>
Use o código com cuidado.

2. style.css

css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: Arial, sans-serif;
}

body {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #f3f4f6;
  color: #111827;
}

.card {
  background: #ffffff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  text-align: center;
  width: 280px;
}

.numero {
  font-size: 3rem;
  font-weight: bold;
  margin: 1.25rem 0;
  color: #2563eb;
}

.acoes {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}

button {
  padding: 0.6rem 1rem;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #2563eb;
  color: #ffffff;
  transition: opacity 0.15s ease;
}

button:hover {
  opacity: 0.9;
}

#btn-reset {
  background: #6b7280;
}
Use o código com cuidado.

3. script.js

javascript
let contador = 0;

const valorEl = document.getElementById("valor");
const btnMais = document.getElementById("btn-mais");
const btnMenos = document.getElementById("btn-menos");
const btnReset = document.getElementById("btn-reset");

function atualizarTela() {
  valorEl.textContent = contador;
}

btnMais.addEventListener("click", () => {
  contador += 1;
  atualizarTela();
});

btnMenos.addEventListener("click", () => {
  contador -= 1;
  atualizarTela();
});

btnReset.addEventListener("click", () => {
  contador = 0;
  atualizarTela();
});