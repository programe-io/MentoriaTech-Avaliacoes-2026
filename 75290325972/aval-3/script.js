function saudacao() {
  alert("Seja bem-vindo ao nosso site!");
}

function enviar() {
  const nome = document.getElementById("nome").value;
  const mensagem = document.getElementById("mensagem").value;

  if (nome.trim() === "" || mensagem.trim() === "") {
    alert("Preencha todos os campos!");
    return;
  }

  alert("Obrigado pela mensagem, " + nome + "!");

  document.getElementById("nome").value = "";
  document.getElementById("mensagem").value = "";
}