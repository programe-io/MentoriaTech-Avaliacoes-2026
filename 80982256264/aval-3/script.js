
app.js
100%
// =====================================================================
//  PROJETO 1 - MEU BLOG  (app.js)
//  Arquivos: index.html + style.css + app.js (deixe os 3 na mesma pasta)
// =====================================================================


// =====================================================================
//  PARTE 1 - PERSONALIZE AQUI
//  Mude só o que está entre aspas "". Não apague aspas, vírgulas,
//  chaves nem o ponto e vírgula (;).
// =====================================================================

const NOME_DO_ALUNO = "Seu Nome Aqui";                      // MUDE AQUI: o seu nome
const NOME_DO_BLOG = "Meu Blog";                             // MUDE AQUI: nome do blog
const DESCRICAO_DO_BLOG = "Um blog sobre o que eu gosto de estudar e aprender."; // MUDE AQUI
const TEXTO_DO_RODAPE = "Todos os direitos reservados.";     // MUDE AQUI

// MUDE AQUI: os posts. Troque título, data, categoria e texto.
// Para criar um post novo, copie um bloco inteiro { ... }, e coloque
// uma vírgula depois do bloco anterior.
const POSTS = [
  {
    titulo: "Meu primeiro post",
    data: "10/03/2026",
    categoria: "Tecnologia",
    texto: "Hoje comecei meu blog! Aqui vou contar o que estou aprendendo sobre HTML e CSS."
  },
  {
    titulo: "Como organizo meus estudos",
    data: "12/03/2026",
    categoria: "Estudos",
    texto: "Separo um horário fixo, desligo as notificações e estudo um assunto de cada vez."
  },
  {
    titulo: "Minha música favorita da semana",
    data: "15/03/2026",
    categoria: "Lazer",
    texto: "Escolher uma música nova toda semana me ajuda a relaxar depois da escola."
  }
];

// =====================================================================
//  FIM DA PARTE 1 - daqui para baixo NÃO precisa mudar nada
// =====================================================================


// ---------- Escreve os textos fixos na página ----------
document.title = NOME_DO_BLOG;
document.querySelector("h1").textContent = NOME_DO_BLOG;
document.getElementById("subtitulo").textContent = "Por " + NOME_DO_ALUNO;
document.getElementById("descricao").textContent = DESCRICAO_DO_BLOG;
document.getElementById("texto-rodape").textContent =
  "© " + NOME_DO_BLOG + " - " + NOME_DO_ALUNO + ". " + TEXTO_DO_RODAPE;

// ---------- Estado ----------
let categoriaAtual = "Todas";
const curtidas = {};   // guarda as curtidas de cada post (pelo título)

const listaPosts = document.getElementById("lista-posts");
const listaCategorias = document.getElementById("lista-categorias");
const aviso = document.getElementById("aviso");

// ---------- Monta a lista de categorias ----------
function montarCategorias() {
  listaCategorias.innerHTML = "";
  const nomes = ["Todas"];
  for (const p of POSTS) {
    if (!nomes.includes(p.categoria)) nomes.push(p.categoria);
  }
  for (const nome of nomes) {
    const li = document.createElement("li");
    const botao = document.createElement("button");
    botao.textContent = nome;
    botao.dataset.categoria = nome;
    botao.className = "secundario" + (nome === categoriaAtual ? " ativo" : "");
    li.appendChild(botao);
    listaCategorias.appendChild(li);
  }
}

// ---------- Desenha os posts ----------
function desenharPosts() {
  listaPosts.innerHTML = "";
  let mostrados = 0;
  for (const p of POSTS) {
    if (categoriaAtual !== "Todas" && p.categoria !== categoriaAtual) continue;
    mostrados = mostrados + 1;

    const art = document.createElement("article");
    art.className = "post";

    const h3 = document.createElement("h3");
    h3.textContent = p.titulo;

    const info = document.createElement("div");
    info.className = "info";
    info.textContent = p.data + " - por " + NOME_DO_ALUNO;

    const txt = document.createElement("p");
    txt.textContent = p.texto;

    const rodape = document.createElement("div");
    rodape.className = "rodape-post";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = p.categoria;

    const botao = document.createElement("button");
    botao.dataset.titulo = p.titulo;
    botao.textContent = "Curtir (" + (curtidas[p.titulo] || 0) + ")";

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
    aviso.textContent = "Nenhum post nessa categoria ainda.";
  } else {
    aviso.hidden = true;
    aviso.textContent = "";
  }
}

// ---------- Cliques ----------
listaCategorias.addEventListener("click", function (evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;
  categoriaAtual = botao.dataset.categoria;
  montarCategorias();
  desenharPosts();
});

listaPosts.addEventListener("click", function (evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;
  const titulo = botao.dataset.titulo;
  curtidas[titulo] = (curtidas[titulo] || 0) + 1;
  botao.textContent = "Curtir (" + curtidas[titulo] + ")";
});

// ---------- Começa ----------
montarCategorias();
desenharPosts();
Exibindo app.js…