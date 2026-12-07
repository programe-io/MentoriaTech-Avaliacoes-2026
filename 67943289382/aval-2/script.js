/**
 * Beat Master - Motor de Áudio Web Audio API e Lógica do Jogo
 */

// 1. Configuração das Notas Musicais (Escala C Maior)
const NOTES = [
    { key: '1', note: 'Dó', freq: 261.63, class: 'pad-c4' },
    { key: '2', note: 'Ré', freq: 293.66, class: 'pad-d4' },
    { key: '3', note: 'Mi', freq: 329.63, class: 'pad-e4' },
    { key: '4', note: 'Fá', freq: 349.23, class: 'pad-f4' },
    { key: '5', note: 'Sol', freq: 392.00, class: 'pad-g4' },
    { key: '6', note: 'Lá', freq: 440.00, class: 'pad-a4' },
    { key: '7', note: 'Si', freq: 493.88, class: 'pad-b4' },
    { key: '8', note: 'Dó+', freq: 523.25, class: 'pad-c5' }
];

// 2. Estado do Jogo
let gameState = {
    sequence: [],
    playerInput: [],
    score: 0,
    level: 1,
    highScore: localStorage.getItem('beatmaster_highscore') || 0,
    isPlayingSequence: false,
    isGameActive: false,
    mode: 'memory', // 'memory' ou 'free'
    waveType: 'sine'
};

// 3. Web Audio API Context & Analyser
let audioCtx = null;
let analyser = null;
let dataArray = null;
let visualizerAnimationId = null;

// Elementos do DOM
const padGrid = document.getElementById('padGrid');
const btnStart = document.getElementById('btnStart');
const btnFreePlay = document.getElementById('btnFreePlay');
const scoreDisplay = document.getElementById('scoreDisplay');
const levelDisplay = document.getElementById('levelDisplay');
const highScoreDisplay = document.getElementById('highScoreDisplay');
const waveTypeSelect = document.getElementById('waveTypeSelect');
const canvas = document.getElementById('visualizerCanvas');
const canvasCtx = canvas.getContext('2d');
const statusOverlay = document.getElementById('statusOverlay');
const gameCard = document.querySelector('.game-card');

/**
 * Inicialização do Áudio
 */
function initAudio() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
        
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        const bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);
        
        startVisualizer();
        statusOverlay.style.display = 'none';
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

/**
 * Função para Tocar uma Nota Sintetizada Nativamente
 */
function playSound(freq, duration = 0.4) {
    if (!audioCtx) return;

    try {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.type = gameState.waveType;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        // Envelope ADSR Suave para evitar cliques no áudio
        const now = audioCtx.currentTime;
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.3, now + 0.03); // Ataque
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration); // Decaimento

        osc.connect(gainNode);
        gainNode.connect(analyser);
        analyser.connect(audioCtx.destination);

        osc.start(now);
        osc.stop(now + duration);
    } catch (e) {
        console.error("Erro ao emitir som:", e);
    }
}

/**
 * Tocar Som de Erro
 */
function playErrorSound() {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.4);
    
    gainNode.gain.setValueAtTime(0.4, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.4);
}

/**
 * Renderiza os Pads no Grid
 */
function renderPads() {
    padGrid.innerHTML = '';
    NOTES.forEach((item, index) => {
        const pad = document.createElement('button');
        pad.className = `music-pad ${item.class}`;
        pad.dataset.index = index;
        pad.innerHTML = `
            <span class="text-xs opacity-75 font-mono mb-1">[${item.key}]</span>
            <span class="text-base font-extrabold tracking-wide">${item.note}</span>
        `;
        
        // Eventos de Toque e Clique
        pad.addEventListener('mousedown', () => handlePadPress(index));
        pad.addEventListener('touchstart', (e) => {
            e.preventDefault();
            handlePadPress(index);
        });

        padGrid.appendChild(pad);
    });
}

/**
 * Ação ao Pressionar um Pad
 */
function handlePadPress(index) {
    initAudio();
    const note = NOTES[index];
    activatePadVisual(index);
    playSound(note.freq);

    if (gameState.isGameActive && !gameState.isPlayingSequence && gameState.mode === 'memory') {
        gameState.playerInput.push(index);
        checkPlayerInput();
    }
}

/**
 * Ativa o Efeito Visual no Pad
 */
function activatePadVisual(index, duration = 250) {
    const pads = padGrid.children;
    if (pads[index]) {
        pads[index].classList.add('active');
        setTimeout(() => {
            pads[index].classList.remove('active');
        }, duration);
    }
}

