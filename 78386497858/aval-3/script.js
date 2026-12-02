const state = {
  hunger: 80,
  happiness: 80,
  energy: 80,
  hygiene: 80,
  coins: 50,
  sleeping: false,
  eating: false,
};

const els = {
  coins: document.getElementById("coins"),
  name: document.getElementById("pou-name"),
  hungerVal: document.getElementById("hunger-val"),
  happyVal: document.getElementById("happy-val"),
  energyVal: document.getElementById("energy-val"),
  hygieneVal: document.getElementById("hygiene-val"),
  hungerBar: document.getElementById("hunger-bar"),
  happyBar: document.getElementById("happy-bar"),
  energyBar: document.getElementById("energy-bar"),
  hygieneBar: document.getElementById("hygiene-bar"),
  room: document.getElementById("room"),
  speech: document.getElementById("speech"),
  pouWrap: document.getElementById("pou-wrap"),
  pouBody: document.getElementById("pou-body"),
  mouth: document.getElementById("mouth"),
  pupilL: document.getElementById("pupil-l"),
  pupilR: document.getElementById("pupil-r"),
  bubbles: document.getElementById("soap-bubbles"),
  foodShelf: document.getElementById("food-shelf"),
};

function clamp(val) {
  return Math.max(0, Math.min(100, val));
}

function barColor(val) {
  if (val > 55) return "#22c55e";
  if (val > 25) return "#f59e0b";
  return "#ef4444";
}

function say(text) {
  els.speech.textContent = text;
}

function spawnFloating(emoji) {
  const item = document.createElement("div");
  item.className = "floating-item";
  item.textContent = emoji;
  item.style.left = `${42 + Math.random() * 16}%`;
  item.style.top = "45%";
  els.room.appendChild(item);
  setTimeout(() => item.remove(), 900);
}

function updateUI() {
  state.hunger = clamp(state.hunger);
  state.happiness = clamp(state.happiness);
  state.energy = clamp(state.energy);
  state.hygiene = clamp(state.hygiene);

  els.coins.textContent = state.coins;

  const metrics = [
    [els.hungerVal, els.hungerBar, state.hunger],
    [els.happyVal, els.happyBar, state.happiness],
    [els.energyVal, els.energyBar, state.energy],
    [els.hygieneVal, els.hygieneBar, state.hygiene],
  ];

  for (const [label, bar, val] of metrics) {
    label.textContent = `${Math.round(val)}%`;
    bar.style.width = `${val}%`;
    bar.style.backgroundColor = barColor(val);
  }

  els.pouBody.classList.toggle("dirty", state.hygiene < 35);
  els.room.classList.toggle("sleeping", state.sleeping);
  els.pouWrap.classList.toggle("sleeping", state.sleeping);

  els.mouth.className = "mouth";
  if (state.sleeping) {
    els.mouth.classList.add("sleep");
  } else if (state.eating) {
    els.mouth.classList.add("eating");
  } else if (state.hunger < 25 || state.happiness < 25 || state.hygiene < 20) {
    els.mouth.classList.add("sad");
  }
}

// --- COMER ---
document.getElementById("btn-eat").addEventListener("click", () => {
  if (state.sleeping) return say("Zzz... estou dormindo!");
  els.foodShelf.classList.toggle("open");
});

document.querySelectorAll(".food-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (state.sleeping) return;
    const cost = Number(btn.dataset.cost);
    const gain = Number(btn.dataset.gain || 0);
    const happyGain = Number(btn.dataset.happy || 5);

    if (state.coins < cost) {
      say("Sem moedas suficientes! Brinque para ganhar 🪙");
      return;
    }

    state.coins -= cost;
    state.hunger += gain;
    state.happiness += happyGain;
    state.eating = true;
    els.foodShelf.classList.remove("open");

    const emoji = btn.textContent.trim().split(" ")[0];
    spawnFloating(emoji);
    say("Nhac nhac! Que delícia!");
    updateUI();

    setTimeout(() => {
      state.eating = false;
      updateUI();
    }, 900);
  });
});

// --- BANHO ---
document.getElementById("btn-bath").addEventListener("click", () => {
  if (state.sleeping) return say("Acorde primeiro para tomar banho!");
  state.hygiene = 100;
  state.happiness += 8;
  els.bubbles.classList.add("active");
  els.bubbles.innerHTML = "";

  for (let i = 0; i < 16; i++) {
    const b = document.createElement("div");
    b.className = "bubble";
    const size = 12 + Math.random() * 22;
    b.style.width = `${size}px`;
    b.style.height = `${size}px`;
    b.style.left = `${25 + Math.random() * 50}%`;
    b.style.top = `${35 + Math.random() * 35}%`;
    b.style.animationDelay = `${Math.random() * 0.35}s`;
    els.bubbles.appendChild(b);
  }

  spawnFloating("🧼");
  say("Limpinho e cheiroso! ✨");
  updateUI();

  setTimeout(() => els.bubbles.classList.remove("active"), 1500);
});

// --- BRINCAR ---
document.getElementById("btn-play").addEventListener("click", () => {
  if (state.sleeping) return say("Estou dormindo, deixe para depois!");
  if (state.energy < 15) return say("Estou cansado demais... hora de dormir!");

  state.happiness += 18;
  state.energy -= 14;
  state.hunger -= 10;
  state.hygiene -= 8;
  state.coins += 10;

  els.pouWrap.style.transform = "translateY(-18px) scale(1.05)";
  setTimeout(() => (els.pouWrap.style.transform = ""), 220);

  spawnFloating("🎉");
  say("Eba! +10 moedas!");
  updateUI();
});

// --- DORMIR ---
document.getElementById("btn-sleep").addEventListener("click", () => {
  state.sleeping = !state.sleeping;
  els.foodShelf.classList.remove("open");
  say(state.sleeping ? "Boa noite... Zzz 💤" : "Bom dia! Pronto para brincar!");
  updateUI();
});

// --- INTERAÇÃO DIRETA NO POU ---
els.pouWrap.addEventListener("click", () => {
  if (state.sleeping) return say("Zzz... 💤");
  state.happiness += 5;
  spawnFloating("❤️");
  say("Hehe, isso faz cócegas!");
  updateUI();
});

// Olhos seguem o mouse
window.addEventListener("mousemove", (e) => {
  if (state.sleeping) return;
  const rect = els.pouWrap.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = Math.max(-5, Math.min(5, (e.clientX - cx) / 35));
  const dy = Math.max(-5, Math.min(5, (e.clientY - cy) / 35));
  els.pupilL.style.transform = `translate(${dx}px, ${dy}px)`;
  els.pupilR.style.transform = `translate(${dx}px, ${dy}px)`;
});

// Piscar automático
setInterval(() => {
  if (state.sleeping) return;
  els.pouWrap.classList.add("blink");
  setTimeout(() => els.pouWrap.classList.remove("blink"), 160);
}, 3400);

// Passagem do tempo (necessidades caem; dormindo recupera energia)
setInterval(() => {
  if (state.sleeping) {
    state.energy += 6;
    state.hunger -= 1.5;
    if (state.energy >= 100) {
      state.sleeping = false;
      say("Acordei cheio de energia!");
    }
  } else {
    state.hunger -= 2.5;
    state.happiness -= 2;
    state.energy -= 1.8;
    state.hygiene -= 1.5;
  }
  updateUI();
}, 2500);

updateUI();