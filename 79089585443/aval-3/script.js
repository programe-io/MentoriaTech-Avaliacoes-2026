// =====================================================================
// PROJETO 3 - PERFIL GTA SAN ANDREAS
// TEMA: GROVE STREET
// =====================================================================


// =====================================================================
// PARTE 1 - PERSONALIZE AQUI
// =====================================================================

const NOME_DO_ALUNO = "SAMUEL";

const USUARIO = "cj_grove_street";

const NOME_DA_REDE = "GTA SAN ANDREAS";

const BIO = "🟢 Bem-vindo a Grove Street! | Los Santos | Família acima de tudo | CJ";

const SEGUIDORES_INICIAIS = 1992;

const SEGUINDO = 87;


// FOTOS DO PERFIL

const FOTOS = [

  {
    emoji: "🚗",
    cor: "#267A36",
    legenda: "Rolê em Los Santos"
  },

  {
    emoji: "🏠",
    cor: "#183D20",
    legenda: "Grove Street"
  },

  {
    emoji: "🚲",
    cor: "#E8C547",
    legenda: "CJ na quebrada"
  },

  {
    emoji: "🔫",
    cor: "#344234",
    legenda: "Missão concluída"
  },

  {
    emoji: "🌴",
    cor: "#276749",
    legenda: "San Andreas"
  },

  {
    emoji: "🚘",
    cor: "#556B2F",
    legenda: "Carros tunados"
  },

  {
    emoji: "💚",
    cor: "#14532D",
    legenda: "Grove Street Family"
  },

  {
    emoji: "🏙️",
    cor: "#374151",
    legenda: "Los Santos à noite"
  },

  {
    emoji: "⭐",
    cor: "#B59B32",
    legenda: "100% completado"
  }

];


// =====================================================================
// FIM DA PERSONALIZAÇÃO
// =====================================================================


// TEXTOS DA PÁGINA

document.title = NOME_DA_REDE + " - " + NOME_DO_ALUNO;

document.getElementById("logo").textContent = NOME_DA_REDE;

document.getElementById("usuario").textContent = USUARIO;

document.getElementById("nome-completo").textContent = NOME_DO_ALUNO;

document.getElementById("bio").textContent = BIO;

document.getElementById("foto-perfil").textContent =
  NOME_DO_ALUNO.charAt(0).toUpperCase();

document.getElementById("num-posts").textContent =
  String(FOTOS.length);

document.getElementById("num-seguindo").textContent =
  String(SEGUINDO);

document.getElementById("texto-rodape").textContent =
  "© " + NOME_DA_REDE + " - " + NOME_DO_ALUNO +
  " | GROVE STREET - SAN ANDREAS";


// =====================================================================
// SEGUIR / DEIXAR DE SEGUIR
// =====================================================================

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


// =====================================================================
// GALERIA DE FOTOS
// =====================================================================

const grade = document.getElementById("grade");

const curtidasPorFoto = FOTOS.map(function () {
  return 0;
});


function desenharGrade() {

  grade.innerHTML = "";

  FOTOS.forEach(function (f, i) {

    const div = document.createElement("div");

    div.className =
      "foto" + (curtidasPorFoto[i] > 0 ? " curtida" : "");

    div.style.background = f.cor;

    div.dataset.indice = String(i);

    div.textContent = f.emoji;


    // LEGENDA

    const leg = document.createElement("div");

    leg.className = "legenda";

    leg.textContent = f.legenda;


    // CURTIDAS

    const cor = document.createElement("div");

    cor.className = "coracao";

    cor.textContent = "💚 " + curtidasPorFoto[i];


    div.appendChild(cor);

    div.appendChild(leg);

    grade.appendChild(div);

  });

}


// =====================================================================
// CURTIR / DESCURTIR FOTOS
// =====================================================================

grade.addEventListener("click", function (evento) {

  const foto = evento.target.closest(".foto");

  if (!foto) return;

  const i = Number(foto.dataset.indice);

  curtidasPorFoto[i] = curtidasPorFoto[i] > 0 ? 0 : 1;

  desenharGrade();

});


// =====================================================================
// INICIAR PERFIL
// =====================================================================

desenharGrade();


// =====================================================================
// FIM - GTA SAN ANDREAS
// =====================================================================
