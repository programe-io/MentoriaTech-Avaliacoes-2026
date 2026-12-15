const nomeElemento = document.getElementById("nome-liliane");

if (nomeElemento) {
  nomeElemento.addEventListener("click", () => {
    // Alterna entre dois tons de azul ao clicar
    const azulAtual = nomeElemento.style.color;
    nomeElemento.style.color = azulAtual === "rgb(0, 0, 139)" ? "#1e90ff" : "darkblue";
  });
}