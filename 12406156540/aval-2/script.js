// 1. Dados dos Personagens
const characters = [
  {
    name: "Barbie Estereotipada",
    actor: "Margot Robbie",
    category: "barbie",
    icon: "👠",
    desc: "Ama festas com coreografia sincronizada, dias perfeitos e usar salto alto o tempo todo."
  },
  {
    name: "Ken Praia",
    actor: "Ryan Gosling",
    category: "ken",
    icon: "🏄‍♂️",
    desc: "Seu trabalho é simplesmente 'praia' e seu dia só é bom quando a Barbie olha para ele."
  },
  {
    name: "Barbie Presidente",
    actor: "Issa Rae",
    category: "barbie",
    icon: "🏛️",
    desc: "Lidera Barbieland com elegância, discursos inspiradores e muita autoridade."
  },
  {
    name: "Barbie Física",
    actor: "Emma Mackey",
    category: "barbie",
    icon: "⚛️",
    desc: "Vencedora do Prêmio Nobel de Física, sempre pronta para explicar a teoria das cordas."
  },
  {
    name: "Ken Rival",
    actor: "Simu Liu",
    category: "ken",
    icon: "🎸",
    desc: "Competitivo em tudo: de piruetas na praia a duelos de dança épicos."
  },
  {
    name: "Gloria",
    actor: "America Ferrera",
    category: "humanos",
    icon: "✏️",
    desc: "Funcionária da Mattel no Mundo Real cuja conexão emocional desperta a jornada da Barbie."
  },
  {
    name: "Barbie Estranha",
    actor: "Kate McKinnon",
    category: "barbie",
    icon: "✂️",
    desc: "A sábia de Barbieland que sempre vive em espacate e dá os melhores conselhos."
  },
  {
    name: "Allan",
    actor: "Michael Cera",
    category: "ken",
    icon: "👕",
    desc: "Existe apenas um Allan, e todas as roupas do Ken servem perfeitamente nele."
  }
];

// 2. Renderização e Filtro da Galeria de Personagens
const charactersGrid = document.getElementById("charactersGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderCharacters(filter = "todos") {
  charactersGrid.innerHTML = "";
  const filtered =
    filter === "todos"
      ? characters
      : characters.filter((item) => item.category === filter);

  filtered.forEach((char) => {
    const card = document.createElement("div");
    card.className = "char-card";
    card.innerHTML = `
      <div class="char-icon">${char.icon}</div>
      <h3>${char.name}</h3>
      <p class="char-actor">${char.actor}</p>
      <p class="char-desc">${char.desc}</p>
    `;
    charactersGrid.appendChild(card);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCharacters(btn.dataset.filter);
  });
});

renderCharacters();

// 3. Gerador Interativo de Pôster
const posterPrefix = document.getElementById("posterPrefix");
const posterTagline = document.getElementById("posterTagline");
const posterName = document.getElementById("posterName");
const previewTag = document.getElementById("previewTag");
const previewName = document.getElementById("previewName");
const posterPreview = document.getElementById("posterPreview");
const colorSwatches = document.querySelectorAll(".color-swatch");

function updatePoster() {
  const prefix = posterPrefix.value;
  const tagline = posterTagline.value.trim() || "incrível";
  const name = posterName.value.trim() || "VOCÊ";

  previewTag.textContent = `${prefix} ${tagline}`;
  previewName.textContent = `ESTRELANDO ${name}`;
}

posterPrefix.addEventListener("change", updatePoster);
posterTagline.addEventListener("input", updatePoster);
posterName.addEventListener("input", updatePoster);

colorSwatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    colorSwatches.forEach((s) => s.classList.remove("active"));
    swatch.classList.add("active");
    posterPreview.style.background = swatch.dataset.color;
  });
});

// 4. Quiz Interativo
const quizQuestions = [
  {
    q: "Qual é a sua atividade favorita em um dia perfeito?",
    options: [
      { text: "Festa com dança coreografada e muito brilho", type: "Barbie Estereotipada" },
      { text: "Ficar na praia exibindo meu estilo", type: "Ken Praia" },
      { text: "Ler livros de ciência e resolver enigmas", type: "Barbie Física" }
    ]
  },
  {
    q: "Qual acessório não pode faltar no seu visual?",
    options: [
      { text: "Salto alto rosa impecável", type: "Barbie Estereotipada" },
      { text: "Óculos escuros e prancha de surfe", type: "Ken Praia" },
      { text: "Um caderno cheio de ideias criativas", type: "Barbie Física" }
    ]
  },
  {
    q: "O que você faria ao visitar o Mundo Real?",
    options: [
      { text: "Fazer amizade com todo mundo", type: "Barbie Estereotipada" },
      { text: "Descobrir o que significa 'Kenergy'", type: "Ken Praia" },
      { text: "Estudar como a sociedade funciona", type: "Barbie Física" }
    ]
  }
];

let currentStep = 0;
const scores = {};
const quizQuestionEl = document.getElementById("quizQuestion");
const quizOptionsEl = document.getElementById("quizOptions");

function loadQuizStep() {
  if (currentStep >= quizQuestions.length) {
    const winner = Object.keys(scores).reduce((a, b) =>
      scores[a] >= scores[b] ? a : b
    );
    quizQuestionEl.innerHTML = `✨ Seu resultado é: <strong>${winner}</strong>! ✨`;
    quizOptionsEl.innerHTML = `
      <button class="quiz-option-btn" onclick="resetQuiz()">🔄 Fazer o Quiz Novamente</button>
    `;
    return;
  }

  const current = quizQuestions[currentStep];
  quizQuestionEl.textContent = `${currentStep + 1}/${quizQuestions.length} — ${current.q}`;
  quizOptionsEl.innerHTML = "";

  current.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option-btn";
    btn.textContent = opt.text;
    btn.addEventListener("click", () => {
      scores[opt.type] = (scores[opt.type] || 0) + 1;
      currentStep++;
      loadQuizStep();
    });
    quizOptionsEl.appendChild(btn);
  });
}

window.resetQuiz = function () {
  currentStep = 0;
  for (const key in scores) delete scores[key];
  loadQuizStep();
};

loadQuizStep();

// 5. Menu Mobile & Modal de Trailer
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const trailerModal = document.getElementById("trailerModal");
const trailerIframe = document.getElementById("trailerIframe");
const openTrailerBtns = [
  document.getElementById("openTrailerBtn"),
  document.getElementById("heroTrailerBtn")
];
const closeTrailerBtn = document.getElementById("closeTrailerBtn");
const TRAILER_URL = "https://www.youtube.com/embed/pBk4NYhWNMM?autoplay=1";

openTrailerBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    trailerIframe.src = TRAILER_URL;
    trailerModal.classList.add("open");
  });
});

function closeModal() {
  trailerModal.classList.remove("open");
  trailerIframe.src = "";
}

closeTrailerBtn.addEventListener("click", closeModal);
trailerModal.addEventListener("click", (e) => {
  if (e.target === trailerModal) closeModal();
});

// 6. Efeito de Glitter no Canvas
const canvas = document.getElementById("glitterCanvas");
const ctx = canvas.getContext("2d");
let sparkles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 45; i++) {
  sparkles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 3 + 1,
    speedY: Math.random() * 0.6 + 0.2,
    alpha: Math.random()
  });
}

function animateSparkles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sparkles.forEach((s) => {
    s.y -= s.speedY;
    if (s.y < 0) s.y = canvas.height;
    ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(animateSparkles);
}

animateSparkles();