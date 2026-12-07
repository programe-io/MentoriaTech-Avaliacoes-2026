// Dados iniciais do blog
let posts = [
  {
    id: 1,
    titulo: "Introdução ao Desenvolvimento Web Moderno",
    categoria: "Tecnologia",
    data: "07 Dez 2026",
    conteudo: "Aprender HTML, CSS e JavaScript é a base fundamental para construir aplicações web interativas e responsivas.",
    curtidas: 12
  },
  {
    id: 2,
    titulo: "Princípios de UI/UX para Iniciantes",
    categoria: "Design",
    data: "05 Dez 2026",
    conteudo: "Um bom design não é apenas sobre estética, mas sobre facilitar a navegação e a experiência do usuário na página.",
    curtidas: 8
  },
  {
    id: 3,
    titulo: "Como montar seu primeiro portfólio de programação",
    categoria: "Carreira",
    data: "01 Dez 2026",
    conteudo: "Projetos práticos demonstram suas habilidades reais. Comece criando aplicações simples como blogs, calculadoras e listas de tarefas.",
    curtidas: 15
  }
];

let categoriaAtual = "Todas";

const feedContainer = document.getElementById("feed-posts");
const formPost = document.getElementById("form-post");
const botoesFiltro = document.querySelectorAll(".btn-filtro");

// Função para renderizar os posts na tela
function renderizarPosts() {
  feedContainer.innerHTML = "";

  const postsFiltrados = categoriaAtual === "Todas"
    ? posts
    : posts.filter(post => post.categoria === categoriaAtual);

  postsFiltrados.forEach(post => {
    const artigo = document.createElement("article");
    artigo.classList.add("post-card");

    artigo.innerHTML = `
      <div class="post-meta">
        <span class="tag">${post.categoria}</span>
        <span>${post.data}</span>
      </div>
      <h3>${post.titulo}</h3>
      <p>${post.conteudo}</p>
      <button class="btn-curtir" onclick="curtirPost(${post.id})">
        ❤️ Curtir (${post.curtidas})
      </button>
    `;

    feedContainer.appendChild(artigo);
  });
}

// Função para adicionar curtida
function curtirPost(id) {
  const post = posts.find(p => p.id === id);
  if (post) {
    post.curtidas++;
    renderizarPosts();
  }
}

// Evento de envio do formulário para criar novo post
formPost.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const tituloInput = document.getElementById("titulo").value;
  const categoriaInput = document.getElementById("categoria").value;
  const conteudoInput = document.getElementById("conteudo").value;

  const novoPost = {
    id: Date.now(),
    titulo: tituloInput,
    categoria: categoriaInput,
    data: "Hoje",
    conteudo: conteudoInput,
    curtidas: 0
  };

  posts.unshift(novoPost); // Adiciona no topo da lista
  formPost.reset();
  renderizarPosts();
});

// Eventos dos botões de filtro
botoesFiltro.forEach(botao => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    categoriaAtual = botao.getAttribute("data-categoria");
    renderizarPosts();
  });
});

// Inicializa o blog
renderizarPosts();