// ===== Jogo da Velha =====

<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Jogo da Velha</title>
  <style>
    body { display: flex; flex-direction: column; align-items: center; font-family: sans-serif; background: #0f0f1a; color: #fff; \}
    #tabuleiro { display: grid; grid-template-columns: repeat(3, 100px); gap: 6px; margin: 24px 0; \}
    .casa {
      width: 100px; height: 100px;
      background: rgba(255,255,255,0.08);
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 2.6rem; cursor: pointer;
      transition: background 0.2s;
    \}
    .casa:hover { background: rgba(255,255,255,0.15); \}
    .jogador-x { color: #00ffcc; \}
    .jogador-o { color: #ff00cc; \}
    #reiniciar { padding: 12px 32px; border: none; border-radius: 10px; cursor: pointer; font-weight: 600; background: linear-gradient(45deg, #00ffcc, #00b894); \}
  </style>
</head>
<body>
  <h1>Jogo da Velha</h1>
  <p id="status">Vez do jogador X</p>
  <div id="tabuleiro"></div>
  <button id="reiniciar">Reiniciar</button>
  <script>
    // Cole aqui o código JavaScript acima
  </script>
</body>
</html>$0const tabuleiro = document.getElementById('tabuleiro');
const status = document.getElementById('status');
const botaoReiniciar = document.getElementById('reiniciar');

let jogadorAtual = 'X';
let casas = Array(9).fill('');
let jogoAtivo = true;

// Todas as combinações de vitória possíveis
const combinacoesVitoria = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
  [0, 4, 8], [2, 4, 6]             // diagonais
];

// Cria as 9 casas do tabuleiro
function criarTabuleiro() {
  tabuleiro.innerHTML = '';
  casas.forEach((_, indice) => {
    const casa = document.createElement('div');
    casa.className = 'casa';
    casa.dataset.indice = indice;
    casa.addEventListener('click', () => jogar(indice));
    tabuleiro.appendChild(casa);
  \});
\}

function jogar(indice) {
  if (!jogoAtivo || casas[indice] !== '') return; // casa ocupada ou jogo acabou

  casas[indice] = jogadorAtual;
  tabuleiro.children[indice].textContent = jogadorAtual;
  tabuleiro.children[indice].classList.add(jogadorAtual === 'X' ? 'jogador-x' : 'jogador-o');

  if (verificarVitoria()) {
    status.textContent = `🎉 Jogador \${jogadorAtual\} venceu!`;
    jogoAtivo = false;
    return;
  \}

  if (casas.every(casa => casa !== '')) {
    status.textContent = '🤝 Deu velha (empate)!';
    jogoAtivo = false;
    return;
  \}

  // Troca o jogador
  jogadorAtual = jogadorAtual === 'X' ? 'O' : 'X';
  status.textContent = `Vez do jogador \${jogadorAtual\}`;
\}

function verificarVitoria() {
  return combinacoesVitoria.some(combo =>
    combo.every(indice => casas[indice] === jogadorAtual)
  );
\}

function reiniciar() {
  casas = Array(9).fill('');
  jogadorAtual = 'X';
  jogoAtivo = true;
  status.textContent = 'Vez do jogador X';
  criarTabuleiro();
\}

botaoReiniciar.addEventListener('click', reiniciar);
criarTabuleiro();$0