let pontos = 0;
let numero = 0;

let perguntas = [
  "Qual linguagem usa para deixar o site bonito?",
  "Qual linguagem deixa o site interativo?",
  "O que significa HTML?"
];

let respostas = ["CSS", "JavaScript", "HTML"];

function responder(tipo) {
  if (tipo === "certa") {
    pontos = pontos + 1;
    document.getElementById("resultado").innerText = "Acertou! 🎉";
  } else {
    document.getElementById("resultado").innerText = "Ops, tenta a próxima!";
  }
  document.getElementById("pontos").innerText = "Pontos: " + pontos;
}

function novaPergunta() {
  numero = numero + 1;
  if (numero >= 3) {
    numero = 0;
  }
  document.getElementById("pergunta").innerText = perguntas[numero];
  document.getElementById("resultado").innerText = "";
}