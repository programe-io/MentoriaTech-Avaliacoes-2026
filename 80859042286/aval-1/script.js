```javascript
const nome = prompt("Qual é o seu nome?");
const titulo = document.createElement("h1");
const mensagem = document.createElement("p");

titulo.textContent = `Olá, ${nome || "visitante"}!`;
mensagem.textContent = "Bem-vindo à minha página.";

document.body.append(titulo, mensagem);
```