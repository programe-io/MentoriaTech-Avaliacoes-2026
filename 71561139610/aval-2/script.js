const botao = document.querySelector("button");

botao.addEventListener("click", () => {
  const nome = prompt("Qual é o seu nome?");
    alert("Olá, " + nome + "!");
    });