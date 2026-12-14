
function saudacao() {
  alert("Olá! Seja bem-vindo ao meu mundo! 🌎");
}

function mudarTema() {
  document.body.classList.toggle("escuro");

  const botao = document.querySelector(".tema");

  if (document.body.classList.contains("escuro")) {
    botao.textContent = "Mudar para tema claro ☀️";
  } else {
    botao.textContent = "Mudar tema 🌙";
  }
}
