```javascript
const botao = document.createElement("button");
botao.textContent = "Clique aqui";

botao.addEventListener("click", () => {
  alert("Você clicou no botão!");
  });

  document.body.appendChild(botao);
  ```