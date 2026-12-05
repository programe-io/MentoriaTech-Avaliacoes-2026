```javascript
const titulo = document.querySelector("h1");
const paragrafo = document.querySelector("main p");

const botao = document.createElement("button");
botao.textContent = "Mudar a página";

botao.addEventListener("click", () => {
  titulo.textContent = "Você deixou a página mais divertida!";
    paragrafo.textContent = "Esse texto foi alterado com JavaScript.";
      document.body.style.backgroundColor = "#e8f5e9";
      });

      document.querySelector("main").appendChild(botao);
      ```