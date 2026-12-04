// ==========================================
// GTA VI - VICE CITY
// APP.JS
// ==========================================

// PERSONALIZAÇÃO

const NOME_DO_ALUNO = "SAMUEL";

const NOME_DO_BLOG = "GTA VI - VICE CITY";

const DESCRICAO_DO_BLOG =
  "Bem-vindo a Vice City! Aqui você encontra novidades, personagens, carros, missões e curiosidades sobre GTA VI.";

const TEXTO_DO_RODAPE =
  "Todos os direitos reservados. Bem-vindo ao mundo de GTA VI!";


// POSTS DO BLOG

const POSTS = [

  {
    titulo: "GTA VI: O Retorno a Vice City 🌴",
    data: "10/03/2026",
    categoria: "Novidades",
    texto: "GTA VI é o novo jogo da Rockstar Games. A aventura acontece em Vice City, um lugar cheio de praias, carros, festas e muita ação!"
  },

  {
    titulo: "Conheça Lucia e Jason 🔥",
    data: "12/03/2026",
    categoria: "Personagens",
    texto: "Lucia e Jason são os protagonistas de GTA VI. Juntos, eles vivem uma história cheia de desafios e aventuras no mundo do crime."
  },

  {
    titulo: "Os carros de GTA VI 🚗",
    data: "15/03/2026",
    categoria: "Veículos",
    texto: "Os veículos são uma parte importante de GTA VI. Vamos explorar carros esportivos, motos e outros veículos pelas ruas de Vice City!"
  },

  {
    titulo: "O mapa de Vice City 🌅",
    data: "18/03/2026",
    categoria: "Mapa",
    texto: "Vice City é uma cidade inspirada em Miami, com praias, prédios, estradas e paisagens incríveis para explorar."
  },

  {
    titulo: "A música de GTA VI 🎵",
    data: "20/03/2026",
    categoria: "Música",
    texto: "A trilha sonora ajuda a criar o clima de Vice City, trazendo músicas que combinam com a atmosfera do jogo."
  }

];


// ==========================================
// TEXTOS FIXOS
// ==========================================

document.title = NOME_DO_BLOG;

document.querySelector("h1").textContent = NOME_DO_BLOG;

document.getElementById("subtitulo").textContent =
  "Por " + NOME_DO_ALUNO;

document.getElementById("descricao").textContent =
  DESCRICAO_DO_BLOG;

document.getElementById("texto-rodape").textContent =
  "© " + NOME_DO_BLOG + " - " +
  NOME_DO_ALUNO + ". " + TEXTO_DO_RODAPE;


// ==========================================
// ESTADO
// ==========================================

let categoriaAtual = "Todas";

const curtidas = {};

const listaPosts = document.getElementById("lista-posts");

const listaCategorias = document.getElementById("lista-categorias");

const aviso = document.getElementById("aviso");


// ==========================================
// CATEGORIAS
// ==========================================

function montarCategorias() {

  listaCategorias.innerHTML = "";

  const nomes = ["Todas"];

  for (const p of POSTS) {

    if (!nomes.includes(p.categoria)) {
      nomes.push(p.categoria);
    }

  }

  for (const nome of nomes) {

    const li = document.createElement("li");

    const botao = document.createElement("button");

    botao.textContent = nome;

    botao.dataset.categoria = nome;

    botao.className =
      "secundario" +
      (nome === categoriaAtual ? " ativo" : "");

    li.appendChild(botao);

    listaCategorias.appendChild(li);

  }

}


// ==========================================
// DESENHAR POSTS
// ==========================================

function desenharPosts() {

  listaPosts.innerHTML = "";

  let mostrados = 0;

  for (const p of POSTS) {

    if (
      categoriaAtual !== "Todas" &&
      p.categoria !== categoriaAtual
    ) {
      continue;
    }

    mostrados++;

    const art = document.createElement("article");

    art.className = "post";

    const h3 = document.createElement("h3");

    h3.textContent = p.titulo;

    const info = document.createElement("div");

    info.className = "info";

    info.textContent =
      p.data + " - por " + NOME_DO_ALUNO;

    const txt = document.createElement("p");

    txt.textContent = p.texto;

    const rodape = document.createElement("div");

    rodape.className = "rodape-post";

    const tag = document.createElement("span");

    tag.className = "tag";

    tag.textContent = p.categoria;

    const botao = document.createElement("button");

    botao.dataset.titulo = p.titulo;

    botao.textContent =
      "Curtir (" + (curtidas[p.titulo] || 0) + ")";

    rodape.appendChild(tag);

    rodape.appendChild(botao);

    art.appendChild(h3);

    art.appendChild(info);

    art.appendChild(txt);

    art.appendChild(rodape);

    listaPosts.appendChild(art);

  }

  if (mostrados === 0) {

    aviso.hidden = false;

    aviso.textContent =
      "Nenhum post nessa categoria ainda.";

  } else {

    aviso.hidden = true;

    aviso.textContent = "";

  }

}


// ==========================================
// CLIQUES NAS CATEGORIAS
// ==========================================

listaCategorias.addEventListener("click", function(evento) {

  const botao = evento.target.closest("button");

  if (!botao) return;

  categoriaAtual = botao.dataset.categoria;

  montarCategorias();

  desenharPosts();

});


// ==========================================
// SISTEMA DE CURTIDAS
// ==========================================

listaPosts.addEventListener("click", function(evento) {

  const botao = evento.target.closest("button");

  if (!botao) return;

  const titulo = botao.dataset.titulo;

  curtidas[titulo] = (curtidas[titulo] || 0) + 1;

  botao.textContent =
    "Curtir (" + curtidas[titulo] + ")";

});


// ==========================================
// INICIAR BLOG
// ==========================================

montarCategorias();

desenharPosts();

// ==========================================
// FIM DO PROJETO GTA VI
// ==========================================
