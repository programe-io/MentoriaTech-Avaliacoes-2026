let curtidas = 0;

const botaoCurtir = document.getElementById("like");
const textoCurtidas = document.getElementById("likes");

botaoCurtir.addEventListener("click", function() {
  curtidas++;

  textoCurtidas.textContent =
    curtidas + (curtidas === 1 ? " curtida" : " curtidas");

  botaoCurtir.textContent = "♥ Curtido";
});

document.getElementById("comment").addEventListener("click", function() {
  const comentario = prompt("Digite seu comentário:");

  if (comentario && comentario.trim() !== "") {
    alert("Comentário enviado: " + comentario);
  }
});

document.getElementById("share").addEventListener("click", function() {
  alert("Obrigado por compartilhar!");
});