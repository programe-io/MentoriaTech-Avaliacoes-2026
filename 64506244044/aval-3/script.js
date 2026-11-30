const DRAGONS = {
  blacks: [
    { id: "syrax", name: "Syrax", rider: "Rhaenyra Targaryen", maxHp: 110, atk: 26, dodge: 0.25 },
    { id: "caraxes", name: "Caraxes", rider: "Daemon Targaryen", maxHp: 120, atk: 32, dodge: 0.18 },
    { id: "meleys", name: "Meleys", rider: "Rhaenys Targaryen", maxHp: 115, atk: 28, dodge: 0.32 }
  ],
  greens: [
    { id: "vhagar", name: "Vhagar", rider: "Aemond Targaryen", maxHp: 155, atk: 34, dodge: 0.08 },
    { id: "sunfyre", name: "Sunfyre", rider: "Rei Aegon II", maxHp: 115, atk: 27, dodge: 0.22 },
    { id: "dreamfyre", name: "Dreamfyre", rider: "Helaena Targaryen", maxHp: 125, atk: 25, dodge: 0.20 }
  ]
};

let state = {
  faction: null,
  player: null,
  enemies: [],
  enemyIndex: 0,
  fury: 0,
  evading: false
};

// Elementos DOM
const selectionScreen = document.getElementById("selection-screen");
const battleScreen = document.getElementById("battle-screen");
const headerFaction = document.getElementById("header-faction");
const battleLog = document.getElementById("battle-log");
const cmdDracarys = document.getElementById("cmd-dracarys");
const endModal = document.getElementById("end-modal");

// Seleção de dragão
document.querySelectorAll(".dragon-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    const faction = btn.dataset.faction;
    const dragonId = btn.dataset.id;
    startWar(faction, dragonId);
  });
});

// Botões de batalha
document.getElementById("cmd-fire").addEventListener("click", () => playerTurn("fire"));
document.getElementById("cmd-dive").addEventListener("click", () => playerTurn("dive"));
document.getElementById("cmd-claw").addEventListener("click", () => playerTurn("claw"));
cmdDracarys.addEventListener("click", () => playerTurn("dracarys"));

document.getElementById("btn-reset").addEventListener("click", () => {
  endModal.classList.add("hidden");
  battleScreen.classList.add("hidden");
  selectionScreen.classList.remove("hidden");
  headerFaction.textContent = "ESCOLHA SUA FACÇÃO";
});

function startWar(faction, dragonId) {
  const chosen = DRAGONS[faction].find((d) => d.id === dragonId);
  const enemyFaction = faction === "blacks" ? "greens" : "blacks";

  state = {
    faction,
    player: { ...chosen, hp: chosen.maxHp },
    enemies: DRAGONS[enemyFaction].map((e) => ({ ...e, hp: e.maxHp })),
    enemyIndex: 0,
    fury: 0,
    evading: false
  };

  headerFaction.textContent =
    faction === "blacks" ? "⚫ CONSELHO NEGRO" : "🟢 CONSELHO VERDE";

  selectionScreen.classList.add("hidden");
  battleScreen.classList.remove("hidden");
  battleLog.innerHTML = "";

  addLog(
    `🐉 <strong>${state.player.rider}</strong> monta <strong>${state.player.name}</strong> e sobe aos céus sobre a Baía dos Naufrágios! O primeiro oponente é <strong>${currentEnemy().name}</strong>.`
  );

  updateUI();
}

function currentEnemy() {
  return state.enemies[state.enemyIndex];
}

