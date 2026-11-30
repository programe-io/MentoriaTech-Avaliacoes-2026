const CASES = {
  annabelle: {
    title: "Caso #01: A Boneca de Porcelana",
    demonName: "Malthus",
    evidences: [
      {
        tool: "uv",
        room: "Quarto Infantil",
        text: "Marcas de dedos infantis brilhando na janela e o bilhete: 'Sentiu minha falta?'"
      },
      {
        tool: "emf",
        room: "Sala de Estar",
        text: "Pico EMF Nível 5 ao redor da cadeira de balanço vazia."
      },
      {
        tool: "evp",
        room: "Porão Úmido",
        text: "Gravação EVP: uma voz infantil sussurrando 'Me deixe entrar...'."
      }
    ]
  },
  bathsheba: {
    title: "Caso #02: A Fazenda Harrisville",
    demonName: "Bathsheba Sherman",
    evidences: [
      {
        tool: "emf",
        room: "Sala de Estar",
        text: "Todos os relógios dispararam EMF Nível 5 exatamente às 03:07 AM."
      },
      {
        tool: "evp",
        room: "Porão Úmido",
        text: "Gravação EVP: gritos agonizantes e o som de uma corda esticando."
      },
      {
        tool: "uv",
        room: "Quarto Infantil",
        text: "Símbolos de bruxaria desenhados com cinzas ocultas atrás do guarda-roupa."
      }
    ]
  },
  valak: {
    title: "Caso #03: A Freira Profana",
    demonName: "Valak, o Profano",
    evidences: [
      {
        tool: "uv",
        room: "Capela Antiga",
        text: "Pegadas descalças e cruzes invertidas reveladas na parede pela luz UV."
      },
      {
        tool: "emf",
        room: "Porão Úmido",
        text: "Anomalia eletromagnética extrema emanando da pintura a óleo da freira."
      },
      {
        tool: "evp",
        room: "Capela Antiga",
        text: "Gravação EVP: uma voz gutural rosnando 'Eu sei o seu nome...'."
      }
    ]
  }
};

let state = {
  selectedCase: null,
  currentRoom: "Sala de Estar",
  sanity: 100,
  minutes: 135, // 02:15 AM
  foundEvidences: [],
  holyUses: 2
};

// Elementos
const introScreen = document.getElementById("intro-screen");
const gameScreen = document.getElementById("game-screen");
const logBox = document.getElementById("investigation-log");
const evidenceList = document.getElementById("evidence-list");
const btnBanish = document.getElementById("btn-banish");
const jumpscareEl = document.getElementById("jumpscare-flash");
const resultModal = document.getElementById("result-modal");

// Seleção de caso
document.querySelectorAll(".case-card").forEach((card) => {
  card.addEventListener("click", () => {
    startCase(card.dataset.case);
  });
});

// Seleção de cômodo
document.querySelectorAll(".room-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".room-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.currentRoom = btn.dataset.room;
    advanceTime(5);
    addLog(`Você entrou em: <strong>${state.currentRoom}</strong>. O ar parece pesado e silencioso.`);
    setEMF(1);
  });
});

// Botões de equipamento
document.getElementById("btn-emf").addEventListener("click", () => useTool("emf"));
document.getElementById("btn-uv").addEventListener("click", () => useTool("uv"));
document.getElementById("btn-evp").addEventListener("click", () => useTool("evp"));
document.getElementById("btn-crucifix").addEventListener("click", useHolyWater);
btnBanish.addEventListener("click", performExorcism);
document.getElementById("btn-restart").addEventListener("click", () => {
  resultModal.classList.add("hidden");
  gameScreen.classList.add("hidden");
  introScreen.classList.remove("hidden");
});

function startCase(caseKey) {
  state = {
    selectedCase: CASES[caseKey],
    currentRoom: "Sala de Estar",
    sanity: 100,
    minutes: 135,
    foundEvidences: [],
    holyUses: 2
  };

  document.getElementById("case-title").textContent = state.selectedCase.title;
  logBox.innerHTML = "";
  evidenceList.innerHTML = `<li class="empty">Nenhuma evidência registrada ainda...</li>`;
  document.getElementById("ev-count").textContent = "0";
  btnBanish.disabled = true;
  btnBanish.textContent = "🔒 INICIAR EXORCISMO";

  introScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  updateSanity(0);
  updateClock();
  setEMF(1);

  addLog(
    `🕯️ Ed e Lorraine Warren entraram no local. Explore os cômodos e utilize os equipamentos para coletar <strong>3 evidências</strong>.`
  );
}

