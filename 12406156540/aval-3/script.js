// 1. Carta Náutica Interativa
const locations = {
  "port-royal": {
    title: "Port Royal",
    desc: "Porto fortificado controlado pela Marinha Real. Foi aqui que Jack Sparrow chegou em um pequeno bote afundando e saiu comandando o navio mais rápido da frota britânica.",
    hazard: "⚠️ Nível de Perigo: Alto (Comodoro Norrington)"
  },
  "tortuga": {
    title: "Ilha de Tortuga",
    desc: "Porto livre onde piratas, corsários e contrabandistas recrutam tripulações, trocam mapas e esvaziam barris de rum sem interferência da Coroa.",
    hazard: "⚠️ Nível de Perigo: Moderado (Tavernas barulhentas)"
  },
  "isla-muerta": {
    title: "Isla de Muerta",
    desc: "Ilha oculta pela névoa que só pode ser encontrada por aqueles que já sabem onde ela está. Guardava o baú de ouro asteca amaldiçoado de Hernán Cortés.",
    hazard: "⚠️ Nível de Perigo: Extremo (Maldição dos Esqueletos)"
  },
  "fim-mundo": {
    title: "Confins do Mundo",
    desc: "Uma gigantesca catarata no limite do oceano conhecido que conduz ao Reino de Davy Jones, onde Jack ficou preso com o Pérola Negra.",
    hazard: "⚠️ Nível de Perigo: Sobrenatural (Holandês Voador)"
  }
};

const mapPins = document.querySelectorAll(".map-pin");
const locTitle = document.getElementById("locTitle");
const locDesc = document.getElementById("locDesc");
const locHazard = document.getElementById("locHazard");

mapPins.forEach((pin) => {
  pin.addEventListener("click", () => {
    mapPins.forEach((p) => p.classList.remove("active"));
    pin.classList.add("active");

    const data = locations[pin.dataset.location];
    locTitle.textContent = data.title;
    locDesc.textContent = data.desc;
    locHazard.textContent = data.hazard;
  });
});

// 2. Relíquias & Itens
const relics = [
  {
    name: "Bússola Mágica",
    type: "artefato",
    emoji: "🧭",
    desc: "Obtida de Tia Dalma; aponta exatamente para aquilo que seu portador mais deseja."
  },
  {
    name: "Pistola de Pederneira",
    type: "arma",
    emoji: "🔫",
    desc: "Carregada com uma única bala guardada por anos para acertar contas com Hector Barbossa."
  },
  {
    name: "Pérola Negra",
    type: "navio",
    emoji: "🏴‍☠️",
    desc: "Galeão de velas negras lendário por sua velocidade inigualável nos sete mares."
  },
  {
    name: "Chapéu Tricórnio de Couro",
    type: "artefato",
    emoji: "🎩",
    desc: "Marca registrada do capitão; sobreviveu a naufrágios, duelos e até ao estômago do Kraken."
  },
  {
    name: "Sabre Pirata",
    type: "arma",
    emoji: "⚔️",
    desc: "Lâmina leve usada por Jack em duelos acrobáticos sobre mastros e cordames."
  },
  {
    name: "Moeda Asteca",
    type: "artefato",
    emoji: "🪙",
    desc: "Uma das 882 peças idênticas de ouro que carregavam a maldição de Cortés."
  }
];

const relicsGrid = document.getElementById("relicsGrid");
const filterChips = document.querySelectorAll(".filter-chip");

function renderRelics(filter = "all") {
  relicsGrid.innerHTML = "";
  const list = filter === "all" ? relics : relics.filter((r) => r.type === filter);

  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "relic-card";
    card.innerHTML = `
      <div class="relic-emoji">${item.emoji}</div>
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
    `;
    relicsGrid.appendChild(card);
  });
}

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderRelics(chip.dataset.type);
  });
});

renderRelics();

// 3. Bússola Interativa
const wishInput = document.getElementById("wishInput");
const needle = document.getElementById("needle");
const spinBtn = document.getElementById("spinBtn");
const compassStatus = document.getElementById("compassStatus");

function updateCompass(deg, text) {
  needle.style.transform = `rotate(${deg}deg)`;
  compassStatus.textContent = `Apontando para: ${text}`;
}

wishInput.addEventListener("change", () => {
  const angle = Number(wishInput.value);
  const label = wishInput.options[wishInput.selectedIndex].text;
  updateCompass(angle, label);
});

spinBtn.addEventListener("click", () => {
  const idx = Math.floor(Math.random() * wishInput.options.length);
  wishInput.selectedIndex = idx;
  const angle = Number(wishInput.value) + 720;
  const label = wishInput.options[idx].text;
  updateCompass(angle, label);
});

// 4. Frases & Brinde na Taverna
const sparrowQuotes = [
  "“Por que o rum sempre acaba?!”",
  "“O problema não é o problema. O problema é a sua atitude em relação ao problema.”",
  "“Você sempre se lembrará deste dia como o dia em que quase capturou o Capitão Jack Sparrow!”",
  "“Não é verdade que nada na vida é garantido? Mas a morte e o rum chegam perto.”",
  "“Se você estava esperando o momento oportuno... era aquele.”"
];

const quoteDisplay = document.getElementById("quoteDisplay");
const nextQuoteBtn = document.getElementById("nextQuoteBtn");
const toastBtn = document.getElementById("toastBtn");
const toastCount = document.getElementById("toastCount");
const toastFeedback = document.getElementById("toastFeedback");

let qIdx = 0;
let toasts = 0;

nextQuoteBtn.addEventListener("click", () => {
  qIdx = (qIdx + 1) % sparrowQuotes.length;
  quoteDisplay.textContent = sparrowQuotes[qIdx];
});

toastBtn.addEventListener("click", () => {
  toasts++;
  toastCount.textContent = toasts;
  if (toasts === 1) {
    toastFeedback.textContent = "Yo Ho! Um brinde aos sete mares!";
  } else if (toasts <= 4) {
    toastFeedback.textContent = "A tripulação inteira está cantando na taverna!";
  } else {
    toastFeedback.textContent = "O barril secou! Hora de zarpar para Tortuga.";
  }
});

// 5. Menu Mobile & Partículas Douradas
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

const canvas = document.getElementById("oceanSparks");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

for (let i = 0; i < 35; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.2 + 0.8,
    vy: Math.random() * 0.45 + 0.15,
    a: Math.random() * 0.5 + 0.2
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.y -= p.vy;
    if (p.y < 0) p.y = canvas.height;
    ctx.fillStyle = `rgba(246, 213, 110, ${p.a})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(draw);
}
draw();