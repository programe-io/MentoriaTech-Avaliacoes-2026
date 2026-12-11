// ===== CORRIDA TURBO - JAVASCRIPT PURO =====
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const pointsEl = document.getElementById('points');
const bestEl = document.getElementById('best');
const speedEl = document.getElementById('speed');
const gameOverEl = document.getElementById('gameOver');
const finalScoreEl = document.getElementById('finalScore');

// Estado do jogo
let player, enemies, speed, points, playing, interval, roadOffset = 0;
let best = localStorage.getItem('turboBest') || 0;
bestEl.innerText = best;

// Cria o jogador
function criarJogador() {
  return { x: 145, y: 450, w: 60, h: 90, cor: '#ff0055' };
  }

  function startGame() {
    player = criarJogador();
      enemies = [];
        speed = 5;
          points = 0;
            playing = true;
              pointsEl.innerText = 0;
                speedEl.innerText = 1;
                  gameOverEl.style.display = 'none';
                    clearInterval(interval);
                      interval = setInterval(atualizar, 20);
                      }

                      function