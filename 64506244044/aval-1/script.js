const NPC_POOL = [
  { name: "Marvel", district: 1, career: true },
  { name: "Glimmer", district: 1, career: true },
  { name: "Cato", district: 2, career: true },
  { name: "Clove", district: 2, career: true },
  { name: "Beetee", district: 3, career: false },
  { name: "Wiress", district: 3, career: false },
  { name: "Finnick", district: 4, career: true },
  { name: "Annie", district: 4, career: true },
  { name: "Foxface", district: 5, career: false },
  { name: "Jason", district: 6, career: false },
  { name: "Johanna", district: 7, career: false },
  { name: "Blight", district: 7, career: false },
  { name: "Woof", district: 8, career: false },
  { name: "Cecelia", district: 8, career: false },
  { name: "Rye", district: 9, career: false },
  { name: "Dahlia", district: 9, career: false },
  { name: "Brutus", district: 10, career: false },
  { name: "Tanner", district: 10, career: false },
  { name: "Thresh", district: 11, career: false },
  { name: "Rue", district: 11, career: false },
  { name: "Peeta", district: 12, career: false },
  { name: "Haymitch", district: 12, career: false },
  { name: "Maysilee", district: 12, career: false }
];

const SPECIALTY_NAMES = {
  archery: "Arco e Flecha",
  melee: "Combate Corpo a Corpo",
  survival: "Furtividade",
  traps: "Estratégia & Medicina"
};

let gameState = {
  day: 0,
  phase: "bloodbath", // bloodbath | survival
  player: null,
  tributes: [],
  kills: 0
};

// Elementos DOM
const setupScreen = document.getElementById("setup-screen");
const arenaScreen = document.getElementById("arena-screen");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const eventLog = document.getElementById("event-log");
const actionButtons = document.getElementById("action-buttons");
const tributesList = document.getElementById("tributes-list");
const endModal = document.getElementById("end-modal");

startBtn.addEventListener("click", initGame);
restartBtn.addEventListener("click", () => {
  endModal.classList.add("hidden");
  arenaScreen.classList.add("hidden");
  setupScreen.classList.remove("hidden");
});

function initGame() {
  const nameInput = document.getElementById("tribute-name").value.trim() || "Tributo";
  const district = parseInt(document.getElementById("tribute-district").value, 10);
  const specialty = document.getElementById("tribute-specialty").value;

  const isCareer = [1, 2, 4].includes(district);

  gameState = {
    day: 1,
    phase: "bloodbath",
    kills: 0,
    player: {
      name: nameInput,
      district,
      specialty,
      hp: 100,
      hunger: 100,
      sponsor: isCareer ? 30 : 15,
      alive: true,
      isPlayer: true,
      inventory: []
    },
    tributes: []
  };

  // Monta os 24 tributos (1 jogador + 23 NPCs)
  gameState.tributes.push(gameState.player);
  NPC_POOL.forEach((npc) => {
    gameState.tributes.push({
      ...npc,
      hp: 100,
      alive: true,
      isPlayer: false
    });
  });

  setupScreen.classList.add("hidden");
  arenaScreen.classList.remove("hidden");
  eventLog.innerHTML = "";

  addLog(
    `🔔 O gongo soa! A 74ª edição dos Jogos Vorazes começou. Você está no pedestal diante da Cornucópia dourada.`,
    "normal"
  );

  renderUI();
  renderActions();
}

function addLog(text, type = "normal") {
  const div = document.createElement("div");
  div.className = `log-entry ${type}`;
  div.innerHTML = text;
  eventLog.prepend(div);
}

function renderUI() {
  const p = gameState.player;
  const aliveCount = gameState.tributes.filter((t) => t.alive).length;
  const deadCount = 24 - aliveCount;

  document.getElementById("day-display").textContent =
    gameState.phase === "bloodbath" ? "BANHO DE SANGUE" : `DIA ${gameState.day}`;
  document.getElementById("alive-display").textContent = `${aliveCount} Tributos Vivos`;
  document.getElementById("fallen-count").textContent = deadCount;

  document.getElementById("player-title").textContent = `${p.name} (D${p.district})`;
  document.getElementById("player-spec-tag").textContent = SPECIALTY_NAMES[p.specialty];

  document.getElementById("hp-val").textContent = `${Math.max(0, p.hp)}/100`;
  document.getElementById("hp-bar").style.width = `${Math.max(0, p.hp)}%`;

  document.getElementById("hunger-val").textContent = `${Math.max(0, p.hunger)}/100`;
  document.getElementById("hunger-bar").style.width = `${Math.max(0, p.hunger)}%`;

  document.getElementById("sponsor-val").textContent = `${Math.min(100, p.sponsor)}%`;
  document.getElementById("sponsor-bar").style.width = `${Math.min(100, p.sponsor)}%`;

  // Inventário
  const invList = document.getElementById("inventory-list");
  invList.innerHTML = "";
  if (p.inventory.length === 0) {
    invList.innerHTML = "<li>Mãos vazias</li>";
  } else {
    p.inventory.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      invList.appendChild(li);
    });
  }

  // Lista de Tributos
  tributesList.innerHTML = "";
  gameState.tributes.forEach((t) => {
    const li = document.createElement("li");
    li.className = `tribute-row ${!t.alive ? "dead" : ""} ${t.isPlayer ? "player" : ""}`;
    li.innerHTML = `
      <span>${t.name} (D${t.district})</span>
      <span>${t.alive ? "🟢 Vivo" : "💀 Caído"}</span>
    `;
    tributesList.appendChild(li);
  });
}

