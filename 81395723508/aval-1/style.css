<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Neon Underground - Arcade Racing</title>
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;700&display=swap" rel="stylesheet">
    <style>
        /* Reset e Estilos Globais */
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            user-select: none;
            -webkit-user-select: none;
            touch-action: none;
        }

        body, html {
            width: 100%;
            height: 100%;
            background-color: #05050a;
            color: #ffffff;
            font-family: 'Rajdhani', sans-serif;
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        /* Container Principal do Jogo */
        #game-wrapper {
            position: relative;
            width: 100%;
            height: 100%;
            max-width: 100vw;
            max-height: 100vh;
            overflow: hidden;
            background: radial-gradient(circle at center, #0e1024 0%, #05050a 100%);
        }

        canvas {
            display: block;
            width: 100%;
            height: 100%;
        }

        /* Tipografia Neon */
        .font-orbitron {
            font-family: 'Orbitron', sans-serif;
        }

        .neon-text-cyan {
            color: #00f3ff;
            text-shadow: 0 0 8px rgba(0, 243, 255, 0.8), 0 0 20px rgba(0, 243, 255, 0.4);
        }

        .neon-text-pink {
            color: #ff0055;
            text-shadow: 0 0 8px rgba(255, 0, 85, 0.8), 0 0 20px rgba(255, 0, 85, 0.4);
        }

        .neon-text-yellow {
            color: #ffcc00;
            text-shadow: 0 0 8px rgba(255, 204, 0, 0.8);
        }

        /* HUD Superior durante a corrida */
        #hud {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            padding: 16px 24px;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            pointer-events: none;
            z-index: 10;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        #hud.active {
            opacity: 1;
        }

        .hud-panel {
            background: rgba(10, 12, 26, 0.75);
            border: 1px solid rgba(0, 243, 255, 0.3);
            backdrop-filter: blur(6px);
            border-radius: 12px;
            padding: 10px 18px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.6), inset 0 0 10px rgba(0, 243, 255, 0.1);
        }

        .hud-label {
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: #8a99b8;
        }

        .hud-value {
            font-family: 'Orbitron', sans-serif;
            font-size: 1.5rem;
            font-weight: 700;
            color: #fff;
        }

        /* Velocímetro e Barra de Nitro */
        .speed-nitro-box {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 8px;
        }

        .speed-display {
            display: flex;
            align-items: baseline;
            gap: 6px;
        }

        .speed-number {
            font-family: 'Orbitron', sans-serif;
            font-size: 2.2rem;
            font-weight: 900;
            color: #00f3ff;
            text-shadow: 0 0 12px rgba(0, 243, 255, 0.6);
            line-height: 1;
        }

        .speed-unit {
            font-size: 0.9rem;
            font-weight: 700;
            color: #ff0055;
        }

        .nitro-container {
            width: 180px;
            height: 14px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 7px;
            overflow: hidden;
            border: 1px solid rgba(0, 243, 255, 0.4);
            position: relative;
        }

        #nitro-bar {
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, #0077ff, #00f3ff, #ffffff);
            box-shadow: 0 0 12px #00f3ff;
            transition: width 0.08s linear;
        }

        #nitro-bar.active-nitro {
            background: linear-gradient(90deg, #ff0055, #ff9900, #ffff00);
            box-shadow: 0 0 16px #ff0055;
        }

        /* Alerta de Polícia e Desvio */
        #alert-banner {
            position: absolute;
            top: 90px;
            left: 50%;
            transform: translateX(-50%);
            font-family: 'Orbitron', sans-serif;
            font-weight: 900;
            font-size: 1.1rem;
            letter-spacing: 2px;
            padding: 6px 18px;
            border-radius: 20px;
            background: rgba(255, 0, 85, 0.2);
            border: 1px solid #ff0055;
            color: #fff;
            text-shadow: 0 0 10px #ff0055;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.25s, transform 0.25s;
            z-index: 12;
            white-space: nowrap;
        }

        /* Botão de Som */
        #btn-sound {
            pointer-events: auto;
            background: rgba(10, 12, 26, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #fff;
            border-radius: 10px;
            padding: 8px 12px;
            cursor: pointer;
            font-size: 1.1rem;
            margin-top: 8px;
            transition: all 0.2s;
        }

        #btn-sound:hover {
            border-color: #00f3ff;
            color: #00f3ff;
        }

        /* Telas de Overlay (Menu Inicial e Game Over) */
        .overlay-screen {
            position: absolute;
            inset: 0;
            background: rgba(6, 8, 18, 0.86);
            backdrop-filter: blur(8px);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 20px;
            z-index: 20;
            text-align: center;
            transition: opacity 0.35s ease, visibility 0.35s ease;
        }

        .overlay-screen.hidden {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
        }

        .game-title {
            font-family: 'Orbitron', sans-serif;
            font-size: clamp(2rem, 6vw, 4rem);
            font-weight: 900;
            letter-spacing: 3px;
            margin-bottom: 4px;
            text-transform: uppercase;
            font-style: italic;
        }

        .game-subtitle {
            font-size: clamp(0.9rem, 2.5vw, 1.2rem);
            letter-spacing: 5px;
            color: #a0b0d0;
            margin-bottom: 24px;
            text-transform: uppercase;
        }

        /* Card de Configuração / Garagem */
        .garage-card {
            background: rgba(15, 19, 38, 0.9);
            border: 1px solid rgba(0, 243, 255, 0.35);
            border-radius: 16px;
            padding: 22px 28px;
            max-width: 460px;
            width: 100%;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.7), 0 0 25px rgba(0, 243, 255, 0.15);
            margin-bottom: 24px;
        }

        .section-title {
            font-size: 0.85rem;
            letter-spacing: 2px;
            color: #8a99b8;
            text-transform: uppercase;
            margin-bottom: 12px;
        }

        /* Seletor de Cores do Carro */
        .color-selector {
            display: flex;
            justify-content: center;
            gap: 14px;
            margin-bottom: 20px;
        }

        .color-btn {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 3px solid transparent;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
            position: relative;
        }

        .color-btn:hover {
            transform: scale(1.12);
        }

        .color-btn.selected {
            border-color: #ffffff;
            transform: scale(1.18);
            box-shadow: 0 0 15px currentColor;
        }

        /* Toggle Polícia */
        .police-toggle-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: rgba(255, 255, 255, 0.05);
            padding: 10px 16px;
            border-radius: 10px;
            margin-bottom: 16px;
        }

        .toggle-btn {
            background: #1e2542;
            border: 1px solid #3a4775;
            color: #fff;
            padding: 6px 14px;
            border-radius: 8px;
            font-family: 'Orbitron', sans-serif;
            font-size: 0.8rem;
            cursor: pointer;
            transition: all 0.2s;
        }

        .toggle-btn.active {
            background: rgba(255, 0, 85, 0.25);
            border-color: #ff0055;
            color: #ff0055;
            box-shadow: 0 0 12px rgba(255, 0, 85, 0.4);
        }

        /* Botão Principal Neon */
        .btn-primary {
            font-family: 'Orbitron', sans-serif;
            font-size: 1.15rem;
            font-weight: 800;
            letter-spacing: 2px;
            text-transform: uppercase;
            color: #05050a;
            background: linear-gradient(135deg, #00f3ff 0%, #00a8ff 100%);
            border: none;
            border-radius: 12px;
            padding: 16px 42px;
            cursor: pointer;
            box-shadow: 0 0 20px rgba(0, 243, 255, 0.6), inset 0 0 8px rgba(255, 255, 255, 0.6);
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .btn-primary:hover {
            transform: translateY(-2px) scale(1.03);
            box-shadow: 0 0 30px rgba(0, 243, 255, 0.9);
        }

        .btn-primary:active {
            transform: translateY(1px) scale(0.98);
        }

        /* Instruções Rápidas */
        .controls-hint {
            font-size: 0.85rem;
            color: #8a99b8;
            line-height: 1.5;
        }

        .key-badge {
            display: inline-block;
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.25);
            border-radius: 5px;
            padding: 2px 7px;
            font-family: 'Orbitron', sans-serif;
            font-size: 0.72rem;
            color: #fff;
            margin: 0 2px;
        }

        /* Controles Touch na Tela (Mobile / Tablet) */
        #mobile-controls {
            position: absolute;
            bottom: 20px;
            left: 0;
            width: 100%;
            padding: 0 20px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            z-index: 15;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s;
        }

        #mobile-controls.active {
            opacity: 1;
        }

        .touch-group {
            display: flex;
            gap: 14px;
            pointer-events: auto;
        }

        .touch-btn {
            width: 68px;
            height: 68px;
            border-radius: 50%;
            background: rgba(12, 16, 34, 0.65);
            border: 2px solid rgba(0, 243, 255, 0.45);
            color: #00f3ff;
            font-size: 1.5rem;
            display: flex;
            justify-content: center;
            align-items: center;
            backdrop-filter: blur(4px);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
            cursor: pointer;
            transition: transform 0.1s, background 0.1s;
        }

        .touch-btn:active, .touch-btn.pressed {
            background: rgba(0, 243, 255, 0.3);
            transform: scale(0.92);
            border-color: #ffffff;
        }

        .touch-btn-nitro {
            width: 76px;
            height: 76px;
            border-color: rgba(255, 0, 85, 0.65);
            color: #ff0055;
            font-family: 'Orbitron', sans-serif;
            font-weight: 900;
            font-size: 0.85rem;
            letter-spacing: 1px;
        }

        .touch-btn-nitro:active, .touch-btn-nitro.pressed {
            background: rgba(255, 0, 85, 0.35);
            color: #fff;
        }

        /* Estatísticas Game Over */
        .stats-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 14px;
            margin: 18px 0 24px;
        }

        .stat-item {
            background: rgba(255, 255, 255, 0.04);
            padding: 12px;
            border-radius: 10px;
            border: 1px solid rgba(255, 255, 255, 0.08);
        }

        @media (min-width: 900px) {
            /* Em telas grandes, deixa os botões touch mais discretos caso não seja touch */
            .touch-btn {
                opacity: 0.45;
            }
            .touch-btn:hover {
                opacity: 0.9;
            }
        }
    </style>
