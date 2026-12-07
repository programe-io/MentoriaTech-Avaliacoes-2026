// Exibe uma mensagem no console do navegador
console.log("Página carregada com sucesso!");

// Altera a cor do parágrafo ao clicar no título <h1>
const titulo = document.querySelector("h1");
const paragrafo = document.querySelector("p");

titulo.addEventListener("click", () => {
  paragrafo.style.color = "green";
  paragrafo.textContent = "Você clicou no título!";
});