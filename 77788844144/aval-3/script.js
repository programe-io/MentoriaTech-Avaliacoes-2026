

// =====================================================================
//  PROJETO 3 - PERFIL ESTILO INSTAGRAM  (app.js)
//  Arquivos: index.html + style.css + app.js (deixe os 3 na mesma pasta)
// =====================================================================


// =====================================================================
//  PARTE 1 - PERSONALIZE AQUI
//  Mude só o que está entre aspas "". Não apague aspas, vírgulas,
//  chaves nem o ponto e vírgula (;).
// =====================================================================

const NOME_DO_ALUNO = "Seu Nome Aqui";                 // MUDE AQUI: o seu nome
const USUARIO = "seu_usuario";                          // MUDE AQUI: @ do perfil
const NOME_DA_REDE = "Meu Insta";                       // MUDE AQUI: nome da rede
const BIO = "Estudante de tecnologia. Aprendendo a programar!"; // MUDE AQUI
const SEGUIDORES_INICIAIS = 120;                        // MUDE AQUI: número
const SEGUINDO = 80;                                    // MUDE AQUI: número

// MUDE AQUI: as fotos do perfil. Cada foto tem um emoji, uma cor e uma legenda.
// Para criar uma nova, copie um bloco inteiro { ... } e coloque uma
// vírgula depois do bloco anterior.
const FOTOS = [
  { emoji: "🌅", cor: "#fde68a", legenda: "Pôr do sol" },
  { emoji: "🍕", cor: "#fecaca", legenda: "Pizza com a turma" },
  { emoji: "🐶", cor: "#bfdbfe", legenda: "Meu cachorro" },
  { emoji: "⚽", cor: "#bbf7d0", legenda: "Jogo de domingo" },
  { emoji: "🎧", cor: "#ddd6fe", legenda: "Playlist nova" },
  { emoji: "📚", cor: "#fed7aa", legenda: "Dia de estudo" }
];

// =====================================================================
//  FIM DA PARTE 1 - daqui para baixo NÃO precisa mudar nada
// =====================================================================


// ---------- Escreve os textos fixos na página ----------
document.title = NOME_DA_REDE + " - " + NOME_DO_ALUNO;
document.getElementById("logo").textContent = NOME_DA_REDE;
document.getElementById("usuario").textContent = USUARIO;
document.getElementById("nome-completo").textContent = NOME_DO_ALUNO;
document.getElementById("bio").textContent = BIO;
document.getElementById("foto-perfil").textContent = NOME_DO_ALUNO.charAt(0).toUpperCase();
document.getElementById("num-posts").textContent = String(FOTOS.length);
document.getElementById("num-seguindo").textContent = String(SEGUINDO);
document.getElementById("texto-rodape").textContent = "© " + NOME_DA_REDE + " - " + NOME_DO_ALUNO;

// ---------- Seguir / Deixar de seguir ----------
const btnSeguir = document.getElementById("btn-seguir");
const numSeguidores = document.getElementById("num-seguidores");
let seguidores = SEGUIDORES_INICIAIS;
let seguindo = false;
numSeguidores.textContent = String(seguidores);

btnSeguir.addEventListener("click", function () {
  seguindo = !seguindo;
  seguidores = seguindo ? seguidores + 1 : seguidores - 1;
  numSeguidores.textContent = String(seguidores);
  btnSeguir.textContent = seguindo ? "Seguindo" : "Seguir";
  btnSeguir.classList.toggle("seguindo", seguindo);
});

// ---------- Grade de fotos ----------
const grade = document.getElementById("grade");
const curtidasPorFoto = FOTOS.map(function () { return 0; });

function desenharGrade() {
  grade.innerHTML = "";
  FOTOS.forEach(function (f, i) {
    const div = document.createElement("div");
    div.className = "foto" + (curtidasPorFoto[i] > 0 ? " curtida" : "");
    div.style.background = f.cor;
    div.dataset.indice = String(i);
    div.textContent = f.emoji;

    const leg = document.createElement("div");
    leg.className = "legenda";
    leg.textContent = f.legenda;

    const cor = document.createElement("div");
    cor.className = "coracao";
    cor.textContent = "❤ " + curtidasPorFoto[i];

    div.appendChild(cor);
    div.appendChild(leg);
    grade.appendChild(div);
  });
}

// Clique em uma foto = curtir (clique de novo = descurtir)
grade.addEventListener("click", function (evento) {
  const foto = evento.target.closest(".foto");
  if (!foto) return;
  const i = Number(foto.dataset.indice);
  curtidasPorFoto[i] = curtidasPorFoto[i] > 0 ? 0 : 1;
  desenharGrade();
});

desenharGrade();
Exibindo app.js… 