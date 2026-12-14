let contador = 0;
const contadorEl = document.getElementById("contador");

// Botão Explorar rola até os jogos
document.getElementById("explorar").addEventListener("click", () => {
  document.getElementById("jogos").scrollIntoView({ behavior: "smooth" });
});

// Botão Comprar
document.querySelectorAll(".buy").forEach(botao => {
  botao.addEventListener("click", () => {
    const nomeJogo = botao.closest(".card").querySelector("h2").textContent;
    contador++;
    contadorEl.textContent = contador;
    botao.textContent = "Adicionado ✓";
    botao.style.background = "#00ff95";
    alert(`${nomeJogo} adicionado ao carrinho!`);
  });
});