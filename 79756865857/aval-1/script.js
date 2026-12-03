// Lista de artigos do blog
const posts = [
  {
    id: 1,
    title: "Por que manter um caderno de anotações técnicas mudou minha rotina",
    category: "Produtividade",
    date: "03 Dez 2026",
    readTime: "4 min de leitura",
    excerpt: "Anotar soluções curtas e dúvidas do dia a dia evita repetir os mesmos erros e cria um arquivo pessoal valioso.",
    content: [
      "Durante muito tempo eu confiei apenas na memória ou no histórico do navegador para lembrar como resolvi um problema específico. Na prática, isso sempre me custava meia hora procurando o mesmo comando ou configuração.",
      "Quando comecei a registrar pequenos resumos logo após resolver algo, percebi que o ato de escrever já consolida o entendimento. Não precisa ser perfeito nem longo: três linhas bem escritas já ajudam muito.",
      "Com o passar dos meses, esse hábito vira um manual sob medida para o seu jeito de pensar e trabalhar."
    ]
  },
  {
    id: 2,
    title: "Menos frameworks, mais fundamentos na web",
    category: "Desenvolvimento",
    date: "24 Nov 2026",
    readTime: "5 min de leitura",
    excerpt: "Entender bem HTML semântico, CSS moderno e JavaScript nativo deixa qualquer ferramenta mais fácil de usar.",
    content: [
      "Ferramentas mudam rápido, mas a base da plataforma web permanece estável por anos. Quando você domina layout em CSS, acessibilidade no HTML e manipulação de eventos em JavaScript, tudo fica mais claro.",
      "Construir pequenos projetos sem dependências externas ajuda a enxergar o que realmente acontece por baixo dos panos e reduz o excesso de complexidade."
    ]
  },
  {
    id: 3,
    title: "O que tenho lido antes de dormir sem telas",
    category: "Leituras",
    date: "12 Nov 2026",
    readTime: "3 min de leitura",
    excerpt: "Trocar os últimos minutos do dia por páginas impressas desacelera a mente e melhora a qualidade do sono.",
    content: [
      "Deixar o celular carregando fora do quarto foi uma das mudanças mais simples e eficazes que fiz neste ano. Nos primeiros dias dá vontade de checar notificações, mas logo vira alívio.",
      "Ler apenas dez a quinze páginas de um livro físico cria uma transição natural entre o ritmo acelerado do dia e o descanso."
    ]
  }
];

let selectedCategory = "Todos";
let searchTerm = "";

// Elementos do DOM
const postsGrid = document.getElementById("postsGrid");
const categoryFilters = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");
const themeToggle = document.getElementById("themeToggle");
const modal = document.getElementById("postModal");
const closeModalBtn = document.getElementById("closeModal");

// Alternar tema claro/escuro e salvar preferência
function applySavedTheme() {
  const savedTheme = localStorage.getItem("blog_theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Tema Claro";
  } else {
    themeToggle.textContent = "🌙 Tema Escuro";
  }
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("blog_theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀️ Tema Claro" : "🌙 Tema Escuro";
});

// Renderizar botões de categoria dinamicamente
function renderCategories() {
  const categories = ["Todos", ...new Set(posts.map((post) => post.category))];
  categoryFilters.innerHTML = "";

  categories.forEach((category) => {
    const btn = document.createElement("button");