function renderActions() {
  actionButtons.innerHTML = "";

  if (gameState.phase === "bloodbath") {
    createActionBtn(
      "⚔️ Correr para a Cornucópia",
      "Alto risco de combate, mas garante armas e mochila.",
      () => handleTurn("cornucopia")
    );
    createActionBtn(
      "🌲 Fugir para a Floresta",
      "Evita o massacre inicial, mas você começa sem suprimentos.",
      () => handleTurn("flee_start")
    );
    return;
  }

  createActionBtn(
    "🏹 Caçar / Procurar Suprimentos",
    "Recupera fome/sede e pode render favor dos patrocinadores.",
    () => handleTurn("forage")
  );
  createActionBtn(
    "🗡️ Emboscar Tributos",
    "Procura inimigos para eliminar. Aumenta muito os patrocinadores.",
    () => handleTurn("hunt")
  );
  createActionBtn(
    "🌿 Esconder-se e Tratar Ferimentos",
    "Recupera saúde discretamente, mas consome comida.",
    () => handleTurn("hide")
  );

  if (gameState.player.sponsor >= 50) {
    createActionBtn(
      "🪂 Solicitar Paraquedas de Patrocinador (-50%)",
      "Recebe remédio da Capital (+40 Saúde, +30 Fome).",
      () => handleTurn("sponsor_gift")
    );
  }
}

function createActionBtn(title, subtitle, onClick) {
  const btn = document.createElement("button");
  btn.className = "action-btn";
  btn.innerHTML = `${title}<small>${subtitle}</small>`;
  btn.addEventListener("click", onClick);
  actionButtons.appendChild(btn);
}

function handleTurn(action) {
  const p = gameState.player;
  if (!p.alive) return;

  if (action === "sponsor_gift") {
    p.sponsor -= 50;
    p.hp = Math.min(100, p.hp + 40);
    p.hunger = Math.min(100, p.hunger + 30);
    addLog(
      `🪂 Um paraquedas prateado desce das árvores! Seu mentor enviou caldo quente e pomada cicatrizante.`,
      "sponsor"
    );
    renderUI();
    renderActions();
    return;
  }

  // Ação do Jogador
  if (action === "cornucopia") {
    gameState.phase = "survival";
    const lootTable = {
      archery: "Arco Composto & Aljava",
      melee: "Espada Curta da Capital",
      survival: "Faca de Caça & Cantil",
      traps: "Kit Médico & Corda"
    };
    const item = lootTable[p.specialty];
    p.inventory.push(item);

    const combatBonus = p.specialty === "melee" || p.specialty === "archery" ? 0.2 : 0;
    if (Math.random() + combatBonus > 0.45) {
      const victim = killRandomNPC();
      p.sponsor += 20;
      addLog(
        `⚔️ Você avançou até a Cornucópia, pegou <strong>${item}</strong> e derrotou <strong>${victim ? victim.name : "um rival"}</strong> na disputa!`,
        "cannon"
      );
    } else {
      const dmg = rand(20, 38);
      p.hp -= dmg;
      addLog(
        `🩸 Você conseguiu pegar <strong>${item}</strong>, mas sofreu um corte grave (-${dmg} Saúde) antes de escapar para a mata!`,
        "danger"
      );
    }
  } else if (action === "flee_start") {
    gameState.phase = "survival";
    p.hunger -= 10;
    addLog(
      `🌲 Você deu as costas à Cornucópia e correu para a densa floresta enquanto ouvia os primeiros gritos atrás de você.`
    );
  } else if (action === "forage") {
    p.hunger = Math.min(100, p.hunger + rand(22, 35));
    if (p.specialty === "survival" || p.specialty === "traps") {
      p.sponsor += 12;
      addLog(
        `🍓 Você encontrou amoras seguras, água limpa e armou uma pequena armadilha. Os patrocinadores gostaram da sua habilidade.`
      );
    } else {
      addLog(`💧 Você encontrou um riacho cristalino e raízes comestíveis para manter suas forças.`);
    }
  } else if (action === "hide") {
    p.hp = Math.min(100, p.hp + rand(15, 25));
    p.hunger -= 15;
    addLog(`🌿 Você se camuflou com lama e folhas no alto de uma árvore, descansando em silêncio.`);
  } else if (action === "hunt") {
    p.hunger -= 15;
    const target = getAliveNPCs()[0];
    if (target) {
      const hasWeapon = p.inventory.length > 0;
      const winChance = (hasWeapon ? 0.65 : 0.4) + (p.specialty === "archery" || p.specialty === "melee" ? 0.15 : 0);

      if (Math.random() < winChance) {
        target.alive = false;
        gameState.kills++;
        p.sponsor += 25;
        if (p.inventory.length < 3) p.inventory.push("Suprimentos Saqueados");
        addLog(
          `💥 <strong>CANHÃO DISPARADO!</strong> Você emboscou e eliminou <strong>${target.name} (Distrito ${target.district})</strong>!`,
          "cannon"
        );
      } else {
        const dmg = rand(22, 40);
        p.hp -= dmg;
        addLog(
          `⚔️ Você atacou <strong>${target.name}</strong>, mas o duelo virou contra você! Você escapou ferido (-${dmg} Saúde).`,
          "danger"
        );
      }
    }
  }

  // Simulação dos NPCs e Idealizadores da Arena
  simulateArenaEvents();

  // Desgaste diário
  p.hunger -= 12;
  if (p.hunger <= 0) {
    p.hunger = 0;
    p.hp -= 15;
    addLog(`⚠️ Desidratação e fome severa estão drenando suas forças (-15 Saúde)!`, "danger");
  }

  gameState.day++;
  renderUI();
  checkGameOver();
  if (p.alive) renderActions();
}

