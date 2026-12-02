<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>BOOYAH! Battle Royale 3D</title>
    <!-- Tailwind CSS para HUD responsiva e estilizada -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Three.js r128 via CDN -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,500;0,700;1,700&family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
    <style>
        * {
            box-sizing: border-box;
            user-select: none;
            -webkit-user-select: none;
        }
        body, html {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background-color: #0b0f19;
            font-family: 'Chakra Petch', sans-serif;
        }
        #game-canvas {
            display: block;
            width: 100vw;
            height: 100vh;
            position: absolute;
            top: 0;
            left: 0;
            z-index: 1;
        }
        /* Estilo Free Fire / Booyah */
        .ff-skew {
            transform: skewX(-12deg);
        }
        .ff-unskew {
            transform: skewX(12deg);
        }
        .ff-gradient-gold {
            background: linear-gradient(135deg, #f59e0b 0%, #ea580c 100%);
        }
        .ff-gradient-dark {
            background: linear-gradient(90deg, rgba(15, 23, 42, 0.85) 0%, rgba(15, 23, 42, 0.55) 100%);
            border-left: 3px solid #f59e0b;
        }
        .text-shadow {
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.9);
        }
        /* Mira central dinâmica */
        #crosshair {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 15;
            transition: transform 0.08s ease-out;
        }
        .ch-line {
            position: absolute;
            background-color: #ffffff;
            box-shadow: 0 0 3px #000000;
            transition: all 0.08s ease-out;
        }
        #ch-top { width: 2px; height: 10px; left: -1px; bottom: 6px; }
        #ch-bottom { width: 2px; height: 10px; left: -1px; top: 6px; }
        #ch-left { height: 2px; width: 10px; top: -1px; right: 6px; }
        #ch-right { height: 2px; width: 10px; top: -1px; left: 6px; }
        #ch-dot { width: 3px; height: 3px; background: #ef4444; border-radius: 50%; position: absolute; left: -1.5px; top: -1.5px; }

        /* Hitmarker */
        #hitmarker {
            position: fixed;
            top: 50%;
            left: 50%;
            width: 28px;
            height: 28px;
            transform: translate(-50%, -50%) rotate(45deg);
            pointer-events: none;
            z-index: 16;
            opacity: 0;
            transition: opacity 0.1s;
        }
        #hitmarker::before, #hitmarker::after {
            content: '';
            position: absolute;
            background: #ff2a2a;
            box-shadow: 0 0 4px #000;
        }
        #hitmarker::before { width: 100%; height: 3px; top: 12.5px; left: 0; }
        #hitmarker::after { height: 100%; width: 3px; left: 12.5px; top: 0; }

        /* Escopo Sniper */
        #sniper-scope {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 14;
            background: radial-gradient(circle, transparent 28%, rgba(0, 0, 0, 0.96) 31%);
            display: none;
        }
        #sniper-scope::before {
            content: '';
            position: absolute;
            top: 50%; left: 0; right: 0; height: 1px;
            background: rgba(255, 0, 0, 0.7);
        }
        #sniper-scope::after {
            content: '';
            position: absolute;
            left: 50%; top: 0; bottom: 0; width: 1px;
            background: rgba(255, 0, 0, 0.7);
        }

        /* Vinheta de Dano / Zona */
        #damage-vignette {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 12;
            box-shadow: inset 0 0 0px rgba(220, 38, 38, 0);
            transition: box-shadow 0.2s ease-out;
        }

        /* Floating Damage Numbers */
        .dmg-float {
            position: fixed;
            font-weight: 800;
            pointer-events: none;
            z-index: 20;
            text-shadow: 0 2px 4px #000, 0 0 2px #000;
            animation: floatUp 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes floatUp {
            0% { transform: translate(-50%, 0) scale(0.7); opacity: 1; }
            30% { transform: translate(-50%, -22px) scale(1.2); opacity: 1; }
            100% { transform: translate(-50%, -55px) scale(0.95); opacity: 0; }
        }

        /* Custom Scrollbar hide */
        ::-webkit-scrollbar { display: none; }
    </style>
</head>
<body>

    <!-- Canvas 3D Principal -->
    <canvas id="game-canvas"></canvas>

    <!-- Efeitos Visuais de Tela -->
    <div id="damage-vignette"></div>
    <div id="sniper-scope"></div>
    <div id="hitmarker"></div>

    <!-- Mira Dinâmica -->
    <div id="crosshair" class="hidden">
        <div id="ch-dot"></div>
        <div id="ch-top" class="ch-line"></div>
        <div id="ch-bottom" class="ch-line"></div>
        <div id="ch-left" class="ch-line"></div>
        <div id="ch-right" class="ch-line"></div>
    </div>

    <!-- Container para números de dano flutuantes -->
    <div id="damage-numbers-container"></div>

    <!-- ==========================================
         HUD DO JOGO (ATIVA DURANTE A PARTIDA)
    =========================================== -->
    <div id="game-hud" class="hidden fixed inset-0 pointer-events-none z-20 p-3 sm:p-5 flex flex-col justify-between">
        
        <!-- TOPO: Minimapa (Esq), Aviso de Safe Zone (Centro), Vivos/Abates & Armas (Dir) -->
        <div class="flex justify-between items-start w-full gap-2">
            
            <!-- Canto Superior Esquerdo: Minimapa + Info da Zona -->
            <div class="flex flex-col gap-1.5">
                <div class="relative w-32 h-32 sm:w-40 sm:h-40 rounded-xl overflow-hidden border-2 border-amber-500/80 bg-slate-900/90 shadow-lg">
                    <canvas id="minimap-canvas" width="160" height="160" class="w-full h-full"></canvas>
                    <div class="absolute bottom-1 left-1.5 text-[10px] font-bold text-amber-300 text-shadow">BERMUDA 3D</div>
                </div>
                <div class="ff-gradient-dark px-2.5 py-1 rounded-r-lg text-xs text-white flex items-center gap-2 shadow">
                    <span id="zone-status-icon" class="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
                    <span id="zone-timer-text" class="font-semibold tracking-wide">Zona fecha em: 45s</span>
                </div>
            </div>

            <!-- Centro Superior: Alertas e Kill Feed -->
            <div class="flex flex-col items-center gap-2 flex-1 max-w-md px-2">
                <div id="center-banner" class="hidden bg-red-600/90 border border-red-300 text-white px-4 py-1.5 rounded-lg font-bold text-xs sm:text-sm tracking-wider uppercase shadow-lg text-center animate-bounce">
                    ⚠️ FORA DA ZONA SEGURA! CORRA PARA O CÍRCULO!
                </div>
                <div id="kill-feed" class="flex flex-col items-center gap-1 w-full">
                    <!-- Mensagens de abate aparecem aqui -->
                </div>
            </div>

            <!-- Canto Superior Direito: Vivos/Abates + Slots de Armas -->
            <div class="flex flex-col items-end gap-2.5">
                <!-- Placar Vivos e Abates -->
                <div class="flex gap-2">
                    <div class="ff-skew bg-slate-900/85 border-b-2 border-amber-500 px-3 py-1.5 rounded shadow-lg">
                        <div class="ff-unskew flex items-center gap-2">
                            <span class="text-xs text-slate-300 uppercase">Vivos</span>
                            <span id="hud-alive" class="text-lg sm:text-xl font-extrabold text-amber-400">16</span>
                        </div>
                    </div>
                    <div class="ff-skew bg-slate-900/85 border-b-2 border-red-500 px-3 py-1.5 rounded shadow-lg">
                        <div class="ff-unskew flex items-center gap-2">
                            <span class="text-xs text-slate-300 uppercase">Abates</span>
                            <span id="hud-kills" class="text-lg sm:text-xl font-extrabold text-red-400">0</span>
                        </div>
                    </div>
                </div>

                <!-- Slots de Armas (1, 2, 3) -->
                <div class="flex flex-col gap-1.5 w-44 sm:w-52">
                    <div id="weapon-slot-0" class="weapon-slot bg-slate-900/90 border-r-4 border-amber-500 px-3 py-1.5 rounded-l-lg flex justify-between items-center text-white shadow transition-all">
                        <div>
                            <div class="text-[10px] text-amber-400 font-bold">[1] PRIMÁRIA</div>
                            <div id="slot-0-name" class="text-xs sm:text-sm font-bold">M4A1 (Rifle)</div>
                        </div>
                        <div id="slot-0-ammo" class="text-xs font-mono text-slate-200">30/90</div>
                    </div>

                    <div id="weapon-slot-1" class="weapon-slot bg-slate-900/60 border-r-4 border-slate-600 px-3 py-1.5 rounded-l-lg flex justify-between items-center text-slate-300 shadow transition-all">
                        <div>
                            <div class="text-[10px] text-slate-400 font-bold">[2] SECUNDÁRIA</div>
                            <div id="slot-1-name" class="text-xs sm:text-sm font-bold">M1014 (Doze)</div>
                        </div>
                        <div id="slot-1-ammo" class="text-xs font-mono text-slate-300">6/24</div>
                    </div>

                    <div id="weapon-slot-2" class="weapon-slot bg-slate-900/60 border-r-4 border-slate-600 px-3 py-1.5 rounded-l-lg flex justify-between items-center text-slate-300 shadow transition-all">
                        <div>
                            <div class="text-[10px] text-slate-400 font-bold">[3] LONGA DIST.</div>
                            <div id="slot-2-name" class="text-xs sm:text-sm font-bold">Vazio</div>
                        </div>
                        <div id="slot-2-ammo" class="text-xs font-mono text-slate-300">--</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- MEIO: Prompt de Interação / Loot & Barra de Recarga -->
        <div class="flex flex-col items-center justify-center gap-3 my-auto">
            <!-- Barra de Progresso (Recarga ou Kit Médico) -->
            <div id="action-progress-wrap" class="hidden flex-col items-center bg-slate-900/85 px-4 py-2 rounded-xl border border-amber-500/50 shadow-lg">
                <span id="action-progress-label" class="text-xs font-bold text-amber-300 uppercase mb-1">Recarregando...</span>
                <div class="w-40 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div id="action-progress-bar" class="h-full bg-amber-400 w-0 transition-none"></div>
                </div>
            </div>

            <!-- Prompt de Loot Próximo -->
            <div id="loot-prompt" class="hidden bg-slate-900/90 border border-amber-400 text-white px-4 py-2 rounded-xl shadow-xl flex items-center gap-2.5">
                <span class="bg-amber-500 text-slate-950 font-extrabold text-xs px-2 py-0.5 rounded">E / F</span>
                <span id="loot-prompt-text" class="text-xs sm:text-sm font-bold">Pegar Kit Médico</span>
            </div>
        </div>

        <!-- BASE: Kit Médico Rápido (Esq), Barra de HP e Colete (Centro), Controles Dica (Dir) -->
        <div class="flex justify-between items-end w-full gap-2">
            
            <!-- Canto Inferior Esquerdo: Mochila / Kit Médico Rápido -->
            <div class="flex items-center gap-2 pointer-events-auto">
                <button id="btn-use-medkit" onclick="useMedkit()" class="bg-slate-900/90 hover:bg-slate-800 border-2 border-emerald-500/80 px-3 py-2 rounded-xl flex items-center gap-2.5 text-white shadow-lg transition active:scale-95">
                    <div class="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 font-extrabold text-lg">+</div>
                    <div class="text-left">
                        <div class="text-[10px] text-emerald-300 font-bold">[H / 4] CURAR</div>
                        <div class="text-xs sm:text-sm font-extrabold">Kits: <span id="hud-medkits" class="text-emerald-400">2</span></div>
                    </div>
                </button>
            </div>

            <!-- Centro Inferior: Barras de Colete (Armadura) e Vida (HP) -->
            <div class="flex flex-col items-center w-full max-w-md gap-1.5 bg-slate-950/70 p-2.5 rounded-2xl border border-slate-700/60 backdrop-blur-sm">
                <!-- Barra de Colete / Escudo -->
                <div class="w-full flex items-center gap-2">
                    <span class="text-[11px] font-bold text-cyan-400 w-14">COLETE</span>
                    <div class="flex-1 h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                        <div id="hud-armor-bar" class="h-full bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-150" style="width: 50%;"></div>
                    </div>
                    <span id="hud-armor-text" class="text-xs font-bold text-cyan-300 w-9 text-right">50</span>
                </div>

                <!-- Barra de Vida (HP) -->
                <div class="w-full flex items-center gap-2">
                    <span class="text-[11px] font-bold text-emerald-400 w-14">VIDA</span>
                    <div class="flex-1 h-3.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                        <div id="hud-hp-bar" class="h-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-150" style="width: 100%;"></div>
                    </div>
                    <span id="hud-hp-text" class="text-xs font-extrabold text-white w-9 text-right">200</span>
                </div>
            </div>

            <!-- Canto Inferior Direito: Lembrete de Controles / Pausa -->
            <div class="hidden md:flex flex-col items-end text-[11px] text-slate-300 bg-slate-900/75 px-3 py-2 rounded-xl border border-slate-700/60 leading-tight">
                <div><span class="text-amber-400 font-bold">WASD</span> Mover | <span class="text-amber-400 font-bold">SHIFT</span> Correr | <span class="text-amber-400 font-bold">ESPAÇO</span> Pular | <span class="text-amber-400 font-bold">C</span> Agachar</div>
                <div><span class="text-amber-400 font-bold">CLICK ESQ</span> Atirar | <span class="text-amber-400 font-bold">CLICK DIR</span> Mirar | <span class="text-amber-400 font-bold">R</span> Recarregar | <span class="text-amber-400 font-bold">E/F</span> Loot</div>
            </div>
        </div>
    </div>

    <!-- ==========================================
         AVISO DE CLIQUE PARA TRAVAR O MOUSE (POINTER LOCK)
    =========================================== -->
    <div id="lock-overlay" class="hidden fixed inset-0 z-30 bg-slate-950/65 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center cursor-pointer">
        <div class="bg-slate-900 border-2 border-amber-500 px-8 py-6 rounded-2xl shadow-2xl max-w-md">
            <h2 class="text-2xl font-extrabold text-amber-400 uppercase mb-2">Jogo Pausado / Mira Solta</h2>
            <p class="text-slate-200 text-sm mb-4">Clique em qualquer lugar da tela para travar a mira e continuar a batalha!</p>
            <div class="inline-block ff-gradient-gold text-slate-950 font-extrabold px-6 py-2.5 rounded-xl uppercase tracking-wider shadow-lg">
                Clique para Voltar
            </div>
        </div>
    </div>

    <!-- ==========================================
         TELA INICIAL (LOBBY ESTILO FREE FIRE)
    =========================================== -->
    <div id="start-screen" class="fixed inset-0 z-40 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/90 flex flex-col items-center justify-center p-4 overflow-y-auto">
        <div class="max-w-2xl w-full bg-slate-900/90 border-2 border-amber-500/70 rounded-3xl p-6 sm:p-10 shadow-2xl text-center relative overflow-hidden">
            <!-- Faixa decorativa -->
            <div class="absolute top-0 left-0 right-0 h-2 ff-gradient-gold"></div>
            
            <div class="inline-block bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-3">
                Battle Royale 3D • Sobrevivência
            </div>

            <h1 class="text-4xl sm:text-6xl font-extrabold italic tracking-tight text-white mb-2 text-shadow">
                BOOYAH! <span class="text-amber-400">FIRE 3D</span>
            </h1>
            <p class="text-slate-300 text-sm sm:text-base max-w-lg mx-auto mb-6">
                Salte na ilha, saqueie caixas de suprimentos, equipe rifles, dozes e snipers, fuja do gás da Zona Segura e seja o último sobrevivente!
            </p>

            <!-- Resumo de Controles -->
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-left bg-slate-950/70 p-4 rounded-2xl border border-slate-800 mb-7 text-xs sm:text-sm">
                <div class="flex items-center gap-2 text-slate-200"><span class="bg-slate-800 text-amber-400 font-bold px-2 py-1 rounded">WASD</span> Mover</div>
                <div class="flex items-center gap-2 text-slate-200"><span class="bg-slate-800 text-amber-400 font-bold px-2 py-1 rounded">SHIFT</span> Correr</div>
                <div class="flex items-center gap-2 text-slate-200"><span class="bg-slate-800 text-amber-400 font-bold px-2 py-1 rounded">ESPAÇO / C</span> Pular / Agachar</div>
                <div class="flex items-center gap-2 text-slate-200"><span class="bg-slate-800 text-amber-400 font-bold px-2 py-1 rounded">Mouse Esq/Dir</span> Atirar / Mirar</div>
                <div class="flex items-center gap-2 text-slate-200"><span class="bg-slate-800 text-amber-400 font-bold px-2 py-1 rounded">1, 2, 3 / R</span> Armas / Recarregar</div>
                <div class="flex items-center gap-2 text-slate-200"><span class="bg-slate-800 text-amber-400 font-bold px-2 py-1 rounded">E ou F / H</span> Loot / Kit Médico</div>
            </div>

            <button id="btn-start-game" class="w-full sm:w-auto px-12 py-4 rounded-2xl ff-gradient-gold hover:brightness-110 text-slate-950 font-extrabold text-xl sm:text-2xl uppercase tracking-wider shadow-xl shadow-amber-600/30 transition transform hover:scale-105 active:scale-95 cursor-pointer">
                INICIAR PARTIDA
            </button>
        </div>
    </div>

    <!-- ==========================================
         TELA DE FIM DE JOGO (BOOYAH! OU ELIMINADO)
    =========================================== -->
    <div id="gameover-screen" class="hidden fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
        <div class="max-w-lg w-full bg-slate-900 border-2 border-amber-500 rounded-3xl p-8 text-center shadow-2xl">
            <div id="end-badge" class="inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3 bg-amber-500/20 text-amber-300 border border-amber-400">
                FIM DA PARTIDA
            </div>

            <h2 id="end-title" class="text-5xl sm:text-6xl font-extrabold italic text-amber-400 mb-2 text-shadow">
                BOOYAH!
            </h2>
            <p id="end-subtitle" class="text-slate-300 text-sm sm:text-base mb-6">
                Você dominou a ilha e foi o último sobrevivente!
            </p>

            <!-- Estatísticas -->
            <div class="grid grid-cols-3 gap-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 mb-7">
                <div>
                    <div class="text-xs text-slate-400 uppercase">Posição</div>
                    <div id="stat-rank" class="text-2xl font-extrabold text-amber-400">#1</div>
                </div>
                <div>
                    <div class="text-xs text-slate-400 uppercase">Abates</div>
                    <div id="stat-kills" class="text-2xl font-extrabold text-red-400">0</div>
                </div>
                <div>
                    <div class="text-xs text-slate-400 uppercase">Dano Causado</div>
                    <div id="stat-damage" class="text-2xl font-extrabold text-cyan-400">0</div>
                </div>
            </div>

            <button id="btn-restart-game" class="w-full py-4 rounded-2xl ff-gradient-gold hover:brightness-110 text-slate-950 font-extrabold text-lg uppercase tracking-wider shadow-lg transition transform hover:scale-105 active:scale-95 cursor-pointer">
                JOGAR NOVAMENTE
            </button>
        </div>
    </div>

    <!-- ==========================================
         SCRIPT DO JOGO (THREE.JS + ÁUDIO + IA + FÍSICA)
    =========================================== -->
    <script>
        /**
         * SISTEMA DE ÁUDIO SINTETIZADO (WEB AUDIO API)
         * Gera efeitos sonoros realistas de tiros, recarga, passos, cura e coleta sem arquivos externos.
         */
        class SoundEffects {
            constructor() {
                this.ctx = null;
            }
            init() {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    this.ctx = new AudioCtx();
                }
                if (this.ctx.state === 'suspended') {
                    this.ctx.resume();
                }
            }
            playShoot(weaponType, distance = 0) {
                if (!this.ctx) return;
                const vol = Math.max(0.03, Math.min(0.45, 0.45 * (1 - distance / 160)));
                if (vol <= 0.03) return;

                const now = this.ctx.currentTime;
                // Ruído branco para explosão da pólvora
                const bufferSize = this.ctx.sampleRate * (weaponType === 'AWM' ? 0.35 : weaponType === 'M1014' ? 0.25 : 0.14);
                const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
                const data = buffer.getChannelData(0);
                for (let i = 0; i < bufferSize; i++) {
                    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
                }

                const noise = this.ctx.createBufferSource();
                noise.buffer = buffer;

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(weaponType === 'AWM' ? 1400 : weaponType === 'M1014' ? 900 : 1800, now);
                filter.frequency.exponentialRampToValueAtTime(120, now + 0.18);

                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(vol, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + (weaponType === 'AWM' ? 0.35 : 0.16));

                noise.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                noise.start(now);

                // Impacto grave (punch)
                const osc = this.ctx.createOscillator();
                const oscGain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(weaponType === 'AWM' ? 140 : 180, now);
                osc.frequency.exponentialRampToValueAtTime(35, now + 0.12);
                oscGain.gain.setValueAtTime(vol * 0.9, now);
                oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
                osc.connect(oscGain);
                oscGain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.13);
            }
            playHit(isHeadshot = false) {
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = isHeadshot ? 'sine' : 'square';
                osc.frequency.setValueAtTime(isHeadshot ? 1150 : 620, now);
                osc.frequency.exponentialRampToValueAtTime(isHeadshot ? 1600 : 300, now + 0.08);
                gain.gain.setValueAtTime(0.22, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.09);
            }
            playPickup() {
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(520, now);
                osc.frequency.setValueAtTime(780, now + 0.06);
                gain.gain.setValueAtTime(0.18, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.15);
            }
            playReload() {
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(320, now);
                osc.frequency.setValueAtTime(480, now + 0.12);
                gain.gain.setValueAtTime(0.12, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.2);
            }
            playStep() {
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(95, now);
                osc.frequency.exponentialRampToValueAtTime(40, now + 0.05);
                gain.gain.setValueAtTime(0.05, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.06);
            }
        }

        const sfx = new SoundEffects();

        /**
         * DEFINIÇÕES DE ARMAS DO JOGO
         */
        const WEAPONS = {
            M4A1: {
                id: 'M4A1',
                name: 'M4A1 (Rifle)',
                damage: 28,
                headMultiplier: 2.2,
                fireRate: 0.13, // segundos entre tiros
                magSize: 30,
                reloadTime: 1.5,
                spread: 0.018,
                aimSpread: 0.005,
                range: 170,
                pellets: 1,
                auto: true,
                zoomFov: 50,
                color: 0xf59e0b
            },
            M1014: {
                id: 'M1014',
                name: 'M1014 (Doze)',
                damage: 18, // por balote (8 balotes = até 144 de dano)
                headMultiplier: 1.8,
                fireRate: 0.65,
                magSize: 6,
                reloadTime: 1.9,
                spread: 0.095,
                aimSpread: 0.065,
                range: 45,
                pellets: 8,
                auto: false,
                zoomFov: 58,
                color: 0xef4444
            },
            AWM: {
                id: 'AWM',
                name: 'AWM (Sniper)',
                damage: 135,
                headMultiplier: 2.5,
                fireRate: 1.25,
                magSize: 5,
                reloadTime: 2.2,
                spread: 0.04,
                aimSpread: 0.0005,
                range: 280,
                pellets: 1,
                auto: false,
                zoomFov: 22,
                color: 0x10b981
            }
        };

        /**
         * VARIÁVEIS GLOBAIS DO MOTOR 3D E ESTADO DO JOGO
         */
        let scene, camera, renderer;
        let gameActive = false;
        let isPointerLocked = false;
        let clock = new THREE.Clock();

        // Constantes do Mapa
        const ISLAND_RADIUS = 190;
        const TOTAL_BOTS = 15; // 15 bots + 1 jogador = 16 vivos

        // Listas de Objetos do Mundo
        let colliders = [];     // Árvores, pedras, paredes de casas {x, z, radius, minY, maxY, isWall, box}
        let lootItems = [];     // Itens caídos no chão e caixas de suprimentos
        let bots = [];          // Inimigos IA
        let tracers = [];       // Rastro visual de balas
        let particles = [];     // Efeitos de impacto/sangue/faísca

        // Safe Zone (Círculo de Gás)
        let safeZone = {
            x: 0,
            z: 0,
            currentRadius: 185,
            targetRadius: 110,
            nextX: 0,
            nextZ: 0,
            phase: 1,
            timer: 35,
            shrinking: false,
            damagePerSec: 4,
            mesh: null
        };

        // Estado do Jogador
        let player = {
            mesh: null,
            headMesh: null,
            gunMesh: null,
            pos: new THREE.Vector3(0, 0, 0),
            vel: new THREE.Vector3(0, 0, 0),
            yaw: 0,
            pitch: 0.12,
            hp: 200,
            maxHp: 200,
            armor: 50,
            maxArmor: 150,
            medkits: 2,
            kills: 0,
            damageDealt: 0,
            isGrounded: true,
            isCrouching: false,
            isSprinting: false,
            isAiming: false,
            stepTimer: 0,
            // Inventário de 3 slots
            slots: [
                { weapon: WEAPONS.M4A1, mag: 30, reserve: 90 },
                { weapon: WEAPONS.M1014, mag: 6, reserve: 24 },
                null
            ],
            activeSlot: 0,
            fireCooldown: 0,
            isReloading: false,
            reloadTimer: 0,
            isHealing: false,
            healTimer: 0,
            muzzleLight: null
        };

        // Controles de Input
        const keys = {};
        let isMouseDown = false;
        let minimapMarkers = []; // Tiros recentes exibidos no minimapa

        // Nomes Brasileiros estilo Free Fire para os Bots
        const BOT_NAMES = [
            "NOBRU_FAKE", "CEROL_BR", "LOUD_THUR", "EL_GATO", "PLAYHARD",
            "CAPA_MESTRE", "REI_DO_GEL", "PIUZINHO", "B4_KAUAN", "FLUXO_JHOW",
            "NINJA_FF", "SNIPER_PRO", "ZÉ_CARRINHO", "MESTRE_2026", "CAMPER_01"
        ];

        /**
         * INICIALIZAÇÃO DO THREE.JS E CENA
         */
        function initThree() {
            const canvas = document.getElementById('game-canvas');
            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x7dd3fc); // Céu azul vibrante
            scene.fog = new THREE.FogExp2(0x93c5fd, 0.0042);

            camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 500);

            renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;

            // Iluminação Solar + Ambiente
            const hemiLight = new THREE.HemisphereLight(0xffffff, 0x3f6212, 0.75);
            hemiLight.position.set(0, 100, 0);
            scene.add(hemiLight);

            const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.15);
            dirLight.position.set(80, 140, 60);
            dirLight.castShadow = true;
            dirLight.shadow.mapSize.width = 2048;
            dirLight.shadow.mapSize.height = 2048;
            dirLight.shadow.camera.near = 10;
            dirLight.shadow.camera.far = 350;
            const d = 160;
            dirLight.shadow.camera.left = -d;
            dirLight.shadow.camera.right = d;
            dirLight.shadow.camera.top = d;
            dirLight.shadow.camera.bottom = -d;
            scene.add(dirLight);

            window.addEventListener('resize', onWindowResize);
        }

        function onWindowResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        /**
         * CONSTRUÇÃO DA ILHA, CASAS, ÁRVORES, PEDRAS E SAFE ZONE
         */
        function buildWorld() {
            // Limpa objetos anteriores
            while (scene.children.length > 0) {
                scene.remove(scene.children[0]);
            }
            colliders = [];
            lootItems = [];
            bots = [];
            tracers = [];
            particles = [];
            minimapMarkers = [];

            // Recria luzes
            const hemiLight = new THREE.HemisphereLight(0xffffff, 0x3f6212, 0.78);
            scene.add(hemiLight);
            const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.1);
            dirLight.position.set(80, 140, 60);
            dirLight.castShadow = true;
            dirLight.shadow.mapSize.width = 2048;
            dirLight.shadow.mapSize.height = 2048;
            const d = 170;
            dirLight.shadow.camera.left = -d;
            dirLight.shadow.camera.right = d;
            dirLight.shadow.camera.top = d;
            dirLight.shadow.camera.bottom = -d;
            scene.add(dirLight);

            // Oceano ao redor da ilha
            const oceanGeo = new THREE.PlaneGeometry(1400, 1400);
            const oceanMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.25, metalness: 0.1 });
            const ocean = new THREE.Mesh(oceanGeo, oceanMat);
            ocean.rotation.x = -Math.PI / 2;
            ocean.position.y = -0.6;
            scene.add(ocean);

            // Areia da Praia
            const beachGeo = new THREE.CylinderGeometry(ISLAND_RADIUS + 14, ISLAND_RADIUS + 22, 1.2, 48);
            const beachMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.9 });
            const beach = new THREE.Mesh(beachGeo, beachMat);
            beach.position.y = -0.55;
            beach.receiveShadow = true;
            scene.add(beach);

            // Terreno Verdejante da Ilha
            const groundGeo = new THREE.CylinderGeometry(ISLAND_RADIUS, ISLAND_RADIUS + 6, 1.0, 48);
            const groundMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.85 });
            const ground = new THREE.Mesh(groundGeo, groundMat);
            ground.position.y = -0.45;
            ground.receiveShadow = true;
            scene.add(ground);

            // Estradas cruzando a ilha (estilo Bermuda)
            const roadMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.9 });
            const road1 = new THREE.Mesh(new THREE.PlaneGeometry(12, ISLAND_RADIUS * 1.9), roadMat);
            road1.rotation.x = -Math.PI / 2;
            road1.position.y = 0.06;
            road1.receiveShadow = true;
            scene.add(road1);

            const road2 = new THREE.Mesh(new THREE.PlaneGeometry(ISLAND_RADIUS * 1.9, 12), roadMat);
            road2.rotation.x = -Math.PI / 2;
            road2.position.y = 0.06;
            road2.receiveShadow = true;
            scene.add(road2);

            // Vilarejos / Casas para cobertura e loot
            const houseCoords = [
                { x: 0, z: 0, rot: 0, color: 0xd97706 },
                { x: 45, z: 38, rot: Math.PI / 2, color: 0xb91c1c },
                { x: -50, z: 42, rot: 0, color: 0x2563eb },
                { x: 55, z: -48, rot: Math.PI, color: 0xd97706 },
                { x: -48, z: -52, rot: -Math.PI / 2, color: 0x059669 },
                { x: 105, z: 15, rot: 0.4, color: 0xb91c1c },
                { x: -105, z: -20, rot: -0.3, color: 0x2563eb },
                { x: 15, z: 110, rot: 0, color: 0xd97706 },
                { x: -20, z: -110, rot: Math.PI, color: 0x059669 }
            ];

            houseCoords.forEach(h => createHouse(h.x, h.z, h.rot, h.color));

            // Árvores espalhadas pela ilha
            for (let i = 0; i < 85; i++) {
                const angle = Math.random() * Math.PI * 2;
                const dist = 16 + Math.random() * (ISLAND_RADIUS - 24);
                const x = Math.cos(angle) * dist;
                const z = Math.sin(angle) * dist;
                if (!isPositionBlocked(x, z, 5)) {
                    createTree(x, z);
                }
            }

            // Rochas e Muretas de Cobertura
            for (let i = 0; i < 45; i++) {
                const angle = Math.random() * Math.PI * 2;
                const dist = 12 + Math.random() * (ISLAND_RADIUS - 20);
                const x = Math.cos(angle) * dist;
                const z = Math.sin(angle) * dist;
                if (!isPositionBlocked(x, z, 4)) {
                    createRock(x, z);
                }
            }

            // Caixas de Loot e Suprimentos no Chão
            spawnInitialLoot();

            // Cilindro Translúcido da Safe Zone (Parede Elétrica Azul)
            const zoneGeo = new THREE.CylinderGeometry(safeZone.currentRadius, safeZone.currentRadius, 65, 64, 1, true);
            const zoneMat = new THREE.MeshBasicMaterial({
                color: 0x06b6d4,
                transparent: true,
                opacity: 0.24,
                side: THREE.DoubleSide,
                depthWrite: false
            });
            safeZone.mesh = new THREE.Mesh(zoneGeo, zoneMat);
            safeZone.mesh.position.y = 32;
            scene.add(safeZone.mesh);
        }

        function isPositionBlocked(x, z, margin = 2) {
            for (const c of colliders) {
                if (c.isBox) {
                    if (Math.abs(x - c.x) < c.halfW + margin && Math.abs(z - c.z) < c.halfD + margin) return true;
                } else {
                    const dx = x - c.x;
                    const dz = z - c.z;
                    if (dx * dx + dz * dz < (c.radius + margin) * (c.radius + margin)) return true;
                }
            }
            return false;
        }

        /**
         * CRIA UMA CASA COM 4 PAREDES, PORTA ABERTA E TELHADO + LOOT INTERNO
         */
        function createHouse(cx, cz, rot, roofColor) {
            const group = new THREE.Group();
            group.position.set(cx, 0, cz);
            group.rotation.y = rot;

            const wallMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.8 });
            const w = 10, d = 10, h = 4.2, thick = 0.5;

            // Piso da casa
            const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.2, d), new THREE.MeshStandardMaterial({ color: 0x94a3b8 }));
            floor.position.y = 0.1;
            floor.receiveShadow = true;
            group.add(floor);

            // Parede Traseira
            addWall(group, 0, h / 2, -d / 2 + thick / 2, w, h, thick, wallMat, cx, cz, rot);
            // Parede Esquerda
            addWall(group, -w / 2 + thick / 2, h / 2, 0, thick, h, d, wallMat, cx, cz, rot);
            // Parede Direita
            addWall(group, w / 2 - thick / 2, h / 2, 0, thick, h, d, wallMat, cx, cz, rot);
            // Parede Frontal com abertura de porta no centro (3m de largura)
            addWall(group, -3.25, h / 2, d / 2 - thick / 2, 3.5, h, thick, wallMat, cx, cz, rot);
            addWall(group, 3.25, h / 2, d / 2 - thick / 2, 3.5, h, thick, wallMat, cx, cz, rot);

            // Telhado inclinado estilizado
            const roofGeo = new THREE.ConeGeometry(7.6, 2.5, 4);
            const roofMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.6 });
            const roof = new THREE.Mesh(roofGeo, roofMat);
            roof.position.y = h + 1.25;
            roof.rotation.y = Math.PI / 4;
            roof.castShadow = true;
            group.add(roof);

            scene.add(group);

            // Coloca uma Caixa de Loot dentro de cada casa
            spawnLootBox(cx, cz);
        }

        function addWall(group, lx, ly, lz, w, h, d, mat, cx, cz, rot) {
            const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
            mesh.position.set(lx, ly, lz);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            group.add(mesh);

            // Calcula posição mundial da parede para colisão AABB aproximada
            const cos = Math.cos(rot);
            const sin = Math.sin(rot);
            const wx = cx + lx * cos + lz * sin;
            const wz = cz - lx * sin + lz * cos;
            const worldW = Math.abs(w * cos) + Math.abs(d * sin);
            const worldD = Math.abs(w * sin) + Math.abs(d * cos);

            colliders.push({
                isBox: true,
                x: wx,
                z: wz,
                halfW: worldW / 2,
                halfD: worldD / 2,
                maxY: h
            });
        }

        function createTree(x, z) {
            const group = new THREE.Group();
            group.position.set(x, 0, z);

            const trunkGeo = new THREE.CylinderGeometry(0.35, 0.55, 3.5, 8);
            const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
            const trunk = new THREE.Mesh(trunkGeo, trunkMat);
            trunk.position.y = 1.75;
            trunk.castShadow = true;
            group.add(trunk);

            const leavesMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 });
            const c1 = new THREE.Mesh(new THREE.ConeGeometry(2.6, 4.2, 8), leavesMat);
            c1.position.y = 4.5;
            c1.castShadow = true;
            group.add(c1);

            const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.9, 3.4, 8), leavesMat);
            c2.position.y = 6.6;
            c2.castShadow = true;
            group.add(c2);

            scene.add(group);
            colliders.push({ isBox: false, x, z, radius: 0.7, maxY: 8 });
        }

        function createRock(x, z) {
            const scale = 1.1 + Math.random() * 1.1;
            const geo = new THREE.DodecahedronGeometry(scale, 0);
            const mat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 });
            const rock = new THREE.Mesh(geo, mat);
            rock.position.set(x, scale * 0.65, z);
            rock.rotation.set(Math.random(), Math.random(), Math.random());
            rock.castShadow = true;
            rock.receiveShadow = true;
            scene.add(rock);

            colliders.push({ isBox: false, x, z, radius: scale * 0.95, maxY: scale * 1.5 });
        }

        /**
         * SISTEMA DE LOOT E CAIXAS DE SUPRIMENTOS
         */
        function spawnInitialLoot() {
            // Caixas de suprimentos extras pelo mapa
            for (let i = 0; i < 16; i++) {
                const angle = Math.random() * Math.PI * 2;
                const dist = 15 + Math.random() * (ISLAND_RADIUS - 30);
                const x = Math.cos(angle) * dist;
                const z = Math.sin(angle) * dist;
                if (!isPositionBlocked(x, z, 2.5)) {
                    spawnLootBox(x, z);
                }
            }

            // Itens avulsos brilhantes no chão
            const types = ['MEDKIT', 'ARMOR', 'AMMO', 'AWM', 'M4A1', 'M1014'];
            for (let i = 0; i < 45; i++) {
                const angle = Math.random() * Math.PI * 2;
                const dist = 8 + Math.random() * (ISLAND_RADIUS - 22);
                const x = Math.cos(angle) * dist;
                const z = Math.sin(angle) * dist;
                if (!isPositionBlocked(x, z, 1.5)) {
                    const type = types[Math.floor(Math.random() * types.length)];
                    spawnGroundItem(x, z, type);
                }
            }
        }

        function spawnLootBox(x, z) {
            const group = new THREE.Group();
            group.position.set(x, 0.45, z);

            const boxMesh = new THREE.Mesh(
                new THREE.BoxGeometry(1.3, 0.9, 0.9),
                new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.3, roughness: 0.5 })
            );
            boxMesh.castShadow = true;
            group.add(boxMesh);

            // Faixa dourada brilhante na caixa
            const trim = new THREE.Mesh(
                new THREE.BoxGeometry(1.34, 0.16, 0.94),
                new THREE.MeshBasicMaterial({ color: 0xfef08a })
            );
            trim.position.y = 0.2;
            group.add(trim);

            scene.add(group);
            lootItems.push({
                isChest: true,
                opened: false,
                x, z,
                mesh: group,
                label: 'Abrir Caixa de Suprimentos'
            });
        }

        function spawnGroundItem(x, z, type) {
            const configs = {
                MEDKIT: { color: 0x10b981, label: 'Kit Médico (+100 HP)' },
                ARMOR:  { color: 0x06b6d4, label: 'Colete Blindado (+75 Colete)' },
                AMMO:   { color: 0xf59e0b, label: 'Caixa de Munição' },
                AWM:    { color: 0x22c55e, label: 'Sniper AWM + Munição' },
                M4A1:   { color: 0xf97316, label: 'Rifle M4A1 + Munição' },
                M1014:  { color: 0xef4444, label: 'Escopeta M1014 + Munição' }
            };
            const cfg = configs[type];
            const group = new THREE.Group();
            group.position.set(x, 0.5, z);

            const mesh = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.42, 0),
                new THREE.MeshStandardMaterial({ color: cfg.color, emissive: cfg.color, emissiveIntensity: 0.55 })
            );
            group.add(mesh);

            // Feixe de luz vertical estilo Free Fire para destacar o loot
            const beamGeo = new THREE.CylinderGeometry(0.12, 0.35, 2.2, 12, 1, true);
            const beamMat = new THREE.MeshBasicMaterial({
                color: cfg.color,
                transparent: true,
                opacity: 0.28,
                side: THREE.DoubleSide,
                depthWrite: false
            });
            const beam = new THREE.Mesh(beamGeo, beamMat);
            beam.position.y = 1.0;
            group.add(beam);

            scene.add(group);
            lootItems.push({
                isChest: false,
                type,
                x, z,
                mesh: group,
                label: `Pegar ${cfg.label}`
            });
        }

        /**
         * CRIAÇÃO DO MODELO 3D HUMANOIDE (JOGADOR E BOTS)
         */
        function createCharacterMesh(shirtColor, pantsColor, isPlayer = false) {
            const root = new THREE.Group();

            // Pernas / Calça
            const legs = new THREE.Mesh(
                new THREE.BoxGeometry(0.68, 0.9, 0.42),
                new THREE.MeshStandardMaterial({ color: pantsColor })
            );
            legs.position.y = 0.45;
            legs.castShadow = true;
            root.add(legs);

            // Tronco / Colete
            const torso = new THREE.Mesh(
                new THREE.BoxGeometry(0.76, 0.95, 0.46),
                new THREE.MeshStandardMaterial({ color: shirtColor })
            );
            torso.position.y = 1.35;
            torso.castShadow = true;
            root.add(torso);

            // Mochila estilo Free Fire
            const backpack = new THREE.Mesh(
                new THREE.BoxGeometry(0.54, 0.65, 0.28),
                new THREE.MeshStandardMaterial({ color: isPlayer ? 0xf59e0b : 0x334155 })
            );
            backpack.position.set(0, 1.4, 0.32);
            root.add(backpack);

            // Cabeça (Hitbox de Headshot!)
            const head = new THREE.Mesh(
                new THREE.BoxGeometry(0.46, 0.46, 0.46),
                new THREE.MeshStandardMaterial({ color: 0xfdba74 })
            );
            head.position.y = 2.08;
            head.castShadow = true;
            root.add(head);

            // Bandana / Capacete
            const band = new THREE.Mesh(
                new THREE.BoxGeometry(0.49, 0.14, 0.49),
                new THREE.MeshStandardMaterial({ color: isPlayer ? 0xdc2626 : 0x0f172a })
            );
            band.position.y = 2.18;
            root.add(band);

            // Arma na mão direita
            const gun = new THREE.Mesh(
                new THREE.BoxGeometry(0.12, 0.18, 0.95),
                new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
            );
            gun.position.set(0.45, 1.42, -0.35);
            root.add(gun);

            return { root, head, torso, gun };
        }

        /**
         * INICIALIZA O JOGADOR E OS BOTS INIMIGOS
         */
        function spawnEntities() {
            // 1. Jogador
            const pModel = createCharacterMesh(0x1e293b, 0x0f172a, true);
            player.mesh = pModel.root;
            player.headMesh = pModel.head;
            player.gunMesh = pModel.gun;

            // Luz de clarão do tiro (Muzzle Flash)
            player.muzzleLight = new THREE.PointLight(0xfbbf24, 0, 12);
            player.muzzleLight.position.set(0.45, 1.5, -1.0);
            player.mesh.add(player.muzzleLight);

            // Posição inicial segura do jogador
            player.pos.set(0, 0, 22);
            player.yaw = 0;
            player.pitch = 0.12;
            player.hp = 200;
            player.armor = 50;
            player.medkits = 2;
            player.kills = 0;
            player.damageDealt = 0;
            player.isCrouching = false;
            player.isAiming = false;
            player.isReloading = false;
            player.isHealing = false;
            player.activeSlot = 0;
            player.slots = [
                { weapon: WEAPONS.M4A1, mag: 30, reserve: 90 },
                { weapon: WEAPONS.M1014, mag: 6, reserve: 24 },
                null
            ];

            player.mesh.position.copy(player.pos);
            scene.add(player.mesh);

            // 2. Bots Inimigos (15 Bots)
            const botWeapons = [WEAPONS.M4A1, WEAPONS.M1014, WEAPONS.AWM];
            const botColors = [0xdc2626, 0x7c3aed, 0x0284c7, 0xd97706, 0x4f46e5];

            for (let i = 0; i < TOTAL_BOTS; i++) {
                let bx, bz;
                do {
                    const angle = (i / TOTAL_BOTS) * Math.PI * 2 + Math.random() * 0.3;
                    const dist = 48 + Math.random() * (ISLAND_RADIUS - 62);
                    bx = Math.cos(angle) * dist;
                    bz = Math.sin(angle) * dist;
                } while (isPositionBlocked(bx, bz, 2));

                const shirt = botColors[i % botColors.length];
                const bModel = createCharacterMesh(shirt, 0x1e293b, false);
                bModel.root.position.set(bx, 0, bz);
                scene.add(bModel.root);

                const wpn = botWeapons[i % botWeapons.length];
                bots.push({
                    id: i,
                    name: BOT_NAMES[i % BOT_NAMES.length],
                    mesh: bModel.root,
                    headMesh: bModel.head,
                    pos: new THREE.Vector3(bx, 0, bz),
                    yaw: Math.random() * Math.PI * 2,
                    hp: 150,
                    maxHp: 150,
                    armor: 30,
                    alive: true,
                    weapon: wpn,
                    fireCooldown: 0.5 + Math.random(),
                    moveTarget: new THREE.Vector3(bx, 0, bz),
                    aiTimer: Math.random() * 2,
                    strafeDir: Math.random() > 0.5 ? 1 : -1
                });
            }
        }

        /**
         * CONTROLES DE MOUSE, TECLADO E POINTER LOCK
         */
        function setupInputs() {
            const canvas = document.getElementById('game-canvas');
            const lockOverlay = document.getElementById('lock-overlay');

            // Solicita Pointer Lock ao clicar no canvas ou no overlay
            const requestLock = () => {
                if (gameActive && document.pointerLockElement !== canvas) {
                    canvas.requestPointerLock();
                }
            };
            canvas.addEventListener('click', requestLock);
            lockOverlay.addEventListener('click', requestLock);

            document.addEventListener('pointerlockchange', () => {
                isPointerLocked = (document.pointerLockElement === canvas);
                if (gameActive) {
                    lockOverlay.classList.toggle('hidden', isPointerLocked);
                    document.getElementById('crosshair').classList.toggle('hidden', !isPointerLocked);
                }
            });

            // Rotação da câmera com o movimento do mouse
            document.addEventListener('mousemove', (e) => {
                if (!gameActive || !isPointerLocked) return;
                const sensitivity = player.isAiming ? 0.0012 : 0.0024;
                player.yaw -= e.movementX * sensitivity;
                player.pitch += e.movementY * sensitivity;
                player.pitch = Math.max(-0.55, Math.min(0.85, player.pitch));
            });

            // Botões do Mouse (Esquerdo: Atirar, Direito: Mirar/Zoom)
            document.addEventListener('mousedown', (e) => {
                if (!gameActive || !isPointerLocked) return;
                if (e.button === 0) {
                    isMouseDown = true;
                    tryPlayerShoot();
                } else if (e.button === 2) {
                    setAiming(true);
                }
            });

            document.addEventListener('mouseup', (e) => {
                if (e.button === 0) isMouseDown = false;
                if (e.button === 2) setAiming(false);
            });

            document.addEventListener('contextmenu', (e) => e.preventDefault());

            // Scroll do mouse para alternar armas
            document.addEventListener('wheel', (e) => {
                if (!gameActive || !isPointerLocked) return;
                const dir = e.deltaY > 0 ? 1 : -1;
                let next = (player.activeSlot + dir + 3) % 3;
                if (!player.slots[next]) next = (next + dir + 3) % 3;
                switchWeapon(next);
            });

            // Teclado
            document.addEventListener('keydown', (e) => {
                keys[e.code] = true;
                if (!gameActive) return;

                if (e.code === 'Digit1') switchWeapon(0);
                if (e.code === 'Digit2') switchWeapon(1);
                if (e.code === 'Digit3') switchWeapon(2);
                if (e.code === 'KeyR') startReload();
                if (e.code === 'KeyE' || e.code === 'KeyF') interactLoot();
                if (e.code === 'KeyH' || e.code === 'Digit4') useMedkit();
                if (e.code === 'KeyC') toggleCrouch();
                if (e.code === 'Space' && player.isGrounded) {
                    player.vel.y = 7.6;
                    player.isGrounded = false;
                    if (player.isCrouching) toggleCrouch();
                }
            });

            document.addEventListener('keyup', (e) => {
                keys[e.code] = false;
            });
        }

        function setAiming(aim) {
            const slot = player.slots[player.activeSlot];
            if (!slot) aim = false;
            player.isAiming = aim;
            const scopeEl = document.getElementById('sniper-scope');
            if (aim && slot && slot.weapon.id === 'AWM') {
                scopeEl.style.display = 'block';
                player.mesh.visible = false; // Oculta corpo no escopo sniper
            } else {
                scopeEl.style.display = 'none';
                player.mesh.visible = true;
            }
        }

        function toggleCrouch() {
            player.isCrouching = !player.isCrouching;
            player.mesh.scale.y = player.isCrouching ? 0.68 : 1.0;
        }

        function switchWeapon(index) {
            if (index === player.activeSlot || !player.slots[index]) return;
            player.activeSlot = index;
            player.isReloading = false;
            document.getElementById('action-progress-wrap').classList.add('hidden');
            setAiming(false);
            sfx.playPickup();
            updateHUD();
        }

        /**
         * RECARGA E USO DE KIT MÉDICO
         */
        function startReload() {
            const slot = player.slots[player.activeSlot];
            if (!slot || player.isReloading || player.isHealing) return;
            if (slot.mag >= slot.weapon.magSize || slot.reserve <= 0) return;

            player.isReloading = true;
            player.reloadTimer = slot.weapon.reloadTime;
            sfx.playReload();
            showProgress(`Recarregando ${slot.weapon.id}...`);
        }

        function useMedkit() {
            if (!gameActive || player.isHealing || player.medkits <= 0 || player.hp >= player.maxHp) return;
            player.isHealing = true;
            player.isReloading = false;
            player.healTimer = 2.2;
            showProgress('Aplicando Kit Médico...');
        }

        function showProgress(text) {
            const wrap = document.getElementById('action-progress-wrap');
            document.getElementById('action-progress-label').textContent = text;
            wrap.classList.remove('hidden');
            wrap.classList.add('flex');
        }

        /**
         * MECÂNICA DE TIRO DO JOGADOR (RAYCAST COM HEADSHOT E SPREAD)
         */
        function tryPlayerShoot() {
            const slot = player.slots[player.activeSlot];
            if (!slot || player.isReloading || player.isHealing || player.fireCooldown > 0) return;

            if (slot.mag <= 0) {
                startReload();
                return;
            }

            const wpn = slot.weapon;
            slot.mag--;
            player.fireCooldown = wpn.fireRate;
            player.muzzleLight.intensity = 4.5;
            setTimeout(() => { if (player.muzzleLight) player.muzzleLight.intensity = 0; }, 55);

            sfx.playShoot(wpn.id, 0);
            updateHUD();

            // Adiciona marcador de tiro do jogador no minimapa
            minimapMarkers.push({ x: player.pos.x, z: player.pos.z, time: 1.5, isPlayer: true });

            // Recuo sutil da câmera e expansão da mira
            player.pitch += (wpn.id === 'AWM' ? 0.035 : wpn.id === 'M1014' ? 0.025 : 0.008);
            expandCrosshair(14);

            // Direção central da câmera (mira)
            const raycaster = new THREE.Raycaster();
            const spread = player.isAiming ? wpn.aimSpread : wpn.spread;

            // Posição de saída do cano da arma do jogador
            const muzzleWorld = new THREE.Vector3(0.45, player.isCrouching ? 1.0 : 1.45, -0.8);
            muzzleWorld.applyAxisAngle(new THREE.Vector3(0, 1, 0), player.yaw);
            muzzleWorld.add(player.pos);

            for (let p = 0; p < wpn.pellets; p++) {
                const offsetX = (Math.random() - 0.5) * spread;
                const offsetY = (Math.random() - 0.5) * spread;
                raycaster.setFromCamera(new THREE.Vector2(offsetX, offsetY), camera);
                raycaster.far = wpn.range;

                // Ponto final padrão no alcance máximo
                const endPoint = raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(wpn.range));

                // Verifica colisão com paredes/árvores primeiro
                let wallDist = wpn.range;
                for (const c of colliders) {
                    const hitDist = intersectRayCollider(raycaster.ray, c);
                    if (hitDist !== null && hitDist < wallDist) {
                        wallDist = hitDist;
                    }
                }

                // Verifica acerto nos Bots vivos
                let closestBot = null;
                let closestDist = wallDist;
                let isHeadshot = false;

                for (const bot of bots) {
                    if (!bot.alive) continue;

                    // Testa cabeça primeiro (Headshot)
                    const headPos = new THREE.Vector3(bot.pos.x, 2.08, bot.pos.z);
                    const headDist = intersectRaySphere(raycaster.ray, headPos, 0.34);
                    if (headDist !== null && headDist < closestDist) {
                        closestDist = headDist;
                        closestBot = bot;
                        isHeadshot = true;
                        continue;
                    }

                    // Testa tronco/corpo
                    const bodyPos = new THREE.Vector3(bot.pos.x, 1.15, bot.pos.z);
                    const bodyDist = intersectRaySphere(raycaster.ray, bodyPos, 0.62);
                    if (bodyDist !== null && bodyDist < closestDist) {
                        closestDist = bodyDist;
                        closestBot = bot;
                        isHeadshot = false;
                    }
                }

                if (closestBot) {
                    const hitPos = raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(closestDist));
                    spawnTracer(muzzleWorld, hitPos, wpn.color);
                    spawnImpactParticles(hitPos, isHeadshot ? 0xfacc15 : 0xef4444);

                    const finalDmg = Math.round(wpn.damage * (isHeadshot ? wpn.headMultiplier : 1));
                    damageBot(closestBot, finalDmg, isHeadshot, hitPos, 'VOCÊ');
                    triggerHitmarker(isHeadshot);
                } else {
                    const finalPos = raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(wallDist));
                    spawnTracer(muzzleWorld, finalPos, wpn.color);
                    if (wallDist < wpn.range) {
                        spawnImpactParticles(finalPos, 0xfef08a);
                    }
                }
            }

            if (slot.mag === 0 && slot.reserve > 0) {
                setTimeout(() => startReload(), 220);
            }
        }

        function intersectRaySphere(ray, center, radius) {
            const oc = ray.origin.clone().sub(center);
            const b = oc.dot(ray.direction);
            const c = oc.dot(oc) - radius * radius;
            const disc = b * b - c;
            if (disc < 0) return null;
            const t = -b - Math.sqrt(disc);
            return t > 0 ? t : null;
        }

        function intersectRayCollider(ray, col) {
            const center = new THREE.Vector3(col.x, (col.maxY || 3) * 0.5, col.z);
            const r = col.isBox ? Math.max(col.halfW, col.halfD) : col.radius;
            return intersectRaySphere(ray, center, r);
        }

        function spawnTracer(start, end, color) {
            const dist = start.distanceTo(end);
            if (dist < 1) return;
            const geo = new THREE.CylinderGeometry(0.03, 0.03, dist, 5);
            geo.rotateX(Math.PI / 2);
            const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.copy(start).lerp(end, 0.5);
            mesh.lookAt(end);
            scene.add(mesh);
            tracers.push({ mesh, life: 0.08 });
        }

        function spawnImpactParticles(pos, color) {
            for (let i = 0; i < 5; i++) {
                const mesh = new THREE.Mesh(
                    new THREE.BoxGeometry(0.12, 0.12, 0.12),
                    new THREE.MeshBasicMaterial({ color })
                );
                mesh.position.copy(pos);
                scene.add(mesh);
                particles.push({
                    mesh,
                    vel: new THREE.Vector3((Math.random() - 0.5) * 6, Math.random() * 5, (Math.random() - 0.5) * 6),
                    life: 0.35
                });
            }
        }

        function triggerHitmarker(isHeadshot) {
            const hm = document.getElementById('hitmarker');
            hm.style.opacity = '1';
            hm.style.transform = `translate(-50%, -50%) rotate(45deg) scale(${isHeadshot ? 1.35 : 1})`;
            sfx.playHit(isHeadshot);
            setTimeout(() => { hm.style.opacity = '0'; }, 120);
        }

        function showFloatingDamage(worldPos, amount, isHeadshot) {
            const projected = worldPos.clone().project(camera);
            if (projected.z > 1) return;
            const x = (projected.x * 0.5 + 0.5) * window.innerWidth;
            const y = (-(projected.y * 0.5) + 0.5) * window.innerHeight;

            const el = document.createElement('div');
            el.className = 'dmg-float';
            el.style.left = `${x}px`;
            el.style.top = `${y}px`;
            el.style.color = isHeadshot ? '#ef4444' : '#facc15';
            el.style.fontSize = isHeadshot ? '24px' : '18px';
            el.textContent = isHeadshot ? `${amount} 💥` : `${amount}`;

            document.getElementById('damage-numbers-container').appendChild(el);
            setTimeout(() => el.remove(), 850);
        }

        /**
         * DANO E ELIMINAÇÃO DE BOTS + DROP DE LOOT
         */
        function damageBot(bot, amount, isHeadshot, hitPos, attackerName) {
            if (!bot.alive) return;

            if (attackerName === 'VOCÊ') {
                player.damageDealt += amount;
                showFloatingDamage(hitPos, amount, isHeadshot);
            }

            // Absorção parcial pelo colete
            if (bot.armor > 0 && !isHeadshot) {
                const absorbed = Math.min(bot.armor, Math.round(amount * 0.4));
                bot.armor -= absorbed;
                amount -= absorbed;
            }

            bot.hp -= amount;
            if (bot.hp <= 0) {
                bot.hp = 0;
                bot.alive = false;
                scene.remove(bot.mesh);

                // Dropa loot ao morrer
                spawnGroundItem(bot.pos.x, bot.pos.z, 'MEDKIT');
                spawnGroundItem(bot.pos.x + 0.8, bot.pos.z, 'AMMO');

                if (attackerName === 'VOCÊ') {
                    player.kills++;
                    addKillFeed(`🔥 VOCÊ eliminou ${bot.name}${isHeadshot ? ' (CAPA!)' : ''}`, true);
                } else {
                    addKillFeed(`💀 ${attackerName} eliminou ${bot.name}`, false);
                }

                updateHUD();
                checkWinCondition();
            }
        }

        function damagePlayer(amount, sourceName) {
            if (!gameActive || player.hp <= 0) return;

            if (player.armor > 0 && sourceName !== 'ZONA SEGURA') {
                const absorbed = Math.min(player.armor, Math.round(amount * 0.45));
                player.armor -= absorbed;
                amount -= absorbed;
            }

            player.hp = Math.max(0, player.hp - amount);
            updateHUD();

            // Vinheta vermelha de dano
            const vig = document.getElementById('damage-vignette');
            vig.style.boxShadow = 'inset 0 0 65px rgba(220, 38, 38, 0.75)';
            setTimeout(() => { vig.style.boxShadow = 'inset 0 0 0px rgba(220, 38, 38, 0)'; }, 220);

            if (player.hp <= 0) {
                const aliveCount = bots.filter(b => b.alive).length + 1;
                endGame(false, aliveCount, sourceName);
            }
        }

        function addKillFeed(text, isPlayerKill) {
            const feed = document.getElementById('kill-feed');
            const item = document.createElement('div');
            item.className = `px-3 py-1 rounded-lg text-xs font-bold shadow ${
                isPlayerKill
                    ? 'bg-amber-500/90 text-slate-950 border border-amber-200'
                    : 'bg-slate-900/80 text-slate-200 border border-slate-700'
            }`;
            item.textContent = text;
            feed.appendChild(item);
            if (feed.children.length > 4) feed.removeChild(feed.firstChild);
            setTimeout(() => { if (item.parentNode) item.remove(); }, 4500);
        }

        /**
         * INTERAÇÃO COM LOOT PRÓXIMO (E / F)
         */
        let nearbyLoot = null;

        function checkNearbyLoot() {
            nearbyLoot = null;
            let bestDist = 3.2;

            for (const item of lootItems) {
                if (item.isChest && item.opened) continue;
                const dx = player.pos.x - item.x;
                const dz = player.pos.z - item.z;
                const dist = Math.sqrt(dx * dx + dz * dz);
                if (dist < bestDist) {
                    bestDist = dist;
                    nearbyLoot = item;
                }
            }

            const prompt = document.getElementById('loot-prompt');
            if (nearbyLoot) {
                document.getElementById('loot-prompt-text').textContent = nearbyLoot.label;
                prompt.classList.remove('hidden');
            } else {
                prompt.classList.add('hidden');
            }
        }

        function interactLoot() {
            if (!nearbyLoot) return;
            sfx.playPickup();

            if (nearbyLoot.isChest) {
                nearbyLoot.opened = true;
                scene.remove(nearbyLoot.mesh);
                // Gera 3 itens ao abrir a caixa
                const pool = ['MEDKIT', 'ARMOR', 'AWM', 'AMMO', 'M4A1', 'M1014'];
                for (let i = 0; i < 3; i++) {
                    const pick = pool[Math.floor(Math.random() * pool.length)];
                    const angle = (i / 3) * Math.PI * 2;
                    spawnGroundItem(nearbyLoot.x + Math.cos(angle) * 1.1, nearbyLoot.z + Math.sin(angle) * 1.1, pick);
                }
            } else {
                const t = nearbyLoot.type;
                if (t === 'MEDKIT') {
                    player.medkits++;
                } else if (t === 'ARMOR') {
                    player.armor = Math.min(player.maxArmor, player.armor + 75);
                } else if (t === 'AMMO') {
                    player.slots.forEach(s => { if (s) s.reserve += s.weapon.magSize * 2; });
                } else if (WEAPONS[t]) {
                    equipPickedWeapon(WEAPONS[t]);
                }

                scene.remove(nearbyLoot.mesh);
                lootItems = lootItems.filter(l => l !== nearbyLoot);
            }

            nearbyLoot = null;
            updateHUD();
        }

        function equipPickedWeapon(wpn) {
            // Verifica se já possui a arma para apenas somar munição
            for (let i = 0; i < 3; i++) {
                if (player.slots[i] && player.slots[i].weapon.id === wpn.id) {
                    player.slots[i].reserve += wpn.magSize * 2;
                    return;
                }
            }
            // Coloca no slot 3 (Sniper) ou substitui o slot ativo
            const targetSlot = wpn.id === 'AWM' ? 2 : (!player.slots[2] ? 2 : player.activeSlot);
            player.slots[targetSlot] = { weapon: wpn, mag: wpn.magSize, reserve: wpn.magSize * 2 };
            switchWeapon(targetSlot);
        }

        /**
         * INTELIGÊNCIA ARTIFICIAL DOS BOTS (PATRULHA, BUSCA E COMBATE)
         */
        function updateBots(dt) {
            for (const bot of bots) {
                if (!bot.alive) continue;

                bot.fireCooldown = Math.max(0, bot.fireCooldown - dt);
                bot.aiTimer -= dt;

                // Dano fora da Safe Zone para os bots também
                const distFromZone = Math.hypot(bot.pos.x - safeZone.x, bot.pos.z - safeZone.z);
                if (distFromZone > safeZone.currentRadius) {
                    bot.hp -= safeZone.damagePerSec * dt;
                    if (bot.hp <= 0) {
                        bot.alive = false;
                        scene.remove(bot.mesh);
                        addKillFeed(`☣️ ${bot.name} foi eliminado pelo gás`, false);
                        updateHUD();
                        checkWinCondition();
                        continue;
                    }
                }

                // Procura alvo mais próximo (Jogador ou outro Bot)
                let targetPos = null;
                let targetIsPlayer = false;
                let targetBot = null;
                let minTargetDist = 75; // Campo de visão do Bot

                const distToPlayer = bot.pos.distanceTo(player.pos);
                if (distToPlayer < minTargetDist && hasLineOfSight(bot.pos, player.pos)) {
                    minTargetDist = distToPlayer;
                    targetPos = player.pos;
                    targetIsPlayer = true;
                }

                for (const other of bots) {
                    if (other === bot || !other.alive) continue;
                    const d = bot.pos.distanceTo(other.pos);
                    if (d < minTargetDist && hasLineOfSight(bot.pos, other.pos)) {
                        minTargetDist = d;
                        targetPos = other.pos;
                        targetIsPlayer = false;
                        targetBot = other;
                    }
                }

                if (targetPos) {
                    // Em combate: olha para o alvo, faz strafe lateral e atira
                    const dx = targetPos.x - bot.pos.x;
                    const dz = targetPos.z - bot.pos.z;
                    bot.yaw = Math.atan2(-dx, -dz);

                    if (bot.aiTimer <= 0) {
                        bot.strafeDir *= -1;
                        bot.aiTimer = 1.0 + Math.random() * 1.2;
                    }

                    const moveSpeed = 3.8;
                    const strafeAngle = bot.yaw + (Math.PI / 2) * bot.strafeDir;
                    let nx = bot.pos.x - Math.sin(strafeAngle) * moveSpeed * dt;
                    let nz = bot.pos.z - Math.cos(strafeAngle) * moveSpeed * dt;

                    // Se estiver muito longe, aproxima um pouco
                    if (minTargetDist > 26) {
                        nx -= Math.sin(bot.yaw) * 2.5 * dt;
                        nz -= Math.cos(bot.yaw) * 2.5 * dt;
                    }

                    applyCharacterCollision(bot.pos, nx, nz, 0.55);

                    // Dispara no alvo
                    if (bot.fireCooldown <= 0) {
                        bot.fireCooldown = bot.weapon.fireRate * (targetIsPlayer ? 2.6 : 2.1);
                        botShoot(bot, targetPos, targetIsPlayer, targetBot);
                    }
                } else {
                    // Sem inimigo à vista: caminha em direção à Safe Zone ou patrulha
                    if (bot.aiTimer <= 0 || bot.pos.distanceTo(bot.moveTarget) < 2) {
                        bot.aiTimer = 2.5 + Math.random() * 3;
                        const maxR = Math.max(15, safeZone.currentRadius * 0.8);
                        const ang = Math.random() * Math.PI * 2;
                        const r = Math.random() * maxR;
                        bot.moveTarget.set(safeZone.x + Math.cos(ang) * r, 0, safeZone.z + Math.sin(ang) * r);
                    }

                    const dx = bot.moveTarget.x - bot.pos.x;
                    const dz = bot.moveTarget.z - bot.pos.z;
                    bot.yaw = Math.atan2(-dx, -dz);

                    const speed = 4.4;
                    const nx = bot.pos.x - Math.sin(bot.yaw) * speed * dt;
                    const nz = bot.pos.z - Math.cos(bot.yaw) * speed * dt;
                    applyCharacterCollision(bot.pos, nx, nz, 0.55);
                }

                bot.mesh.position.copy(bot.pos);
                bot.mesh.rotation.y = bot.yaw;
            }
        }

        function hasLineOfSight(fromPos, toPos) {
            const origin = new THREE.Vector3(fromPos.x, 1.4, fromPos.z);
            const target = new THREE.Vector3(toPos.x, 1.4, toPos.z);
            const dir = target.clone().sub(origin);
            const dist = dir.length();
            dir.normalize();
            const ray = new THREE.Ray(origin, dir);

            for (const c of colliders) {
                const hit = intersectRayCollider(ray, c);
                if (hit !== null && hit < dist) return false;
            }
            return true;
        }

        function botShoot(bot, targetPos, targetIsPlayer, targetBot) {
            const distToPlayer = bot.pos.distanceTo(player.pos);
            sfx.playShoot(bot.weapon.id, distToPlayer);

            // Exibe ponto vermelho no minimapa do jogador quando o bot atira
            minimapMarkers.push({ x: bot.pos.x, z: bot.pos.z, time: 1.8, isPlayer: false });

            const start = new THREE.Vector3(bot.pos.x, 1.45, bot.pos.z);
            const end = new THREE.Vector3(targetPos.x, 1.35, targetPos.z);
            // Pequeno desvio aleatório na mira do bot
            end.x += (Math.random() - 0.5) * 1.6;
            end.z += (Math.random() - 0.5) * 1.6;

            spawnTracer(start, end, 0xff4500);

            // Chance de acerto baseada na distância
            const dist = start.distanceTo(targetPos);
            const hitChance = Math.max(0.18, 0.62 - dist / 140);

            if (Math.random() < hitChance) {
                const dmg = Math.round(bot.weapon.damage * 0.65);
                if (targetIsPlayer) {
                    damagePlayer(dmg, bot.name);
                } else if (targetBot) {
                    damageBot(targetBot, dmg, false, end, bot.name);
                }
            }
        }

        /**
         * FÍSICA DO JOGADOR, COLISÕES E CÂMERA EM TERCEIRA PESSOA (OMBRO DIREITO)
         */
        function updatePlayer(dt) {
            player.fireCooldown = Math.max(0, player.fireCooldown - dt);

            // Tiro contínuo com rifle automático
            if (isMouseDown && isPointerLocked) {
                const slot = player.slots[player.activeSlot];
                if (slot && slot.weapon.auto) tryPlayerShoot();
            }

            // Progresso de Recarga
            if (player.isReloading) {
                player.reloadTimer -= dt;
                const slot = player.slots[player.activeSlot];
                if (slot) {
                    const pct = Math.min(100, (1 - player.reloadTimer / slot.weapon.reloadTime) * 100);
                    document.getElementById('action-progress-bar').style.width = `${pct}%`;
                }
                if (player.reloadTimer <= 0) {
                    player.isReloading = false;
                    document.getElementById('action-progress-wrap').classList.add('hidden');
                    if (slot) {
                        const needed = slot.weapon.magSize - slot.mag;
                        const take = Math.min(needed, slot.reserve);
                        slot.mag += take;
                        slot.reserve -= take;
                        updateHUD();
                    }
                }
            }

            // Progresso de Cura (Kit Médico)
            if (player.isHealing) {
                player.healTimer -= dt;
                const pct = Math.min(100, (1 - player.healTimer / 2.2) * 100);
                document.getElementById('action-progress-bar').style.width = `${pct}%`;
                if (player.healTimer <= 0) {
                    player.isHealing = false;
                    document.getElementById('action-progress-wrap').classList.add('hidden');
                    if (player.medkits > 0) {
                        player.medkits--;
                        player.hp = Math.min(player.maxHp, player.hp + 100);
                        sfx.playPickup();
                        updateHUD();
                    }
                }
            }

            // Direção de movimento WASD relativa ao Yaw da câmera
            let moveForward = 0;
            let moveRight = 0;
            if (keys['KeyW'] || keys['ArrowUp']) moveForward += 1;
            if (keys['KeyS'] || keys['ArrowDown']) moveForward -= 1;
            if (keys['KeyD'] || keys['ArrowRight']) moveRight += 1;
            if (keys['KeyA'] || keys['ArrowLeft']) moveRight -= 1;

            const isMoving = (moveForward !== 0 || moveRight !== 0);
            player.isSprinting = Boolean(keys['ShiftLeft'] || keys['ShiftRight']) && moveForward > 0 && !player.isAiming && !player.isCrouching;

            let speed = 6.8;
            if (player.isSprinting) speed = 10.2;
            if (player.isCrouching) speed = 3.8;
            if (player.isAiming) speed = 4.2;

            if (isMoving) {
                // Cancela cura se começar a correr
                if (player.isSprinting && player.isHealing) {
                    player.isHealing = false;
                    document.getElementById('action-progress-wrap').classList.add('hidden');
                }

                const len = Math.hypot(moveForward, moveRight);
                moveForward /= len;
                moveRight /= len;

                const sin = Math.sin(player.yaw);
                const cos = Math.cos(player.yaw);

                const vx = (-sin * moveForward + cos * moveRight) * speed;
                const vz = (-cos * moveForward - sin * moveRight) * speed;

                applyCharacterCollision(player.pos, player.pos.x + vx * dt, player.pos.z + vz * dt, 0.55);

                // Som de passos
                player.stepTimer -= dt * (player.isSprinting ? 1.5 : 1.0);
                if (player.stepTimer <= 0 && player.isGrounded) {
                    player.stepTimer = 0.42;
                    sfx.playStep();
                }

                expandCrosshair(player.isSprinting ? 16 : 9);
            } else {
                expandCrosshair(player.isAiming ? 2 : 5);
            }

            // Gravidade e Pulo
            player.vel.y -= 20 * dt;
            player.pos.y += player.vel.y * dt;
            if (player.pos.y <= 0) {
                player.pos.y = 0;
                player.vel.y = 0;
                player.isGrounded = true;
            }

            // Mantém o jogador dentro dos limites da ilha
            const distCenter = Math.hypot(player.pos.x, player.pos.z);
            if (distCenter > ISLAND_RADIUS + 4) {
                const factor = (ISLAND_RADIUS + 4) / distCenter;
                player.pos.x *= factor;
                player.pos.z *= factor;
            }

            player.mesh.position.copy(player.pos);
            player.mesh.rotation.y = player.yaw;

            // Atualiza Câmera TPS (Sobre o ombro direito estilo Free Fire)
            const targetFov = player.isAiming ? player.slots[player.activeSlot].weapon.zoomFov : (player.isSprinting ? 72 : 65);
            camera.fov += (targetFov - camera.fov) * 12 * dt;
            camera.updateProjectionMatrix();

            const camDist = player.isAiming ? 1.8 : 4.3;
            const shoulderRight = player.isAiming ? 0.65 : 0.85;
            const camHeight = player.isCrouching ? 1.35 : 1.85;

            const pivot = new THREE.Vector3(
                player.pos.x + Math.cos(player.yaw) * shoulderRight,
                player.pos.y + camHeight,
                player.pos.z - Math.sin(player.yaw) * shoulderRight
            );

            const camOffset = new THREE.Vector3(
                Math.sin(player.yaw) * Math.cos(player.pitch) * camDist,
                Math.sin(player.pitch) * camDist,
                Math.cos(player.yaw) * Math.cos(player.pitch) * camDist
            );

            camera.position.copy(pivot).add(camOffset);
            const lookTarget = pivot.clone().add(new THREE.Vector3(
                -Math.sin(player.yaw) * Math.cos(player.pitch) * 20,
                -Math.sin(player.pitch) * 20,
                -Math.cos(player.yaw) * Math.cos(player.pitch) * 20
            ));
            camera.lookAt(lookTarget);
        }

        function applyCharacterCollision(pos, nextX, nextZ, radius) {
            let rx = nextX;
            let rz = nextZ;

            for (const c of colliders) {
                if (c.isBox) {
                    const closestX = Math.max(c.x - c.halfW, Math.min(rx, c.x + c.halfW));
                    const closestZ = Math.max(c.z - c.halfD, Math.min(rz, c.z + c.halfD));
                    const dx = rx - closestX;
                    const dz = rz - closestZ;
                    const distSq = dx * dx + dz * dz;
                    if (distSq < radius * radius) {
                        const dist = Math.sqrt(distSq) || 0.001;
                        const overlap = radius - dist;
                        rx += (dx / dist) * overlap;
                        rz += (dz / dist) * overlap;
                    }
                } else {
                    const dx = rx - c.x;
                    const dz = rz - c.z;
                    const minDist = radius + c.radius;
                    const distSq = dx * dx + dz * dz;
                    if (distSq < minDist * minDist) {
                        const dist = Math.sqrt(distSq) || 0.001;
                        const overlap = minDist - dist;
                        rx += (dx / dist) * overlap;
                        rz += (dz / dist) * overlap;
                    }
                }
            }

            pos.x = rx;
            pos.z = rz;
        }

        function expandCrosshair(gap) {
            document.getElementById('ch-top').style.bottom = `${gap}px`;
            document.getElementById('ch-bottom').style.top = `${gap}px`;
            document.getElementById('ch-left').style.right = `${gap}px`;
            document.getElementById('ch-right').style.left = `${gap}px`;
        }

        /**
         * ATUALIZAÇÃO DA SAFE ZONE (ZONA SEGURA)
         */
        let zoneDamageAccum = 0;

        function updateSafeZone(dt) {
            safeZone.timer -= dt;

            if (!safeZone.shrinking) {
                document.getElementById('zone-timer-text').textContent = `Zona fecha em: ${Math.max(0, Math.ceil(safeZone.timer))}s`;
                if (safeZone.timer <= 0) {
                    safeZone.shrinking = true;
                    safeZone.timer = 22; // 22 segundos fechando
                }
            } else {
                document.getElementById('zone-timer-text').textContent = `⚠️ ZONA FECHANDO (${Math.max(0, Math.ceil(safeZone.timer))}s)`;
                const shrinkRate = (safeZone.currentRadius - safeZone.targetRadius) / Math.max(0.5, safeZone.timer);
                safeZone.currentRadius = Math.max(safeZone.targetRadius, safeZone.currentRadius - shrinkRate * dt);
                safeZone.x += (safeZone.nextX - safeZone.x) * 0.4 * dt;
                safeZone.z += (safeZone.nextZ - safeZone.z) * 0.4 * dt;

                // Atualiza escala visual da parede azul
                const scale = safeZone.currentRadius / 185;
                safeZone.mesh.scale.set(scale, 1, scale);
                safeZone.mesh.position.set(safeZone.x, 32, safeZone.z);

                if (safeZone.timer <= 0 || safeZone.currentRadius <= safeZone.targetRadius + 0.5) {
                    safeZone.shrinking = false;
                    safeZone.phase++;
                    safeZone.timer = 30;
                    safeZone.targetRadius = Math.max(12, safeZone.currentRadius * 0.52);
                    safeZone.damagePerSec += 3;
                    const offsetAng = Math.random() * Math.PI * 2;
                    const offsetDist = safeZone.currentRadius * 0.25;
                    safeZone.nextX = safeZone.x + Math.cos(offsetAng) * offsetDist;
                    safeZone.nextZ = safeZone.z + Math.sin(offsetAng) * offsetDist;
                }
            }

            // Verifica se o jogador está fora da Safe Zone
            const distPlayer = Math.hypot(player.pos.x - safeZone.x, player.pos.z - safeZone.z);
            const banner = document.getElementById('center-banner');
            if (distPlayer > safeZone.currentRadius) {
                banner.classList.remove('hidden');
                zoneDamageAccum += safeZone.damagePerSec * dt;
                if (zoneDamageAccum >= 1) {
                    const dmg = Math.floor(zoneDamageAccum);
                    zoneDamageAccum -= dmg;
                    damagePlayer(dmg, 'ZONA SEGURA');
                }
            } else {
                banner.classList.add('hidden');
            }
        }

        /**
         * RENDERIZAÇÃO DO MINIMAPA (CANVAS 2D)
         */
        function updateMinimap(dt) {
            const canvas = document.getElementById('minimap-canvas');
            const ctx = canvas.getContext('2d');
            const w = canvas.width;
            const h = canvas.height;
            const scale = w / (ISLAND_RADIUS * 2.2);

            ctx.clearRect(0, 0, w, h);

            // Fundo oceano
            ctx.fillStyle = '#0369a1';
            ctx.fillRect(0, 0, w, h);

            ctx.save();
            ctx.translate(w / 2, h / 2);

            // Ilha
            ctx.fillStyle = '#4d7c0f';
            ctx.beginPath();
            ctx.arc(0, 0, ISLAND_RADIUS * scale, 0, Math.PI * 2);
            ctx.fill();

            // Safe Zone atual (Círculo Ciano)
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(safeZone.x * scale, safeZone.z * scale, safeZone.currentRadius * scale, 0, Math.PI * 2);
            ctx.stroke();

            // Próxima Safe Zone (Círculo Branco Tracejado)
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.arc(safeZone.nextX * scale, safeZone.nextZ * scale, safeZone.targetRadius * scale, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);

            // Marcadores de Tiros (Bots inimigos aparecem ao atirar!)
            for (let i = minimapMarkers.length - 1; i >= 0; i--) {
                const m = minimapMarkers[i];
                m.time -= dt;
                if (m.time <= 0) {
                    minimapMarkers.splice(i, 1);
                    continue;
                }
                if (!m.isPlayer) {
                    ctx.fillStyle = `rgba(239, 68, 68, ${Math.min(1, m.time)})`;
                    ctx.beginPath();
                    ctx.arc(m.x * scale, m.z * scale, 3.5, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            // Seta do Jogador
            const px = player.pos.x * scale;
            const pz = player.pos.z * scale;
            ctx.save();
            ctx.translate(px, pz);
            ctx.rotate(-player.yaw);
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.moveTo(0, -6);
            ctx.lineTo(4.5, 5);
            ctx.lineTo(0, 2.5);
            ctx.lineTo(-4.5, 5);
            ctx.closePath();
            ctx.fill();
            ctx.restore();

            ctx.restore();
        }

        /**
         * ATUALIZAÇÃO DA HUD (VIDA, COLETE, ARMAS, VIVOS)
         */
        function updateHUD() {
            const aliveCount = bots.filter(b => b.alive).length + (player.hp > 0 ? 1 : 0);
            document.getElementById('hud-alive').textContent = aliveCount;
            document.getElementById('hud-kills').textContent = player.kills;
            document.getElementById('hud-medkits').textContent = player.medkits;

            document.getElementById('hud-hp-text').textContent = Math.ceil(player.hp);
            document.getElementById('hud-hp-bar').style.width = `${(player.hp / player.maxHp) * 100}%`;

            document.getElementById('hud-armor-text').textContent = Math.ceil(player.armor);
            document.getElementById('hud-armor-bar').style.width = `${(player.armor / player.maxArmor) * 100}%`;

            // Atualiza os 3 slots de arma
            for (let i = 0; i < 3; i++) {
                const slotEl = document.getElementById(`weapon-slot-${i}`);
                const nameEl = document.getElementById(`slot-${i}-name`);
                const ammoEl = document.getElementById(`slot-${i}-ammo`);
                const data = player.slots[i];

                if (data) {
                    nameEl.textContent = data.weapon.name;
                    ammoEl.textContent = `${data.mag}/${data.reserve}`;
                } else {
                    nameEl.textContent = 'Vazio';
                    ammoEl.textContent = '--';
                }

                if (i === player.activeSlot) {
                    slotEl.classList.remove('bg-slate-900/60', 'border-slate-600', 'text-slate-300');
                    slotEl.classList.add('bg-slate-900/95', 'border-amber-500', 'text-white', 'scale-105');
                } else {
                    slotEl.classList.add('bg-slate-900/60', 'border-slate-600', 'text-slate-300');
                    slotEl.classList.remove('bg-slate-900/95', 'border-amber-500', 'text-white', 'scale-105');
                }
            }
        }

        function checkWinCondition() {
            const aliveBots = bots.filter(b => b.alive).length;
            if (aliveBots === 0 && player.hp > 0) {
                endGame(true, 1, null);
            }
        }

        /**
         * FLUXO DE INÍCIO E FIM DE PARTIDA
         */
        function startGame() {
            sfx.init();
            document.getElementById('start-screen').classList.add('hidden');
            document.getElementById('gameover-screen').classList.add('hidden');
            document.getElementById('game-hud').classList.remove('hidden');

            // Reseta Safe Zone
            safeZone.x = 0;
            safeZone.z = 0;
            safeZone.currentRadius = 185;
            safeZone.targetRadius = 110;
            safeZone.nextX = (Math.random() - 0.5) * 40;
            safeZone.nextZ = (Math.random() - 0.5) * 40;
            safeZone.phase = 1;
            safeZone.timer = 35;
            safeZone.shrinking = false;
            safeZone.damagePerSec = 4;

            buildWorld();
            spawnEntities();
            updateHUD();

            gameActive = true;
            clock.getDelta();

            const canvas = document.getElementById('game-canvas');
            canvas.requestPointerLock();
        }

        function endGame(isBooyah, rank, killerName) {
            gameActive = false;
            isMouseDown = false;
            setAiming(false);
            if (document.pointerLockElement) {
                document.exitPointerLock();
            }

            document.getElementById('game-hud').classList.add('hidden');
            document.getElementById('lock-overlay').classList.add('hidden');
            document.getElementById('crosshair').classList.add('hidden');

            const screen = document.getElementById('gameover-screen');
            const title = document.getElementById('end-title');
            const sub = document.getElementById('end-subtitle');
            const badge = document.getElementById('end-badge');

            if (isBooyah) {
                badge.textContent = 'VITÓRIA ABSOLUTA';
                title.textContent = 'BOOYAH!';
                title.className = 'text-5xl sm:text-6xl font-extrabold italic text-amber-400 mb-2 text-shadow';
                sub.textContent = 'Parabéns! Você sobreviveu a todos os inimigos e conquistou o BOOYAH!';
            } else {
                badge.textContent = 'FIM DE JOGO';
                title.textContent = 'ELIMINADO';
                title.className = 'text-5xl sm:text-6xl font-extrabold italic text-red-500 mb-2 text-shadow';
                sub.textContent = `Você foi eliminado por ${killerName}. Mais sorte na próxima queda!`;
            }

            document.getElementById('stat-rank').textContent = `#${rank}`;
            document.getElementById('stat-kills').textContent = player.kills;
            document.getElementById('stat-damage').textContent = player.damageDealt;

            screen.classList.remove('hidden');
        }

        /**
         * LOOP PRINCIPAL DE ANIMAÇÃO (60 FPS)
         */
        function animate() {
            requestAnimationFrame(animate);
            const dt = Math.min(clock.getDelta(), 0.05);

            // Animação flutuante dos itens de loot no chão
            const time = performance.now() * 0.003;
            for (const item of lootItems) {
                if (!item.isChest && item.mesh) {
                    item.mesh.rotation.y += dt * 2.2;
                    item.mesh.position.y = 0.5 + Math.sin(time + item.x) * 0.12;
                }
            }

            // Atualiza Tracers e Partículas
            for (let i = tracers.length - 1; i >= 0; i--) {
                tracers[i].life -= dt;
                if (tracers[i].life <= 0) {
                    scene.remove(tracers[i].mesh);
                    tracers.splice(i, 1);
                }
            }
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.life -= dt;
                p.vel.y -= 15 * dt;
                p.mesh.position.addScaledVector(p.vel, dt);
                if (p.life <= 0) {
                    scene.remove(p.mesh);
                    particles.splice(i, 1);
                }
            }

            if (gameActive) {
                updatePlayer(dt);
                updateBots(dt);
                updateSafeZone(dt);
                checkNearbyLoot();
                updateMinimap(dt);
            } else if (camera && scene) {
                // Câmera orbitando a ilha na tela inicial
                const orbitAngle = performance.now() * 0.00018;
                camera.position.set(Math.cos(orbitAngle) * 110, 48, Math.sin(orbitAngle) * 110);
                camera.lookAt(0, 4, 0);
            }

            renderer.render(scene, camera);
        }

        // Inicialização ao carregar a janela
        window.onload = function () {
            initThree();
            buildWorld();
            setupInputs();

            document.getElementById('btn-start-game').addEventListener('click', startGame);
            document.getElementById('btn-restart-game').addEventListener('click', startGame);

            animate();
        };
    </script>
</body>
</html>