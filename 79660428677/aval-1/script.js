
document.addEventListener("DOMContentLoaded", function() {

  const botaoComecar = document.getElementById("botaoComecar");
  const botaoEnviar = document.getElementById("botaoEnviar");

  botaoComecar.addEventListener("click", function() {
    document.getElementById("sobre").scrollIntoView({
      behavior: "smooth"
    });
  });

  botaoEnviar.addEventListener("click", function() {
    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem");

    if (nome === "") {
      mensagem.textContent = "Por favor, digite seu nome!";
      mensagem.style.color = "red";
    } else {
      mensagem.textContent = "Olá, " + nome + "! Seja bem-vindo!";
      mensagem.style.color = "green";
    }
  });

});