</head>
<body>

<div id="game-wrapper">
    <!-- Canvas Principal do Jogo -->
    <canvas id="gameCanvas"></canvas>

    <!-- HUD em Tempo Real -->
    <div id="hud">
        <div style="display: flex; flex-direction: column; align-items: flex-start;">
            <div class="hud-panel">
                <div class="hud-label">Pontuação</div>
                <div class="hud-value neon-text-cyan" id="hud-score">0</div>
                <div style="margin-top: 6px; display: flex; gap: 12px; font-size: 0.85rem; color: #a0b0d0;">
                    <span>RECORDE: <strong id="hud-highscore" style="color:#fff;">0</strong></span>
                    <span>DESVIOS: <strong id="hud-nearmiss" style="color:#ffcc00;">0</strong></span>
                </div>
            </div>
            <button id="btn-sound" title="Ativar/Desativar Áudio">🔊 SOM: ON</button>
        </div>

        <div class="hud-panel speed-nitro-box">
            <div class="speed-display">
                <span class="speed-number" id="hud-speed">0</span>
                <span class="speed-unit">KM/H</span>
            </div>
            <div style="width: 100%; display: flex; justify-content: space-between; align-items: center;">
                <span class="hud-label" style="font-size: 0.65rem;">NITRO N2O</span>
                <span id="nitro-status-text" style="font-size: 0.65rem; color: #00f3ff; font-weight: 700;">PRONTO</span>
            </div>
            <div class="nitro-container">
                <div id="nitro-bar"></div>
            </div>
        </div>
    </div>

    <!-- Banner de Eventos (Near Miss / Polícia) -->
    <div id="alert-banner">DESVIO PERFEITO +250!</div>

    <!-- Controles Touch na Tela -->
    <div id="mobile-controls">
        <div class="touch-group">
            <button class="touch-btn" id="btn-left" aria-label="Esquerda">◀</button>
            <button class="touch-btn" id="btn-right" aria-label="Direita">▶</button>
        </div>
        <div class="touch-group">
            <button class="touch-btn" id="btn-brake" aria-label="Frear" style="width: 58px; height: 58px; font-size: 1rem;">▼</button>
            <button class="touch-btn touch-btn-nitro" id="btn-nitro" aria-label="Nitro">NITRO</button>
        </div>
    </div>

    <!-- Tela Inicial / Garagem -->
    <div id="start-screen" class="overlay-screen">
        <div class="game-title neon-text-cyan">NEON <span class="neon-text-pink">UNDERGROUND</span></div>
        <div class="game-subtitle">Midnight Street Racing</div>

        <div class="garage-card">
            <div class="section-title">Escolha a Pintura & Neon do Carro</div>
            <div class="color-selector" id="color-selector">
                <button class="color-btn selected" data-body="#00f3ff" data-glow="#00f3ff" style="background: #00f3ff; color: #00f3ff;" title="Ciano Elétrico"></button>
                <button class="color-btn" data-body="#ff0055" data-glow="#ff0055" style="background: #ff0055; color: #ff0055;" title="Carmesim Neon"></button>
                <button class="color-btn" data-body="#ffcc00" data-glow="#ffaa00" style="background: #ffcc00; color: #ffcc00;" title="Ouro Solar"></button>
                <button class="color-btn" data-body="#b829ff" data-glow="#b829ff" style="background: #b829ff; color: #b829ff;" title="Roxo Meia-Noite"></button>
                <button class="color-btn" data-body="#00ff88" data-glow="#00ff88" style="background: #00ff88; color: #00ff88;" title="Verde Tóxico"></button>
            </div>

            <div class="police-toggle-row">
                <div style="text-align: left;">
                    <div style="font-weight: 700; font-size: 0.95rem;">Perseguição Policial</div>
                    <div style="font-size: 0.75rem; color: #8a99b8;">Interceptadores perseguem você em alta velocidade</div>
                </div>
                <button id="toggle-police" class="toggle-btn active">ATIVADA</button>
            </div>

            <div class="controls-hint">
                <p><span class="key-badge">◀</span> <span class="key-badge">▶</span> ou <span class="key-badge">A</span> <span class="key-badge">D</span> para esterçar</p>
                <p style="margin-top: 4px;"><span class="key-badge">▲</span>/<span class="key-badge">W</span> Acelerar &bull; <span class="key-badge">▼</span>/<span class="key-badge">S</span> Frear &bull; <span class="key-badge">ESPAÇO</span>/<span class="key-badge">SHIFT</span> Nitro</p>
            </div>
        </div>

        <button id="btn-start" class="btn-primary">ACELERAR</button>
    </div>

    <!-- Tela de Game Over -->
    <div id="gameover-screen" class="overlay-screen hidden">
        <div class="game-title neon-text-pink" style="font-size: clamp(2rem, 5vw, 3.2rem);">BATIDA TOTAL!</div>
        <div class="game-subtitle" id="gameover-reason">Você colidiu no tráfego noturno</div>

        <div class="garage-card">
            <div class="hud-label">Pontuação Final</div>
            <div class="font-orbitron neon-text-cyan" id="final-score" style="font-size: 2.6rem; font-weight: 900; margin: 4px 0;">0</div>
            <div id="new-record-badge" class="neon-text-yellow" style="font-weight: 700; font-size: 0.9rem; display: none;">★ NOVO RECORDE PESSOAL! ★</div>

            <div class="stats-grid">
                <div class="stat-item">
                    <div class="hud-label">Recorde</div>
                    <div class="hud-value" id="final-highscore">0</div>
                </div>
                <div class="stat-item">
                    <div class="hud-label">Vel. Máxima</div>
                    <div class="hud-value" id="final-maxspeed">0 KM/H</div>
                </div>
                <div class="stat-item">
                    <div class="hud-label">Desvios Finos</div>
                    <div class="hud-value neon-text-yellow" id="final-nearmiss">0</div>
                </div>
                <div class="stat-item">
                    <div class="hud-label">Distância</div>
                    <div class="hud-value" id="final-distance">0.0 KM</div>
                </div>
            </div>
        </div>

        <button id="btn-restart" class="btn-primary">CORRER NOVAMENTE</button>
    </div>
