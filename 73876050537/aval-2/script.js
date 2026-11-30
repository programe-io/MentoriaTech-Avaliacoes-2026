let botaoNome = document.getElementById("botaoNome");
let saudacao = document.getElementById("saudacao");

botaoNome.addEventListener("click", function() {
  let nome = prompt("Digite seu nome:");
    saudacao.textContent = "Olá, " + nome + "! Seja bem-vinda!";
    });