function useTool(tool) {
  if (state.sanity <= 0) return;
  advanceTime(10);

  const match = state.selectedCase.evidences.find(
    (ev) => ev.tool === tool && ev.room === state.currentRoom
  );

  if (match && !state.foundEvidences.includes(match.text)) {
    state.foundEvidences.push(match.text);
    if (tool === "emf") setEMF(5);
    addLog(`✨ <strong>EVIDÊNCIA ENCONTRADA!</strong> ${match.text}`, "evidence");
    renderEvidences();
  } else {
    const level = Math.floor(Math.random() * 3) + 1;
    if (tool === "emf") setEMF(level);

    const ambientMsgs = {
      emf: `📡 O medidor EMF oscilou no nível ${level}, mas não estabilizou neste cômodo.`,
      uv: `🔦 Você varreu o cômodo com a luz ultravioleta, encontrando apenas poeira antiga.`,
      evp: `🎙️ Apenas estática no gravador... Tente outro cômodo ou outro instrumento.`
    };
    addLog(ambientMsgs[tool]);
  }

  // Chance de manifestação sobrenatural
  if (Math.random() < 0.42) {
    triggerParanormalAttack();
  }
}

function useHolyWater() {
  if (state.holyUses <= 0) {
    addLog(`⚠️ Seu frasco de água benta está vazio!`);
    return;
  }
  state.holyUses--;
  advanceTime(5);
  updateSanity(18);
  setEMF(0);
  addLog(
    `✝️ Você ergueu o crucifixo e aspergiu água benta. Uma presença recuou nas sombras (+18 Sanidade). Restam ${state.holyUses} usos.`
  );
}

function triggerParanormalAttack() {
  const events = [
    "🚪 Uma porta bateu violentamente sozinha atrás de você!",
    "👏 Duas palmas secas ecoaram bem ao lado do seu ouvido na escuridão!",
    "❄️ A temperatura caiu drasticamente. Sua respiração virou névoa gelada!",
    "👁️ Um vulto sombrio atravessou o corredor em velocidade desumana!"
  ];
  const msg = events[Math.floor(Math.random() * events.length)];
  const loss = Math.floor(Math.random() * 12) + 12;

  setEMF(4);
  updateSanity(-loss);
  addLog(`🩸 <strong>MANIFESTAÇÃO!</strong> ${msg} (-${loss}% Sanidade)`, "haunt");

  // Efeito visual rápido de susto
  jumpscareEl.classList.remove("hidden");
  setTimeout(() => jumpscareEl.classList.add("hidden"), 260);
}

function renderEvidences() {
  evidenceList.innerHTML = "";
  state.foundEvidences.forEach((ev) => {
    const li = document.createElement("li");
    li.textContent = `📜 ${ev}`;
    evidenceList.appendChild(li);
  });

  document.getElementById("ev-count").textContent = state.foundEvidences.length;

  if (state.foundEvidences.length >= 3) {
    btnBanish.disabled = false;
    btnBanish.textContent = `✝️ BANIR "${state.selectedCase.demonName.toUpperCase()}"`;
    addLog(
      `📖 <strong>IDENTIFICAÇÃO COMPLETA!</strong> A entidade é <strong>${state.selectedCase.demonName}</strong>. O ritual de banimento está pronto!`,
      "evidence"
    );
  }
}

function performExorcism() {
  showResult(
    "✝️ ENTIDADE BANIDA COM SUCESSO",
    `Em nome de Deus, você condenou <strong>${state.selectedCase.demonName}</strong> de volta às trevas! O objeto amaldiçoado foi trancado em segurança na sala de artefatos dos Warren.`
  );
}

function updateSanity(delta) {
  state.sanity = Math.max(0, Math.min(100, state.sanity + delta));
  document.getElementById("sanity-text").textContent = `${state.sanity}%`;
  document.getElementById("sanity-bar").style.width = `${state.sanity}%`;

  if (state.sanity === 0) {
    showResult(
      "💀 POSSESSÃO COMPLETA",
      `Sua mente cedeu ao terror de <strong>${state.selectedCase.demonName}</strong>. O caso foi arquivado como tragédia inexplicável.`
    );
  }
}

function setEMF(level) {
  const leds = document.querySelectorAll("#emf-leds .led");
  leds.forEach((led, idx) => {
    led.classList.toggle("on", idx < level);
  });
}

function advanceTime(mins) {
  state.minutes += mins;
  updateClock();
}

function updateClock() {
  const hrs = Math.floor(state.minutes / 60) % 24;
  const mins = state.minutes % 60;
  const formatted = `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")} AM`;
  document.getElementById("time-display").textContent = formatted;
}

function addLog(html, type = "") {
  const div = document.createElement("div");
  div.className = `log-msg ${type}`;
  div.innerHTML = html;
  logBox.prepend(div);
}

function showResult(title, desc) {
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-desc").innerHTML = desc;
  resultModal.classList.remove("hidden");
}