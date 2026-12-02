<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Damas Brasileiras Pro - IA Minimax</title>
<style>
  :root {
    --bg: #12161f;
    --painel: #1e2433;
    --texto: #f1f5f9;
    --destaque: #10b981;
    --casa-clara: #e2d1b3;
    --casa-escura: #9c6f44;
  }
  body {
    font-family: 'Segoe UI', system-ui, sans-serif;
    background-color: var(--bg);
    color: var(--texto);
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 0;
    padding: 20px;
  }
  .barra-topo {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    background: var(--painel);
    padding: 12px 20px;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.4);
    margin-bottom: 15px;
    align-items: center;
  }
  select, button {
    padding: 8px 14px;
    font-size: 14px;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    font-weight: 600;
  }
  select { background: #334155; color: white; }
  button { background: #3b82f6; color: white; transition: 0.2s; }
  button:hover { background: #2563eb; }
  button.btn-novo { background: var(--destaque); color: #064e3b; }
  button.btn-novo:hover { background: #059669; color: white; }
  button:disabled { opacity: 0.4; cursor: not-allowed; }

  .area-jogo {
    display: flex;
    gap: 25px;
    align-items: flex-start;
    flex-wrap: wrap;
    justify-content: center;
  }
  .coluna-tabuleiro {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  #status {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 10px;
    color: var(--destaque);
    height: 24px;
  }
  #tabuleiro {
    display: grid;
    grid-template-columns: repeat(8, 62px);
    grid-template-rows: repeat(8, 62px);
    border: 8px solid #334155;
    border-radius: 6px;
    box-shadow: 0 15px 35px rgba(0,0,0,0.7);
  }
  .casa {
    width: 62px;
    height: 62px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
  }
  .clara { background-color: var(--casa-clara); }
  .escura { background-color: var(--casa-escura); }
  .selecionada { background-color: #65a30d !important; }
  .ultimo-movimento { box-shadow: inset 0 0 0 4px rgba(250, 204, 21, 0.7); }
  .dica-movimento::after {
    content: '';
    width: 18px;
    height: 18px;
    background-color: rgba(16, 185, 129, 0.85);
    border-radius: 50%;
    position: absolute;
    box-shadow: 0 0 8px #10b981;
  }
  .peca {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    cursor: pointer;
    box-shadow: 0 5px 10px rgba(0,0,0,0.5), inset 0 -3px 5px rgba(0,0,0,0.3);
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 26px;
    user-select: none;
    transition: transform 0.15s;
  }
  .peca:hover { transform: scale(1.07); }
  .branca { background: radial-gradient(circle at 30% 30%, #ffffff, #cbd5e1); border: 2px solid #94a3b8; color: #d97706; }
  .preta { background: radial-gradient(circle at 30% 30%, #334155, #0f172a); border: 2px solid #020617; color: #fbbf24; }

  .painel-lateral {
    background: var(--painel);
    padding: 15px;
    border-radius: 12px;
    width: 240px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.4);
  }
  .placar {
    display: flex;
    justify-content: space-between;
    background: #0f172a;
    padding: 10px 15px;
    border-radius: 8px;
    margin-bottom: 12px;
    font-size: 15px;
  }
  .historico-titulo {
    font-size: 14px;
    color: #94a3b8;
    margin-bottom: 6px;
    font-weight: bold;
  }
  #historico {
    height: 360px;
    overflow-y: auto;
    background: #0f172a;
    border-radius: 8px;
    padding: 10px;
    font-family: monospace;
    font-size: 13px;
    line-height: 1.6;
  }
  .log-item { border-bottom: 1px solid #1e293b; padding: 2px 0; }
</style>
</head>
<body>

<div class="barra-topo">
  <select id="modoJogo" onchange="iniciarJogo()">
    <option value="ia">1 Jogador (Contra IA)</option>
    <option value="pvp">2 Jogadores (Local)</option>
  </select>
  <select id="dificuldadeIA">
    <option value="2">IA: Fácil</option>
    <option value="4" selected>IA: Médio</option>
    <option value="6">IA: Difícil (Mestre)</option>
  </select>
  <button id="btnDesfazer" onclick="desfazerJogada()" disabled>↩ Desfazer</button>
  <button id="btnSom" onclick="alternarSom()">🔊 Som: ON</button>
  <button class="btn-novo" onclick="iniciarJogo()">Nova Partida</button>
</div>

<div class="area-jogo">
  <div class="coluna-tabuleiro">
    <div id="status">Vez das Brancas</div>
    <div id="tabuleiro"></div>
  </div>

  <div class="painel-lateral">
    <div class="placar">
      <span>⚪ Brancas: <b id="qtdBrancas">12</b></span>
      <span>⚫ Pretas: <b id="qtdPretas">12</b></span>
    </div>
    <div class="historico-titulo">HISTÓRICO DE LANCES</div>
    <div id="historico"></div>
  </div>
</div>

<script>
  const tabuleiroEl = document.getElementById('tabuleiro');
  const statusEl = document.getElementById('status');
  const historicoEl = document.getElementById('historico');
  const btnDesfazer = document.getElementById('btnDesfazer');
  const colsLetras = ['A','B','C','D','E','F','G','H'];

  let estado = [];
  let turno = 'branca';
  let selecionada = null;
  let sequenciasValidas = [];
  let passoAtualCombo = 0;
  let ultimoMov = null;
  let pilhaDesfazer = [];
  let somAtivo = true;
  let jogoFinalizado = false;

  // Sintetizador de áudio Web Audio API (sem arquivos externos)
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  function tocarSom(tipo) {
    if (!somAtivo) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (tipo === 'mover') {
      osc.frequency.setValueAtTime(300, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      osc.start(); osc.stop(audioCtx.currentTime + 0.08);
    } else if (tipo === 'captura') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      osc.start(); osc.stop(audioCtx.currentTime + 0.15);
    } else if (tipo === 'dama') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
      osc.frequency.setValueAtTime(660, audioCtx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
      osc.start(); osc.stop(audioCtx.currentTime + 0.25);
    }
  }

  function alternarSom() {
    somAtivo = !somAtivo;
    document.getElementById('btnSom').textContent = somAtivo ? '🔊 Som: ON' : '🔇 Som: OFF';
  }

  function iniciarJogo() {
    estado = Array(8).fill(null).map(() => Array(8).fill(0));
    turno = 'branca';
    selecionada = null;
    passoAtualCombo = 0;
    ultimoMov = null;
    pilhaDesfazer = [];
    jogoFinalizado = false;
    historicoEl.innerHTML = '';
    btnDesfazer.disabled = true;

    for (let l = 0; l < 8; l++) {
      for (let c = 0; c < 8; c++) {
        if ((l + c) % 2 !== 0) {
          if (l < 3) estado[l][c] = 2;
          if (l > 4) estado[l][c] = 1;
        }
      }
    }
    atualizarSequenciasValidas();
    atualizarStatus();
    desenharTabuleiro();
  }

  function clonarEstado(tab) {
    return tab.map(linha => [...linha]);
  }

  function dentro(l, c) {
    return l >= 0 && l < 8 && c >= 0 && c < 8;
  }

  function pertence(peca, jog) {
    return jog === 'branca' ? (peca === 1 || peca === 3) : (peca === 2 || peca === 4);
  }

  function inimigo(peca, jog) {
    return peca !== 0 && !pertence(peca, jog);
  }

  // Gera todas as sequências completas de captura para aplicar a Lei da Maioria
  function buscarCadeiasCaptura(tab, l, c, pecaOriginal, capturadasAteAgora = []) {
    const isDama = pecaOriginal === 3 || pecaOriginal === 4;
    const jog = (pecaOriginal === 1 || pecaOriginal === 3) ? 'branca' : 'preta';
    const dirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    let cadeias = [];

    for (let [dl, dc] of dirs) {
      if (!isDama) {
        let lAlvo = l + dl, cAlvo = c + dc;
        let lPouso = l + dl * 2, cPouso = c + dc * 2;
        if (dentro(lPouso, cPouso) && inimigo(tab[lAlvo][cAlvo], jog) && tab[lPouso][cPouso] === 0) {
          let jaCapturada = capturadasAteAgora.some(p => p.l === lAlvo && p.c === cAlvo);
          if (!jaCapturada) {
            let novoTab = clonarEstado(tab);
            novoTab[l][c] = 0;
            novoTab[lPouso][cPouso] = pecaOriginal;
            let novasCap = [...capturadasAteAgora, { l: lAlvo, c: cAlvo }];
            let subCadeias = buscarCadeiasCaptura(novoTab, lPouso, cPouso, pecaOriginal, novasCap);
            if (subCadeias.length > 0) {
              subCadeias.forEach(sc => cadeias.push([{ de: {l, c}, para: {l: lPouso, c: cPouso}, cap: {l: lAlvo, c: cAlvo} }, ...sc]));
            } else {
              cadeias.push([{ de: {l, c}, para: {l: lPouso, c: cPouso}, cap: {l: lAlvo, c: cAlvo} }]);
            }
          }
        }
      } else {
        let passos = 1, alvo = null;
        while (true) {
          let nl = l + dl * passos, nc = c + dc * passos;
          if (!dentro(nl, nc)) break;
          let atual = tab[nl][nc];
          if (atual === 0) {
            if (alvo) {
              let novoTab = clonarEstado(tab);
              novoTab[l][c] = 0;
              novoTab[nl][nc] = pecaOriginal;
              let novasCap = [...capturadasAteAgora, alvo];
              let subCadeias = buscarCadeiasCaptura(novoTab, nl, nc, pecaOriginal, novasCap);
              if (subCadeias.length > 0) {
                subCadeias.forEach(sc => cadeias.push([{ de: {l, c}, para: {l: nl, c: nc}, cap: alvo }, ...sc]));
              } else {
