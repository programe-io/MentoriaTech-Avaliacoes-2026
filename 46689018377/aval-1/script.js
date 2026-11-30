// Banco de dados dos personagens
const characters = [
  {
    name: "Frank Gallagher",
    category: "gallagher",
    role: "O Patriarca Caótico",
    description: "Mestre em golpes, filosofias de bar e fugir de responsabilidades. Sobrevive a qualquer coisa no South Side."
  },
  {
    name: "Fiona Gallagher",
    category: "gallagher",
    role: "A Irmã Mais Velha",
    description: "Criou cinco irmãos praticamente sozinha desde a adolescência, equilibrando múltiplos empregos e crises familiares."
  },
  {
    name: "Lip Gallagher",
    category: "gallagher",
    role: "O Gênio Autodestruitivo",
    description: "QI altíssimo capaz de entrar na faculdade, mas constantemente sabotado pelo ambiente e pelas próprias escolhas."
  },
  {
    name: "Ian Gallagher",
    category: "gallagher",
    role: "O Lutador",
    description: "Determinado e leal, passou pelo exército e enfrentou de frente os desafios do transtorno bipolar."
  },
  {
    name: "Debbie Gallagher",
    category: "gallagher",
    role: "A Determinada",
    description: "De uma criança doce e prestativa a uma mãe jovem e teimosa que faz de tudo para manter a casa de pé."
  },
  {
    name: "Carl Gallagher",
    category: "gallagher",
    role: "De Encrenqueiro a Policial",
    description: "Começou metido em confusões perigosas e surpreendeu a todos ao encontrar disciplina na escola militar e na polícia."
  },
  {
    name: "Kevin & Veronica",
    category: "agregado",
    role: "Os Melhores Vizinhos",
    description: "Donos do bar The Alibi Room e a verdadeira rede de apoio dos Gallagher em qualquer emergência."
  },
  {
    name: "Mickey Milkovich",
    category: "agregado",
    role: "O Durão do Bairro",
    description: "Impulsivo, leal até o fim e protagonista de uma das maiores evoluções da série ao lado de Ian."
  }
];

// Frases icônicas
const quotes = [
  {
    text: "Ninguém diz que o bairro é bonito, mas é o nosso bairro. E nós cuidamos uns dos outros.",
    author: "Fiona Gallagher"
  },
  {
    text: "A necessidade é a mãe da invenção, e eu sou o pai.",
    author: "Frank Gallagher"
  },
  {
    text: "Ser inteligente no South Side só significa que você entende melhor o quão ferrado está.",
    author: "Lip Gallagher"
  },
  {
    text: "No Alibi Room, a primeira regra é não fazer perguntas sobre como o dinheiro foi ganho.",
    author: "Kevin Ball"
  },
  {
    text: "Gallaghers não desistem. A gente leva um soco, levanta e revida.",
    author: "Carl Gallagher"
  }
];

// Renderizar cards de personagens
const grid = document.getElementById("characters-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderCharacters(filter = "all") {
  grid.innerHTML = "";

  const filtered = filter === "all"
    ? characters
    : characters.filter(char => char.category === filter);

  filtered.forEach(char => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <span class="card-tag">${char.role}</span>
      <h3>${char.name}</h3>
      <p>${char.description}</p>
    `;
    grid.appendChild(card);
  });
}

// Eventos dos botões de filtro
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderCharacters(btn.dataset.filter);
  });
});

// Gerador aleatório de frases
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");

newQuoteBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = `"${quotes[randomIndex].text}"`;
  quoteAuthor.textContent = `— ${quotes[randomIndex].author}`;
});

// Inicializa a página
renderCharacters();