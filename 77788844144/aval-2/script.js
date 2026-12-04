
app.js
100%
// =====================================================================
//  PROJETO 2 - MINI FEED  (app.js)
//  Arquivos: index.html + style.css + app.js (deixe os 3 na mesma pasta)
// =====================================================================


// =====================================================================
//  PARTE 1 - PERSONALIZE AQUI
//  Mude só o que está entre aspas "". Não apague aspas, vírgulas,
//  chaves nem o ponto e vírgula (;).
// =====================================================================

const NOME_DO_ALUNO = "Seu Nome Aqui";                 // MUDE AQUI: o seu nome
const NOME_DO_FEED = "Mini Feed";                       // MUDE AQUI: nome da rede social
const TEXTO_DO_RODAPE = "Todos os direitos reservados."; // MUDE AQUI

// MUDE AQUI: as postagens que já aparecem no feed.
// Para criar uma nova, copie um bloco inteiro { ... } e coloque uma
// vírgula depois do bloco anterior.
// Dica: a imagem pode ser o endereço (link) de qualquer foto da internet.
const POSTAGENS = [
  {
    autor: "Ana Souza",
    tempo: "há 10 minutos",
    texto: "Assisti a um filme incrível hoje! Recomendo para todo mundo.",
    imagem: "https://picsum.photos/seed/feed1/600/320"
  },
  {
    autor: "Carlos Lima",
    tempo: "há 1 hora",
    texto: "Estudando HTML e CSS para criar o meu primeiro site.",
    imagem: "https://picsum.photos/seed/feed2/600/320"
  }
];

// =====================================================================
//  FIM DA PARTE 1 - daqui para baixo NÃO precisa mudar nada
// =====================================================================


// ---------- Escreve os textos fixos na página ----------
document.title = NOME_DO_FEED;
document.querySelector("h1").textContent = NOME_DO_FEED;
document.getElementById("nome-usuario").textContent = NOME_DO_ALUNO;
document.getElementById("avatar-usuario").textContent = NOME_DO_ALUNO.charAt(0).toUpperCase();
document.getElementById("texto-rodape").textContent =
  "© " + NOME_DO_FEED + " - " + NOME_DO_ALUNO + ". " + TEXTO_DO_RODAPE;

// ---------- Referências ----------
const feed = document.getElementById("feed");
const form = document.getElementById("form-post");
const inputTexto = document.getElementById("input-texto");
const erro = document.getElementById("erro");

function mostrarErro(mensagem) {
  erro.textContent = mensagem;
  erro.hidden = false;
}
function limparErro() {
  erro.textContent = "";
  erro.hidden = true;
}

// ---------- Cria um card de postagem ----------
function criarPostagem(p) {
  const art = document.createElement("article");
  art.className = "card post";
  art.dataset.curtidas = "0";
  art.dataset.comentarios = "0";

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

  const texto = document.createElement("div");
  texto.className = "post-text";
  texto.textContent = p.texto;
  art.appendChild(texto);

  if (p.imagem) {
    const img = document.createElement("img");
    img.src = p.imagem;
    img.alt = "Imagem da publicação de " + p.autor;
    art.appendChild(img);
  }

  const acoes = document.createElement("div");
  acoes.className = "post-actions";
  const bCurtir = document.createElement("button");
  bCurtir.className = "curtir";
  bCurtir.textContent = "Curtir (0)";
  const bComentar = document.createElement("button");
  bComentar.className = "comentar";
  bComentar.textContent = "Comentar (0)";
  acoes.appendChild(bCurtir);
  acoes.appendChild(bComentar);
  art.appendChild(acoes);

  const comentarios = document.createElement("div");
  comentarios.className = "comentarios";
  art.appendChild(comentarios);

  return art;
}

// ---------- Mostra as postagens iniciais ----------
for (const p of POSTAGENS) {
  feed.appendChild(criarPostagem(p));
}

// ---------- Publicar ----------
form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const texto = inputTexto.value.trim();
  if (texto.length < 3) {
    mostrarErro("Escreva pelo menos 3 letras para publicar.");
    return;
  }
  limparErro();
  const nova = criarPostagem({ autor: NOME_DO_ALUNO, tempo: "agora", texto: texto, imagem: "" });
  feed.insertBefore(nova, feed.firstChild);
  inputTexto.value = "";
});

// ---------- Curtir e Comentar ----------
feed.addEventListener("click", function (evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;
  const post = botao.closest("article");

  if (botao.classList.contains("curtir")) {
    const jaCurtiu = botao.classList.toggle("curtido");
    let n = Number(post.dataset.curtidas);
    n = jaCurtiu ? n + 1 : n - 1;
    post.dataset.curtidas = String(n);
    botao.textContent = (jaCurtiu ? "Curtido (" : "Curtir (") + n + ")";
  }

  if (botao.classList.contains("comentar")) {
    const n = Number(post.dataset.comentarios) + 1;
    post.dataset.comentarios = String(n);
    botao.textContent = "Comentar (" + n + ")";
    const p = document.createElement("p");
    p.textContent = NOME_DO_ALUNO + ": Muito legal!";
    post.querySelector(".comentarios").appendChild(p);
  }
});
Exibindo app.js…