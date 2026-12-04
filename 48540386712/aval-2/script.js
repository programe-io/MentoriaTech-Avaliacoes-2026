// Mostra uma mensagem quando o site carrega
alert("Bem-vindo ao meu site!");

// Muda o titulo quando clica no header
document.querySelector("header h1").addEventListener("click", function() {
  alert("Voce clicou no titulo!");
  });

  // Mostra a data de hoje no footer
  let hoje = new Date();
  document.querySelector("footer h2").innerHTML = "Footer - " + hoje.toLocaleDateString("pt-BR");