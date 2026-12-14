const titulo = document.querySelector("h1");
const botao = document.querySelector("#meuBotao");

// Adiciona um evento de clique ao botão
botao.addEventListener("click", () => {
  titulo.textContent = "Você clicou no botão!";
    titulo.style.color = "#0f9d58";
      console.log("Ação executada com sucesso.");
      });