function playerTurn(move) {
  const p = state.player;
  const e = currentEnemy();
  if (p.hp <= 0 || e.hp <= 0) return;

  state.evading = false;
  let vulnerable = false;

  if (move === "fire") {
    const dmg = rollDamage(p.atk);
    e.hp = Math.max(0, e.hp - dmg);
    state.fury = Math.min(100, state.fury + 25);
    addLog(
      `🔥 <strong>${p.name}</strong> dispara uma rajada de fogo valiriano contra <strong>${e.name}</strong>, causando <strong>${dmg}</strong> de dano!`
    );
  } else if (move === "dive") {
    state.evading = true;
    const dmg = Math.round(rollDamage(p.atk) * 0.65);
    e.hp = Math.max(0, e.hp - dmg);
    state.fury = Math.min(100, state.fury + 20);
    addLog(
      `🦅 <strong>${p.rider}</strong> mergulha entre as nuvens de tempestade! Causa <strong>${dmg}</strong> de dano e prepara manobra evasiva.`
    );
  } else if (move === "claw") {
    vulnerable = true;
    const dmg = Math.round(rollDamage(p.atk) * 1.4);
    e.hp = Math.max(0, e.hp - dmg);
    state.fury = Math.min(100, state.fury + 30);
    addLog(
      `🦷 <strong>${p.name}</strong> avança com garras e presas, rasgando as asas de <strong>${e.name}</strong> por <strong>${dmg}</strong> de dano! (Guarda aberta)`
    );
  } else if (move === "dracarys") {
    state.fury = 0;
    const dmg = Math.round(p.atk * 2.15);
    e.hp = Math.max(0, e.hp - dmg);
    addLog(
      `🐉 <strong>"DRACARYS!"</strong> ${p.rider} ordena fogo total! Uma tempestade de chamas engole <strong>${e.name}</strong> por <strong>${dmg}</strong> de dano!`,
      "dracarys"
    );
  }

  updateUI();

  // Verifica se o inimigo atual caiu
  if (e.hp <= 0) {
    handleEnemyDefeated();
    return;
  }

  // Turno do inimigo
  enemyTurn(vulnerable);
  updateUI();

  if (p.hp <= 0) {
    showModal(
      "💀 QUEDA NOS CÉUS DE WESTEROS",
      `<strong>${p.name}</strong> e <strong>${p.rider}</strong> sucumbiram diante de ${e.name}. A guerra foi perdida para a facção rival.`
    );
  }
}

function enemyTurn(playerVulnerable) {
  const p = state.player;
  const e = currentEnemy();

  const dodgeChance = state.evading ? p.dodge + 0.45 : p.dodge;
  if (Math.random() < dodgeChance) {
    addLog(
      `💨 <strong>${p.name}</strong> girou no ar e desviou por pouco das chamas de <strong>${e.name}</strong>!`
    );
    return;
  }

  let dmg = rollDamage(e.atk);
  if (playerVulnerable) dmg = Math.round(dmg * 1.25);

  p.hp = Math.max(0, p.hp - dmg);
  addLog(
    `🩸 <strong>${e.name}</strong> (${e.rider}) contra-ataca com fogo e garras, causando <strong>${dmg}</strong> de dano a ${p.name}!`,
    "enemy-hit"
  );
}

function handleEnemyDefeated() {
  const defeated = currentEnemy();
  state.enemyIndex++;

  if (state.enemyIndex >= state.enemies.length) {
    const winFaction = state.faction === "blacks" ? "Rhaenyra Targaryen" : "Aegon II Targaryen";
    showModal(
      "👑 VITÓRIA PELO FOGO E SANGUE!",
      `Todos os dragões rivais caíram dos céus! <strong>${state.player.rider}</strong> e <strong>${state.player.name}</strong> asseguraram o Trono de Ferro para <strong>${winFaction}</strong>.`
    );
    return;
  }

  // Recupera parte do vigor para a próxima batalha
  const heal = 35;
  state.player.hp = Math.min(state.player.maxHp, state.player.hp + heal);
  const next = currentEnemy();

  addLog(
    `💥 <strong>${defeated.name}</strong> cai em chamas! ${state.player.name} recupera +${heal} de vigor antes de enfrentar <strong>${next.name} (${next.rider})</strong>!`,
    "dracarys"
  );
  updateUI();
}

function updateUI() {
  const p = state.player;
  const e = currentEnemy();

  document.getElementById("p-dragon-name").textContent = p.name;
  document.getElementById("p-rider-name").textContent = `Cavaleiro: ${p.rider}`;
  document.getElementById("p-hp-text").textContent = `${p.hp} / ${p.maxHp}`;
  document.getElementById("p-hp-bar").style.width = `${(p.hp / p.maxHp) * 100}%`;

  document.getElementById("p-fury-text").textContent = `${state.fury}%`;
  document.getElementById("p-fury-bar").style.width = `${state.fury}%`;
  cmdDracarys.disabled = state.fury < 100;

  document.getElementById("enemy-progress").textContent = `${state.enemyIndex + 1}/${state.enemies.length}`;
  document.getElementById("e-dragon-name").textContent = e.name;
  document.getElementById("e-rider-name").textContent = `Cavaleiro: ${e.rider}`;
  document.getElementById("e-hp-text").textContent = `${e.hp} / ${e.maxHp}`;
  document.getElementById("e-hp-bar").style.width = `${(e.hp / e.maxHp) * 100}%`;
}

function addLog(html, extraClass = "") {
  const div = document.createElement("div");
  div.className = `log-item ${extraClass}`;
  div.innerHTML = html;
  battleLog.prepend(div);
}

function showModal(title, desc) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-desc").innerHTML = desc;
  endModal.classList.remove("hidden");
}

function rollDamage(base) {
  const variance = Math.floor(Math.random() * 9) - 4; // -4 a +4
  return Math.max(8, base + variance);
}