function simulateArenaEvents() {
  const aliveNPCs = getAliveNPCs();
  if (aliveNPCs.length === 0) return;

  // 1 a 3 tributos morrem por dia entre si
  const deathsToday = Math.min(aliveNPCs.length, rand(1, 3));
  let fallenNames = [];

  for (let i = 0; i < deathsToday; i++) {
    const victim = killRandomNPC(false);
    if (victim) fallenNames.push(`${victim.name} (D${victim.district})`);
  }

  if (fallenNames.length > 0) {
    addLog(
      `💣 Ao anoitecer, o hino da Capital toca e os rostos caídos aparecem no céu: <strong>${fallenNames.join(", ")}</strong>.`,
      "cannon"
    );
  }

  // Evento aleatório dos Idealizadores (25% de chance)
  if (Math.random() < 0.25 && gameState.player.alive) {
    const events = [
      {
        msg: "🔥 <strong>IDEALIZADORES:</strong> Bolas de fogo disparam das árvores! Você corre, mas sofre queimaduras (-18 Saúde).",
        dmg: 18
      },
      {
        msg: "🐺 <strong>IDEALIZADORES:</strong> Bestantes lupinos invadem a clareira! Você escala uma rocha por pouco (-15 Saúde).",
        dmg: 15
      },
      {
        msg: "🌫️ <strong>IDEALIZADORES:</strong> Névoa ácida cobre o vale! Você foge tossindo (-14 Saúde).",
        dmg: 14
      }
    ];
    const ev = events[rand(0, events.length - 1)];
    gameState.player.hp -= ev.dmg;
    addLog(ev.msg, "danger");
  }
}

function getAliveNPCs() {
  return gameState.tributes.filter((t) => t.alive && !t.isPlayer);
}

function killRandomNPC(countAsPlayerKill = true) {
  const npcs = getAliveNPCs();
  if (npcs.length === 0) return null;
  const chosen = npcs[rand(0, npcs.length - 1)];
  chosen.alive = false;
  if (countAsPlayerKill) gameState.kills++;
  return chosen;
}

function checkGameOver() {
  const p = gameState.player;
  const aliveCount = gameState.tributes.filter((t) => t.alive).length;

  if (p.hp <= 0) {
    p.hp = 0;
    p.alive = false;
    renderUI();
    showEndModal(
      "💀 UM CANHÃO SOOU POR VOCÊ",
      `Você sucumbiu na arena no Dia ${gameState.day}. A Capital agradece o seu sacrifício.`
    );
    return;
  }

  if (aliveCount === 1 && p.alive) {
    showEndModal(
      "👑 VENCEDOR DOS JOGOS VORAZES!",
      `Salve <strong>${p.name}</strong> do Distrito ${p.district}! Você sobreviveu a todos os desafios da arena e conquistou a glória eterna.`
    );
  }
}

function showEndModal(title, message) {
  document.getElementById("end-title").textContent = title;
  document.getElementById("end-message").innerHTML = message;
  document.getElementById("end-stats").innerHTML = `
    <strong>Dias Sobrevividos:</strong> ${gameState.day}<br/>
    <strong>Tributos Eliminados:</strong> ${gameState.kills}<br/>
    <strong>Equipamentos Finais:</strong> ${gameState.player.inventory.join(", ") || "Nenhum"}
  `;
  endModal.classList.remove("hidden");
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}