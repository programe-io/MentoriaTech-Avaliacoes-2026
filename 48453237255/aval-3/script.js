const botaoSeguir = document.getElementById("btn-seguir");
const textoSeguidores = document.getElementById("contador-seguidores");

let seguindo = false;
let seguidores = 1250;

botaoSeguir.addEventListener("click", () => {
  seguindo = !seguindo;

  if (seguindo) {
    seguidores++;
    botaoSeguir.textContent = "Seguindo";
    botaoSeguir.classList.replace("bg-blue-500", "bg-gray-300");
    botaoSeguir.classList.replace("text-white", "text-gray-800");
  } else {
    seguidores--;
    botaoSeguir.textContent = "Seguir";
    botaoSeguir.classList.replace("bg-gray-300", "bg-blue-500");
    botaoSeguir.classList.replace("text-gray-800", "text-white");
  }

  textoSeguidores.textContent = seguidores.toLocaleString("pt-BR");
});