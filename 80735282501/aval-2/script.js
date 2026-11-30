const celulas = document.querySelectorAll('.celula');
const textoStatus = document.getElementById('status');
const botaoReiniciar = document.getElementById('reiniciar');

let jogadorAtual = 'X';
let jogoAtivo = true;
let estadoTabuleiro = ['', '', '', '', '', '', '', '', ''];

const combinacoesVitoria = [, [3, 4, 5], [6, 7, 8], // Linhas, [1, 4, 7], [2, 5, 8], // Colunas, [2, 4, 6]             // Diagonais
];

function lidarComClique(evento) {
  const celula = evento.target;
  const index = celula.getAttribute('data-index');

  if (estadoTabuleiro[index] !== '' || !jogoAtivo) {
    return;
  }

  estadoTabuleiro[index] = jogadorAtual;
  celula.textContent = jogadorAtual;
  celula.classList.add(jogadorAtual.toLowerCase());

  verificarResultado();
}

function verificarResultado() {
  let venceu = false;

  for (let i = 0; i < combinacoesVitoria.length; i++) {
    const [a, b, c] = combinacoesVitoria[i];
    if (
      estadoTabuleiro[a] &&
      estadoTabuleiro[a] === estadoTabuleiro[b] &&
      estadoTabuleiro[a] === estadoTabuleiro[c]
    ) {
      venceu = true;
      break;
    }
  }

  if (venceu) {
    textoStatus.textContent = `Jogador ${jogadorAtual} venceu!`;
    jogoAtivo = false;
    return;
  }

  if (!estadoTabuleiro.includes('')) {
    textoStatus.textContent = 'Empate!';
    jogoAtivo = false;
    return;
  }

  jogadorAtual = jogadorAtual === 'X' ? 'O' : 'X';
  textoStatus.textContent = `Vez do jogador: ${jogadorAtual}`;
}

function reiniciarJogo() {
  jogadorAtual = 'X';
  jogoAtivo = true;
  estadoTabuleiro = ['', '', '', '', '', '', '', '', ''];
  textoStatus.textContent = `Vez do jogador: ${jogadorAtual}`;
  
  celulas.forEach(celula => {
    celula.textContent = '';
    celula.classList.remove('x', 'o');
  });
}

celulas.forEach(celula => celula.addEventListener('click', lidarComClique));
botaoReiniciar.addEventListener('click', reiniciarJogo);