</div>

<script>
/**
 * ============================================================================
 * SISTEMA DE ÁUDIO SINTETIZADO (WEB AUDIO API) - SEM DEPENDÊNCIAS EXTERNAS
 * Gera som contínuo de motor, turbina de Nitro, sirene policial e colisões.
 * ============================================================================
 */
class SoundEngine {
    constructor() {
        this.ctx = null;
        this.enabled = true;
        this.initialized = false;

        // Nós de áudio contínuo
        this.engineOsc = null;
        this.engineSubOsc = null;
        this.engineGain = null;

        this.nitroNoise = null;
        this.nitroFilter = null;
        this.nitroGain = null;

        this.sirenOsc = null;
        this.sirenGain = null;
    }

    init() {
        if (this.initialized) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioCtx();

            // 1. Motor (Dois osciladores dente-de-serra/triângulo filtrados)
            this.engineOsc = this.ctx.createOscillator();
            this.engineSubOsc = this.ctx.createOscillator();
            const engineFilter = this.ctx.createBiquadFilter();
            this.engineGain = this.ctx.createGain();

            this.engineOsc.type = 'sawtooth';
            this.engineSubOsc.type = 'triangle';
            this.engineOsc.frequency.value = 55;
            this.engineSubOsc.frequency.value = 27.5;

            engineFilter.type = 'lowpass';
            engineFilter.frequency.value = 280;

            this.engineGain.gain.value = 0.0;

            this.engineOsc.connect(engineFilter);
            this.engineSubOsc.connect(engineFilter);
            engineFilter.connect(this.engineGain);
            this.engineGain.connect(this.ctx.destination);

            this.engineOsc.start();
            this.engineSubOsc.start();

            // 2. Ruído Branco Filtrado para o Turbo/Nitro
            const bufferSize = this.ctx.sampleRate * 2;
            const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const output = noiseBuffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                output[i] = Math.random() * 2 - 1;
            }

            this.nitroNoise = this.ctx.createBufferSource();
            this.nitroNoise.buffer = noiseBuffer;
            this.nitroNoise.loop = true;

            this.nitroFilter = this.ctx.createBiquadFilter();
            this.nitroFilter.type = 'bandpass';
            this.nitroFilter.frequency.value = 1200;
            this.nitroFilter.Q.value = 1.5;

            this.nitroGain = this.ctx.createGain();
            this.nitroGain.gain.value = 0.0;

            this.nitroNoise.connect(this.nitroFilter);
            this.nitroFilter.connect(this.nitroGain);
            this.nitroGain.connect(this.ctx.destination);
            this.nitroNoise.start();

            // 3. Sirene da Polícia
            this.sirenOsc = this.ctx.createOscillator();
            this.sirenGain = this.ctx.createGain();
            this.sirenOsc.type = 'sine';
            this.sirenOsc.frequency.value = 600;
            this.sirenGain.gain.value = 0.0;

            this.sirenOsc.connect(this.sirenGain);
            this.sirenGain.connect(this.ctx.destination);
            this.sirenOsc.start();

