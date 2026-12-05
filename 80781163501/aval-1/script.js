```javascript
const titulo = document.createElement("h1");
titulo.textContent = "Minha página interativa";

const texto = document.createElement("p");
texto.textContent = "Clique no botão para mudar esta mensagem.";

const botao = document.createElement("button");
botao.textContent = "Clique aqui";

botao.addEventListener("click", () => {
  texto.textContent = "Você clicou no botão!";
  });

  document.body.append(titulo, texto, botao);
  ```