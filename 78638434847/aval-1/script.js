
function responder(resposta) {
  const resultado = document.getElementById("resultado");

  if (resposta === "HTML") {
    resultado.textContent = "🎉 Parabéns! Resposta correta!";
    resultado.style.color = "#087f70";
  } else {
    resultado.textContent = "❌ Resposta incorreta. Tente novamente!";
    resultado.style.color = "#e74c3c";
  }
}

function reiniciar() {
  document.getElementById("resultado").textContent =
    "Escolha uma resposta!";

  document.getElementById("resultado").style.color = "#087f70";
}