            this.initialized = true;
        } catch (e) {
            console.warn('Web Audio API não suportada ou bloqueada:', e);
        }
    }

    resume() {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggle() {
        this.enabled = !this.enabled;
        if (!this.enabled && this.initialized) {
            this.stopAllContinuous();
        }
        return this.enabled;
    }

    stopAllContinuous() {
        if (!this.initialized) return;
        const now = this.ctx.currentTime;
        this.engineGain.gain.setTargetAtTime(0, now, 0.05);
        this.nitroGain.gain.setTargetAtTime(0, now, 0.05);
        this.sirenGain.gain.setTargetAtTime(0, now, 0.05);
    }

    update(speedRatio, isNitro, hasPolice, time) {
        if (!this.initialized || !this.enabled) return;
        const now = this.ctx.currentTime;

        // Frequência do motor escala com a velocidade e marcha simulada
        const gearSim = (speedRatio * 4) % 1;
        const baseFreq = 45 + speedRatio * 95 + gearSim * 25 + (isNitro ? 35 : 0);
        this.engineOsc.frequency.setTargetAtTime(baseFreq, now, 0.05);
        this.engineSubOsc.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.05);
        this.engineGain.gain.setTargetAtTime(0.06 + speedRatio * 0.05, now, 0.05);

        // Nitro Whoosh
        if (isNitro) {
            this.nitroGain.gain.setTargetAtTime(0.14, now, 0.04);
            this.nitroFilter.frequency.setTargetAtTime(1400 + Math.sin(time * 20) * 300, now, 0.04);
        } else {
            this.nitroGain.gain.setTargetAtTime(0.0, now, 0.08);
        }

        // Sirene Policial oscilante
        if (hasPolice) {
            const sirenFreq = 680 + Math.sin(time * 7) * 240;
            this.sirenOsc.frequency.setTargetAtTime(sirenFreq, now, 0.03);
            this.sirenGain.gain.setTargetAtTime(0.035, now, 0.08);
        } else {
            this.sirenGain.gain.setTargetAtTime(0.0, now, 0.08);
        }
    }

    playNearMiss() {
        if (!this.initialized || !this.enabled) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(1040, now + 0.18);

        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.21);
    }

    playCrash() {
        if (!this.initialized || !this.enabled) return;
        this.stopAllContinuous();
        const now = this.ctx.currentTime;

        // Impacto grave + ruído de batida
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(130, now);
        osc.frequency.exponentialRampToValueAtTime(25, now + 0.5);

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.56);
    }
}

/**
 * ============================================================================
 * MOTOR PRINCIPAL DO JOGO - NEON UNDERGROUND
 * ============================================================================
 */
