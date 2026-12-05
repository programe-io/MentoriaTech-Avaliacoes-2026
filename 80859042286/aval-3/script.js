```javascript
const titulo = document.createElement("h1");
titulo.textContent = "Minha página interativa";

const paragrafo = document.createElement("p");
paragrafo.textContent = "Clique no botão para mudar a mensagem.";

const botao = document.createElement("button");
botao.textContent = "Clique aqui";

const mensagem = document.createElement("p");
mensagem.textContent = "A mensagem aparecerá aqui.";

botao.addEventListener("click", () => {
  mensagem.textContent = "Você clicou no botão!";
  });

  document.body.append(titulo, paragrafo, botao, mensagem);