/**
 * Desenha o Visualizador de Áudio (Equalizador Canvas)
 */
function startVisualizer() {
    function draw() {
        visualizerAnimationId = requestAnimationFrame(draw);
        
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        const width = canvas.width;
        const height = canvas.height;
        
        canvasCtx.clearRect(0, 0, width, height);

        if (!analyser) return;

        analyser.getByteFrequencyData(dataArray);

        const barWidth = (width / dataArray.length) * 2.5;
        let x = 0;

        for (let i = 0; i < dataArray.length; i++) {
            const barHeight = (dataArray[i] / 255) * height;

            // Gradient para as barras do equalizador
            const gradient = canvasCtx.createLinearGradient(0, height, 0, 0);
            gradient.addColorStop(0, '#06b6d4');
            gradient.addColorStop(0.5, '#a855f7');
            gradient.addColorStop(1, '#ec4899');

            canvasCtx.fillStyle = gradient;
            canvasCtx.fillRect(x, height - barHeight, barWidth - 2, barHeight);

            x += barWidth;
        }
    }
    draw();
}

/**
 * Lógica do Jogo de Memória Musical
 */
function startNewGame() {
    initAudio();
    gameState.sequence = [];
    gameState.playerInput = [];
    gameState.score = 0;
    gameState.level = 1;
    gameState.isGameActive = true;
    gameState.mode = 'memory';
    
    updateScoreBoard();
    btnStart.textContent = "Reiniciar Jogo";
    nextRound();
}

function nextRound() {
    gameState.playerInput = [];
    gameState.isPlayingSequence = true;
    
    // Adiciona uma nova nota aleatória à sequência
    const randomIndex = Math.floor(Math.random() * NOTES.length);
    gameState.sequence.push(randomIndex);

    updateScoreBoard();
    
    // Reproduz a sequência atual
    setTimeout(() => {
        playSequence();
    }, 600);
}

async function playSequence() {
    for (let i = 0; i < gameState.sequence.length; i++) {
        const noteIndex = gameState.sequence[i];
        const note = NOTES[noteIndex];
        
        await new Promise(resolve => {
            setTimeout(() => {
                activatePadVisual(noteIndex, 400);
                playSound(note.freq, 0.4);
                resolve();
            }, 500);
        });
    }
    gameState.isPlayingSequence = false;
}

function checkPlayerInput() {
    const currentIndex = gameState.playerInput.length - 1;

    // Erro do jogador
    if (gameState.playerInput[currentIndex] !== gameState.sequence[currentIndex]) {
        gameOver();
        return;
    }

    // Acertou a sequência completa da rodada
    if (gameState.playerInput.length === gameState.sequence.length) {
        gameState.score += gameState.level * 10;
        gameState.level++;
        
        if (gameState.score > gameState.highScore) {
            gameState.highScore = gameState.score;
            localStorage.setItem('beatmaster_highscore', gameState.highScore);
        }

        setTimeout(() => {
            nextRound();
        }, 800);
    }
}

function gameOver() {
    playErrorSound();
    gameState.isGameActive = false;
    
    gameCard.classList.add('error');
    setTimeout(() => gameCard.classList.remove('error'), 500);

    alert(`❌ Fim de Jogo!\n\nSua pontuação final foi: ${gameState.score}\nNível alcançado: ${gameState.level}`);
    btnStart.textContent = "Jogar Novamente";
}

function updateScoreBoard() {
    scoreDisplay.textContent = gameState.score;
    levelDisplay.textContent = gameState.level;
    highScoreDisplay.textContent = gameState.highScore;
}

/**
 * Event Listeners e Atalhos do Teclado
 */
btnStart.addEventListener('click', startNewGame);

btnFreePlay.addEventListener('click', () => {
    initAudio();
    gameState.isGameActive = false;
    gameState.mode = 'free';
    btnStart.textContent = "Iniciar Jogo";
    alert("🎵 Modo Livre Ativado! Toque nas notas ou use o teclado (1 a 8) para criar suas próprias músicas!");
});

waveTypeSelect.addEventListener('change', (e) => {
    gameState.waveType = e.target.value;
});

// Atalhos do Teclado (Teclas 1 a 8)
window.addEventListener('keydown', (e) => {
    const noteIndex = NOTES.findIndex(n => n.key === e.key);
    if (noteIndex !== -1 && !e.repeat) {
        handlePadPress(noteIndex);
    }
});

// Inicialização da Página
highScoreDisplay.textContent = gameState.highScore;
renderPads();