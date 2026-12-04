// =====================================================================
// PROJETO 2 - SOCIAL VIBE
// APP.JS
// =====================================================================


// =====================================================================
// PARTE 1 - PERSONALIZAÇÃO
// =====================================================================

const NOME_DO_ALUNO = "SAMUEL";

const NOME_DO_FEED = "SOCIAL VIBE";

const TEXTO_DO_RODAPE =
  "Todos os direitos reservados. Conectando pessoas e ideias!";


// PUBLICAÇÕES INICIAIS

const POSTAGENS = [
  {
    autor: "Ana Souza",
    tempo: "há 10 minutos",
    texto: "💜 A vida fica mais bonita quando compartilhamos momentos especiais com pessoas incríveis!",
    imagem: "https://picsum.photos/seed/social1/600/320"
  },

  {
    autor: "Carlos Lima",
    tempo: "há 1 hora",
    texto: "🚀 Nunca pare de aprender! Cada dia é uma nova oportunidade de conquistar seus sonhos.",
    imagem: "https://picsum.photos/seed/social2/600/320"
  },

  {
    autor: "Maria Oliveira",
    tempo: "há 2 horas",
    texto: "🌎 Vamos espalhar respeito, amizade e boas energias pela internet!",
    imagem: "https://picsum.photos/seed/social3/600/320"
  },

  {
    autor: "Pedro Santos",
    tempo: "há 3 horas",
    texto: "🔥 Acredite no seu potencial. Grandes conquistas começam com pequenos passos!",
    imagem: "https://picsum.photos/seed/social4/600/320"
  }
];


// =====================================================================
// FIM DA PERSONALIZAÇÃO
// =====================================================================


// ESCREVE OS TEXTOS NA PÁGINA

document.title = NOME_DO_FEED;

document.querySelector("h1").textContent = NOME_DO_FEED;

document.getElementById("nome-usuario").textContent =
  NOME_DO_ALUNO;

document.getElementById("avatar-usuario").textContent =
  NOME_DO_ALUNO.charAt(0).toUpperCase();

document.getElementById("texto-rodape").textContent =
  "© " + NOME_DO_FEED + " - " +
  NOME_DO_ALUNO + ". " + TEXTO_DO_RODAPE;


// REFERÊNCIAS

const feed = document.getElementById("feed");

const form = document.getElementById("form-post");

const inputTexto = document.getElementById("input-texto");

const erro = document.getElementById("erro");


// MOSTRAR ERRO

function mostrarErro(mensagem) {
  erro.textContent = mensagem;
  erro.hidden = false;
}

function limparErro() {
  erro.textContent = "";
  erro.hidden = true;
}


// CRIAR POSTAGEM

function criarPostagem(p) {

  const art = document.createElement("article");

  art.className = "card post";

  art.dataset.curtidas = "0";

  art.dataset.comentarios = "0";


  // CABEÇALHO DO POST

  const cab = document.createElement("div");

  cab.className = "post-header";

  const av = document.createElement("div");

  av.className = "avatar";

  av.textContent = p.autor.charAt(0).toUpperCase();


  const info = document.createElement("div");

  const nome = document.createElement("strong");

  nome.textContent = p.autor;

  const tempo = document.createElement("span");

  tempo.textContent = p.tempo;

  info.appendChild(nome);

  info.appendChild(tempo);

  cab.appendChild(av);

  cab.appendChild(info);

  art.appendChild(cab);


  // TEXTO

  const texto = document.createElement("div");

  texto.className = "post-text";

  texto.textContent = p.texto;

  art.appendChild(texto);


  // IMAGEM

  if (p.imagem) {

    const img = document.createElement("img");

    img.src = p.imagem;

    img.alt = "Imagem da publicação de " + p.autor;

    art.appendChild(img);

  }


  // BOTÕES

  const acoes = document.createElement("div");

  acoes.className = "post-actions";


  const bCurtir = document.createElement("button");

  bCurtir.className = "curtir";

  bCurtir.textContent = "💜 Curtir (0)";


  const bComentar = document.createElement("button");

  bComentar.className = "comentar";

  bComentar.textContent = "💬 Comentar (0)";


  acoes.appendChild(bCurtir);

  acoes.appendChild(bComentar);

  art.appendChild(acoes);


  // COMENTÁRIOS

  const comentarios = document.createElement("div");

  comentarios.className = "comentarios";

  art.appendChild(comentarios);


  return art;

}


// MOSTRAR PUBLICAÇÕES INICIAIS

for (const p of POSTAGENS) {

  feed.appendChild(criarPostagem(p));

}


// PUBLICAR

form.addEventListener("submit", function(evento) {

  evento.preventDefault();

  const texto = inputTexto.value.trim();

  if (texto.length < 3) {

    mostrarErro("Escreva pelo menos 3 letras para publicar.");

    return;

  }

  limparErro();

  const nova = criarPostagem({

    autor: NOME_DO_ALUNO,

    tempo: "agora",

    texto: texto,

    imagem: ""

  });

  feed.insertBefore(nova, feed.firstChild);

  inputTexto.value = "";

});


// CURTIR E COMENTAR

feed.addEventListener("click", function(evento) {

  const botao = evento.target.closest("button");

  if (!botao) return;

  const post = botao.closest("article");

  if (!post) return;


  // CURTIR

  if (botao.classList.contains("curtir")) {

    const jaCurtiu = botao.classList.toggle("curtido");

    let n = Number(post.dataset.curtidas);

    n = jaCurtiu ? n + 1 : n - 1;

    post.dataset.curtidas = String(n);

    botao.textContent =
      (jaCurtiu ? "💜 Curtido (" : "💜 Curtir (") + n + ")";

  }


  // COMENTAR

  if (botao.classList.contains("comentar")) {

    const n = Number(post.dataset.comentarios) + 1;

    post.dataset.comentarios = String(n);

    botao.textContent = "💬 Comentar (" + n + ")";

    const comentario = document.createElement("p");

    comentario.textContent =
      NOME_DO_ALUNO + ": Muito legal! 💜";

    post.querySelector(".comentarios").appendChild(comentario);

  }

});


// =====================================================================
// FIM DO SOCIAL VIBE
// =====================================================================
