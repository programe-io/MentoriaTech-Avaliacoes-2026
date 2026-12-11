let notaEscolhida = 0;

function darNota(n) {
 notaEscolhida = n;
 alert("Você deu " + n + " estrelas! Obrigado!");
}

function enviar() {
 let nome = document.getElementById("nome").value;
 let pedido = document.getElementById("pedido").value;
 let tempo = document.getElementById("tempo").value;
 let comentario = document.getElementById("comentario").value;

 if (nome === "" || pedido === "") {
 alert("Coloca seu nome e o número do pedido!");
 return;
 }

 document.getElementById("resultado").innerHTML =
 "<h3>Valeu, " + nome + "! 🧡</h3>" +
 "<p>Pedido: " + pedido + "</p>" +
 "<p>Entrega: " + tempo + "</p>" +
 "<p>Nota: " + notaEscolhida + " estrelas</p>" +
 "<p>Comentário: " + comentario + "</p>";
}