window.addEventListener('load', () => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const sound = new SoundEngine();

    // Elementos de UI
    const hud = document.getElementById('hud');
    const hudScore = document.getElementById('hud-score');
    const hudHighscore = document.getElementById('hud-highscore');
    const hudNearmiss = document.getElementById('hud-nearmiss');
    const hudSpeed = document.getElementById('hud-speed');
    const nitroBar = document.getElementById('nitro-bar');
    const nitroStatusText = document.getElementById('nitro-status-text');
    const alertBanner = document.getElementById('alert-banner');
    const mobileControls = document.getElementById('mobile-controls');

    const startScreen = document.getElementById('start-screen');
    const gameoverScreen = document.getElementById('gameover-screen');
    const btnStart = document.getElementById('btn-start');
    const btnRestart = document.getElementById('btn-restart');
    const btnSound = document.getElementById('btn-sound');
    const togglePoliceBtn = document.getElementById('toggle-police');

    // Estado Persistente (Recorde)
    let highScore = parseInt(localStorage.getItem('neon_nfs_highscore') || '0', 10);
    hudHighscore.textContent = highScore.toLocaleString('pt-BR');

    // Configurações escolhidas pelo jogador
    const config = {
        carBodyColor: '#00f3ff',
        carGlowColor: '#00f3ff',
        policeEnabled: true
    };

    // Estado do Jogo
    const state = {
        running: false,
        lastTime: 0,
        elapsedTime: 0,
        score: 0,
        distanceKm: 0,
        nearMissCount: 0,
        maxSpeedReached: 0,
        roadOffset: 0,
        shakeTime: 0,
        shakeIntensity: 0,
        alertTimer: 0
    };

    // Dimensões Responsivas da Pista
    let width = 0;
    let height = 0;
    let road = {
        x: 0,
        width: 0,
        lanes: 4,
        laneWidth: 0
    };

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;

        // Largura da pista adaptativa (mobile vs desktop)
        const maxRoadWidth = Math.min(width * 0.88, 540);
        road.width = Math.max(280, maxRoadWidth);
        road.x = (width - road.width) / 2;
        road.laneWidth = road.width / road.lanes;

        // Mantém o jogador dentro da nova pista se redimensionar
        if (player) {
            player.width = Math.min(46, road.laneWidth * 0.56);
            player.height = player.width * 1.95;
            player.y = height - player.height - (width < 768 ? 115 : 55);
            player.x = Math.max(road.x + 8, Math.min(road.x + road.width - player.width - 8, player.x));
        }
    }

    // Controles (Teclado + Touch)
    const keys = {
        left: false,
        right: false,
        up: false,
        down: false,
        nitro: false
    };

    // Objeto do Jogador
    const player = {
        x: 0,
        y: 0,
        width: 44,
        height: 86,
        vx: 0,
        speed: 0,        // Unidades internas (0 a 1000)
        baseMaxSpeed: 620,
        nitroMaxSpeed: 980,
        nitro: 100,      // 0 a 100
        isNitroActive: false,
        tilt: 0,         // Inclinação visual ao virar
        trail: []        // Rastro de luz neon
    };

    // Entidades Dinâmicas
    let trafficCars = [];
    let policeCars = [];
    let particles = [];
    let cityLights = [];
    let policeSpawnTimer = 0;

    // Inicializa postes/luzes urbanas laterais para sensação de velocidade
    function initCityLights() {
        cityLights = [];
        for (let i = 0; i < 14; i++) {
            cityLights.push({
                y: (height / 14) * i,
                side: i % 2 === 0 ? 'left' : 'right',
                color: i % 4 === 0 ? '#ff0055' : '#00f3ff'
            });
        }
    }

    // Exibe mensagem flutuante no topo (Desvio Perfeito / Alerta Polícia)
    function triggerBanner(text, isDanger = false) {
        alertBanner.textContent = text;
        alertBanner.style.borderColor = isDanger ? '#ff0055' : '#ffcc00';
        alertBanner.style.background = isDanger ? 'rgba(255, 0, 85, 0.25)' : 'rgba(255, 204, 0, 0.2)';
        alertBanner.style.textShadow = isDanger ? '0 0 10px #ff0055' : '0 0 10px #ffcc00';
        alertBanner.style.opacity = '1';
        alertBanner.style.transform = 'translateX(-50%) scale(1.05)';
        state.alertTimer = 1.6;
    }

    // Adiciona partículas de faísca / fogo do escapamento
    function spawnParticles(x, y, color, count, speedScale = 1) {
        for (let i = 0; i < count; i++) {
            particles.push({
                x: x + (Math.random() - 0.5) * 14,
                y: y,
                vx: (Math.random() - 0.5) * 90 * speedScale,
                vy: (120 + Math.random() * 220) * speedScale,
                size: 2 + Math.random() * 3.5,
                alpha: 1,
                decay: 1.8 + Math.random() * 1.5,
                color: color
            });
        }
    }

    // Inicia ou reinicia a corrida
    function startGame() {
        sound.init();
        sound.resume();

        resizeCanvas();
        initCityLights();

        state.running = true;
        state.elapsedTime = 0;
        state.score = 0;
        state.distanceKm = 0;
        state.nearMissCount = 0;
        state.maxSpeedReached = 0;
        state.shakeTime = 0;
        state.alertTimer = 0;
        alertBanner.style.opacity = '0';

        player.x = road.x + road.width / 2 - player.width / 2;
        player.y = height - player.height - (width < 768 ? 115 : 55);
        player.vx = 0;
        player.speed = 320;
        player.nitro = 100;
        player.isNitroActive = false;
        player.tilt = 0;
        player.trail = [];

        trafficCars = [];
        policeCars = [];
        particles = [];
        policeSpawnTimer = 6; // Primeira viatura aparece após alguns segundos se ativada

        // Spawna alguns carros iniciais bem à frente
        for (let i = 0; i < 3; i++) {
            spawnTrafficCar(-250 - i * 320);
        }

        startScreen.classList.add('hidden');
        gameoverScreen.classList.add('hidden');
        hud.classList.add('active');
        mobileControls.classList.add('active');

        state.lastTime = performance.now();
        requestAnimationFrame(gameLoop);
    }

    // Finaliza a partida (Colisão)
    function endGame(reasonText) {
        state.running = false;
        sound.playCrash();

        state.shakeTime = 0.5;
        state.shakeIntensity = 16;

        // Explosão de partículas no carro do jogador
        spawnParticles(player.x + player.width / 2, player.y + player.height / 2, '#ff0055', 35, 2.2);
        spawnParticles(player.x + player.width / 2, player.y + player.height / 2, '#ffcc00', 25, 1.8);

        const finalScoreInt = Math.floor(state.score);
        let isNewRecord = false;
        if (finalScoreInt > highScore) {
            highScore = finalScoreInt;
            localStorage.setItem('neon_nfs_highscore', highScore.toString());
            hudHighscore.textContent = highScore.toLocaleString('pt-BR');
            isNewRecord = true;
        }

        document.getElementById('gameover-reason').textContent = reasonText;
        document.getElementById('final-score').textContent = finalScoreInt.toLocaleString('pt-BR');
        document.getElementById('final-highscore').textContent = highScore.toLocaleString('pt-BR');
        document.getElementById('final-maxspeed').textContent = `${Math.round(state.maxSpeedReached)} KM/H`;
        document.getElementById('final-nearmiss').textContent = state.nearMissCount;
        document.getElementById('final-distance').textContent = `${state.distanceKm.toFixed(1)} KM`;
        document.getElementById('new-record-badge').style.display = isNewRecord ? 'block' : 'none';

        setTimeout(() => {
            hud.classList.remove('active');
            mobileControls.classList.remove('active');
            gameoverScreen.classList.remove('hidden');
        }, 450);
    }

    // Cria um veículo de tráfego civil sem sobreposição injusta
    function spawnTrafficCar(customY = null) {
        const lane = Math.floor(Math.random() * road.lanes);
        const carWidth = Math.min(44, road.laneWidth * 0.54);
        const isTruck = Math.random() < 0.22;
        const carHeight = isTruck ? carWidth * 2.5 : carWidth * 1.9;
        const laneCenterX = road.x + lane * road.laneWidth + road.laneWidth / 2;
        const x = laneCenterX - carWidth / 2;
        const y = customY !== null ? customY : -carHeight - 40;

        // Evita spawnar colado em outro carro na mesma faixa ou bloqueando todas as 4 faixas simultaneamente
        const tooClose = trafficCars.some(c => Math.abs(c.y - y) < 220);
        if (tooClose) return;

        const palette = ['#3b4970', '#5c6b94', '#2a3452', '#7a3b5c', '#2e6b62', '#826a38'];
        const color = palette[Math.floor(Math.random() * palette.length)];

        trafficCars.push({
            x,
            y,
            width: carWidth,
            height: carHeight,
            speed: 190 + Math.random() * 140,
            color,
            isTruck,
            nearMissed: false
        });
    }

    // Cria uma viatura policial interceptadora
    function spawnPoliceCar() {
        if (!config.policeEnabled || policeCars.length >= 1) return;

        const carWidth = Math.min(46, road.laneWidth * 0.56);
        const carHeight = carWidth * 1.95;
        // Aparece por trás do jogador e tenta emparelhar/bloquear
        const spawnLane = Math.floor(Math.random() * road.lanes);
        const x = road.x + spawnLane * road.laneWidth + (road.laneWidth - carWidth) / 2;

        policeCars.push({
            x,
            y: height + 100,
            width: carWidth,
            height: carHeight,
            targetY: height * 0.25 + Math.random() * (height * 0.22),
            lifeTimer: 14, // Persegue por 14 segundos antes de ficar para trás se você sobreviver
            vx: 0
        });

        triggerBanner('🚨 ALERTA: INTERCEPTADOR POLICIAL!', true);
    }

    // Verificação de Colisão AABB com margem justa (hitbox levemente menor que o visual)
    function checkCollision(a, b) {
        const padX = 5;
        const padY = 6;
        return (
            a.x + padX < b.x + b.width - padX &&
            a.x + a.width - padX > b.x + padX &&
            a.y + padY < b.y + b.height - padY &&
            a.y + a.height - padY > b.y + padY
        );
    }

    // ========================================================================
    // ATUALIZAÇÃO DA LÓGICA (60 FPS INDEPENDENTE DE TAXA DE QUADROS)
    // ========================================================================
    function update(dt) {
        state.elapsedTime += dt;

        // Timer do banner de alerta
        if (state.alertTimer > 0) {
            state.alertTimer -= dt;
            if (state.alertTimer <= 0) {
                alertBanner.style.opacity = '0';
            }
        }

        // Camera shake
        if (state.shakeTime > 0) {
            state.shakeTime -= dt;
        }

        // 1. Controle de Nitro
        const wantsNitro = keys.nitro && player.nitro > 2;
        if (wantsNitro && (player.isNitroActive || player.nitro > 12)) {
            player.isNitroActive = true;
            player.nitro = Math.max(0, player.nitro - 34 * dt);
            if (player.nitro <= 0) player.isNitroActive = false;
        } else {
            player.isNitroActive = false;
            // Recarrega nitro passivamente devagar
            player.nitro = Math.min(100, player.nitro + 7.5 * dt);
        }

        // 2. Aceleração e Frenagem (Aceleração automática estilo arcade, Up dá gás extra, Down freia)
        const difficultyBoost = Math.min(180, state.elapsedTime * 2.2);
        const targetMax = player.isNitroActive
            ? player.nitroMaxSpeed + difficultyBoost * 0.5
            : player.baseMaxSpeed + difficultyBoost;

        if (keys.down) {
            player.speed = Math.max(180, player.speed - 620 * dt);
        } else if (player.isNitroActive) {
            player.speed += (targetMax - player.speed) * 4.5 * dt;
        } else if (keys.up) {
            player.speed += (targetMax - player.speed) * 2.4 * dt;
        } else {
            // Cruzeiro rápido automático para manter fluidez arcade
            const cruiseTarget = targetMax * 0.88;
            player.speed += (cruiseTarget - player.speed) * 1.6 * dt;
        }

        // Converte velocidade interna para KM/H realista (até ~365 KM/H com Nitro)
        const displayKmh = Math.round(player.speed * 0.34);
        if (displayKmh > state.maxSpeedReached) {
            state.maxSpeedReached = displayKmh;
        }

        // 3. Direção Lateral Responsiva
        const steerAccel = 2600;
        const maxSteerSpeed = 440 + (player.speed * 0.15);

        if (keys.left) {
            player.vx -= steerAccel * dt;
            player.tilt = Math.max(-0.14, player.tilt - 1.4 * dt);
        } else if (keys.right) {
            player.vx += steerAccel * dt;
            player.tilt = Math.min(0.14, player.tilt + 1.4 * dt);
        } else {
            player.vx *= Math.pow(0.001, dt); // Amortecimento rápido e firme
            player.tilt *= Math.pow(0.01, dt);
        }

        player.vx = Math.max(-maxSteerSpeed, Math.min(maxSteerSpeed, player.vx));
        player.x += player.vx * dt;

        // Limites laterais da pista (com faíscas se raspar na mureta)
        const leftWall = road.x + 6;
        const rightWall = road.x + road.width - player.width - 6;
        if (player.x < leftWall) {
            player.x = leftWall;
            player.vx = 0;
            spawnParticles(player.x, player.y + player.height * 0.5, '#ffcc00', 2, 0.7);
        } else if (player.x > rightWall) {
            player.x = rightWall;
            player.vx = 0;
            spawnParticles(player.x + player.width, player.y + player.height * 0.5, '#ffcc00', 2, 0.7);
        }

        // 4. Rastro de Luz Neon e Chamas do Escapamento
        player.trail.push({
            x: player.x,
            y: player.y + player.height * 0.85,
            width: player.width,
            alpha: player.isNitroActive ? 0.65 : 0.3
        });
        if (player.trail.length > 14) {
            player.trail.shift();
        }
        // Move os pontos do rastro para baixo conforme a velocidade
        for (let t of player.trail) {
            t.y += player.speed * dt;
            t.alpha *= 0.88;
        }

        if (player.isNitroActive) {
            spawnParticles(player.x + player.width * 0.3, player.y + player.height, '#00f3ff', 2, 1.2);
            spawnParticles(player.x + player.width * 0.7, player.y + player.height, '#ff0055', 2, 1.2);
        }

        // 5. Movimento da Estrada e Luzes Urbanas
        state.roadOffset = (state.roadOffset + player.speed * 1.45 * dt) % 120;
        for (let light of cityLights) {
            light.y += player.speed * 1.45 * dt;
            if (light.y > height + 40) {
                light.y = -40;
            }
        }

        // 6. Pontuação e Distância
        const speedMultiplier = player.isNitroActive ? 2.0 : 1.0;
        state.score += (player.speed * 0.12 * speedMultiplier) * dt;
        state.distanceKm += (displayKmh / 3600) * dt * 12; // Escala arcade

        // 7. Spawn e Atualização do Tráfego
        const desiredTrafficCount = Math.min(6, 3 + Math.floor(state.elapsedTime / 15));
        if (trafficCars.length < desiredTrafficCount && Math.random() < 0.06) {
            spawnTrafficCar();
        }

        for (let i = trafficCars.length - 1; i >= 0; i--) {
            const car = trafficCars[i];
            const relativeSpeed = (player.speed - car.speed) * 1.35;
            car.y += relativeSpeed * dt;

            // Verifica Colisão
            if (checkCollision(player, car)) {
                endGame('Você colidiu em alta velocidade no tráfego!');
                return;
            }

            // Verifica Desvio Fino (Near Miss) para bônus de pontos e Nitro!
            if (!car.nearMissed && car.y > player.y + player.height * 0.3 && car.y < player.y + player.height) {
                const distX = Math.abs((player.x + player.width / 2) - (car.x + car.width / 2));
                const threshold = (player.width + car.width) / 2 + 34;
                if (distX < threshold) {
                    car.nearMissed = true;
                    state.nearMissCount++;
                    state.score += 250;
                    player.nitro = Math.min(100, player.nitro + 18);
                    sound.playNearMiss();
                    triggerBanner(`DESVIO PERFEITO +250! (+NITRO)`, false);
                }
            }

            if (car.y > height + 150) {
                trafficCars.splice(i, 1);
            }
        }

        // 8. Lógica da Polícia
        if (config.policeEnabled) {
            policeSpawnTimer -= dt;
            if (policeSpawnTimer <= 0 && policeCars.length === 0) {
                spawnPoliceCar();
                policeSpawnTimer = 22 + Math.random() * 10;
            }
        }

        for (let i = policeCars.length - 1; i >= 0; i--) {
            const cop = policeCars[i];
            cop.lifeTimer -= dt;

            // Se o jogador usar Nitro no máximo, consegue despistar a viatura mais rápido
            if (player.isNitroActive) {
                cop.targetY += 95 * dt;
            } else if (cop.lifeTimer > 0) {
                // Posiciona-se à frente tentando fechar a linha do jogador
                const idealY = height * 0.26;
                cop.targetY += (idealY - cop.targetY) * 2 * dt;
            } else {
                // Perseguição encerrada: viatura fica para trás
                cop.targetY += 420 * dt;
            }

            cop.y += (cop.targetY - cop.y) * 3.5 * dt;

            // IA lateral da polícia: persegue suavemente o X do jogador
            if (cop.lifeTimer > 0) {
                const diffX = player.x - cop.x;
                cop.vx = Math.max(-180, Math.min(180, diffX * 2.2));
                cop.x += cop.vx * dt;
                cop.x = Math.max(road.x + 8, Math.min(road.x + road.width - cop.width - 8, cop.x));
            }

            if (checkCollision(player, cop)) {
                endGame('Interceptado pela Polícia Rodoviária!');
                return;
            }

            if (cop.y > height + 140) {
                policeCars.splice(i, 1);
                state.score += 500;
                triggerBanner('POLÍCIA DESPISTADA +500!', false);
            }
        }

        // 9. Atualiza Partículas
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.alpha -= p.decay * dt;
            if (p.alpha <= 0) {
                particles.splice(i, 1);
            }
        }

        // 10. Atualiza HUD e Som
        hudScore.textContent = Math.floor(state.score).toLocaleString('pt-BR');
        hudNearmiss.textContent = state.nearMissCount;
        hudSpeed.textContent = displayKmh;
        nitroBar.style.width = `${player.nitro}%`;

        if (player.isNitroActive) {
            nitroBar.classList.add('active-nitro');
            nitroStatusText.textContent = 'TURBO ATIVO!';
            nitroStatusText.style.color = '#ff0055';
        } else {
            nitroBar.classList.remove('active-nitro');
            nitroStatusText.textContent = player.nitro > 15 ? 'PRONTO' : 'RECARREGANDO';
            nitroStatusText.style.color = player.nitro > 15 ? '#00f3ff' : '#8a99b8';
        }

        const speedRatio = Math.min(1, player.speed / player.nitroMaxSpeed);
        sound.update(speedRatio, player.isNitroActive, policeCars.length > 0, state.elapsedTime);
    }

    // ========================================================================
    // RENDERIZAÇÃO VISUAL (ESTÉTICA NOTURNA NEON / CYBER-STREET)
    // ========================================================================
    function drawCar(x, y, w, h, bodyColor, glowColor, tilt = 0, isPlayer = false, isPolice = false, isTruck = false) {
        ctx.save();
        ctx.translate(x + w / 2, y + h / 2);
        ctx.rotate(tilt);

        const hw = w / 2;
        const hh = h / 2;

        // Brilho Neon sob o chassi (Underglow)
        if (isPlayer || isPolice) {
            ctx.shadowColor = isPolice ? (Math.sin(state.elapsedTime * 22) > 0 ? '#ff0033' : '#0066ff') : glowColor;
            ctx.shadowBlur = isPlayer && player.isNitroActive ? 28 : 18;
        }

        // Sombra no asfalto
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.beginPath();
        ctx.roundRect(-hw - 3, -hh + 4, w + 6, h + 4, 8);
        ctx.fill();

        // Carroceria Principal
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.roundRect(-hw, -hh, w, h, isTruck ? 5 : 9);
        ctx.fill();

        ctx.shadowBlur = 0;

        // Detalhes Esportivos / Capô / Teto
        if (isTruck) {
            // Cabine e baú de caminhão
            ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
            ctx.fillRect(-hw + 3, -hh + h * 0.28, w - 6, h * 0.66);
            ctx.fillStyle = '#111625';
            ctx.fillRect(-hw + 4, -hh + 8, w - 8, h * 0.14);
        } else {
            // Para-brisa dianteiro
            ctx.fillStyle = '#0b1021';
            ctx.beginPath();
            ctx.roundRect(-hw + 4, -hh + h * 0.22, w - 8, h * 0.22, 4);
            ctx.fill();

            // Teto
            ctx.fillStyle = isPolice ? '#ffffff' : 'rgba(10, 14, 28, 0.55)';
            ctx.beginPath();
            ctx.roundRect(-hw + 5, -hh + h * 0.46, w - 10, h * 0.24, 3);
            ctx.fill();

            // Vidro traseiro
            ctx.fillStyle = '#0b1021';
            ctx.beginPath();
            ctx.roundRect(-hw + 5, -hh + h * 0.72, w - 10, h * 0.13, 3);
            ctx.fill();

            // Aerofólio traseiro no carro do jogador
            if (isPlayer) {
                ctx.fillStyle = '#090c18';
                ctx.fillRect(-hw - 1, hh - 9, w + 2, 5);
            }
        }

        // Giroflex da Polícia (Vermelho e Azul piscando rápido)
        if (isPolice) {
            const flash = Math.sin(state.elapsedTime * 25) > 0;
            ctx.fillStyle = flash ? '#ff0033' : '#330011';
            ctx.fillRect(-hw + 5, -hh + h * 0.52, w * 0.4, 5);
            ctx.fillStyle = !flash ? '#0088ff' : '#001133';
            ctx.fillRect(1, -hh + h * 0.52, w * 0.4, 5);

            // Cone de luz do giroflex
            ctx.globalAlpha = 0.28;
            ctx.fillStyle = flash ? '#ff0033' : '#0088ff';
            ctx.beginPath();
            ctx.arc(0, 0, w * 1.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        }

        // Faróis Dianteiros com Facho de Luz na Pista
        if (isPlayer) {
            const grad = ctx.createLinearGradient(0, -hh, 0, -hh - 130);
            grad.addColorStop(0, 'rgba(220, 245, 255, 0.32)');
            grad.addColorStop(1, 'rgba(220, 245, 255, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(-hw + 4, -hh);
            ctx.lineTo(-hw - 22, -hh - 130);
            ctx.lineTo(hw + 22, -hh - 130);
            ctx.lineTo(hw - 4, -hh);
            ctx.closePath();
            ctx.fill();
        }

        // Lentes dos Faróis
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-hw + 4, -hh + 1, 7, 3);
        ctx.fillRect(hw - 11, -hh + 1, 7, 3);

        // Lanternas Traseiras LED Vermelhas
        ctx.fillStyle = '#ff0033';
        ctx.shadowColor = '#ff0033';
        ctx.shadowBlur = 10;
        ctx.fillRect(-hw + 3, hh - 3, 9, 3);
        ctx.fillRect(hw - 12, hh - 3, 9, 3);
        ctx.shadowBlur = 0;

        ctx.restore();
    }

    function render() {
        ctx.save();

        // Aplica tremor de tela se houve colisão ou Nitro intenso
        if (state.shakeTime > 0) {
            const dx = (Math.random() - 0.5) * state.shakeIntensity;
            const dy = (Math.random() - 0.5) * state.shakeIntensity;
            ctx.translate(dx, dy);
        } else if (player.isNitroActive && state.running) {
            const dx = (Math.random() - 0.5) * 2.5;
            const dy = (Math.random() - 0.5) * 2.5;
            ctx.translate(dx, dy);
        }

        // 1. Fundo Urbano Noturno
        ctx.fillStyle = '#060812';
        ctx.fillRect(0, 0, width, height);

        // Luzes ambientais da cidade nas laterais da pista
        for (let light of cityLights) {
            const lx = light.side === 'left' ? road.x - 28 : road.x + road.width + 28;
            const grad = ctx.createRadialGradient(lx, light.y, 2, lx, light.y, 65);
            grad.addColorStop(0, light.color);
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = 0.25;
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(lx, light.y, 65, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        }

        // 2. Asfalto da Rodovia
        const roadGrad = ctx.createLinearGradient(road.x, 0, road.x + road.width, 0);
        roadGrad.addColorStop(0, '#0d111e');
        roadGrad.addColorStop(0.5, '#14192b');
        roadGrad.addColorStop(1, '#0d111e');
        ctx.fillStyle = roadGrad;
        ctx.fillRect(road.x, 0, road.width, height);

        // Guard-rails laterais com brilho Neon
        ctx.fillStyle = '#00f3ff';
        ctx.shadowColor = '#00f3ff';
        ctx.shadowBlur = 12;
        ctx.fillRect(road.x - 4, 0, 4, height);

        ctx.fillStyle = '#ff0055';
        ctx.shadowColor = '#ff0055';
        ctx.fillRect(road.x + road.width, 0, 4, height);
        ctx.shadowBlur = 0;

        // 3. Faixas Tracejadas da Pista
        ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
        for (let lane = 1; lane < road.lanes; lane++) {
            const lineX = road.x + lane * road.laneWidth - 2;
            for (let y = -120 + state.roadOffset; y < height + 120; y += 120) {
                ctx.fillRect(lineX, y, 4, 54);
            }
        }

        // 4. Rastro de Luz Neon das Lanternas do Jogador (Light Trails)
        for (let t of player.trail) {
            ctx.fillStyle = player.isNitroActive ? '#00f3ff' : '#ff0044';
            ctx.globalAlpha = t.alpha;
            ctx.fillRect(t.x + 4, t.y, 5, 16);
            ctx.fillRect(t.x + t.width - 9, t.y, 5, 16);
        }
        ctx.globalAlpha = 1;

        // 5. Desenha Carros de Tráfego
        for (let car of trafficCars) {
            drawCar(car.x, car.y, car.width, car.height, car.color, '#000', 0, false, false, car.isTruck);
        }

        // 6. Desenha Viaturas Policiais
        for (let cop of policeCars) {
            drawCar(cop.x, cop.y, cop.width, cop.height, '#121624', '#ff0033', cop.vx * 0.0005, false, true, false);
        }

        // 7. Desenha o Carro do Jogador
        drawCar(
            player.x,
            player.y,
            player.width,
            player.height,
            config.carBodyColor,
            config.carGlowColor,
            player.tilt,
            true,
            false,
            false
        );

        // 8. Partículas (Faíscas / Nitro / Batida)
        for (let p of particles) {
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        // 9. Linhas de Velocidade nas bordas da tela durante o Nitro
        if (player.isNitroActive && state.running) {
            ctx.strokeStyle = 'rgba(0, 243, 255, 0.28)';
            ctx.lineWidth = 2;
            for (let i = 0; i < 12; i++) {
                const sx = i % 2 === 0 ? Math.random() * road.x : road.x + road.width + Math.random() * (width - road.x - road.width);
                const sy = Math.random() * height;
                ctx.beginPath();
                ctx.moveTo(sx, sy);
                ctx.lineTo(sx, sy + 90);
                ctx.stroke();
            }
        }

        ctx.restore();
    }

    // Loop Principal a 60 FPS
    function gameLoop(timestamp) {
        if (!state.running) {
            render(); // Renderiza frame final da batida
            return;
        }

        const dt = Math.min(0.05, (timestamp - state.lastTime) / 1000);
        state.lastTime = timestamp;

        update(dt);
        render();

        requestAnimationFrame(gameLoop);
    }

    // ========================================================================
    // EVENTOS DE ENTRADA (TECLADO, MOUSE, TOUCH E UI)
    // ========================================================================
    window.addEventListener('resize', () => {
        resizeCanvas();
        if (!state.running) render();
    });

    window.addEventListener('keydown', (e) => {
        const code = e.code;
        if (code === 'ArrowLeft' || code === 'KeyA') keys.left = true;
        if (code === 'ArrowRight' || code === 'KeyD') keys.right = true;
        if (code === 'ArrowUp' || code === 'KeyW') keys.up = true;
        if (code === 'ArrowDown' || code === 'KeyS') keys.down = true;
        if (code === 'Space' || code === 'ShiftLeft' || code === 'ShiftRight') {
            keys.nitro = true;
            if (state.running) e.preventDefault();
        }
    });

    window.addEventListener('keyup', (e) => {
        const code = e.code;
        if (code === 'ArrowLeft' || code === 'KeyA') keys.left = false;
        if (code === 'ArrowRight' || code === 'KeyD') keys.right = false;
        if (code === 'ArrowUp' || code === 'KeyW') keys.up = false;
        if (code === 'ArrowDown' || code === 'KeyS') keys.down = false;
        if (code === 'Space' || code === 'ShiftLeft' || code === 'ShiftRight') keys.nitro = false;
    });

    // Helper para vincular botões na tela (Touch e Mouse)
    function bindControlButton(btnId, keyProp) {
        const btn = document.getElementById(btnId);
        const press = (e) => {
            e.preventDefault();
            keys[keyProp] = true;
            btn.classList.add('pressed');
        };
        const release = (e) => {
            e.preventDefault();
            keys[keyProp] = false;
            btn.classList.remove('pressed');
        };

        btn.addEventListener('touchstart', press, { passive: false });
        btn.addEventListener('touchend', release, { passive: false });
        btn.addEventListener('touchcancel', release, { passive: false });
        btn.addEventListener('mousedown', press);
        btn.addEventListener('mouseup', release);
        btn.addEventListener('mouseleave', release);
    }

    bindControlButton('btn-left', 'left');
    bindControlButton('btn-right', 'right');
    bindControlButton('btn-brake', 'down');
    bindControlButton('btn-nitro', 'nitro');

    // Seletor de Cores na Garagem
    const colorButtons = document.querySelectorAll('.color-btn');
    colorButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            colorButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            config.carBodyColor = btn.dataset.body;
            config.carGlowColor = btn.dataset.glow;
            render(); // Atualiza visualização no fundo
        });
    });

    // Toggle da Polícia
    togglePoliceBtn.addEventListener('click', () => {
        config.policeEnabled = !config.policeEnabled;
        togglePoliceBtn.textContent = config.policeEnabled ? 'ATIVADA' : 'DESATIVADA';
        togglePoliceBtn.classList.toggle('active', config.policeEnabled);
    });

    // Botão de Som
    btnSound.addEventListener('click', () => {
        sound.init();
        const isOn = sound.toggle();
        btnSound.textContent = isOn ? '🔊 SOM: ON' : '🔇 SOM: OFF';
    });

    // Botões Iniciar e Reiniciar
    btnStart.addEventListener('click', startGame);
    btnRestart.addEventListener('click', startGame);

    // Renderização inicial de fundo para a tela de menu
    resizeCanvas();
    initCityLights();
    player.x = road.x + road.width / 2 - player.width / 2;
    player.y = height - player.height - 80;
    render();
});
</script>
</body>
</html>