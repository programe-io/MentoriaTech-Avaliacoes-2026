document.addEventListener("DOMContentLoaded", () => {
  const titulo = document.querySelector("h1");
  const paragrafo = document.querySelector("p");

  titulo.style.cursor = "pointer";

  titulo.addEventListener("click", () => {
    titulo.textContent = "JavaScript funcionando!";
    titulo.style.color = "#0f9d58";
    paragrafo.textContent = "Você clicou no título e ativou a interação da página.";
  });
});